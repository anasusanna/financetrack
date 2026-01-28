
import type { Lang } from './i18n';

export type TxType = 'Income' | 'Expense';

export interface CategoryDef {
  id: string;
  labels: { en: string; ms: string };
}

const INCOME: CategoryDef[] = [
  { id: 'salary', labels: { en: 'Salary', ms: 'Gaji' } },
  { id: 'bonus', labels: { en: 'Bonus', ms: 'Bonus' } },
  { id: 'investment', labels: { en: 'Investment', ms: 'Pelaburan' } },
  { id: 'other', labels: { en: 'Other', ms: 'Lain-lain' } },
];

const EXPENSE: CategoryDef[] = [
  { id: 'groceries', labels: { en: 'Groceries', ms: 'Barangan Dapur' } },
  { id: 'bills', labels: { en: 'Bills/Utilities', ms: 'Bil/Utiliti' } },
  { id: 'transport', labels: { en: 'Transport', ms: 'Pengangkutan' } },
  { id: 'dining', labels: { en: 'Dining', ms: 'Makan di Luar' } },
  { id: 'shopping', labels: { en: 'Shopping', ms: 'Beli-belah' } },
  { id: 'health', labels: { en: 'Health', ms: 'Kesihatan' } },
  { id: 'education', labels: { en: 'Education', ms: 'Pendidikan' } },
  { id: 'other', labels: { en: 'Other', ms: 'Lain-lain' } },
];

export const CATEGORIES: Record<TxType, CategoryDef[]> = {
  Income: INCOME,
  Expense: EXPENSE,
};

export function categoryLabel(type: TxType, id: string, lang: Lang) {
  const item = (CATEGORIES[type] || []).find(c => c.id === id);
  if (!item) return id;
  return lang === 'ms' ? item.labels.ms : item.labels.en;
}
