import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-details',
  standalone: true,
  template: `
    <h1>Деталі товару</h1>
    <p><strong>Назва:</strong> {{ name }}</p>

    <br>

    <a routerLink="/">← Назад</a>
  `
})
export class ProductDetailsComponent {
  name: string = '';

  constructor(private route: ActivatedRoute) {
    this.name = this.route.snapshot.params['name'];
  }
}
