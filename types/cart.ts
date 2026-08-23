import type { ProductItem } from './product';

export interface CartItem {
  product: ProductItem;
  quantity: number;
  selectedOption?: string;
  customEngraving?: string;
}

export interface CouponCode {
  code: string;
  discountPercent: number;
  minPurchaseUsd?: number;
  description: string;
}

export interface ShippingMethod {
  id: 'standard-insured' | 'priority-express' | 'artisan-courier';
  name: string;
  deliveryDays: string;
  priceUsd: number;
  freeAboveUsd?: number;
  description: string;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  stateProvince: string;
  postalCode: string;
  country: string;
}

export interface PaymentDetails {
  cardNumber: string;
  cardholderName: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
  saveCard: boolean;
}

export interface OrderConfirmation {
  orderId: string;
  orderNumber: string;
  createdAt: string;
  items: CartItem[];
  shippingAddress: ShippingAddress;
  shippingMethod: ShippingMethod;
  couponApplied?: CouponCode;
  currency: string;
  subtotalUsd: number;
  discountAmountUsd: number;
  shippingCostUsd: number;
  taxAmountUsd: number;
  totalAmountUsd: number;
  convertedTotal: {
    currency: string;
    symbol: string;
    formatted: string;
  };
  paymentSummary: {
    brand: string;
    last4: string;
    status: 'paid' | 'processing';
    transactionId: string;
  };
}
