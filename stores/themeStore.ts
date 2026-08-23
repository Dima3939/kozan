import { defineStore } from 'pinia';

export const useThemeStore = defineStore('theme', {
  state: () => ({
    isDark: false
  }),

  actions: {
    initTheme() {
      if (process.client) {
        const saved = localStorage.getItem('kozan_theme');
        if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
          this.isDark = true;
          document.documentElement.classList.add('dark');
        } else {
          this.isDark = false;
          document.documentElement.classList.remove('dark');
        }
      }
    },

    toggleTheme() {
      this.isDark = !this.isDark;
      if (process.client) {
        if (this.isDark) {
          document.documentElement.classList.add('dark');
          localStorage.setItem('kozan_theme', 'dark');
        } else {
          document.documentElement.classList.remove('dark');
          localStorage.setItem('kozan_theme', 'light');
        }
      }
    }
  }
});
