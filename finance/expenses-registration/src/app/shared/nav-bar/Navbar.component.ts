import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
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
export class NavbarComponent{
  private _navItems: NavbarItem[] = [];
  private hasReceivedNavbarItems = false;

  @Input()
  set navbarItems(value: NavbarItem[] | null | undefined) {
    const previousValue = this._navItems;
    this._navItems = value ?? [];

    console.log('Navbar items changed:', {
      previousValue: this.hasReceivedNavbarItems ? previousValue : undefined,
      currentValue: this._navItems,
      firstChange: !this.hasReceivedNavbarItems,
    });

    this.hasReceivedNavbarItems = true;
  }

  get navbarItems(): NavbarItem[] {
    return this._navItems;
  }

  @Input() selectedItem: NavbarItem | null = null;
  @Output() selectedItemChange = new EventEmitter<NavbarItem | null>();
  @Output() navbarItemSelected = new EventEmitter<NavbarItem>();

  selectItem(item: NavbarItem): void {
    this.selectedItem = item;
    this.selectedItemChange.emit(item);
    this.navbarItemSelected.emit(item);
  }
}
