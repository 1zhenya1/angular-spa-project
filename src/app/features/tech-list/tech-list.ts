import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product';
import { CourseCardComponent } from '../../components/course-card/course-card';

@Component({
  selector: 'app-tech-list',
  standalone: true,
  imports: [CommonModule, CourseCardComponent],
  templateUrl: './tech-list.html',
  styleUrls: ['./tech-list.css']
})
export class TechListComponent implements OnInit {

  allProducts: any[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.allProducts = this.productService.getAll();
  }

  handleCardAction(id: number) {
    this.productService.deleteItem(id);
    this.loadProducts();
  }

  onSearch(value: string) {
    this.allProducts = this.productService.filterItems(value);
  }
}
