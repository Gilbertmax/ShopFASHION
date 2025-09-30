// Product Types
export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  isNew: boolean;
  rating: number;
  category: string;
  sizes: string[];
  colors: string[];
  description: string;
}

// Cart Types
export interface CartItem {
  productId: number;
  quantity: number;
  size: string;
  color: string;
}

// Filter Types
export interface FilterOptions {
  category: string[];
  priceRange: [number, number];
  sizes: string[];
  colors: string[];
}

// User Types
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  wishlist: number[];
}