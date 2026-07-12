import type { Product } from "./Product.js";

export interface CartItem {
  product: Product;
  quantity: number;
}

export class Cart {
  items: CartItem[] = [];

  addItem(product: Product, quantity: number): void {
    const exists = this.items.some(item => item.product.id === product.id);

    if (exists) {
      const item = this.items.find(i => i.product.id === product.id);
      if (item) {
        item.quantity += quantity;
      }
    } else {
      this.items.push({ product, quantity });
    }
  }

  getTotalItems(): number {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  getFinalPrice(): number {
    return this.items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  }
}
