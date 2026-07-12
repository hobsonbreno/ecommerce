import type { Category } from "./Category.js";

export interface IProduct {
  id: string;
  name: string;
  price: number;
  category: Category;
}

export class Product implements IProduct {
  id: string;
  name: string;
  price: number;
  category: Category;

  constructor(id: string, name: string, price: number, category: Category) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.category = category;
  }
}
