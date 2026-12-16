import heroInterior from '../assets/images/hero-interior.webp'
import serviceKitchen from '../assets/images/service-kitchen.webp'
import projectBedroom from '../assets/images/project-bedroom.webp'
import servicePvcDoor from '../assets/images/service-pvc-door.webp'
import servicePvcWindow from '../assets/images/service-pvc-window.webp'
import serviceWardrobe from '../assets/images/service-wardrobe.webp'

export const FEATURED_PROJECTS = [
  {
    id: 'krishnagiri-villa-living',
    title: 'Courtyard Living',
    category: 'Residential Interior',
    location: 'Krishnagiri',
    image: heroInterior,
    width: 1344,
    height: 756,
    alt: 'Sunlit minimal living room in Krishnagiri with travertine table and oak accents',
    span: 'md:col-span-7',
    aspect: 'aspect-[16/10]',
  },
  {
    id: 'hosur-sage-kitchen',
    title: 'Sage & Limestone Kitchen',
    category: 'Modular Kitchen',
    location: 'Hosur',
    image: serviceKitchen,
    width: 1152,
    height: 864,
    alt: 'Minimalist modular kitchen in Hosur with matte sage island and limestone top',
    span: 'md:col-span-5',
    aspect: 'aspect-[4/3] md:aspect-[4/3.6]',
  },
  {
    id: 'dharmapuri-master-suite',
    title: 'Warm Linen Suite',
    category: 'Bedroom Interior',
    location: 'Dharmapuri',
    image: projectBedroom,
    width: 1152,
    height: 864,
    alt: 'Serene minimalist master bedroom in Dharmapuri with oak bed and cove lighting',
    span: 'md:col-span-5',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'krishnagiri-pvc-courtyard',
    title: 'Frosted uPVC Door Suite',
    category: 'PVC Doors & Windows',
    location: 'Krishnagiri',
    image: servicePvcDoor,
    width: 1000,
    height: 1000,
    alt: 'White uPVC door with frosted glass panel and louvered base in Krishnagiri',
    span: 'md:col-span-7',
    aspect: 'aspect-[16/10]',
  },
]

export const ALL_PROJECTS = [
  ...FEATURED_PROJECTS,
  {
    id: 'hosur-acoustic-windows',
    title: 'Awning uPVC Windows',
    category: 'PVC Windows',
    location: 'Hosur',
    image: servicePvcWindow,
    width: 500,
    height: 500,
    alt: 'White uPVC awning window installation in Hosur residence',
    span: 'md:col-span-6',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'dharmapuri-fluted-wardrobe',
    title: 'Fluted Oak Dressing Room',
    category: 'Wardrobes',
    location: 'Dharmapuri',
    image: serviceWardrobe,
    width: 1152,
    height: 864,
    alt: 'Custom floor-to-ceiling wardrobe with fluted oak panels in Dharmapuri',
    span: 'md:col-span-6',
    aspect: 'aspect-[4/3]',
  },
]
