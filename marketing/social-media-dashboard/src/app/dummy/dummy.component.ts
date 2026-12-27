import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ameda-monorepo-projects-dummy',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dummy.component.html',
  styleUrl: './dummy.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DummyComponent {}
