export interface AddExpense {
  description: string;
  amountExclVat: number | null;
  vatPercentage: number | null;
  date: Date | null;
}

export interface AddExpenseReactive {
  description?: string | null;
  amount?: {
    amountExclVat?: number | null;
    vatPercentage?: number | null;
  };
  date?: string | null;
  tags?: string[];
}
