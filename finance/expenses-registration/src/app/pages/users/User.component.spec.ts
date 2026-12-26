import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { UserComponent } from './User.component';
import { User } from '../../model/user.model';

describe('UserComponent', () => {
  let component: UserComponent;
  let fixture: ComponentFixture<UserComponent>;
  const users: User[] = [
    { id: 1, name: 'Judith', email: 'judy@gmail.com', role: 'admin' },
    { id: 2, name: 'Lindoe', email: 'lindoe@gmail.com', role: 'editor' },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserComponent, RouterTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(UserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render users provided by route data binding', () => {
    fixture.componentRef.setInput('users', users);
    fixture.detectChanges();

    const links = fixture.nativeElement.querySelectorAll('li a');

    expect(links).toHaveLength(2);
    expect(links[0].textContent).toContain('Judith');
    expect(links[1].textContent).toContain('Lindoe');
  });
});
