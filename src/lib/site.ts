export const site = {
  url: 'https://engage-marketing.lu',
  email: 'operations@engage-marketing.lu',
  phone: '+352 661 555 228',
  phoneHref: 'tel:+352661555228',
  street: '7, rue Jean-Pierre Sauvage',
  city: 'L-2514 Kirchberg, Luxembourg',
  linkedin: 'https://www.linkedin.com/company/engage-face-to-face-marketing',
};

export const nav = [
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'À propos' },
  { href: '/careers', label: 'Carrières' },
  { href: '/contact', label: 'Contact' },
];

export const audiences = [
  {
    title: 'Associations et ONG',
    text: 'Nous recrutons des donateurs réguliers, qui donnent parce qu’ils ont compris votre cause.',
    offers: ['Recrutement de donateurs mensuels en porte-à-porte, sur des événements ou en rue', 'Campagnes de sensibilisation', 'Discours construit avec vos mots, vos valeurs et vos limites'],
  },
  {
    title: 'Entreprises',
    text: 'Nous présentons vos offres aux particuliers et aux commerces, quand elles s’expliquent mieux de vive voix.',
    offers: ['Prospection terrain auprès des particuliers', 'Visites de commerçants et de PME', 'Animation de votre stand sur les salons et événements'],
  },
  {
    title: 'Institutions',
    text: 'Nous informons les habitants sur vos initiatives, chez eux et dans leur langue.',
    offers: ['Campagnes d’information citoyenne', 'Collecte de signatures et pétitions', 'Sensibilisation à des thèmes de société'],
  },
];

export const steps = [
  { title: 'Échange', text: 'Nous parlons de vos objectifs, de votre public et de ce qu’il ne faut jamais dire.' },
  { title: 'Préparation', text: 'L’équipe apprend votre cause ou votre offre et s’entraîne avant la première porte.' },
  { title: 'Terrain', text: 'La campagne démarre avec un briefing et un débrief chaque jour.' },
  { title: 'Résultats', text: 'Vous recevez les chiffres de la campagne et nous ajustons avec vous.' },
];

export const complaints = [
  { title: 'Réception', text: 'Un interlocuteur unique reçoit la remarque.' },
  { title: 'Vérification', text: 'Nous contrôlons les faits : le lieu, l’heure, le dossier.' },
  { title: 'Entretien', text: 'Nous parlons avec le recruteur concerné.' },
  { title: 'Compte rendu', text: 'Vous recevez une réponse écrite sous 24 à 48 heures.' },
];

/** `at` = position sur la journée 13 h 30 → 20 h, en %. */
export const day = [
  { at: 0, time: '13 h 30', title: 'Briefing', text: 'Le secteur du jour, les messages clés, les points d’attention.' },
  { at: 7.7, time: '14 h', title: 'Premières portes', text: 'Arrivée sur la zone. La première est la plus dure, puis le rythme vient.' },
  { at: 53.8, time: '17 h', title: 'Pause ensemble', text: 'On partage ce qui a marché et ce qui n’a pas marché.' },
  { at: 69.2, time: '18 h', title: 'Reprise', text: 'Les gens rentrent du travail et prennent le temps d’échanger.' },
  { at: 100, time: '20 h', title: 'Débrief', text: 'Chaque dossier est relu, chaque question est remontée.' },
];

export const greetings = [
  { hello: 'Moien', lang: 'Luxembourgeois', code: 'lb' },
  { hello: 'Bonjour', lang: 'Français', code: 'fr' },
  { hello: 'Guten Tag', lang: 'Allemand', code: 'de' },
  { hello: 'Olá', lang: 'Portugais', code: 'pt' },
  { hello: 'Hello', lang: 'Anglais', code: 'en' },
];
