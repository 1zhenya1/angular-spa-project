import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService, Item } from '../../services/product';
import { Observable } from 'rxjs';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-details.html',
  styleUrls: ['./product-details.css']
})
export class ProductDetailsComponent implements OnInit {

  @Input() id!: string;

  product$!: Observable<Item | undefined>;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.product$ = this.productService.getById(this.id);
  }
}
