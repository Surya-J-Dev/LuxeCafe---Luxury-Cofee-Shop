export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'coffee' | 'tea' | 'pastries' | 'merchandise' | 'accessories' | 'gifts' | 'subscriptions';
  description: string;
  ingredients?: string[];
  nutrition?: {
    calories: number;
    caffeine?: number;
    sugar: number;
  };
  rating: number;
  reviews: Review[];
  inStock: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  size?: string;
  customizations?: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  readTime: number;
}