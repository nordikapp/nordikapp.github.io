// Données structurées communes : une seule entité « Nordik App Galaxy », référencée par @id
// depuis chaque page (éditeur des apps, éditeur du site).
import { site } from './site.config';

export const origin = `https://${site.domain}`;
export const orgId = `${origin}/#organization`;
export const websiteId = `${origin}/#website`;
export const orgRef = { '@id': orgId };

export const organization = (lang: 'fr' | 'en') => ({
  '@type': 'Organization',
  '@id': orgId,
  name: site.brand,
  alternateName: [site.brandAlt, site.brandFr],
  legalName: site.legalName,
  url: `${origin}/`,
  logo: { '@type': 'ImageObject', url: `${origin}/icon-512.png`, width: 512, height: 512 },
  description:
    lang === 'fr'
      ? `${site.brand} est le nom commercial de ${site.legalName}, entreprise québécoise fondée en ${site.founded} au Saguenay, qui conçoit et publie des applications mobiles et Web.`
      : `${site.brand} is the trade name of ${site.legalName}, a Québec company founded in ${site.founded} in Saguenay that builds and publishes mobile and web apps.`,
  foundingDate: site.founded,
  email: site.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.street,
    addressLocality: site.locality,
    addressRegion: site.region,
    postalCode: site.postalCode,
    addressCountry: 'CA',
  },
  areaServed: 'CA',
  knowsLanguage: ['fr-CA', 'en-CA'],
  identifier: { '@type': 'PropertyValue', propertyID: 'NEQ', value: site.neq },
  sameAs: [site.github],
});

export const website = () => ({
  '@type': 'WebSite',
  '@id': websiteId,
  url: `${origin}/`,
  name: site.brand,
  inLanguage: ['fr-CA', 'en-CA'],
  publisher: orgRef,
});

export const appId = (slug: string) => `${origin}/apps/${slug}/#app`;
