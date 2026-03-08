export interface Product {
  id?: number;
  title: string;
  genre: string;
  category: string;
  currentPrice: number;
  originalPrice?: number | null;
  rating: number;
  ratingCount: number;
  imageIcon: string;
  badge?: {
    type: 'hot' | 'new' | 'sale';
    text: string;
  };
}
