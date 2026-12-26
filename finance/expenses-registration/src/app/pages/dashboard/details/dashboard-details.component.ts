import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Permission } from '../dashboard.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'ameda-monorepo-projects-dashboard-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard-details.component.html',
  styleUrl: './dashboard-details.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardDetailsComponent {

  @Input() permission!: Permission;
}
