import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  KevinCardComponent,
  SelectableLabelComponent,
} from '@ameda-monorepo-projects/shared/ui/common-directives';

@Component({
  selector: 'ameda-monorepo-projects-ngtemplate-ngcontainer',
  standalone: true,
  imports: [CommonModule, SelectableLabelComponent, KevinCardComponent],
  templateUrl: './ngtemplateNgcontainer.component.html',
  styleUrl: './ngtemplateNgcontainer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NgtemplateNgcontainerComponent implements AfterViewInit {

  @ViewChild('myTemplate', { read: TemplateRef })
  private template!: TemplateRef<unknown>;

  @ViewChild('templateHost', { read: ViewContainerRef })
  private viewContainerRef!: ViewContainerRef;

  renderTemplate(): void {
    this.viewContainerRef.clear();
    this.viewContainerRef.createEmbeddedView(this.template);
  }

  ngAfterViewInit(): void {
    this.renderTemplate();
  }
  /*
  - ngTemplate declares a fragment but does not render by itself.
  - The component also injects TemplateRef.
  - The above renders the ngTemplate fragment into
   ngContainer
  */

  /*
   1: ng-template (defines the content).
   2: TemplateRef (gives you directive access to that content).
   3: ViewContainerRef (gives you directive control over where the content is rendered).
   4: Custom structural directive  decides when to render or remove it.
  */

  // should our logic be in a  custom directive, then we wouldn't
  // need the @ViewChild() view query. We would need the following:
  /*
  '*amedaMonorepoProjectsIfFalse' instead
  */


  /*
  Angular animations and this acts as a host component for display
  through two-way data binding on this component's template.
  */

  isSelected: boolean = false;
  isKevinCardSelected = false;

}
