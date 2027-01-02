import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExpensesRegistrationFormsComponent } from '@ameda-monorepo-projects/finance/ui/expenses-registration-forms';
import { AddExpenseReactive } from '@ameda-monorepo-projects/finance/ui/expenses-registration-forms';

@Component({
  selector: 'ameda-monorepo-projects-expenses-overview-page',
  standalone: true,
  imports: [CommonModule, ExpensesRegistrationFormsComponent],
  templateUrl: './expenses-overview-page.component.html',
  styleUrl: './expenses-overview-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExpensesOverviewPageComponent {

  newExpense: AddExpenseReactive = {
    description: '',
    amount: {
      amountExclVat: null,
      vatPercentage: null,
    },
    date: null,
    tags: [],
  };


  saveExpense(expense: AddExpenseReactive): void {
    console.log(`Form data has been submitted.`);
  }
}
