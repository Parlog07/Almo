export type Lang = 'fr' | 'en'

export const copy = {
  fr: {
    nav: { home: 'Accueil', solutions: 'Solutions', terminals: 'Terminaux', industries: 'Industries', about: 'À propos', contact: 'Contact', quote: 'Obtenir une soumission' },
    hero: { eyebrow: 'Solutions de paiement • Canada', titleA: 'Chaque paiement.', titleB: 'Un élan pour votre entreprise.', body: 'En magasin, à table ou en ligne, AlmoTrust vous aide à bâtir une expérience de paiement fluide, adaptée à votre façon de travailler.', primary: 'Trouver ma solution', secondary: 'Parler à un expert' },
    common: { discover: 'Découvrir', details: 'Voir les détails', quote: 'Obtenir une soumission', learn: 'En savoir plus', back: 'Retour', next: 'Continuer', submit: 'Envoyer ma demande' },
  },
  en: {
    nav: { home: 'Home', solutions: 'Solutions', terminals: 'Terminals', industries: 'Industries', about: 'About', contact: 'Contact', quote: 'Get a quote' },
    hero: { eyebrow: 'Payment solutions • Canada', titleA: 'Every payment.', titleB: 'Momentum for your business.', body: 'In store, tableside or online, AlmoTrust helps you create a smooth payment experience tailored to how you work.', primary: 'Find my solution', secondary: 'Talk to an expert' },
    common: { discover: 'Discover', details: 'View details', quote: 'Get a quote', learn: 'Learn more', back: 'Back', next: 'Continue', submit: 'Send my request' },
  },
} as const
