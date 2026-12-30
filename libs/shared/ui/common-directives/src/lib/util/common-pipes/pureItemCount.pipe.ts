import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'pureItemCount',
  standalone: true,
  pure: true,
})
export class PureItemCountPipe implements PipeTransform {
  transform(items: readonly string[] | null | undefined): number  {
    return items?.length ?? 0;
  }
}
