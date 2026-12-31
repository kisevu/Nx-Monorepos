import {ChangeDetectionStrategy,Component,EventEmitter,Input,Output,} from '@angular/core';
import { CommonModule } from '@angular/common';
import { selectionAnimation } from '../../animations/selection.animation';

@Component({
  selector: 'ameda-monorepo-projects-selectable-label',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './selectable-label.component.html',
  styleUrl: './selectable-label.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [selectionAnimation()],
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
