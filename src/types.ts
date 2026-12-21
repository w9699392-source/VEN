export type Language = 'en' | 'ur' | 'ar';

export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'AED' | 'PKR' | 'SAR' | 'CAD';

export type RoutePage = 'home' | 'explore' | 'detail' | 'post' | 'tools' | 'account';

export type ListingPurpose = 'buy' | 'rent';

export type PropertyType = 'villa' | 'penthouse' | 'apartment' | 'townhouse' | 'commercial' | 'land';

export type PropertyStatus = 'active' | 'pending' | 'sold';

export interface Property {
  id: string;
  title: string;
  city: string;
  country: string;
  neighborhood: string;
  purpose: ListingPurpose;
  type: PropertyType;
  priceUsd: number;
  rentPeriod?: 'month' | 'year';
  bedrooms: number;
  bathrooms: number;
  areaSqft: number;
  yearBuilt: number;
  parking: number;
  furnished: boolean;
  verified: boolean;
  featured?: boolean;
  status: PropertyStatus;
  image: string;
  gallery?: string[];
  description: string;
  highlights: string[];
  ownerName: string;
  ownerRole: string;
  ownerEmail: string;
  ownerPhone: string;
  createdAt: string;
  isUserListing?: boolean;
}

export interface Inquiry {
  id: string;
  propertyId: string;
  propertyTitle: string;
  senderName: string;
  senderEmail: string;
  senderPhone: string;
  message: string;
  preferredDate?: string;
  createdAt: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  role: 'Buyer' | 'Owner / Seller' | 'Investor';
  joinedAt: string;
}

export interface FilterState {
  query: string;
  purpose: 'all' | ListingPurpose;
  type: 'all' | PropertyType;
  minBeds: number;
  maxPriceUsd: number | null;
  city: string;
  sortBy: 'featured' | 'priceAsc' | 'priceDesc' | 'areaDesc' | 'newest';
}
