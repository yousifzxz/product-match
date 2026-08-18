export interface DifferenceBadge {
  category: "material" | "hardware" | "silhouette" | "function" | "color";
  label: string;
  summary: string;
}

export interface ProductDifferences {
  materials: string;
  hardwareAndAccents: string;
  silhouetteAndDimensions: string;
  functionalAndErgonomics: string;
  colorOrPattern: string;
}

export interface CoreProduct {
  title: string;
  category: string;
  estimatedPriceRange: string;
  primaryColors: string[];
  materials: string[];
  silhouette: string;
  styleArchetype: string;
  distinctiveFeatures: string[];
  shortSummary: string;
}

export interface AlternativeProduct {
  id: string;
  title: string;
  brandOrStyleVibe: string;
  estimatedPrice: string;
  estimatedPriceValue: number;
  priceTier: "budget" | "similar" | "premium";
  similarityScore: number;
  matchHighlights: string[];
  differences: ProductDifferences;
  keyDifferenceBadges: DifferenceBadge[];
  prosVsUploaded: string[];
  tradeoffsVsUploaded: string[];
  previewImageUrl?: string;
}

export interface AnalysisResult {
  coreProduct: CoreProduct;
  alternatives: AlternativeProduct[];
}

export interface SampleProductItem {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  thumbnailUrl: string;
}

export type FilterTier = "all" | "budget" | "similar" | "premium";
export type SortOption = "similarity-desc" | "price-asc" | "price-desc";
