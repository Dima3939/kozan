import type { OrderConfirmation } from '~/types';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  if (!body.items || !Array.isArray(body.items) || body.items.length === 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Cannot submit an order with an empty cart'
    });
  }

  if (!body.shippingAddress || !body.shippingAddress.fullName || !body.shippingAddress.email) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Valid shipping and contact details are required'
    });
  }

  const orderId = 'kz_' + Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
  const randomNum = Math.floor(10000 + Math.random() * 90000);
  const orderNumber = `KZ-${randomNum}`;

  const orderConfirmation: OrderConfirmation = {
    orderId,
    orderNumber,
    createdAt: new Date().toISOString(),
    items: body.items,
    shippingAddress: body.shippingAddress,
    shippingMethod: body.shippingMethod || {
      id: 'standard-insured',
      name: 'Standard Insured Airmail',
      deliveryDays: '5–8 business days',
      priceUsd: 15,
      description: 'Standard trackable shipping'
    },
    couponApplied: body.couponApplied,
    currency: body.currency || 'USD',
    subtotalUsd: body.subtotalUsd || 0,
    discountAmountUsd: body.discountAmountUsd || 0,
    shippingCostUsd: body.shippingCostUsd || 0,
    taxAmountUsd: body.taxAmountUsd || 0,
    totalAmountUsd: body.totalAmountUsd || 0,
    convertedTotal: body.convertedTotal || {
      currency: 'USD',
      symbol: '$',
      formatted: `$${(body.totalAmountUsd || 0).toFixed(2)}`
    },
    paymentSummary: {
      brand: body.payment?.brand || 'Visa',
      last4: body.payment?.last4 || '4242',
      status: 'paid',
      transactionId: 'txn_' + Math.random().toString(36).substring(2, 12)
    }
  };

  return {
    success: true,
    message: 'Order processed successfully',
    data: orderConfirmation
  };
});
