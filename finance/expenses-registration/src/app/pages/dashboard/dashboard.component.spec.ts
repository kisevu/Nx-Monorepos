import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardComponent } from './dashboard.component';
import { Permission } from './dashboard.model';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  const permissions: Permission[] = [
    { name: 'View expenses', role: 'admin' },
    { name: 'Approve expenses', role: 'editor' },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display route-provided caption and permissions', () => {
    fixture.componentRef.setInput('caption', 'Finance dashboard');
    fixture.componentRef.setInput('permissions', permissions);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('h1').textContent).toContain('Finance dashboard');
    expect(fixture.nativeElement.textContent).toContain('View expenses (admin)');
    expect(fixture.nativeElement.textContent).toContain('Approve expenses (editor)');
  });
});
