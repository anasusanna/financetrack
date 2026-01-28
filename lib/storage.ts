
import { v4 as uuid } from 'uuid';
import type { Tx } from '@/utils/types';

const KEY = 'pft-transactions-v1';

export function loadAll(): Tx[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveAll(rows: Tx[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEY, JSON.stringify(rows));
}

export function addTx(rows: Tx[], partial: Omit<Tx, 'id' | 'createdAt' | 'updatedAt'>): Tx[] {
  const now = new Date().toISOString();
  const tx: Tx = { id: uuid(), createdAt: now, updatedAt: now, ...partial };
  const next = [tx, ...rows];
  saveAll(next);
  return next;
}

export function deleteTx(rows: Tx[], id: string): Tx[] {
  const next = rows.filter(r => r.id !== id);
  saveAll(next);
  return next;
}

export function deleteMonth(rows: Tx[], monthKey: string): Tx[] {
  const next = rows.filter(r => !r.date.startsWith(monthKey));
  saveAll(next);
  return next;
}

export function importCSV(rows: Tx[], csv: string): Tx[] {
  // Simple CSV parser expecting header: date,type,categoryId,amount,method,note
  const lines = csv.split(/?
/).filter(Boolean);
  if (!lines.length) return rows;
  const header = lines[0].split(',').map(h => h.trim().toLowerCase());
  const idx = (name: string) => header.indexOf(name);
  const di = idx('date'), ti = idx('type'), ci = idx('categoryid'), ai = idx('amount'), mi = idx('method'), ni = idx('note');
  const now = new Date().toISOString();
  const imported: Tx[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',');
    const date = cols[di]?.trim();
    const type = cols[ti]?.trim() as 'Income' | 'Expense';
    const categoryId = cols[ci]?.trim();
    const amount = parseFloat(cols[ai]);
    const method = cols[mi]?.trim() || '';
    const note = cols[ni]?.trim() || '';
    if (!date || !type || !categoryId || !isFinite(amount)) continue;
    imported.push({ id: uuid(), date, type, categoryId, amount, method, note, createdAt: now, updatedAt: now });
  }
  const next = [...imported, ...rows];
  saveAll(next);
  return next;
}

export function exportCSV(rows: Tx[]): string {
  const header = 'date,type,categoryId,amount,method,note';
  const body = rows.map(r => [r.date, r.type, r.categoryId, r.amount, r.method || '', r.note || ''].map(x => String(x).replace(/,/g, ' ')).join(','));
  return [header, ...body].join('
');
}
