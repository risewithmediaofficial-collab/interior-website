export const SITE_INFO = {
  brand: 'Thenral',
  fullBrand: 'Thenral uPVC Doors and Windows',
  proprietor: 'N. Surendiran',
  tagline: 'Mfg. of All types of uPVC Doors & Windows.',
  phoneDisplay: '+91 95664 18541',
  phoneHref: 'tel:+919566418541',
  whatsappHref:
    'https://wa.me/919566418541?text=Hello%20Thenral%20uPVC%2C%20I%20would%20like%20to%20enquire%20about%20uPVC%20doors%2C%20windows%2C%20or%20interiors.',
  emailDisplay: 'thenralupvc@gmail.com',
  websiteDisplay: 'www.thenralupvc.com',
  address:
    'No. 2/634 A, Kurubarapalli, Nedusalai Road, Krishnagiri (Dt), Tamil Nadu - 635 115.',
  locations: ['Krishnagiri', 'Hosur', 'Dharmapuri'],
  region: 'Tamil Nadu',
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  {
    label: 'Services',
    to: '/interior-design',
    children: [
      { label: 'uPVC Windows', to: '/pvc-windows' },
      { label: 'uPVC Doors', to: '/pvc-doors' },
      { label: 'Interiors & Partitions', to: '/interior-design' },
      { label: 'Modular Kitchens', to: '/modular-kitchen' },
    ],
  },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
]

export const FOOTER_SERVICES = [
  { label: 'Interior Design', to: '/interior-design' },
  { label: 'uPVC Doors', to: '/pvc-doors' },
  { label: 'uPVC Windows', to: '/pvc-windows' },
  { label: 'Modular Kitchens', to: '/modular-kitchen' },
]

export const STUDIO_STATS = [
  { value: '3+', label: 'Years in Craft' },
  { value: '150+', label: 'Projects Completed' },
  { value: '100%', label: 'Custom-Fit Profiles' },
  { value: '3', label: 'Districts Served' },
]

export const WHY_CHOOSE_US = [
  {
    title: 'Weatherproof Seal',
    description: 'Built for monsoon rain and dust.',
  },
  {
    title: 'Acoustic Silence',
    description: 'Calms outside street noise.',
  },
  {
    title: 'Termite-Free Life',
    description: 'Zero warping, zero rust.',
  },
  {
    title: 'Cooler Interiors',
    description: 'Blocks harsh summer heat.',
  },
  {
    title: 'Multi-Point Lock',
    description: 'Reinforced steel security.',
  },
  {
    title: 'Zero Repainting',
    description: 'UV-stable, easy to wipe clean.',
  },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Measure',
    description: 'Precision on-site inspection.',
  },
  {
    step: '02',
    title: 'Craft',
    description: 'Custom profile & finish selection.',
  },
  {
    step: '03',
    title: 'Fit',
    description: 'Clean, sealed installation.',
  },
  {
    step: '04',
    title: 'Handover',
    description: 'Ready-to-live quality check.',
  },
]

export const UPVC_SPECS = [
  {
    id: 'profile',
    code: '01',
    title: 'Multi-Chamber Profile',
    metric: '60mm – 80mm',
    detail: 'Lead-free virgin uPVC chambers for thermal & sound insulation.',
  },
  {
    id: 'steel',
    code: '02',
    title: 'GI Steel Core',
    metric: '1.5mm – 2.0mm',
    detail: 'Galvanized steel reinforcement inside every frame for structural rigidity.',
  },
  {
    id: 'glass',
    code: '03',
    title: 'Acoustic Glazing',
    metric: '5mm – 24mm DGU',
    detail: 'Single, toughened, or double-glazed units that cut street noise & heat.',
  },
  {
    id: 'seal',
    code: '04',
    title: 'EPDM Double Seal',
    metric: 'Monsoon Tight',
    detail: 'Weather-resistant EPDM gaskets prevent water leaks, dust, and drafts.',
  },
  {
    id: 'lock',
    code: '05',
    title: 'Multi-Point Locking',
    metric: 'SS 304 Grade',
    detail: 'Corrosion-free stainless steel rollers, hinges, and espag locks.',
  },
]

export const REPAIR_SERVICES = [
  {
    title: 'Roller & Hinge Alignment',
    detail: 'Smooth sliding tracks, casement stays, and sag correction.',
  },
  {
    title: 'Glass & Mesh Renewal',
    detail: 'Cracked pane replacement and pleated mosquito mesh fitting.',
  },
  {
    title: 'EPDM Seal & Gasket Fix',
    detail: 'Stop monsoon water seepage, dust gaps, and whistling drafts.',
  },
  {
    title: 'Lock & Handle Servicing',
    detail: 'Multi-point espag locks, cylinders, and heavy-duty handles.',
  },
]
