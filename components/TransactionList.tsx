
'use client';
import type { Lang } from '@/lib/i18n';
import { t } from '@/lib/i18n';
import { categoryLabel } from '@/lib/categories';
import { formatRM } from '@/utils/format';
import type { Tx } from '@/utils/types';

export default function TransactionList({ lang, rows, onDelete }: { lang: Lang; rows: Tx[]; onDelete: (id: string) => void; }) {
  return (
    <div className="mt-6 rounded bg-white p-4 shadow">
      <h2 className="mb-2 font-medium">{t(lang,'list.title')}</h2>
      <ul className="divide-y">
        {rows.map(tx => (
          <li key={tx.id} className="py-2 flex items-center justify-between">
            <div>
              <div className="text-sm">{tx.date} • {categoryLabel(tx.type, tx.categoryId, lang)} ({lang==='ms' ? (tx.type==='Income'?'Pendapatan':'Perbelanjaan') : tx.type})</div>
              {tx.note && <div className="text-xs text-gray-500">{tx.note}</div>}
            </div>
            <div className="flex items-center gap-3">
              <div className={`text-sm font-semibold ${tx.type === 'Income' ? 'text-green-700' : 'text-red-700'}`}>{tx.type==='Income'?'+':'-'}{formatRM(tx.amount, lang)}</div>
              <button className="text-xs text-gray-500 hover:text-red-600" onClick={() => onDelete(tx.id)}>
                {t(lang,'actions.delete')}
              </button>
            </div>
          </li>
        ))}
        {!rows.length && <li className="py-6 text-center text-sm text-gray-500">{t(lang,'list.noData')}</li>}
      </ul>
    </div>
  );
}
