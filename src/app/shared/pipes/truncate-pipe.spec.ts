import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'statusColor',
  standalone: true
})
export class StatusColorPipe implements PipeTransform {

  transform(status: string): string {
    switch (status) {
      case 'InStock':
        return 'green';
      case 'OutOfStock':
        return 'red';
      case 'Limited':
        return 'orange';
      default:
        return 'gray';
    }
  }

}
