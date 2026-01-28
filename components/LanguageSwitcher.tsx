
'use client';
import { getLang, setLang, type Lang, t } from '@/lib/i18n';
import { useEffect, useState } from 'react';

export default function LanguageSwitcher() {
  const [lang, setL] = useState<Lang>('ms');
  useEffect(() => setL(getLang()), []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const change = (l: Lang) => { setL(l); setLang(l); };

  return (
    <div className="inline-flex items-center gap-2 text-sm">
      <button onClick={() => change('ms')} className={`rounded px-2 py-1 ${lang==='ms'?'bg-indigo-600 text-white':'bg-gray-200'}`}>{t(lang,'lang.ms')}</button>
      <button onClick={() => change('en')} className={`rounded px-2 py-1 ${lang==='en'?'bg-indigo-600 text-white':'bg-gray-200'}`}>{t(lang,'lang.en')}</button>
    </div>
  );
}
