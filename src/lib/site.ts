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

export const legal = [
  { href: '/mentions-legales', label: 'Mentions légales' },
  { href: '/confidentialite', label: 'Confidentialité et RGPD' },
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
  { title: 'Cadrage', text: 'Nous définissons ensemble vos objectifs, votre public, vos éléments de langage et les messages à exclure.' },
  { title: 'Formation', text: 'L’équipe étudie votre cause ou votre offre, puis s’exerce en mises en situation avant toute intervention.' },
  { title: 'Terrain', text: 'Chaque journée commence par un briefing et se termine par un débriefing. Chaque recruteur est écouté régulièrement.' },
  { title: 'Reporting', text: 'Chaque lundi, vous recevez les résultats détaillés par recruteur et les ajustements proposés.' },
];

export const report = [
  { title: 'Zones et volumes', text: 'Les communes et les rues travaillées, le nombre de dossiers saisis.' },
  { title: 'Qualité par recruteur', text: 'Les écoutes notées et les écarts constatés, personne par personne.' },
  { title: 'Actions engagées', text: 'Les accompagnements en cours et les ajustements proposés pour la semaine.' },
];

export const complaints = [
  { when: 'Dès le signalement', title: 'Réception', text: 'Un interlocuteur unique reçoit la remarque.' },
  { when: 'Sous 12 h', title: 'Vérification', text: 'Nous contrôlons les faits : le lieu, l’heure, le dossier.' },
  { when: 'Sous 24 h', title: 'Entretien', text: 'Nous recevons le recruteur concerné.' },
  { when: 'Sous 48 h', title: 'Compte rendu', text: 'Vous recevez une réponse écrite et les mesures prises.' },
];

export const day = [
  { time: '13 h 30', title: 'Briefing', text: 'Secteur du jour, messages clés et points de vigilance.' },
  { time: '14 h', title: 'Début de mission', text: 'Arrivée sur le secteur et premiers échanges avec les habitants.' },
  { time: '17 h', title: 'Pause d’équipe', text: 'Point intermédiaire avec l’encadrant.' },
  { time: '18 h', title: 'Reprise', text: 'Les habitants sont plus disponibles en début de soirée.' },
  { time: '20 h', title: 'Débriefing', text: 'Relecture des dossiers et remontée des questions.' },
];

export const greetings = [
  { hello: 'Moien', lang: 'Luxembourgeois', code: 'lb' },
  { hello: 'Bonjour', lang: 'Français', code: 'fr' },
  { hello: 'Guten Tag', lang: 'Allemand', code: 'de' },
  { hello: 'Olá', lang: 'Portugais', code: 'pt' },
  { hello: 'Hello', lang: 'Anglais', code: 'en' },
];

export const zones = [
  { id: 'lu', name: 'Luxembourg', state: 'Terrain principal', text: 'Nos équipes y travaillent en français, allemand, luxembourgeois, anglais et portugais.' },
  { id: 'prov', name: 'Province de Luxembourg', state: 'Zone de déploiement', text: 'Arlon, Bastogne et les communes frontalières, dont de nombreux habitants travaillent au Grand-Duché.' },
  { id: 'de', name: 'Communauté germanophone', state: 'Zone de déploiement', text: 'Eupen, Saint-Vith et leurs communes, en allemand et en français.' },
  { id: 'wal', name: 'Reste de la Wallonie', state: 'Zone de déploiement', text: 'Namur, Liège, Mons et leurs régions, en français.' },
] as const;
