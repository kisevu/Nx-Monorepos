import { Directive, HostBinding, Input } from '@angular/core';

@Directive({
  selector: '[amedaMonorepoProjectsToolTip]',
  standalone: true,
})
export class ToolTipDirective {

  @Input() amedaMonorepoProjectsTooltip = '';

  @HostBinding('attr.title')
  get title(): string | null {
    return this.amedaMonorepoProjectsTooltip || null;
  }
}
