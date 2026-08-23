export type CurrencyCode = 'USD' | 'EUR' | 'JPY' | 'GBP';

export interface CurrencyRate {
  code: CurrencyCode;
  symbol: string;
  rate: number; // relative to USD base 1.0
  format: (amount: number) => string;
}

export type CeramicCategory = 
  | 'tea-ware'
  | 'vases-vessels'
  | 'tableware'
  | 'sake-sets'
  | 'sculptural';

export interface ArtisanInfo {
  name: string;
  kanji: string;
  region: string;
  prefecture: string;
  experienceYears: number;
  philosophy: string;
  avatarUrl: string;
}

export interface ProductDimensions {
  diameterCm: number;
  heightCm: number;
  weightGrams: number;
  capacityMl?: number;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  kanjiName: string;
  category: CeramicCategory;
  priceUsd: number;
  originalPriceUsd?: number;
  badge?: 'Masterpiece' | 'Limited Edition' | 'New Arrival' | 'Rare Clay';
  isFeatured?: boolean;
  shortDescription: string;
  story: string;
  clayType: string;
  glazeTechnique: string;
  kilnType: 'Wood-fired Anagama' | 'Noborigama Multi-chamber' | 'Raku Fast-cool' | 'Gas Reduction';
  firingHours: number;
  firingTempCelsius: number;
  dimensions: ProductDimensions;
  artisan: ArtisanInfo;
  inStock: number;
  images: {
    hero: string;
    detail: string;
    lifestyle: string;
    alt: string;
  };
  features: string[];
  careInstructions: string[];
  reviewsCount: number;
  rating: number;
}

export interface CatalogFilterState {
  category: CeramicCategory | 'all';
  searchQuery: string;
  minPrice: number;
  maxPrice: number;
  clayType: string;
  inStockOnly: boolean;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
}
