import { Directive, HostBinding, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[amedaMonorepoProjectsHighlight]',
  standalone: true,
})
export class HighlightDirective {

  @HostBinding('style.backgroundColor') backgroundColor = 'blue';

  private inputColor = 'blue';

  @Input()
  set amedaMonorepoProjectsHighlight(color: string | null | undefined) {
    this.inputColor = color || 'blue';
    this.backgroundColor = this.inputColor;
  }

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.backgroundColor = 'purple';
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.backgroundColor = this.inputColor;
  }
}
