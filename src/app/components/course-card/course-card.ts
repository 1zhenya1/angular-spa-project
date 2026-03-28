import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../shared/product.model';
import { UpperCasePipe, DatePipe, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [UpperCasePipe, DatePipe, CurrencyPipe],
  templateUrl: './course-card.html',
  styleUrls: ['./course-card.css']
})
export class CourseCard {

  @Input({ required: true }) item!: Product;

  @Output() cardClick = new EventEmitter<string>();

  onBtnClick() {
    this.cardClick.emit(this.item.id);
  }
}
