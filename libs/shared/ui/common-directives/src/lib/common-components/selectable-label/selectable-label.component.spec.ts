import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { SelectableLabelComponent } from './selectable-label.component';

describe('SelectableLabelComponent', () => {
  let component: SelectableLabelComponent;
  let fixture: ComponentFixture<SelectableLabelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectableLabelComponent, NoopAnimationsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(SelectableLabelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('toggles its selected state and emits the new value', () => {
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
