import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  HighlightDirective,
  IfFalseDirective,
} from '@ameda-monorepo-projects/shared/ui/common-directives';
import { DirectiveCompositionComponent } from '../directive-composition/DirectiveComposition.component';
import { PureItemCountPipe } from '../../../../../../libs/shared/ui/common-directives/src/lib/util/common-pipes/pureItemCount.pipe';
import { ImpureItemCountPipe } from '../../../../../../libs/shared/ui/common-directives/src/lib/util/common-pipes/impure/impure-item-count.pipe';

@Component({
  selector: 'ameda-monorepo-projects-playground',
  standalone: true,
  imports: [
    CommonModule,
    HighlightDirective,
    IfFalseDirective,
    DirectiveCompositionComponent,
    PureItemCountPipe,
    ImpureItemCountPipe
  ],
  templateUrl: './playground.component.html',
  styleUrl: './playground.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
// by adding default to this class we can avoid using
export default class PlaygroundComponent {
  highlightColor = 'lightblue';


  //structural Directives
  // ngIf, ngFor, and ngSwitch

  showValue: boolean = true;
  hideCustomMessage = false;

  families: Family[] = [
    {name: 'Kevin',age: 29,title: 'Father'},
    {name: 'Judith', age: 28, title: 'Mother'},
    { name: 'Pers Lindoe', age: 2, title: 'Son'}
  ];

  items = ['Food', 'Transport'];

  addItemByMutation(): void {
    this.items.push('Housing');
  }

  addItemWithNewArray(): void {
    this.items = [...this.items, 'Utilities'];
  }

}
export interface Family {
  name: string;
  age: Number;
  title: string
}
