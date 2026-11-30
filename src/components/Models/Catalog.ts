import { IProduct } from "../../types";

export class Catalog {
  private cards: IProduct[] = [];
  private selectedCard?: IProduct;

  constructor() {}

  getCatalog(): IProduct[] {
    return this.cards;
  }

  saveCatalog(items: IProduct[]): void {
    this.cards = items;
  }

  getCardById(id: string): IProduct | undefined {
    return this.cards.find(item => item.id === id);
  }

  saveSelectedCard(item: IProduct): void {
    this.selectedCard = item;
  }

  getSelectedCard(): IProduct | undefined {
    return this.selectedCard;
  }

}