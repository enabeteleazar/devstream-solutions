# DevStream Solutions

Site vitrine de DevStream Solutions, studio de développement de sites web, plateformes SaaS et applications web.

En ligne : https://devstream-solutions.vercel.app (domaine `devstream-solutions.fr` prévu)

## Stack

React 19, TypeScript, Vite, Tailwind CSS, Lucide (icônes), Vitest. Hébergement Vercel avec une fonction Edge pour le formulaire de contact.

## Modifier le contenu

Tous les textes (services, projets, méthode, FAQ, e-mail de contact) sont dans `src/content.ts`.
Les mentions légales sont dans `src/pages/Legal.tsx` : complétez les champs [à compléter].

## Commandes

Le projet utilise [pnpm](https://pnpm.io) (version fixée dans `package.json`, activable avec `corepack enable`).

```bash
pnpm install     # installer les dépendances
pnpm dev         # serveur de développement
pnpm lint        # vérification du code
pnpm test        # tests
pnpm build       # build de production dans dist/
```

## Formulaire de contact

La fonction Edge `api/contact.ts` envoie les messages via [Resend](https://resend.com) et applique une limite partagée via [Upstash Redis](https://upstash.com/). La limite est de 5 demandes par adresse IP sur une fenêtre de 10 minutes. Le compteur est atomique et partagé entre les instances Vercel.

Variables à définir dans Vercel (Settings → Environment Variables) :

| Variable | Rôle |
| --- | --- |
| `RESEND_API_KEY` | Clé API Resend |
| `CONTACT_EMAIL` | Adresse qui reçoit les messages |
| `CONTACT_FROM` | Expéditeur sur un domaine vérifié dans Resend (facultatif) |
| `UPSTASH_REDIS_REST_URL` | URL REST de la base Upstash Redis |
| `UPSTASH_REDIS_REST_TOKEN` | Token REST de la base Upstash Redis |

**Important :** le formulaire renvoie une erreur 503 tant que les deux variables Upstash ne sont pas configurées. Le rate limiting échoue volontairement en mode fermé : aucune limitation locale, contournable entre instances, n'est utilisée en secours.

Sans domaine vérifié, Resend n'envoie qu'à l'adresse du compte Resend : `CONTACT_EMAIL` doit alors être cette adresse.
