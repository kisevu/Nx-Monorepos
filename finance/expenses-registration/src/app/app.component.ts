import { Component, inject, signal, ViewChild } from '@angular/core';
import { NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router, RouterLink, RouterModule } from '@angular/router';
import { FooterComponent } from './shared/footer/Footer.component';
import { NavbarComponent } from './shared/nav-bar/Navbar.component';
import { NavbarItem } from './shared/nav-bar/navbar.model';

@Component({
  standalone: true,
  imports: [RouterModule, RouterLink, NavbarComponent, FooterComponent],
  selector: 'ameda-monorepo-projects-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'finance-expenses-registration';

  loading = signal(false);

  @ViewChild(NavbarComponent) private navbarComponent!: NavbarComponent;

  constructor() {
    inject(Router).events.subscribe(e => {
      if (e instanceof NavigationStart) this.loading.set(true);
      if (e instanceof NavigationEnd || e instanceof NavigationCancel || e instanceof NavigationError) this.loading.set(false);
    });
  }

  navItems: NavbarItem[] =
  [
      { label: 'Overview', route: '/expenses-overview', exact: true },
      { label: 'Approval', route: '/expenses-approval' },
      { label: 'Playground', route: '/playground' },
      { label: 'Admin', route: '/admin' },
      { label: 'Users', route: '/users' },
      { label: 'Dashboard', route: '/dashboard' },
      { label: 'Playlist', route: '/(sidebar:playlist)' },
  ];

  selectedNavbarItem: NavbarItem | null = this.navItems[0] ?? null;

  onNavbarItemSelected(item: NavbarItem): void {
    console.log('Navbar item selected in AppComponent:', item);
  }

  showNavbarItems(): void {
    console.table(this.navbarComponent.navbarItems);
  }

}
