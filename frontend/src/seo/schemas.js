const SITE_URL = 'https://example.com'

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: 'Interiors & PVC Solutions',
  url: SITE_URL,
  description:
    'Minimal residential interior design, PVC doors, uPVC windows, modular kitchens, and bespoke wardrobes serving Krishnagiri, Hosur, and Dharmapuri, Tamil Nadu.',
  areaServed: [
    {
      '@type': 'City',
      name: 'Krishnagiri',
      containedInPlace: { '@type': 'State', name: 'Tamil Nadu' },
    },
    {
      '@type': 'City',
      name: 'Hosur',
      containedInPlace: { '@type': 'State', name: 'Tamil Nadu' },
    },
    {
      '@type': 'City',
      name: 'Dharmapuri',
      containedInPlace: { '@type': 'State', name: 'Tamil Nadu' },
    },
  ],
  serviceType: [
    'Interior Design',
    'PVC Doors',
    'PVC Windows',
    'Modular Kitchens',
    'Wardrobes',
  ],
}

export function createServiceSchema({ name, description, url, areaServed }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: `${SITE_URL}${url}`,
    provider: {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Interiors & PVC Solutions',
    },
    areaServed: (areaServed || ['Krishnagiri', 'Hosur', 'Dharmapuri']).map((city) => ({
      '@type': 'City',
      name: city,
      containedInPlace: { '@type': 'State', name: 'Tamil Nadu' },
    })),
  }
}
