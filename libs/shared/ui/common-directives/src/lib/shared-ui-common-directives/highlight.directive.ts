import { Directive, ElementRef, inject, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[amedaMonorepoProjectsHighlight]',
  standalone: true,
})
export class HighlightDirective {
  private readonly element = inject(ElementRef<HTMLElement>);
  private readonly renderer = inject(Renderer2);

  @Input()
  set amedaMonorepoProjectsHighlight(color: string | null | undefined) {
    this.renderer.setStyle(
      this.element.nativeElement,
      'backgroundColor',
      color || 'blue'
    );
  }
}
