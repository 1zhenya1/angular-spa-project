import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private items = [
    { id: 1, name: 'Angular', price: 100 },
    { id: 2, name: 'React', price: 90 },
    { id: 3, name: 'Vue', price: 80 }
  ];

  constructor() {}

  getAll() {
    return [...this.items];
  }

  getById(id: number) {
    return this.items.find(item => item.id === id);
  }

  deleteItem(id: number) {
    this.items = this.items.filter(item => item.id !== id);
  }

  filterItems(search: string) {
    return this.items.filter(item =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }
}
