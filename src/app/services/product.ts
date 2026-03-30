import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, debounceTime, distinctUntilChanged, map } from 'rxjs/operators';

export interface FilterOptions {
  query: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private items = [
    { id: 1, name: 'Angular', price: 100 },
    { id: 2, name: 'React', price: 90 },
    { id: 3, name: 'Vue', price: 80 }
  ];

  // 🔥 STATE
  private itemsSubject$ = new BehaviorSubject<any[]>([]);
  public items$ = this.itemsSubject$.asObservable();

  // 🔍 FILTER
  private filterSubject$ = new BehaviorSubject<FilterOptions>({ query: '' });

  constructor() {

    // реакція на фільтр
    this.filterSubject$.pipe(
      debounceTime(500),
      distinctUntilChanged((prev, curr) =>
        JSON.stringify(prev) === JSON.stringify(curr)
      ),
      map(options => {
        return this.items.filter(item =>
          item.name.toLowerCase().includes(options.query.toLowerCase())
        );
      })
    ).subscribe(filtered => {
      this.itemsSubject$.next(filtered);
    });

  }

  // 🛰️ імітація сервера
  getAll(): Observable<any[]> {
    return of(this.items).pipe(delay(1000));
  }

  // 🔄 ініціалізація state
  init() {
    this.getAll().subscribe(data => {
      this.itemsSubject$.next(data);
    });
  }

  deleteItem(id: number) {
    this.items = this.items.filter(item => item.id !== id);
    this.itemsSubject$.next(this.items);
  }

  updateFilter(query: string) {
    this.filterSubject$.next({ query });
  }
}
