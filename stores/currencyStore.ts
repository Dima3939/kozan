import { defineStore } from 'pinia';
import type { CurrencyCode } from '~/types';

export const useCurrencyStore = defineStore('currency', {
  state: () => ({
    current: 'USD' as CurrencyCode,
    rates: {
      USD: 1.0,
      EUR: 0.92,
      JPY: 154.5,
      GBP: 0.78
    } as Record<CurrencyCode, number>,
    symbols: {
      USD: '$',
      EUR: '€',
      JPY: '¥',
      GBP: '£'
    } as Record<CurrencyCode, string>
  }),

  getters: {
    activeCurrency: (state) => state.current,
    activeSymbol: (state) => state.symbols[state.current] || '$',
    activeRate: (state) => state.rates[state.current] || 1.0,
  },

  actions: {
    setCurrency(code: CurrencyCode) {
      if (this.rates[code]) {
        this.current = code;
        if (process.client) {
          localStorage.setItem('kozan_currency', code);
        }
      }
    },

    initCurrency() {
      if (process.client) {
        const saved = localStorage.getItem('kozan_currency') as CurrencyCode;
        if (saved && this.rates[saved]) {
          this.current = saved;
        }
      }
    },

    convert(usdAmount: number): number {
      const rate = this.rates[this.current] || 1.0;
      return usdAmount * rate;
    },

    formatPrice(usdAmount: number): string {
      const converted = this.convert(usdAmount);
      const symbol = this.symbols[this.current] || '$';

      if (this.current === 'JPY') {
        return `${symbol}${Math.round(converted).toLocaleString('ja-JP')}`;
      } else if (this.current === 'EUR') {
        return `${symbol}${converted.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      } else if (this.current === 'GBP') {
        return `${symbol}${converted.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      }

      return `${symbol}${converted.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
  }
});
