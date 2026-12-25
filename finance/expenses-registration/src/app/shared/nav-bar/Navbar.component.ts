import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NavbarItem } from './navbar.model';

@Component({
  selector: 'ameda-monorepo-projects-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './Navbar.component.html',
  styleUrl: './Navbar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarComponent  implements OnChanges{

  @Input() navbarItems: NavbarItem[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    const change = changes['navbarItems'];
    if (change) {
      console.log('Previous value:', change.previousValue);
      console.log('Current value:', change.currentValue);
      console.log('First change:', change.firstChange);
    }
  }
}
