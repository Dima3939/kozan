import { PRODUCTS_DATA } from '~/server/data/products';
import type { CeramicCategory } from '~/types';

export default defineEventHandler((event) => {
  const query = getQuery(event);
  
  let products = [...PRODUCTS_DATA];
  
  // Category filter
  if (query.category && query.category !== 'all') {
    products = products.filter(p => p.category === (query.category as CeramicCategory));
  }
  
  // Search filter
  if (query.search && typeof query.search === 'string') {
    const search = query.search.toLowerCase().trim();
    products = products.filter(p => 
      p.name.toLowerCase().includes(search) ||
      p.kanjiName.includes(search) ||
      p.shortDescription.toLowerCase().includes(search) ||
      p.clayType.toLowerCase().includes(search) ||
      p.artisan.name.toLowerCase().includes(search)
    );
  }
  
  // Clay type filter
  if (query.clay && typeof query.clay === 'string' && query.clay !== 'all') {
    products = products.filter(p => p.clayType.toLowerCase().includes(String(query.clay).toLowerCase()));
  }
  
  // Price range filter
  if (query.minPrice) {
    const min = Number(query.minPrice);
    if (!isNaN(min)) {
      products = products.filter(p => p.priceUsd >= min);
    }
  }
  
  if (query.maxPrice) {
    const max = Number(query.maxPrice);
    if (!isNaN(max)) {
      products = products.filter(p => p.priceUsd <= max);
    }
  }
  
  // Stock filter
  if (query.inStock === 'true' || query.inStock === true) {
    products = products.filter(p => p.inStock > 0);
  }
  
  // Sort
  if (query.sort) {
    switch (query.sort) {
      case 'price-asc':
        products.sort((a, b) => a.priceUsd - b.priceUsd);
        break;
      case 'price-desc':
        products.sort((a, b) => b.priceUsd - a.priceUsd);
        break;
      case 'rating':
        products.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        // New arrivals first
        products.sort((a, b) => (b.badge === 'New Arrival' ? 1 : 0) - (a.badge === 'New Arrival' ? 1 : 0));
        break;
      case 'featured':
      default:
        products.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
        break;
    }
  }
  
  return {
    success: true,
    total: products.length,
    data: products
  };
});
