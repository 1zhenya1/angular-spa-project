import { Injectable } from '@angular/core';
import { PRODUCTS } from '../mock-data/products';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private items = [...PRODUCTS];

  getAll() {
    return [...this.items];
  }

  deleteItem(id: number) {
    this.items = this.items.filter(item => item.id !== id);
  }

  filterItems(search: string, category: string) {

    const text = search.toLowerCase();

    return this.items.filter(item =>
      item.title.toLowerCase().includes(text) &&
      (category === 'All' || item.category === category)
    );
  }
}
