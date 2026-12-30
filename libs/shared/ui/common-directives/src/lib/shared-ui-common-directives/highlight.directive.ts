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
  // This directive has a selector and so Angular applies it only when an element
  // has that attribute as [amedaMonorepoProjectsHighlight]
  // we could make it to automatically be applied to elements.
  // This can be done by changing the selector to something like
  // selector: 'selector: 'span:not([noHighlight]), [amedaMonorepoProjectsHighlight]',
  // it is a comma-separated selector which is applied in the following phases:
  // span:not([noHighlght]) - any <span> that does not have a a [noHighlight] attribute
  // [amedaMonorepoProjectsHighlight] - any element with the existing highlight
  // attribute

  /*
   Usage
   -----
   <span>Highlighted automatically</span>
   <span noHighlight> Not highlighted automatically</span>
   <p [amedaMonorepoProjectsHighlight]="highlightColor">
   Highlighted explicitly on a non-span element
   </p>

  */
}
