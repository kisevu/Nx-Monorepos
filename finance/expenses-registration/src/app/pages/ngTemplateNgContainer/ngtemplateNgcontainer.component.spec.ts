import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NgtemplateNgcontainerComponent } from './ngtemplateNgcontainer.component';

describe('NgtemplateNgcontainerComponent', () => {
  let component: NgtemplateNgcontainerComponent;
  let fixture: ComponentFixture<NgtemplateNgcontainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgtemplateNgcontainerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NgtemplateNgcontainerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders the template into its view container', () => {
    expect(fixture.nativeElement.querySelector('h2').textContent).toContain(
      'Hello from my template!'
    );
  });

  it('does not create duplicate views when rendering again', () => {
    component.renderTemplate();

    expect(fixture.nativeElement.querySelectorAll('h2')).toHaveLength(1);
  });
});
