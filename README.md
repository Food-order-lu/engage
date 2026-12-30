# Site engage-marketing.lu

Next.js, déployé sur Vercel.

```bash
npm install
npm run dev
```

## Formulaires

Contact et Carrières envoient leurs messages à `/api/contact/`, qui les transmet par e-mail avec [Resend](https://resend.com). Variables à définir dans Vercel :

- `RESEND_API_KEY` : clé API Resend
- `CONTACT_FROM` : expéditeur sur un domaine vérifié dans Resend, par exemple `Site Engage <site@engage-marketing.lu>`

Sans elles, le formulaire affiche une erreur et l'adresse e-mail de contact.

## À ne pas déplacer

Les images `engage-logo-signature.png` et `engage-icon-*.png` de `public/` sont chargées par les signatures e-mail déjà envoyées.
