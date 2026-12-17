export const config = { runtime: 'edge' };

const emailPattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
const projectTypes = ['Site web', 'Plateforme SaaS', 'Application web', 'Refonte d’un site existant', 'Autre'];
const limits = { name: 100, email: 200, company: 150, projectType: 60, message: 5000 };

type Payload = Partial<Record<keyof typeof limits | 'website', unknown>> & { elapsedMs?: unknown };

function clean(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

export default async function handler(request: Request) {
  if (request.method !== 'POST') {
    return Response.json({ error: 'Méthode non autorisée' }, { status: 405 });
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
    body = JSON.parse(raw) as Payload;
  } catch {
    return Response.json({ error: 'Requête invalide' }, { status: 400 });
  }

  // Champ piège et délai minimal : les robots sont ignorés sans révéler le filtre.
  if (body.website || (typeof body.elapsedMs === 'number' && body.elapsedMs < 2500)) {
    return Response.json({ ok: true });
  }
  if (typeof body.elapsedMs !== 'number' || body.elapsedMs > 30 * 60 * 1000) {
    return Response.json({ error: 'Merci de recharger le formulaire avant de l’envoyer' }, { status: 400 });
  }

  const name = clean(body.name, limits.name).replace(/[\\r\\n]+/g, ' ');
  const email = clean(body.email, limits.email);
  const company = clean(body.company, limits.company);
  const projectType = clean(body.projectType, limits.projectType);
  const message = clean(body.message, limits.message);

  if (!name || !emailPattern.test(email) || message.length < 10 || !projectTypes.includes(projectType)) {
    return Response.json({ error: 'Merci de vérifier les informations saisies' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;
  const from = process.env.CONTACT_FROM ?? 'DevStream Solutions <onboarding@resend.dev>';
  if (!apiKey || !to) {
    return Response.json({ error: 'Le formulaire est momentanément indisponible' }, { status: 503 });
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Nouveau projet (${projectType}) : ${name}`,
      text: [`Nom : ${name}`, `E-mail : ${email}`, `Entreprise : ${company || '-'}`, `Type de projet : ${projectType}`, '', message].join('\\n'),
    }),
  });

  if (!response.ok) {
    console.error('Resend a refusé l’envoi', response.status, await response.text());
    return Response.json({ error: 'L’envoi a échoué, merci de réessayer dans quelques minutes' }, { status: 502 });
  }

  return Response.json({ ok: true });
}
