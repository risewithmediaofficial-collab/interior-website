const SITE_URL = 'https://www.thenralupvc.com'

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: 'Thenral uPVC Doors and Windows',
  url: SITE_URL,
  telephone: '+91 95664 18541',
  email: 'thenralupvc@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'No. 2/634 A, Kurubarapalli, Nedusalai Road',
    addressLocality: 'Krishnagiri',
    addressRegion: 'Tamil Nadu',
    postalCode: '635115',
    addressCountry: 'IN',
  },
  description:
    'Manufacturer of all types of uPVC doors, uPVC windows, modular kitchens, and residential interiors serving Krishnagiri, Hosur, and Dharmapuri.',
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
    'uPVC Doors',
    'uPVC Windows',
    'Interior Design',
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
      name: 'Thenral uPVC Doors and Windows',
    },
    areaServed: (areaServed || ['Krishnagiri', 'Hosur', 'Dharmapuri']).map((city) => ({
      '@type': 'City',
      name: city,
      containedInPlace: { '@type': 'State', name: 'Tamil Nadu' },
    })),
  }
}
