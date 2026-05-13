export const TEMPLATES = [
  { id: 'laser',     icon: '⚡', name: 'Laser épilation',  sub: 'IPL / Diode' },
  { id: 'injection', icon: '💉', name: 'Injections',       sub: 'Botox / Acide hyaluronique' },
  { id: 'cryo',      icon: '❄️', name: 'Cryolipolyse',     sub: 'Réduction de masse graisseuse' },
  { id: 'emsculpt',  icon: '⚡', name: 'Emsculpt',         sub: 'Remodelage musculaire' },
  { id: 'peeling',   icon: '✨', name: 'Peeling chimique',  sub: 'AHA / BHA' },
]

export const INITIAL_TEAM = [
  { id: 1, initials: 'SB', name: 'Sophie Bernard',  role: 'Esthéticienne senior', forms: 34, color: '#7c3aed' },
  { id: 2, initials: 'CL', name: 'Camille Laurent', role: 'Praticienne laser',    forms: 21, color: '#0ea5e9' },
  { id: 3, initials: 'AV', name: 'Amandine Vidal',  role: 'Injectrice',           forms: 18, color: '#ec4899' },
]

export const INITIAL_CLIENTS = [
  { id: 1, name: 'Marie Dupont',  email: 'marie.dupont@gmail.com', praticien: 'Sophie Bernard',  template: 'Laser épilation', date: '08/05/2025', status: 'Signé'     },
  { id: 2, name: 'Léa Martin',   email: 'lea.martin@gmail.com',   praticien: 'Camille Laurent', template: 'Cryolipolyse',    date: '07/05/2025', status: 'En attente' },
  { id: 3, name: 'Julie Renard', email: 'julie.renard@gmail.com', praticien: 'Amandine Vidal',  template: 'Injections',      date: '06/05/2025', status: 'Signé'     },
  { id: 4, name: 'Clara Simon',  email: 'clara.simon@gmail.com',  praticien: 'Sophie Bernard',  template: 'Emsculpt',        date: '05/05/2025', status: 'Expiré'    },
  { id: 5, name: 'Emma Blanc',   email: 'emma.blanc@gmail.com',   praticien: 'Camille Laurent', template: 'Laser épilation', date: '03/05/2025', status: 'Signé'     },
]

export const NAV_ITEMS = [
  { id: 'dashboard',   icon: '▦', label: 'Dashboard',          section: 'Principal' },
  { id: 'clients',     icon: '👥', label: 'Clients',            section: 'Principal' },
  { id: 'formulaires', icon: '📄', label: 'Formulaires',        section: 'Principal' },
  { id: 'nouveau',     icon: '＋', label: 'Nouveau formulaire', section: 'Principal' },
  { id: 'equipe',      icon: '💆', label: 'Mon équipe',         section: 'Salon'     },
  { id: 'parametres',  icon: '⚙',  label: 'Paramètres',        section: 'Salon'     },
]

export const PAGE_TITLES = {
  dashboard:   'Dashboard',
  clients:     'Clients',
  formulaires: 'Formulaires',
  nouveau:     'Nouveau formulaire',
  equipe:      'Mon équipe',
  parametres:  'Paramètres',
}

export const DEMO_CREDENTIALS = {
  email:    'demo@skinform.fr',
  password: 'demo1234',
}

export const MEMBER_COLORS = ['#7c3aed', '#0ea5e9', '#ec4899', '#f59e0b', '#10b981', '#f43f5e']
