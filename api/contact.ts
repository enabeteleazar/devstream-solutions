export const config = { runtime: 'edge' };

// Vercel Edge exposes environment variables through process.env at runtime.
declare const process: { env: Record<string, string | undefined> };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const projectTypes = ['Site web', 'Plateforme SaaS', 'Application web', 'Refonte d’un site existant', 'Autre'];
const limits = { name: 100, email: 200, company: 150, projectType: 60, message: 5000 };

type Payload = Partial<Record<keyof typeof limits | 'website', unknown>> & { elapsedMs?: unknown };

const RATE_WINDOW_SECONDS = 10 * 60;
const RATE_MAX = 5;

async function hashIp(ip: string) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

async function isRateLimited(ip: string) {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL?.replace(/\/+$/, '');
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  // Fail closed: never silently fall back to per-isolate memory throttling.
  if (!redisUrl || !redisToken) {
    throw new Error('Rate limiting partagé non configuré');
  }

  const key = `devstream:contact:rate-limit:${await hashIp(ip)}`;
  const script = [
    "local count = redis.call('INCR', KEYS[1])",
    "if count == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end",
    "local ttl = redis.call('TTL', KEYS[1])",
    "return {count, ttl}",
  ].join('\n');

  const response = await fetch(redisUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${redisToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(['EVAL', script, '1', key, String(RATE_WINDOW_SECONDS)]),
  });

  if (!response.ok) throw new Error(`Upstash HTTP ${response.status}`);

  const result = (await response.json()) as {
    result?: [number, number];
    error?: string;
  };
  if (result.error || !Array.isArray(result.result) || result.result.length < 2) {
    throw new Error(result.error ?? 'Réponse Upstash invalide');
  }

  const [count, ttl] = result.result;
  return { limited: count > RATE_MAX, retryAfter: Math.max(1, ttl) };
}

function clean(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

export default async function handler(request: Request) {
  if (request.method !== 'POST') {
    return Response.json({ error: 'Méthode non autorisée' }, { status: 405, headers: { Allow: 'POST' } });
  }

  const declaredLength = Number(request.headers.get('content-length') ?? 0);
  if (declaredLength > 12_000) {
    return Response.json({ error: 'Requête trop volumineuse' }, { status: 413 });
  }

  let body: Payload;
  try {
    const raw = await request.text();
    if (raw.length > 12_000) {
      return Response.json({ error: 'Requête trop volumineuse' }, { status: 413 });
    }
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return Response.json({ error: 'Requête invalide' }, { status: 400 });
    }
    body = parsed as Payload;
  } catch {
    return Response.json({ error: 'Requête invalide' }, { status: 400 });
  }

  // Honeypot and elapsed time are anti-bot signals, not authentication controls.
  if (body.website) return Response.json({ ok: true });
  if (typeof body.elapsedMs !== 'number' || !Number.isFinite(body.elapsedMs) || body.elapsedMs < 2500) {
    return Response.json({ error: 'Merci de vérifier le formulaire avant de l’envoyer' }, { status: 400 });
  }
  if (body.elapsedMs > 30 * 60 * 1000) {
    return Response.json({ error: 'Merci de recharger le formulaire avant de l’envoyer' }, { status: 400 });
  }

  const name = clean(body.name, limits.name).replace(/[\r\n]+/g, ' ');
  const email = clean(body.email, limits.email);
  const company = clean(body.company, limits.company);
  const projectType = clean(body.projectType, limits.projectType);
  const message = clean(body.message, limits.message);

  if (!name || !emailPattern.test(email) || message.length < 10 || !projectTypes.includes(projectType)) {
    return Response.json({ error: 'Merci de vérifier les informations saisies' }, { status: 400 });
  }

  const forwardedFor = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  const clientIp = forwardedFor || request.headers.get('x-real-ip') || 'unknown';
  try {
    const rateLimit = await isRateLimited(clientIp);
    if (rateLimit.limited) {
      return Response.json(
        { error: 'Trop de tentatives. Merci de réessayer dans quelques minutes.' },
        { status: 429, headers: { 'Retry-After': String(rateLimit.retryAfter) } },
      );
    }
  } catch (error) {
    console.error('Rate limiting partagé indisponible', error);
    return Response.json({ error: 'Le formulaire est momentanément indisponible' }, { status: 503 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;
  const from = process.env.CONTACT_FROM ?? 'DevStream Solutions <onboarding@resend.dev>';
  if (!apiKey || !to) {
    return Response.json({ error: 'Le formulaire est momentanément indisponible' }, { status: 503 });
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Nouveau projet (${projectType}) : ${name}`,
        text: [`Nom : ${name}`, `E-mail : ${email}`, `Entreprise : ${company || '-'}`, `Type de projet : ${projectType}`, '', message].join('\n'),
      }),
    });

    if (!response.ok) {
      console.error('Resend a refusé l’envoi', response.status);
      return Response.json({ error: 'L’envoi a échoué, merci de réessayer dans quelques minutes' }, { status: 502 });
    }
  } catch (error) {
    console.error('Erreur réseau Resend', error);
    return Response.json({ error: 'Le service d’envoi est momentanément indisponible' }, { status: 502 });
  }

  return Response.json({ ok: true });
}
