export interface Game {
  id: number;
  title: string;
  genre: string;
  category: string;
  originalPrice?: number;
  currentPrice: number;
  rating: number;
  ratingCount: number;
  imageIcon: string;
  badge?: {
    type: 'hot' | 'new' | 'sale';
    text: string;
  };
  discount?: number;
}

export class GameModel implements Game {
  constructor(
    public id: number,
    public title: string,
    public genre: string,
    public category: string,
    public currentPrice: number,
    public rating: number,
    public ratingCount: number,
    public imageIcon: string,
    public originalPrice?: number,
    public badge?: { type: 'hot' | 'new' | 'sale'; text: string; },
    public discount?: number
  ) {}

  getFormattedPrice(): string {
    return `R$ ${this.currentPrice.toFixed(2)}`;
  }

  getFormattedOriginalPrice(): string {
    return this.originalPrice ? `R$ ${this.originalPrice.toFixed(2)}` : '';
  }

  getDiscountPercentage(): number {
    if (this.originalPrice && this.originalPrice > this.currentPrice) {
      return Math.round(((this.originalPrice - this.currentPrice) / this.originalPrice) * 100);
    }
    return 0;
  }
}