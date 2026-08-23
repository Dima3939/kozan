import { defineStore } from 'pinia';
import type { ShippingAddress, PaymentDetails, OrderConfirmation } from '~/types';

export const useCheckoutStore = defineStore('checkout', {
  state: () => ({
    step: 1 as 1 | 2 | 3,
    shippingAddress: {
      fullName: 'Alexander Vance',
      email: 'alexander.vance@example.com',
      phone: '+1 (555) 382-9104',
      addressLine1: '452 Kyoto Boulevard, Suite 8B',
      addressLine2: '',
      city: 'San Francisco',
      stateProvince: 'CA',
      postalCode: '94107',
      country: 'United States'
    } as ShippingAddress,
    payment: {
      cardNumber: '4242 •••• •••• 4242',
      cardholderName: 'Alexander Vance',
      expiryMonth: '08',
      expiryYear: '28',
      cvv: '921',
      saveCard: true
    } as PaymentDetails,
    isProcessing: false,
    orderError: null as string | null,
    lastCompletedOrder: null as OrderConfirmation | null
  }),

  actions: {
    setStep(step: 1 | 2 | 3) {
      this.step = step;
      if (process.client) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },

    nextStep() {
      if (this.step < 3) {
        this.step = (this.step + 1) as 1 | 2 | 3;
        if (process.client) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    },

    prevStep() {
      if (this.step > 1) {
        this.step = (this.step - 1) as 1 | 2 | 3;
        if (process.client) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    },

    setShippingAddress(address: Partial<ShippingAddress>) {
      this.shippingAddress = { ...this.shippingAddress, ...address };
    },

    setPayment(payment: Partial<PaymentDetails>) {
      this.payment = { ...this.payment, ...payment };
    },

    fillTestCard(type: 'visa' | 'mastercard' | 'amex') {
      if (type === 'visa') {
        this.payment.cardNumber = '4242 4242 4242 4242';
        this.payment.cardholderName = this.shippingAddress.fullName || 'Elena Vance';
        this.payment.expiryMonth = '12';
        this.payment.expiryYear = '28';
        this.payment.cvv = '424';
      } else if (type === 'mastercard') {
        this.payment.cardNumber = '5555 5555 5555 4444';
        this.payment.cardholderName = this.shippingAddress.fullName || 'Kenzo Mori';
        this.payment.expiryMonth = '09';
        this.payment.expiryYear = '27';
        this.payment.cvv = '882';
      } else if (type === 'amex') {
        this.payment.cardNumber = '3782 822463 10005';
        this.payment.cardholderName = this.shippingAddress.fullName || 'Sarah Chen';
        this.payment.expiryMonth = '06';
        this.payment.expiryYear = '29';
        this.payment.cvv = '1234';
      }
    },

    async processOrder(orderPayload: any): Promise<{ success: boolean; data?: OrderConfirmation; error?: string }> {
      this.isProcessing = true;
      this.orderError = null;

      try {
        // Simulate realistic Stripe Elements network latency and authorization
        await new Promise(resolve => setTimeout(resolve, 1400));

        const response = await $fetch<{ success: boolean; data: OrderConfirmation }>('/api/checkout/submit-order', {
          method: 'POST',
          body: orderPayload
        });

        if (response.success && response.data) {
          this.lastCompletedOrder = response.data;
          if (process.client) {
            localStorage.setItem('kozan_last_order', JSON.stringify(response.data));
          }
          this.isProcessing = false;
          return { success: true, data: response.data };
        }

        this.isProcessing = false;
        return { success: false, error: 'Transaction declined' };
      } catch (err: any) {
        this.isProcessing = false;
        const msg = err?.data?.statusMessage || 'Payment processing failed. Please check your card details.';
        this.orderError = msg;
        return { success: false, error: msg };
      }
    }
  }
});
