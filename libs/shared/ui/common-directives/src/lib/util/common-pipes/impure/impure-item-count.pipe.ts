import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'impureItemCount',
  standalone: true,
  pure: false,
})
export class ImpureItemCountPipe implements PipeTransform {
  transform(items: readonly string[] |null | undefined):  number {
    return items?.length ?? 0;
  }
}
