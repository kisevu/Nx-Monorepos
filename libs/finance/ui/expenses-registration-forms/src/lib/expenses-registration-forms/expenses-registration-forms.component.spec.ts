import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExpensesRegistrationFormsComponent } from './expenses-registration-forms.component';

describe('ExpensesRegistrationFormsComponent', () => {
  let component: ExpensesRegistrationFormsComponent;
  let fixture: ComponentFixture<ExpensesRegistrationFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpensesRegistrationFormsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ExpensesRegistrationFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('keeps an add-tag button visible when the input has no tags', () => {
    component.expenseToAdd = { tags: [] };
    fixture.detectChanges();

    expect(component.addExpenseForm.controls.tags.length).toBe(1);
    expect(fixture.nativeElement.querySelector('.tag-field button')?.textContent.trim()).toBe('+');
  });
});
