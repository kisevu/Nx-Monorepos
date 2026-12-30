import { Component, inject, signal, ViewChild } from '@angular/core';
import { NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router, RouterLink, RouterModule } from '@angular/router';
import { FooterComponent } from './shared/footer/Footer.component';
import { NavbarComponent } from './shared/nav-bar/Navbar.component';
import { NavbarItem } from './shared/nav-bar/navbar.model';
import { DummyService } from './services/dummy/dummy.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [RouterModule, RouterLink, NavbarComponent, FooterComponent, CommonModule],
  selector: 'ameda-monorepo-projects-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  providers: [DummyService]
})
export class AppComponent{
  title = 'finance-expenses-registration';

  appStyles = 'appStyles';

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
      { label: 'Playlist', commands: [{ outlets: { sidebar: ['playlist'] } }] },
      { label: 'template', route: '/template'}
  ];

  selectedNavbarItem: NavbarItem | null = this.navItems[0] ?? null;

  onNavbarItemSelected(item: NavbarItem): void {
    console.log('Navbar item selected in AppComponent:', item);
  }

  showNavbarItems(): void {
    console.table(this.navbarComponent.navbarItems);
  }

  name = signal<string | null>(null);

  private result = inject(DummyService).getName()
    .pipe(takeUntilDestroyed())
    .subscribe((val) => {
      this.name.set(val);
      console.log(`Result from non-root service is ${val}`);
    })

}
