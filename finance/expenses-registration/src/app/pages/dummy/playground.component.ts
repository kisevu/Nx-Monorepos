import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HighlightDirective } from '@ameda-monorepo-projects/shared/ui/common-directives';

@Component({
  selector: 'ameda-monorepo-projects-playground',
  standalone: true,
  imports: [CommonModule, HighlightDirective],
  templateUrl: './playground.component.html',
  styleUrl: './playground.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
// by adding default to this class we can avoid using
export default class PlaygroundComponent {
  highlightColor = 'lightblue';
}
