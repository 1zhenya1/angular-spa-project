import { Component } from '@angular/core';
import { TechList } from './features/tech-list/tech-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TechList],
  templateUrl: './app.html'
})
export class AppComponent {}
