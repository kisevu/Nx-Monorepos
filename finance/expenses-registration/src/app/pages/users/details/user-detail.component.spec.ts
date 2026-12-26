import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { UserDetailComponent } from './user-detail.component';
import { User } from '../../../model/user.model';

describe('UserDetailComponent', () => {
  let component: UserDetailComponent;
  let fixture: ComponentFixture<UserDetailComponent>;
  const user: User = {
    id: 1,
    name: 'Judith',
    email: 'judy@gmail.com',
    role: 'admin',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserDetailComponent, RouterTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(UserDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the user provided by route data binding', () => {
    fixture.componentRef.setInput('user', user);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('h1').textContent).toContain('Judith');
    expect(fixture.nativeElement.textContent).toContain('judy@gmail.com');
    expect(fixture.nativeElement.textContent).toContain('admin');
  });
});
