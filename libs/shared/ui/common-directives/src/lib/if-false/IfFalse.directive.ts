import { Directive, inject, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[amedaMonorepoProjectsIfFalse]',
  standalone: true,
})
export class IfFalseDirective {
  private hasView = false;

  // constructor(
  //   private readonly templateRef: TemplateRef<unknown>,
  //   private readonly viewContainer: ViewContainerRef
  // ) {}

  private readonly templateRef = inject(TemplateRef<unknown>);
  private readonly viewContainer = inject(ViewContainerRef);


  @Input()
  set amedaMonorepoProjectsIfFalse(condition: boolean) {
    if (condition && this.hasView) {
      this.viewContainer.clear();
      this.hasView = false;
    } else if (!condition && !this.hasView) {
      this.viewContainer.createEmbeddedView(this.templateRef);
      this.hasView = true;
    }
  }
}
