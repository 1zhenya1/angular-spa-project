import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-course-card',
  standalone: true,
  templateUrl: './course-card.component.html',
  styleUrls: ['./course-card.component.css']
})
export class CourseCardComponent {

  @Input() title!: string;
  @Input() description!: string;
  @Input() category!: string;
  @Input() price!: number;
  @Input() date!: string;
  @Input() author!: string;
  @Input() image!: string;
  @Input() tags!: string[];

}
