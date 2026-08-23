import { PRODUCTS_DATA } from '~/server/data/products';

export default defineEventHandler((event) => {
  const slug = getRouterParam(event, 'slug');
  
  if (!slug) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Product slug is required'
    });
  }
  
  const product = PRODUCTS_DATA.find(p => p.slug === slug || p.id === slug);
  
  if (!product) {
    throw createError({
      statusCode: 404,
      statusMessage: `Product "${slug}" not found in Kōzan collection`
    });
  }
  
  // Find 3 related products from same category or featured
  const related = PRODUCTS_DATA
    .filter(p => p.id !== product.id && (p.category === product.category || p.isFeatured))
    .slice(0, 3);
  
  return {
    success: true,
    data: product,
    related
  };
});
