
import type { Lang } from '@/lib/i18n';

export function formatRM(n: number, lang: Lang) {
  const locale = lang === 'ms' ? 'ms-MY' : 'en-MY';
  return new Intl.NumberFormat(locale, { style: 'currency', currency: 'MYR' }).format(n || 0);
}

export function monthKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}
