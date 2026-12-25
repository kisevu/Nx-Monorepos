import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { FooterComponent } from './Footer.component';

describe('FooterComponent', () => {
  let component: FooterComponent;
  let fixture: ComponentFixture<FooterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FooterComponent, RouterTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(FooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render navigation links and the current year', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('footer')).toBeTruthy();
    expect(compiled.querySelector('nav[aria-label="Footer navigation"] a[href="/expenses-overview"]')).toBeTruthy();
    expect(compiled.textContent).toContain('Overview');
    expect(compiled.textContent).toContain(String(new Date().getFullYear()));
  });
});
