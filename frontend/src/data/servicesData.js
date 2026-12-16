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
