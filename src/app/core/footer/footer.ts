import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class FooterComponent {
  // Оголошуємо об'єкт footerConfig, щоб прибрати помилку в HTML
  @Input() footerConfig: any = {
    year: 2026,
    title: 'New Technologies App'
  };
}
