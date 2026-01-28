
export type Lang = 'en' | 'ms';

export const STRINGS: Record<Lang, Record<string, string>> = {
  en: {
    'app.title': 'Daily Income & Expense Tracker',
    'app.subtitle': 'Track daily, review monthly. Your data stays on this device.',
    'form.date': 'Date',
    'form.type': 'Type',
    'type.income': 'Income',
    'type.expense': 'Expense',
    'form.category': 'Category',
    'form.amount': 'Amount (RM)',
    'form.method': 'Payment Method',
    'form.note': 'Notes (optional)',
    'form.add': 'Add',
    'summary.month': 'Month',
    'summary.income': 'Income',
    'summary.expense': 'Expense',
    'summary.net': 'Net',
    'summary.savingsRate': 'Savings Rate',
    'list.title': "This Month's Transactions",
    'list.noData': 'No data yet. Add your first transaction ↑',
    'export.csv': 'Export CSV',
    'import.csv': 'Import CSV',
    'actions.clearMonth': 'Clear Month',
    'actions.delete': 'Delete',
    'lang.ms': 'Malay',
    'lang.en': 'English',
    'disclaimer': 'Estimates only. For personal use.'
  },
  ms: {
    'app.title': 'Penjejak Pendapatan & Perbelanjaan Harian',
    'app.subtitle': 'Catat harian, ringkasan bulanan. Data anda kekal pada peranti ini.',
    'form.date': 'Tarikh',
    'form.type': 'Jenis',
    'type.income': 'Pendapatan',
    'type.expense': 'Perbelanjaan',
    'form.category': 'Kategori',
    'form.amount': 'Jumlah (RM)',
    'form.method': 'Kaedah Bayaran',
    'form.note': 'Nota (pilihan)',
    'form.add': 'Tambah',
    'summary.month': 'Bulan',
    'summary.income': 'Pendapatan',
    'summary.expense': 'Perbelanjaan',
    'summary.net': 'Bersih',
    'summary.savingsRate': 'Kadar Simpanan',
    'list.title': 'Transaksi Bulan Ini',
    'list.noData': 'Tiada data lagi. Tambah transaksi pertama anda ↑',
    'export.csv': 'Eksport CSV',
    'import.csv': 'Import CSV',
    'actions.clearMonth': 'Kosongkan Bulan',
    'actions.delete': 'Padam',
    'lang.ms': 'Bahasa Melayu',
    'lang.en': 'Bahasa Inggeris',
    'disclaimer': 'Anggaran sahaja. Untuk kegunaan peribadi.'
  }
}

export const DEFAULT_LANG: Lang = 'ms';

export function getLang(): Lang {
  if (typeof window === 'undefined') return DEFAULT_LANG;
  const v = localStorage.getItem('pft-lang');
  return (v === 'en' || v === 'ms') ? v : DEFAULT_LANG;
}

export function setLang(l: Lang) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('pft-lang', l);
}

export function t(lang: Lang, key: string) {
  return STRINGS[lang][key] ?? key;
}
