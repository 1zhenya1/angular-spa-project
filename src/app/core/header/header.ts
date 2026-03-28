import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {
  // Оголошуємо об'єкт, який ви використовуєте в HTML
  // Використовуємо @Input, щоб дані можна було передати з AppComponent
  @Input() headerConfig: any = {
    title: 'Мої Технології',
    logo: 'шлях/до/лого'
  };
}
