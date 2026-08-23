import { COUPONS_DATA } from '~/server/data/products';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const code = (body.code || '').trim().toUpperCase();
  const subtotalUsd = Number(body.subtotalUsd) || 0;

  if (!code) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Coupon code is required'
    });
  }

  const coupon = COUPONS_DATA.find(c => c.code === code);

  if (!coupon) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Invalid promo code. Try WABI20 or KOZAN10'
    });
  }

  if (coupon.minPurchaseUsd && subtotalUsd < coupon.minPurchaseUsd) {
    throw createError({
      statusCode: 400,
      statusMessage: `Coupon ${coupon.code} requires a minimum order of $${coupon.minPurchaseUsd}`
    });
  }

  const discountAmountUsd = (subtotalUsd * coupon.discountPercent) / 100;

  return {
    success: true,
    data: {
      code: coupon.code,
      discountPercent: coupon.discountPercent,
      discountAmountUsd: Math.round(discountAmountUsd * 100) / 100,
      description: coupon.description
    }
  };
});
