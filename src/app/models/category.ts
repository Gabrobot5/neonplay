export interface Category {
  id: number;
  name: string;
  icon: string;
  gameCount: number;
}

export class CategoryModel implements Category {
  constructor(
    public id: number,
    public name: string,
    public icon: string,
    public gameCount: number
  ) {}
}