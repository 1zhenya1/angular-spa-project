import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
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

  products$!: Observable<any[]>;

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.products$ = this.productService.items$;
    this.productService.init(); // завантаження
  }

  handleCardAction(id: number) {
    this.productService.deleteItem(id);
  }

  onSearch(value: string) {
    this.productService.updateFilter(value);
  }
}
