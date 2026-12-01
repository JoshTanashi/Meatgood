import products from '../data/products.json';
import brands from '../data/brands.json';
import collections from '../data/collections.json';
import recipes from '../data/recipes.json';
import departments from '../data/departments.json';
import factory from '../data/factory.json';
import values from '../data/values.json';
import stores from '../data/stores.json';
import site from '../data/site.json';

export { products, brands, collections, recipes, departments, factory, values, stores, site };

export const brandByKey = Object.fromEntries(brands.map((b) => [b.key, b]));
export const brandBySlug = Object.fromEntries(brands.map((b) => [b.slug, b]));
export const collectionByKey = Object.fromEntries(collections.map((c) => [c.key, c]));
export const productById = Object.fromEntries(products.map((p) => [p.id, p]));
export const recipeById = Object.fromEntries(recipes.map((r) => [r.id, r]));

/** Brand that a path forces (brand and product pages), or null for neutral pages. */
export function brandForPath(path) {
  const m = path.match(/^\/brands\/([^/]+)/);
  if (m) return brandBySlug[m[1]]?.key ?? null;
  const p = path.match(/^\/products\/([^/]+)/);
  if (p) return productById[p[1]]?.brand ?? null;
  return null;
}

export const isFoodSafetyBrand = (key) => key === 'meat' || key === 'cheese';
