import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExpensesRegistrationFormsComponent } from '@ameda-monorepo-projects/finance/ui/expenses-registration-forms';
import { AddExpense } from 'libs/finance/ui/expenses-registration-forms/src/lib/expenses-registration-forms/add-expense.interface';

@Component({
  selector: 'ameda-monorepo-projects-expenses-overview-page',
  standalone: true,
  imports: [CommonModule, ExpensesRegistrationFormsComponent],
  templateUrl: './expenses-overview-page.component.html',
  styleUrl: './expenses-overview-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExpensesOverviewPageComponent {

  newExpense: AddExpense = {
    description: '',
    amountExclVat: null,
    vatPercentage: null,
    date: null,
  };


  saveExpense(expense: AddExpense): void {
    console.log(`Form data has been submitted.`);
  }
}
