import { brandByKey, site, stores } from './data.js';

export function storesLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': stores.map((s) => ({
      '@type': 'GroceryStore',
      '@id': `${site.url}/stores#${s.id}`,
      name: s.name,
      url: `${site.url}/stores`,
      telephone: s.tel,
      image: `${site.url}/images/og-default.jpg`,
      address: { '@type': 'PostalAddress', streetAddress: s.street, addressLocality: s.locality, addressRegion: s.region, postalCode: s.postcode, addressCountry: 'ZA' },
      ...(s.hours.length ? { openingHours: s.hours.map((h) => `${h.label} ${h.hours}`) } : {}),
      parentOrganization: { '@type': 'Organization', name: site.legal },
    })),
  };
}

// No `offers` until prices exist.
export const productLd = (p) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: p.name,
  description: p.blurb,
  category: p.category,
  sku: p.id,
  brand: { '@type': 'Brand', name: brandByKey[p.brand].name },
  ...(p.image ? { image: `${site.url}/images/${p.image.src}-${p.image.w[1]}.webp` } : {}),
});

export const recipeLd = (r) => ({
  '@context': 'https://schema.org',
  '@type': 'Recipe',
  name: r.title,
  description: r.summary,
  recipeYield: r.serves,
  recipeCategory: 'Main course',
  recipeCuisine: 'South African',
  author: { '@type': 'Organization', name: site.name },
  recipeIngredient: r.ingredients.map((x) => x.text),
  recipeInstructions: r.method.map((text) => ({ '@type': 'HowToStep', text })),
});
