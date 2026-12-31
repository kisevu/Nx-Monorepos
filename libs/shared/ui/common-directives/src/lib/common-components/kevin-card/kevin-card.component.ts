import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { selectionAnimation } from '../../animations/selection.animation';

@Component({
  selector: 'ameda-monorepo-projects-kevin-card',
  standalone: true,
  templateUrl: './kevin-card.component.html',
  styleUrl: './kevin-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [selectionAnimation('cardSelection')],
})
export class KevinCardComponent {
  private _selected = false;
  animationState = 'deselected';

  @Input() labelText = '';

  @Input()
  get selected(): boolean {
    return this._selected;
  }

  set selected(selected: boolean) {
    this._selected = selected;
    this.animationState = selected ? 'selected' : 'deselected';
  }

  @Output() selectedChange = new EventEmitter<boolean>();

  toggleSelection(): void {
    this.selected = !this.selected;
    this.selectedChange.emit(this.selected);
  }
}
