import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TruncatePipe } from '../../pipes/truncate.pipe';
import { StatusColorPipe } from '../../pipes/status-color.pipe';
import { HighlightDirective } from '../../directives/highlight.directive';

@Component({
  selector: 'app-tech-card',
  standalone: true,
  imports: [
    RouterLink, // 🔥 ВАЖЛИВО
    TruncatePipe,
    StatusColorPipe,
    HighlightDirective
  ],
  templateUrl: './tech-card.html',
  styleUrls: ['./tech-card.css']
})
export class TechCardComponent {
  @Input() item: any;
}
