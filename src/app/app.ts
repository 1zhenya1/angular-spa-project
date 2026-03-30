import { Component } from '@angular/core';
import { TechListComponent } from './features/tech-list/tech-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TechListComponent],
  template: `<app-tech-list></app-tech-list>`
})
export class AppComponent {}
