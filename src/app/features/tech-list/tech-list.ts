import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TECH_ITEMS } from '../../shared/mock-data';
import { TechItem } from '../../shared/models/tech-item';
import { TechCardComponent } from '../../shared/components/tech-card/tech-card';

@Component({
  selector: 'tech-list',
  standalone: true,   // ⭐ ГОЛОВНЕ — без цього буде NG2012
  imports: [
    CommonModule,
    TechCardComponent
  ],
  templateUrl: './tech-list.html',
  styleUrls: ['./tech-list.css']
})
export class TechListComponent {

  items: TechItem[] = TECH_ITEMS;

}
