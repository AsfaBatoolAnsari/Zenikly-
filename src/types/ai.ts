export type StyleAnswers = {
  gender: string;
  category: string;
  occasion: string;
  budget: string;
  style: string;
  colors: string[];
};

export type StylePick = {
  productId: string;
  matchPct: number;
  reason: string;
  best?: boolean;
};

export type StyleResponse = {
  picks: StylePick[];
  source: 'ai' | 'fallback';
};

export const BUDGET_RANGES: Record<string, [number, number]> = {
  'Under $100': [0, 100],
  '$100–$250': [100, 250],
  '$250–$500': [250, 500],
  'Premium': [0, Infinity],
};

// The AI Questions flow asks for a category in casual/singular form (e.g. "Dress", "Bag"),
// but the product catalog stores categories in plural/collection form (e.g. "Dresses", "Bags").
// This maps one to the other so category filtering actually matches real products.
export const CATEGORY_MAP: Record<string, string> = {
  Bag: 'Bags',
  Dress: 'Dresses',
  Shoes: 'Shoes',
  Blazer: 'Outerwear',
  Jewelry: 'Jewelry',
};
