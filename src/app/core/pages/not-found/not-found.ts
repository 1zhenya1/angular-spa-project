import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <h1>404</h1>
    <p>Сторінку не знайдено</p>

    <button routerLink="/">На головну</button>
  `
})
export class NotFoundComponent {}
