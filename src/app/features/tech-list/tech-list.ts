import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService, Item } from '../../services/product';
import { Observable } from 'rxjs';
import { CourseCardComponent } from '../../components/course-card/course-card';

@Component({
  selector: 'app-tech-list',
  standalone: true,
  imports: [CommonModule, CourseCardComponent],
  templateUrl: './tech-list.html',
  styleUrls: ['./tech-list.css']
})
export class TechListComponent implements OnInit {

  products$!: Observable<Item[]>;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.products$ = this.productService.items$;
    this.productService.init();
  }

  delete(id: number) {
    this.productService.deleteItem(id);
  }

  filter(value: string) {
    this.productService.updateFilter(value);
  }
}
