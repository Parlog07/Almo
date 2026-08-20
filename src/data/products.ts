export type Product = {
  slug: string
  name: string
  category: 'countertop' | 'portable' | 'wireless' | 'smart' | 'virtual'
  color: string
  summary: { fr: string; en: string }
  features: { fr: string[]; en: string[] }
  specs: { label: { fr: string; en: string }; value: { fr: string; en: string } }[]
}

export const products: Product[] = [
  {
    slug: 'pax-a920', name: 'PAX A920', category: 'portable', color: '#66f0c2',
    summary: { fr: 'Une expérience de paiement mobile et intuitive, pensée pour servir partout dans votre commerce.', en: 'An intuitive mobile payment experience designed to serve customers anywhere in your business.' },
    features: { fr: ['Format mobile', 'Écran tactile', 'Imprimante intégrée'], en: ['Mobile format', 'Touch display', 'Integrated printer'] },
    specs: [
      { label: { fr: 'Connectivité', en: 'Connectivity' }, value: { fr: 'Wi-Fi et cellulaire — à confirmer', en: 'Wi-Fi and cellular — to be confirmed' } },
      { label: { fr: 'Idéal pour', en: 'Best for' }, value: { fr: 'Service à table et mobilité', en: 'Pay-at-table and mobility' } },
      { label: { fr: 'Paiements', en: 'Payments' }, value: { fr: 'Puce, NIP et sans contact — à confirmer', en: 'Chip, PIN and contactless — to be confirmed' } },
    ],
  },
  {
    slug: 'poynt-smart', name: 'Poynt Smart', category: 'smart', color: '#4f78ff',
    summary: { fr: 'Un point de vente moderne qui réunit paiements et outils d’affaires dans une interface claire.', en: 'A modern point of sale bringing payments and business tools into one clear interface.' },
    features: { fr: ['Interface double écran', 'Outils de gestion', 'Reçus flexibles'], en: ['Dual-screen interface', 'Management tools', 'Flexible receipts'] },
    specs: [
      { label: { fr: 'Format', en: 'Format' }, value: { fr: 'Terminal intelligent', en: 'Smart terminal' } },
      { label: { fr: 'Idéal pour', en: 'Best for' }, value: { fr: 'Comptoir et commerce de détail', en: 'Countertop and retail' } },
      { label: { fr: 'Fonctions', en: 'Functions' }, value: { fr: 'Paiement et gestion — selon configuration', en: 'Payment and management — configuration dependent' } },
    ],
  },
  {
    slug: 'ingenico-desk-5000', name: 'Ingenico Desk/5000', category: 'countertop', color: '#ffbe6b',
    summary: { fr: 'Un terminal de comptoir simple et fiable pour garder les files en mouvement.', en: 'A straightforward countertop terminal built to keep lines moving.' },
    features: { fr: ['Format comptoir', 'Écran couleur', 'Imprimante intégrée'], en: ['Countertop format', 'Colour display', 'Integrated printer'] },
    specs: [
      { label: { fr: 'Connectivité', en: 'Connectivity' }, value: { fr: 'Ethernet — à confirmer', en: 'Ethernet — to be confirmed' } },
      { label: { fr: 'Idéal pour', en: 'Best for' }, value: { fr: 'Caisses fixes', en: 'Fixed checkout' } },
      { label: { fr: 'Paiements', en: 'Payments' }, value: { fr: 'Modes acceptés à confirmer', en: 'Accepted methods to be confirmed' } },
    ],
  },
  {
    slug: 'terminal-virtuel', name: 'Terminal virtuel', category: 'virtual', color: '#ad8cff',
    summary: { fr: 'Acceptez des paiements à distance depuis un navigateur, sans terminal physique.', en: 'Accept remote payments from a browser, without a physical terminal.' },
    features: { fr: ['Accès Web', 'Paiements à distance', 'Suivi centralisé'], en: ['Web access', 'Remote payments', 'Centralized tracking'] },
    specs: [
      { label: { fr: 'Accès', en: 'Access' }, value: { fr: 'Navigateur sécurisé', en: 'Secure browser' } },
      { label: { fr: 'Idéal pour', en: 'Best for' }, value: { fr: 'Téléphone et facturation', en: 'Phone orders and invoicing' } },
      { label: { fr: 'Compatibilité', en: 'Compatibility' }, value: { fr: 'À valider selon la solution', en: 'To be validated by solution' } },
    ],
  },
]
