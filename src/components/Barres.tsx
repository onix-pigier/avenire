import { COMPTES } from '@/content/site';
import { nombre, type Langue } from '@/i18n/langue';
import type { Dico } from '@/i18n/fr';

/** Comparatif en barres. Elles poussent au défilement, en CSS (`.pousse`). Les chiffres sont écrits : les barres sont décoratives. */
export function Barres({ l, noms, unite }: { l: Langue; noms: Dico['finances']['comptes']; unite: string }) {
  return (
    <div className="mt-7 flex flex-1 flex-col justify-between gap-4">
      {COMPTES.map(({ cle, a2023, a2024 }) => { const m = Math.max(a2023, a2024), e = (a2024 / a2023 - 1) * 100, p = Math.abs(e).toLocaleString(l === 'fr' ? 'fr-FR' : 'en-GB', { minimumFractionDigits: 1, maximumFractionDigits: 1 }); return (
        <div key={cle}><p className="mb-1.5 flex flex-wrap justify-between gap-x-3"><span>{noms[cle]}</span><b className="font-semibold tabular-nums">{nombre(l, a2024)} ({e > 0 ? '+' : '−'}{p}{l === 'fr' ? ' ' : ''}%)</b></p>
          <div aria-hidden className="grid gap-1"><i className="pousse h-2.5 rounded-full bg-ciel" style={{ width: `${a2023 / m * 100}%` }} /><i className="pousse h-2.5 rounded-full bg-orange" style={{ width: `${a2024 / m * 100}%` }} /></div></div>); })}
      <p className="flex flex-wrap gap-5">{[['2023', 'bg-ciel'], ['2024', 'bg-orange']].map(([a, c]) => <span key={a} className="flex items-center gap-2"><i className={`size-3 rounded-full ${c}`} />{a}</span>)}<span className="ml-auto text-brume">{unite}</span></p>
    </div>
  );
}
