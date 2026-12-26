import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Permission } from './dashboard.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'ameda-monorepo-projects-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent {

  @Input() caption = '';
  @Input() permissions: Permission[] = [];
 }
