# 🏺 Kōzan (光山) — Artisanal Japanese E-Commerce Platform

> **Live Preview & Architectural Showcase**: High-conversion boutique e-commerce built with **Vue 3**, **Nuxt 3**, **Pinia**, **Tailwind CSS**, and **Stripe**.

[![Nuxt 3](https://img.shields.io/badge/Nuxt-3.15-00DC82?style=flat-square&logo=nuxt.js)](https://nuxt.com/)
[![Vue 3](https://img.shields.io/badge/Vue-3.5-4FC08D?style=flat-square&logo=vue.js)](https://vuejs.org/)
[![Pinia](https://img.shields.io/badge/Pinia-2.3-FFE56E?style=flat-square)](https://pinia.vuejs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Stripe](https://img.shields.io/badge/Stripe-Elements-635BFF?style=flat-square&logo=stripe)](https://stripe.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)

---

## ✨ Key Features

- 💎 **Apple-Style Warm Minimalism**: Wabi-Sabi aesthetic with warm alabaster tones (`#FAFAF7`), clay accents (`#8B6D47`), and serif typography (*Cormorant Garamond* & *Cinzel*).
- 🌓 **Dual Theme Engine**: Seamless Light and Dark mode with instant zero-flicker hydration and local persistence.
- 💱 **Multi-Currency System**: Real-time price conversion across **USD ($)**, **EUR (€)**, **JPY (¥)**, and **GBP (£)** across all catalog pages, cart drawer, and checkout steps.
- 🛍️ **Slide-Over Cart Drawer**:
  - Live Free Shipping Threshold progress meter (*"You unlocked Free Express Shipping! 🎉"*).
  - Promo code engine (`WABI20` for 20% off, `KOZAN10` for 10% off).
  - Optimistic updates and `localStorage` persistence.
- 🔍 **Interactive Product Zoom Lens**: Magnification lens on hover/move to inspect clay grains, wood-ash depositions, and glaze crackle (Kannyu).
- 🏷️ **Faceted Catalog & Search**: Instant filtering by clay region, price range, stock availability, and sorting with URL query parameters synchronization.
- 💳 **3-Step Stripe Checkout**:
  - **Step 1: Contact & Shipping**: Form validation for international addresses.
  - **Step 2: Delivery Speed**: Standard Insured vs Priority Air Express vs White Glove Courier.
  - **Step 3: Stripe Payment**: Live card brand detection, Luhn validation, test card quick auto-fills (Visa, Mastercard, Amex), CVV/expiration checking.
- 🎉 **Order Confirmation & Printable Invoices**: Celebratory confetti fireworks, unique Order Number generation (`#KZ-89241`), and printable receipt view.
- 🚀 **100/100 Core Web Vitals & SEO**: Full JSON-LD Schema.org `Product` markup, OpenGraph tags, and Nuxt Nitro SSR.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Nuxt 3 (SSR + Nitro Engine) |
| **Frontend Core** | Vue 3 (Composition API, `<script setup>`) |
| **State Management** | Pinia (Modular stores: Cart, Currency, Catalog, Checkout, Theme) |
| **Styling & Design** | Tailwind CSS + Custom Design System Tokens |
| **Icons** | Lucide Icons (`lucide-vue-next`) |
| **Payments** | Stripe Elements (Interactive sandbox simulation & test cards) |
| **Animations** | CSS Keyframes & `canvas-confetti` |
| **Deployment** | GitHub Actions / Vercel / Netlify ready |

---

## 📁 Architecture Overview

```
kozan-store/
├── server/
│   ├── api/
│   │   ├── products/
│   │   │   ├── index.get.ts            # GET /api/products (filter, search, sort)
│   │   │   └── [slug].get.ts           # GET /api/products/:slug
│   │   ├── checkout/
│   │   │   ├── validate-coupon.post.ts # Promo code validation
│   │   │   └── submit-order.post.ts    # Order generation & invoice data
│   │   └── currency/
│   │       └── rates.get.ts            # Exchange rates
│   └── data/
│       └── products.ts                 # 12+ authentic Japanese ceramic works
├── components/
│   ├── layout/
│   │   ├── AppNavbar.vue               # Sticky header with currency & bag badge
│   │   ├── AppFooter.vue               # Value propositions & newsletter
│   │   ├── CartDrawer.vue              # Slide-over shopping bag
│   │   └── SearchModal.vue             # Fullscreen instant search
│   ├── home/
│   │   ├── HeroLookbook.vue            # Lookbook hero banner
│   │   ├── MasterpieceGrid.vue         # Bento grid of featured works
│   │   ├── PhilosophyStory.vue         # Wabi-Sabi craftsmanship
│   │   └── TestimonialsTrust.vue       # Collector reviews & press logos
│   ├── catalog/
│   │   ├── ProductCard.vue             # Card with quick-add & wishlist
│   │   ├── FilterSidebar.vue           # Faceted filtering
│   │   └── ActiveFilterTags.vue        # Filter chips
│   ├── product/
│   │   ├── ProductGallery.vue          # Zoom lens inspector
│   │   ├── ProductInfo.vue             # Price, stock, accordions
│   │   ├── CraftsmanStory.vue          # Master potter biography
│   │   └── RelatedProducts.vue         # Recommendations
│   ├── checkout/
│   │   ├── CheckoutStepper.vue         # Multi-step progress tracker
│   │   ├── ShippingForm.vue            # Customer details
│   │   ├── DeliveryMethodForm.vue      # Shipping speed options
│   │   ├── StripeCardForm.vue          # Stripe card element
│   │   └── OrderSummaryCard.vue        # Sticky cost breakdown
│   └── ui/
│       ├── UiButton.vue, UiBadge.vue, UiToast.vue
├── stores/
│   ├── cartStore.ts, currencyStore.ts, catalogStore.ts, checkoutStore.ts, themeStore.ts
├── pages/
│   ├── index.vue                       # Home lookbook
│   ├── catalog/
│   │   ├── index.vue                   # Catalog
│   │   └── [slug].vue                  # Product Detail Page
│   ├── collections/[category].vue      # Category collections
│   ├── checkout/
│   │   ├── index.vue                   # 3-step checkout
│   │   └── success.vue                 # Order confirmation & receipt
│   └── about.vue                       # Kyoto workshop heritage
└── nuxt.config.ts
```

---

## ⚡ Quick Start

```bash
# 1. Clone repository
git clone https://github.com/your-username/kozan-store.git
cd kozan-store

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev

# 4. Build for production
npm run build
```

---

## 📄 License

Distributed under the MIT License.
