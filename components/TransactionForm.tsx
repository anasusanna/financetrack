
'use client';
import { useMemo, useState } from 'react';
import type { Lang } from '@/lib/i18n';
import { t } from '@/lib/i18n';
import { CATEGORIES } from '@/lib/categories';
import type { Tx, TxType } from '@/utils/types';

export default function TransactionForm({ lang, onAdd }: { lang: Lang; onAdd: (tx: Omit<Tx, 'id'|'createdAt'|'updatedAt'>) => void; }) {
  const [type, setType] = useState<TxType>('Expense');
  const [date, setDate] = useState<string>(new Date().toISOString().slice(0,10));
  const [categoryId, setCategoryId] = useState<string>(CATEGORIES['Expense'][0].id);
  const [amount, setAmount] = useState<number>(0);
  const [method, setMethod] = useState<string>('');
  const [note, setNote] = useState<string>('');

  const cats = useMemo(() => CATEGORIES[type], [type]);

  const add = () => {
    if (!date || !type || !categoryId || !isFinite(amount) || amount <= 0) return;
    onAdd({ date, type, categoryId, amount, method, note });
    setAmount(0); setNote('');
  };

  return (
    <div className="rounded bg-white p-4 shadow mb-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm">
          <span className="block text-gray-700 mb-1">{t(lang,'form.date')}</span>
          <input type="date" value={date} onChange={e=>setDate(e.target.value)} className="w-full rounded border-gray-300"/>
        </label>
        <label className="text-sm">
          <span className="block text-gray-700 mb-1">{t(lang,'form.type')}</span>
          <select value={type} onChange={e=>{ const v = e.target.value as any; setType(v); setCategoryId(CATEGORIES[v][0].id); }} className="w-full rounded border-gray-300">
            <option value="Income">{t(lang,'type.income')}</option>
            <option value="Expense">{t(lang,'type.expense')}</option>
          </select>
        </label>
        <label className="text-sm">
          <span className="block text-gray-700 mb-1">{t(lang,'form.category')}</span>
          <select value={categoryId} onChange={e=>setCategoryId(e.target.value)} className="w-full rounded border-gray-300">
            {cats.map(c=> <option key={c.id} value={c.id}>{lang==='ms'?c.labels.ms:c.labels.en}</option>)}
          </select>
        </label>
        <label className="text-sm">
          <span className="block text-gray-700 mb-1">{t(lang,'form.amount')}</span>
          <input type="number" step="0.01" value={amount} onChange={e=>setAmount(parseFloat(e.target.value))} className="w-full rounded border-gray-300"/>
        </label>
        <label className="text-sm">
          <span className="block text-gray-700 mb-1">{t(lang,'form.method')}</span>
          <input value={method} onChange={e=>setMethod(e.target.value)} className="w-full rounded border-gray-300"/>
        </label>
        <label className="text-sm sm:col-span-2">
          <span className="block text-gray-700 mb-1">{t(lang,'form.note')}</span>
          <input value={note} onChange={e=>setNote(e.target.value)} className="w-full rounded border-gray-300"/>
        </label>
      </div>
      <button onClick={add} className="mt-3 rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700">{t(lang,'form.add')}</button>
    </div>
  );
}
