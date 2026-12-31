import {ChangeDetectionStrategy,Component,EventEmitter,Input,Output,} from '@angular/core';
import { CommonModule } from '@angular/common';
import {animate,state,style,transition,trigger,} from '@angular/animations';

@Component({
  selector: 'ameda-monorepo-projects-selectable-label',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './selectable-label.component.html',
  styleUrl: './selectable-label.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [
    trigger('selectionState', [
      state('deselected',style({ backgroundColor: '#455b66', transform: 'scale(1)' })),
      state('selected', style({ backgroundColor: '#1976d2', transform: 'scale(1.05)' })),
      transition('deselected <=> selected', animate('180ms ease-in-out')),
      /*
      <==> is known as the transition expression
      It is an Angular's bidirectional state transition syntax.
      It tells Angular to animate in both directions.
      - deselected <==> selected ( deselected -> selected and selected -> deselected)
      - selected => deselected ( selected -> deselected).
      - deselected => selected ( deselected -> selected)
      - * => deselected (triggers for any transfers to deselected).
      - * => * (triggers if any state transfer to another).
      - :enter expression (Applied to an element entering the DOM). (Great when combined with *ngFor, *ngIf)
      - :leave expression (Applied to elements leaving the DOM). (Great when combined with *ngFor, *ngIf)
      - :increment expression and :decrement expression (will trigger if the value in HTML is a number)
      */
    ]),
  ],
})
export class SelectableLabelComponent {
  private _selected = false;  //holds the current state of selection.
  animationState = 'deselected';   // holds the current state of the animation.

  @Input() labelText = '';

  @Input() get selected(): boolean {
    return this._selected;
  }

  set selected(selected: boolean) {
    this._selected = selected;
    this.animationState = selected ? 'selected' : 'deselected';
  }

  @Output() selectedChange = new EventEmitter<boolean>();


  onSelectionChanged(): void {
    this.selected = !this.selected;
    this.selectedChange.emit(this.selected);
  }
}
