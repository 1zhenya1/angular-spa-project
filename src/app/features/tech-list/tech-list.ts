import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TechCardComponent } from '../../shared/components/tech-card/tech-card';

@Component({
  selector: 'app-tech-list',
  standalone: true,
  imports: [CommonModule, TechCardComponent],
  templateUrl: './tech-list.html',
  styleUrls: ['./tech-list.css']
})
export class TechListComponent {

  items = [
    {
      name: 'Laptop',
      description: 'Це дуже потужний ноутбук для роботи та ігор, який має багато функцій і можливостей...',
      price: 25000,
      status: 'InStock'
    },
    {
      name: 'Phone',
      description: 'Сучасний смартфон з гарною камерою та швидкою роботою...',
      price: 15000,
      status: 'Limited'
    }
  ];

}
