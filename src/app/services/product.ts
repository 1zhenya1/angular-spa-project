import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, delay } from 'rxjs';

export interface Item {
  id: number;
  name: string;
  price: number;
}

@Injectable({ providedIn: 'root' })
export class ProductService {

  private items: Item[] = [
    { id: 1, name: 'Laptop', price: 25000 },
    { id: 2, name: 'Phone', price: 15000 }
  ];

  private itemsSubject = new BehaviorSubject<Item[]>([]);
  items$ = this.itemsSubject.asObservable();

  init() {
    of(this.items)
      .pipe(delay(500))
      .subscribe(data => this.itemsSubject.next(data));
  }

  deleteItem(id: number) {
    this.items = this.items.filter(item => item.id !== id);
    this.itemsSubject.next(this.items);
  }

  updateFilter(value: string) {
    const filtered = this.items.filter(item =>
      item.name.toLowerCase().includes(value.toLowerCase())
    );
    this.itemsSubject.next(filtered);
  }

  getById(id: number | string): Observable<Item | undefined> {
    const found = this.items.find(item => item.id === Number(id));
    return of(found).pipe(delay(1000));
  }
}
