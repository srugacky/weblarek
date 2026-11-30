import { IProduct } from "../../types";

export class Basket {
  private products: IProduct[] = [];

  constructor() {}

  addProduct(card: IProduct): void {
    this.products.push(card);
  }

  deleteProduct(card: IProduct): void {
    const index: number = this.products.findIndex(item => item.id === card.id);

    if (index !== -1) {
      this.products.splice(index, 1);
    }
  }

  getBasket(): IProduct[] {
    return this.products;
  }

  deleteBasket(): void {
    this.products = [];
  }

  getCost(): number {
    let totalCost = 0;

    for (const product of this.products) {
      totalCost += product.price ?? 0;
    }

    return totalCost;
  }

  getQuantity(): number {
    return this.products.length;
  }

  availabilityProduct(id: string): boolean {
    const index: number = this.products.findIndex(item => item.id === id);

    if (index === -1) {
      return false;
    } else {
      return true;
    }
  }
}