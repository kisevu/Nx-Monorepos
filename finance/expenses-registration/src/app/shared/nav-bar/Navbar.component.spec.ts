import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { NavbarComponent } from './Navbar.component';
import { NavbarItem } from './navbar.model';

describe('NavbarComponent', () => {
  let component: NavbarComponent;
  let fixture: ComponentFixture<NavbarComponent>;
  const navItems: NavbarItem[] = [
    { label: 'Overview', route: '/expenses-overview' },
    { label: 'Approval', route: '/expenses-approval' },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavbarComponent, RouterTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(NavbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should expose and render the navbar items passed by its parent', () => {
    fixture.componentRef.setInput('navbarItems', navItems);
    fixture.detectChanges();

    const links = fixture.nativeElement.querySelectorAll('.links a');

    expect(component.navbarItems).toEqual(navItems);
    expect(links).toHaveLength(2);
    expect(links[0].textContent).toContain('Overview');
    expect(links[1].textContent).toContain('Approval');
  });

  it('should emit the selected navbar item', () => {
    const emitSpy = jest.spyOn(component.navbarItemSelected, 'emit');

    component.selectItem(navItems[0]);

    expect(emitSpy).toHaveBeenCalledWith(navItems[0]);
  });

  it('should update and emit the selected item for two-way binding', () => {
    const emitSpy = jest.spyOn(component.selectedItemChange, 'emit');

    component.selectItem(navItems[1]);

    expect(component.selectedItem).toBe(navItems[1]);
    expect(emitSpy).toHaveBeenCalledWith(navItems[1]);
  });
});
