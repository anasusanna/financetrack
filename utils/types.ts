
export type TxType = 'Income' | 'Expense';

export interface Tx {
  id: string;
  date: string; // YYYY-MM-DD
  type: TxType;
  categoryId: string;
  amount: number; // positive MYR
  method?: string;
  note?: string;
  createdAt: string;
  updatedAt: string;
}
