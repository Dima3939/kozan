export default defineEventHandler(() => {
  return {
    success: true,
    base: 'USD',
    timestamp: new Date().toISOString(),
    rates: {
      USD: 1.0,
      EUR: 0.92,
      JPY: 154.5,
      GBP: 0.78
    },
    symbols: {
      USD: '$',
      EUR: '€',
      JPY: '¥',
      GBP: '£'
    }
  };
});
