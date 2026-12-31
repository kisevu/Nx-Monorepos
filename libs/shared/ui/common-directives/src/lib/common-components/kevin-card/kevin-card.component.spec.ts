import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { KevinCardComponent } from './kevin-card.component';

describe('KevinCardComponent', () => {
  let component: KevinCardComponent;
  let fixture: ComponentFixture<KevinCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KevinCardComponent, NoopAnimationsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(KevinCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('toggles its selection state and emits the new value', () => {
    const emitSpy = jest.spyOn(component.selectedChange, 'emit');
    const button: HTMLButtonElement =
      fixture.nativeElement.querySelector('button');

    button.click();
    fixture.detectChanges();

    expect(component.selected).toBe(true);
    expect(component.animationState).toBe('selected');
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(emitSpy).toHaveBeenCalledWith(true);

    button.click();
    fixture.detectChanges();

    expect(component.selected).toBe(false);
    expect(component.animationState).toBe('deselected');
    expect(button.getAttribute('aria-pressed')).toBe('false');
    expect(emitSpy).toHaveBeenLastCalledWith(false);
  });
});
