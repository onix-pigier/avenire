import { ANNEES, COMPTES } from '@/content/site';
import { nombre, type Langue } from '@/i18n/langue';
import type { Dico } from '@/i18n/fr';

/** Comparatif en barres. Elles poussent au défilement, en CSS (`.pousse`). Les chiffres sont écrits : les barres sont décoratives. */
export function Barres({ l, noms, unite }: { l: Langue; noms: Dico['finances']['comptes']; unite: string }) {
  return (
    <div className="mt-7 flex flex-1 flex-col justify-between gap-4">
      {COMPTES.map(({ cle, avant, apres }) => { const m = Math.max(avant, apres), e = (apres / avant - 1) * 100, p = Math.abs(e).toLocaleString(l === 'fr' ? 'fr-FR' : 'en-GB', { minimumFractionDigits: 1, maximumFractionDigits: 1 }); return (
        <div key={cle}><p className="mb-1.5 flex flex-wrap justify-between gap-x-3"><span>{noms[cle]}</span><b className="font-semibold tabular-nums">{nombre(l, apres)} ({e > 0 ? '+' : '−'}{p}{l === 'fr' ? ' ' : ''}%)</b></p>
          <div aria-hidden className="grid gap-1"><i className="pousse h-2.5 rounded-full bg-ciel" style={{ width: `${avant / m * 100}%` }} /><i className="pousse h-2.5 rounded-full bg-orange" style={{ width: `${apres / m * 100}%` }} /></div></div>); })}
      <p className="flex flex-wrap gap-5">{[[ANNEES[0], 'bg-ciel'], [ANNEES[1], 'bg-orange']].map(([a, c]) => <span key={a} className="flex items-center gap-2"><i className={`size-3 rounded-full ${c}`} />{a}</span>)}<span className="ml-auto text-brume">{unite}</span></p>
    </div>
  );
}
