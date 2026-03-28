import { Component } from '@angular/core';
import { PRODUCTS } from '../../shared/mock-data';
import { CourseCard } from '../../components/course-card/course-card';

@Component({
  selector: 'app-tech-list',
  standalone: true,
  imports: [CourseCard],
  templateUrl: './tech-list.html',
  styleUrls: ['./tech-list.css']
})
export class TechList {

  items = PRODUCTS;

  handleCardAction(id: string) {
    console.log('Клік по ID:', id);
  }
}
