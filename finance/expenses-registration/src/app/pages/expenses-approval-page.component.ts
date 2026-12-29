import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HighlightDirective } from '@ameda-monorepo-projects/shared/ui/common-directives';

@Component({
  selector: 'ameda-monorepo-projects-expenses-approval-page',
  standalone: true,
  imports: [CommonModule, FormsModule, HighlightDirective],
  templateUrl: './expenses-approval-page.component.html',
  styleUrl: './expenses-approval-page.component.scss',
})
export class ExpensesApprovalPageComponent {

  expenses = 'car purchase, land purchase';

  highlight = 'lightblue';
}
