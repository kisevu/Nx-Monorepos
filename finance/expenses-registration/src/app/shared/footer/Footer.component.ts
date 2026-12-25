import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'ameda-monorepo-projects-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './Footer.component.html',
  styleUrl: './Footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  readonly currentYear: number = new Date().getFullYear();
}
