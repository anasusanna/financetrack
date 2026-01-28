
'use client';
import { useEffect, useMemo, useState } from 'react';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import TransactionForm from '@/components/TransactionForm';
import TransactionList from '@/components/TransactionList';
import SummaryCards from '@/components/SummaryCards';
import { getLang, type Lang, t } from '@/lib/i18n';
import { addTx, deleteMonth, deleteTx, exportCSV, importCSV, loadAll } from '@/lib/storage';
import type { Tx } from '@/utils/types';

export default function Home() {
  const [lang, setLangState] = useState<Lang>('ms');
  const [rows, setRows] = useState<Tx[]>([]);
  const [month, setMonth] = useState<string>(new Date().toISOString().slice(0,7)); // YYYY-MM

  useEffect(() => { setLangState(getLang()); setRows(loadAll()); }, []);

  const monthRows = useMemo(() => rows.filter(r => r.date.startsWith(month)), [rows, month]);
  const income = useMemo(() => monthRows.filter(r=>r.type==='Income').reduce((a,b)=>a+b.amount,0), [monthRows]);
  const expense = useMemo(() => monthRows.filter(r=>r.type==='Expense').reduce((a,b)=>a+b.amount,0), [monthRows]);

  const onAdd = (partial: Omit<Tx,'id'|'createdAt'|'updatedAt'>) => setRows(prev => addTx(prev, partial));
  const onDelete = (id: string) => setRows(prev => deleteTx(prev, id));
  const onClearMonth = () => { if (confirm('Delete all transactions for this month? / Padam semua transaksi bulan ini?')) setRows(prev => deleteMonth(prev, month)); };

  const onExport = () => {
    const csv = exportCSV(rows);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'transactions.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  const onImport = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const text = reader.result as string;
      setRows(prev => importCSV(prev, text));
    };
    reader.readAsText(file);
  };

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-2xl p-6">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">{t(lang,'app.title')}</h1>
            <p className="text-xs text-gray-500">{t(lang,'app.subtitle')}</p>
          </div>
          <LanguageSwitcher />
        </div>

        <TransactionForm lang={lang} onAdd={onAdd} />

        <div className="mb-3 flex items-center justify-between">
          <label className="text-sm text-gray-700">{t(lang,'summary.month')}:
            <input type="month" value={month} onChange={e=>setMonth(e.target.value)} className="ml-2 rounded border-gray-300"/>
          </label>
          <div className="flex items-center gap-2">
            <button onClick={onExport} className="text-sm rounded border px-2 py-1">{t(lang,'export.csv')}</button>
            <label className="text-sm rounded border px-2 py-1 cursor-pointer">
              <input type="file" accept=".csv" className="hidden" onChange={e=>{ const f=e.target.files?.[0]; if (f) onImport(f); }}/>
              {t(lang,'import.csv')}
            </label>
            <button onClick={onClearMonth} className="text-sm rounded border px-2 py-1 text-red-600">{t(lang,'actions.clearMonth')}</button>
          </div>
        </div>

        <SummaryCards lang={lang} income={income} expense={expense} />
        <TransactionList lang={lang} rows={monthRows} onDelete={onDelete} />

        <footer className="mt-10 text-xs text-gray-500">* {t(lang,'disclaimer')}</footer>
      </div>
    </main>
  );
}
