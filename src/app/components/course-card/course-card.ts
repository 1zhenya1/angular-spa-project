import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-card.html',
  styleUrls: ['./course-card.css']
})
export class CourseCardComponent {

  @Input() data: any;
  @Output() action = new EventEmitter<number>();

  onDelete() {
    this.action.emit(this.data.id);
  }
}
