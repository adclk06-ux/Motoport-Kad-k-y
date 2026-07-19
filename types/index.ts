export interface Category {
  slug: string;
  name: string;
  description: string;
  image: string | null;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  categorySlug: string;
  brand: string | null;
  image: string | null;
  featured: boolean;
}

export interface Brand {
  slug: string;
  name: string;
  description: string;
  logo: string | null;
  categories: string[];
}

export interface Review {
  id: string;
  name: string;
  text: string;
  rating: number;
  isDraft: boolean;
}

export interface GalleryImage {
  id: string;
  src: string | null;
  alt: string;
}

export interface PartCategory {
  slug: string;
  name: string;
  description: string;
  image: string | null;
  count: number;
}

export interface PartProduct {
  id: string;
  slug: string;
  name: string;
  partNumber: string | null;
  brand: string | null;
  category: string;
  categorySlug: string;
  compatibleBrands: string[];
  compatibleModels: string[];
  compatibleYears: number[];
  price: number | null;
  stockStatus: "Stokta" | "Tükendi" | "Bilgi için ulaşın";
  image: string | null;
  specs: Record<string, string> | null;
  installInfo: string | null;
  boxContent: string | null;
  relatedProductIds: string[];
}

export interface MotorcycleModel {
  name: string;
  models: string[];
}

export interface FilterOption {
  label: string;
  value: string;
}

export interface GoogleReview {
  id: string;
  authorName: string;
  profilePhotoUrl: string | null;
  rating: number;
  relativeTime: string;
  text: string;
  timestamp?: number;
}

export interface GooglePlaceData {
  rating: number | null;
  totalReviews: number | null;
  isOpen: boolean | null;
  nextOpenAt: string | null;
  todayName: string;
  weekdayHours: string[];
  mapsUrl: string | null;
  reviews: GoogleReview[];
  error?: string;
}
