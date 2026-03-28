import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TechItem } from '../../models/tech-item';

@Component({
  selector: 'tech-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tech-card.html',
  styleUrl: './tech-card.css'
})
export class TechCardComponent {

  @Input({ required: true })
  item!: TechItem;

}
