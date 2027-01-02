import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { maxWordCountValidator } from '@ameda-monorepo-projects/form-validators';
import { AddExpenseReactive } from './add-expense.interface';
import { CommonModule, JsonPipe } from '@angular/common';

@Component({
  selector: 'bt-libs-ui-add-expense-form',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe, CommonModule],
  templateUrl: './expenses-registration-forms.component.html',
  styleUrls: ['./expenses-registration-forms.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExpensesRegistrationFormsComponent {

  addExpenseForm = new FormGroup({
    description: new FormControl('', [Validators.required, maxWordCountValidator(3)]),
    amount: new FormGroup({
      amountExclVat: new FormControl<number | null>(null, [Validators.required]),
      vatPercentage: new FormControl<number | null>(null, [Validators.required, Validators.min(0), Validators.max(100)]),
    }),
    date: new FormControl('', [Validators.required]),
    tags: new FormArray([
      new FormControl('', { nonNullable: true }),
    ])
  });

   @Input()
   public set expenseToAdd(value: AddExpenseReactive) {
     // here  we are setting and updating values programmatically:
     // In reactive forms we make use of the following:
     /*
       - setValue: Sets the value. (this.addExpenseForm.controls.description.setValue('New description'))
       - patchValue: Updates all the values supplied inside the value object.
     */
    this.addExpenseForm.patchValue(value);

    this.addExpenseForm.controls.tags.clear();
    if (value.tags?.length) {
      value.tags.forEach(tag => {
        this.addExpenseForm.controls.tags.push(new FormControl(tag, { nonNullable: true }));
      });
    } else {
      this.addExpenseForm.controls.tags.push(new FormControl('', { nonNullable: true }));
    }
  }

  @Output() addExpense = new EventEmitter<AddExpenseReactive>();

  addTag() {
    this.addExpenseForm.controls.tags.insert(0, new FormControl('', { nonNullable: true }));
  }

  removeTag(index: number) {
    this.addExpenseForm.controls.tags.removeAt(index);
  }

  onSubmit() {
    this.addExpense.emit(structuredClone(this.addExpenseForm.value));
    this.addExpenseForm.reset();
  }

}
