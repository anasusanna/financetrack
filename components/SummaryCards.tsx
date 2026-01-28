
'use client';
import type { Lang } from '@/lib/i18n';
import { t } from '@/lib/i18n';
import { formatRM } from '@/utils/format';

export default function SummaryCards({
  lang,
  income,
  expense
}: { lang: Lang; income: number; expense: number; }) {
  const net = income - expense;
  const savingsRate = income ? (net / income) : 0;
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <div className="rounded bg-green-50 p-3">
        <div className="text-xs text-green-700">{t(lang,'summary.income')}</div>
        <div className="text-lg font-semibold text-green-800">{formatRM(income, lang)}</div>
      </div>
      <div className="rounded bg-red-50 p-3">
        <div className="text-xs text-red-700">{t(lang,'summary.expense')}</div>
        <div className="text-lg font-semibold text-red-800">{formatRM(expense, lang)}</div>
      </div>
      <div className="rounded bg-blue-50 p-3">
        <div className="text-xs text-blue-700">{t(lang,'summary.net')}</div>
        <div className="text-lg font-semibold text-blue-800">{formatRM(net, lang)}</div>
        <div className="text-xs text-blue-700">{t(lang,'summary.savingsRate')}: {(savingsRate*100).toFixed(1)}%</div>
      </div>
    </div>
  );
}
