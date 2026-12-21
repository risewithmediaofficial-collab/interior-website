import serviceInterior from '../assets/images/service-interior.webp'
import servicePvcDoor from '../assets/images/service-pvc-door.webp'
import servicePvcWindow from '../assets/images/service-pvc-window.webp'
import serviceKitchen from '../assets/images/service-kitchen.webp'
import serviceWardrobe from '../assets/images/service-wardrobe.webp'

export const SERVICES = [
  {
    id: 'interior-design',
    title: 'Interior Design',
    shortDesc: 'Calm, functional residential spaces with timeless materials.',
    image: serviceInterior,
    width: 1152,
    height: 864,
    alt: 'Minimal luxury living and dining interior in warm beige and oak',
    to: '/interior-design',
  },
  {
    id: 'pvc-doors',
    title: 'PVC Doors',
    shortDesc: 'Termite-proof, weather-resistant architectural PVC doors.',
    image: servicePvcDoor,
    width: 1000,
    height: 1000,
    alt: 'White uPVC interior and bathroom door with frosted glass and louvered panel',
    to: '/pvc-doors',
  },
  {
    id: 'pvc-windows',
    title: 'PVC Windows',
    shortDesc: 'Acoustic and thermal uPVC windows for quiet, bright homes.',
    image: servicePvcWindow,
    width: 500,
    height: 500,
    alt: 'White uPVC awning casement window with multi-point stay on beige exterior wall',
    to: '/pvc-windows',
  },
  {
    id: 'modular-kitchens',
    title: 'Modular Kitchens',
    shortDesc: 'Handleless layouts engineered for effortless daily cooking.',
    image: serviceKitchen,
    width: 1152,
    height: 864,
    alt: 'Minimalist modular kitchen with matte beige and sage green cabinetry',
    to: '/modular-kitchen',
  },
  {
    id: 'wardrobes',
    title: 'Wardrobes',
    shortDesc: 'Floor-to-ceiling storage with clean lines and soft-close hardware.',
    image: serviceWardrobe,
    width: 1152,
    height: 864,
    alt: 'Bespoke floor-to-ceiling minimalist wardrobe in matte taupe and oak',
    to: '/interior-design',
  },
]

export const UPVC_WINDOW_TYPES = [
  {
    id: 'casement',
    title: 'Casement',
    tag: 'Maximum Airflow',
    shortDesc: 'Side-hung outward sash with airtight double EPDM sealing.',
  },
  {
    id: 'sliding',
    title: 'Sliding Window',
    tag: '2-Track & 3-Track',
    shortDesc: 'Space-saving horizontal glide with optional mosquito mesh track.',
  },
  {
    id: 'bottom-hung',
    title: 'Bottom Hung',
    tag: 'Inward Tilt',
    shortDesc: 'Bottom-hinged sash tilting inward for safe, draft-free ventilation.',
  },
  {
    id: 'awning',
    title: 'Awning / Top Hung',
    tag: 'Monsoon Safe',
    shortDesc: 'Outward bottom-opening sash that blocks rain while staying open.',
  },
  {
    id: 'tilt-turn',
    title: 'Tilt and Turn',
    tag: 'Dual Action',
    shortDesc: 'Inward tilt for safe airflow and full 90° turn for easy cleaning.',
  },
  {
    id: 'fixed',
    title: 'Fixed Window',
    tag: 'Wide Views',
    shortDesc: 'Slim non-opening frames built for daylight and panoramic views.',
  },
  {
    id: 'garden',
    title: 'Garden Window',
    tag: 'Projecting Bay',
    shortDesc: 'Three-dimensional projecting glass box for plants and extra light.',
  },
  {
    id: 'centre-hinge',
    title: 'Centre Hinge',
    tag: 'Pivot Frame',
    shortDesc: 'Balanced horizontal or vertical pivot for effortless 180° rotation.',
  },
]

export const WINDOW_SERVICE_PILLARS = [
  {
    id: 'types',
    label: 'Window Types',
    headline: '8 Architectural Window Systems',
    detail: 'Custom-fabricated from virgin, lead-free uPVC with galvanized steel cores.',
  },
  {
    id: 'installation',
    label: 'Installation',
    headline: 'Laser-Measured, Monsoon-Sealed Fit',
    detail: 'Zero-gap foam insulation, silicone weatherproofing, and clean site handover.',
  },
  {
    id: 'services',
    label: 'Service & Repair',
    headline: 'All-Brand uPVC Care & Alignment',
    detail: 'Roller, hinge, gasket, and multi-point lock servicing across Krishnagiri & Hosur.',
  },
  {
    id: 'replacement',
    label: 'Replacement',
    headline: 'Upgrade Old Wood or Steel Frames',
    detail: 'Fast, low-mess retrofitting without disturbing existing wall plaster or paint.',
  },
]

export const STYLE_EXPLORER_TABS = [
  {
    id: 'windows',
    label: 'Window Styles',
    image: servicePvcWindow,
    imageAlt: 'Thenral uPVC awning and casement window style',
    left: [
      { id: 'casement', title: 'Casement', desc: 'Airtight side-hung frames for full ventilation.' },
      { id: 'sliding', title: 'Sliding Window', desc: 'Smooth multi-track glide with mosquito mesh.' },
    ],
    right: [
      { id: 'tilt-turn', title: 'Tilt and Turn', desc: 'Dual-action inward tilt & full opening.' },
      { id: 'awning', title: 'Awning / Top Hung', desc: 'Monsoon-safe ventilation that blocks rain.' },
    ],
  },
  {
    id: 'doors',
    label: 'Door Styles',
    image: servicePvcDoor,
    imageAlt: 'Thenral uPVC door with frosted glass and louvered panel',
    left: [
      { id: 'sliding-door', title: 'Sliding Doors', desc: 'Wide balcony & terrace doors with heavy rollers.' },
      { id: 'french-door', title: 'French Doors', desc: 'Double-sash elegance with multi-point locks.' },
    ],
    right: [
      { id: 'bifold-door', title: 'Slide & Fold', desc: 'Full-width folding panels for open living.' },
      { id: 'bath-door', title: 'Bathroom Doors', desc: '100% waterproof frosted & louvered uPVC.' },
    ],
  },
  {
    id: 'walls',
    label: 'Wall & Partition Styles',
    image: serviceInterior,
    imageAlt: 'Thenral uPVC office and home partition systems',
    left: [
      { id: 'fixed', title: 'Office Cabin', desc: 'Acoustic uPVC & glass cabins for quiet workspaces.' },
      { id: 'sliding-door', title: 'Home Partition', desc: 'Sleek room dividers that preserve natural light.' },
    ],
    right: [
      { id: 'fixed', title: 'Industry Cabin', desc: 'Dust-proof, durable enclosures for factory floors.' },
      { id: 'casement', title: 'Hospital Cabin', desc: 'Hygienic, easy-wipe sterile room partitions.' },
    ],
  },
]

export const UPVC_DOOR_TYPES = [
  {
    id: 'sliding-door',
    title: 'Sliding Doors',
    tag: 'Patio & Balcony',
    shortDesc: 'Heavy-duty smooth rollers for wide balcony and terrace openings.',
  },
  {
    id: 'french-door',
    title: 'French Doors',
    tag: 'Double Sash',
    shortDesc: 'Classic twin-panel architectural doors with multi-point locks.',
  },
  {
    id: 'bifold-door',
    title: 'Slide & Fold Doors',
    tag: 'Full Opening',
    shortDesc: 'Accordion folding panels that merge indoor rooms with gardens.',
  },
  {
    id: 'lift-slide-door',
    title: 'Lift & Slide Doors',
    tag: 'Wide Span',
    shortDesc: 'Effortless lift-seal track built for oversized luxury glass walls.',
  },
  {
    id: 'casement-door',
    title: 'Casement Doors',
    tag: 'Airtight Hinged',
    shortDesc: 'Single-leaf outward or inward hinged door with double EPDM seal.',
  },
  {
    id: 'bath-door',
    title: 'Bathroom & Utility',
    tag: '100% Waterproof',
    shortDesc: 'Termite-proof frosted glass & louvered uPVC doors for wet zones.',
  },
  {
    id: 'entry-door',
    title: 'Main & Entry Doors',
    tag: 'Steel Reinforced',
    shortDesc: 'High-security GI steel-core uPVC doors with SS 304 locking.',
  },
  {
    id: 'mesh-door',
    title: 'Pleated Mesh Doors',
    tag: 'Insect Shield',
    shortDesc: 'Retractable pleated mosquito mesh integrated with main or balcony doors.',
  },
]

export const DOOR_SERVICE_PILLARS = [
  {
    id: 'types',
    label: 'Door Types',
    headline: '8 Architectural uPVC Door Systems',
    detail: 'Steel-reinforced, termite-proof doors engineered for homes and commercial spaces.',
  },
  {
    id: 'installation',
    label: 'Installation',
    headline: 'Precision Fitting & Threshold Sealing',
    detail: 'Laser-leveled frames with heavy-duty rollers, hinges, and weatherproof seals.',
  },
  {
    id: 'services',
    label: 'Service & Repair',
    headline: 'Door Alignment, Lock & Roller Care',
    detail: 'Smooth track restoration, multi-point lock repair, and handle replacement.',
  },
  {
    id: 'replacement',
    label: 'Replacement',
    headline: 'Upgrade Swollen Wood or Rusted Doors',
    detail: 'Clean retrofitting into existing openings with zero wall damage.',
  },
]
