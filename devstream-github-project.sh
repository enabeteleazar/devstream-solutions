#!/usr/bin/env bash
# Crée le GitHub Project « Corrections du site » avec une issue par tâche.
# Prérequis : gh installé et connecté avec le droit project
#   gh auth refresh -s project
set -euo pipefail

REPO="enabeteleazar/devstream-solutions"
OWNER="enabeteleazar"
TITLE="Corrections du site"

# Étiquettes de priorité
gh label create "priorité: urgent"     --repo "$REPO" --color B60205 --force
gh label create "priorité: important"  --repo "$REPO" --color FBCA04 --force
gh label create "priorité: amélioration" --repo "$REPO" --color 0E8A16 --force

# Projet
NUM=$(gh project create --owner "$OWNER" --title "$TITLE" --format json --jq '.number')
gh project link "$NUM" --owner "$OWNER" --repo "$REPO"
echo "Projet créé : n°$NUM"

add() { # $1 = priorité, $2 = titre, $3 = description
  url=$(gh issue create --repo "$REPO" --title "$2" --body "$3" --label "priorité: $1")
  gh project item-add "$NUM" --owner "$OWNER" --url "$url" >/dev/null
  echo "✓ $2"
}

# Urgent
add urgent "Réparer ou retirer les liens cassés du portfolio" "Pâtisserie Orane et Lowly.eu renvoient DEPLOYMENT_NOT_FOUND, neronHUB renvoie 404 sur GitHub. Redéployer ou retirer le champ url dans src/content.ts."
add urgent "Compléter les mentions légales" "Forme juridique, SIRET et adresse affichent « [à compléter] » (src/pages/Legal.tsx). Obligation LCEN."

# Important
add important "Acheter un nom de domaine et créer un e-mail pro" "Remplacer *.vercel.app et l'adresse @outlook.com."
add important "Envoyer les mails du formulaire depuis le domaine" "Vérifier le domaine dans Resend et définir CONTACT_FROM au lieu de onboarding@resend.dev."
add important "Ajouter une capture d'écran par projet" "La section Projets ne contient que du texte."
add important "Ajouter une image de partage og:image" "Image 1200×630 + twitter:card summary_large_image, pour les aperçus LinkedIn / WhatsApp."
add important "Créer une vraie page 404" "Les URL inexistantes renvoient la page d'accueil avec un code 200 (soft 404)."
add important "Héberger les polices sur le site" "Remplacer Google Fonts (Geist, Instrument Serif) par des fichiers locaux : RGPD et performance."

# Améliorations
add amélioration "Corriger la balise canonique des mentions légales" "La canonique pointe vers l'accueil (écrite en dur dans index.html)."
add amélioration "Ajouter lastmod dans le sitemap" "public/sitemap.xml"
add amélioration "Agrandir les liens du pied de page" "19 px de haut, minimum recommandé 24 px (WCAG 2.5.8)."
add amélioration "Ajouter un en-tête Content-Security-Policy" "À ajouter dans vercel.json."
add amélioration "Limiter les envois du formulaire de contact" "Limite par IP sur api/contact.ts (Vercel KV ou Upstash)."
add amélioration "Harmoniser « je » / « nous » et ajouter une section À propos" "Avec photo, pour renforcer la confiance."
add amélioration "Ajouter des témoignages et un ordre de prix" "Ex. « à partir de … »."
add amélioration "Remplir l'espace vide du haut de page sur ordinateur" "Le côté droit du hero est vide en 1440 px."

echo "Terminé : https://github.com/users/$OWNER/projects/$NUM"
