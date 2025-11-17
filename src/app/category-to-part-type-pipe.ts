import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'categoryToPartType',
  standalone: true
})
export class CategoryToPartTypePipe implements PipeTransform {

  transform(category: string, uppercase: boolean): string {
    if(!uppercase) {
      return category.slice(0, category.length-1);
    } else {
      return category[0].toUpperCase() + category.slice(1, category.length-1);
    }
  }

}
