import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  HighlightDirective,
  ToolTipDirective,
} from '@ameda-monorepo-projects/shared/ui/common-directives';

@Component({
  selector: 'ameda-monorepo-projects-directive-composition',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './DirectiveComposition.component.html',
  hostDirectives: [
    {
      directive: HighlightDirective,
      inputs: [
        'amedaMonorepoProjectsHighlight: highlightColor'
      ],
    },
    {
      directive: ToolTipDirective,
      inputs: ['amedaMonorepoProjectsTooltip: tooltipText']
    }
  ],
  styleUrl: './DirectiveComposition.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DirectiveCompositionComponent {
  // NOTE: all the directives bundled under hostDirectives must be sandalone.
  // We do not need to add the host directives to component's
  // 'imports'; they're listed in 'hostDirectives'
}
