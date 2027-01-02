import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { AddExpense } from './add-expense.interface';
import { MaxWordCountDirective } from '@ameda-monorepo-projects/form-validators';

@Component({
  selector: 'bt-libs-ui-add-expense-form',
  standalone: true,
  imports: [CommonModule, FormsModule, MaxWordCountDirective],
  templateUrl: './expenses-registration-forms.component.html',
  styleUrl: './expenses-registration-forms.component.scss',
})
export class ExpensesRegistrationFormsComponent {

  // Template driven form:
  @ViewChild('addExpenseForm') form!: NgForm;
 /*
  [(ngModel)] bindings connect each input to expenseToAdd here.
  @Input() expenseToAdd : parent  -> form (supplying starting values to the form)
 */
  @Input() expenseToAdd: AddExpense = {
    description: '',
    amountExclVat: null,
    vatPercentage: null,
    date: null
  }

  /*
  @Output() addExpense: form -> parent, (sending submitted expense back)
  */
  @Output() addExpense = new EventEmitter<AddExpense>();

  onSubmit() {
    this.addExpense.emit(structuredClone(this.expenseToAdd));
    this.form.reset();
  }

}
