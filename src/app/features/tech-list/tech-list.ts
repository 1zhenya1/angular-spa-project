import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Product {
  id: number;
  title: string;
  category: string;
}

@Component({
  selector: 'app-tech-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tech-list.html',
  styleUrl: './tech-list.css'
})
export class TechList {

  // 🔎 пошук
  searchQuery: string = '';

  // 📂 категорія
  selectedCategory: string = 'All';

  categories: string[] = ['All', 'Phone', 'Laptop', 'Tablet'];

  // повний список
  allProducts: Product[] = [
    { id: 1, title: 'iPhone 15', category: 'Phone' },
    { id: 2, title: 'Samsung Galaxy', category: 'Phone' },
    { id: 3, title: 'MacBook Air', category: 'Laptop' },
    { id: 4, title: 'Lenovo ThinkPad', category: 'Laptop' },
    { id: 5, title: 'iPad Pro', category: 'Tablet' }
  ];

  // відображення
  filteredProducts: Product[] = [...this.allProducts];

  // 🔥 фільтр
  filterItems() {

    const text = this.searchQuery.toLowerCase();

    this.filteredProducts = this.allProducts.filter(item =>
      item.title.toLowerCase().includes(text) &&
      (this.selectedCategory === 'All'
        || item.category === this.selectedCategory)
    );
  }

  // 🔥 reset
  resetFilters(element: HTMLInputElement) {

    this.searchQuery = '';
    this.selectedCategory = 'All';

    this.filterItems();

    element.focus();
  }
}
