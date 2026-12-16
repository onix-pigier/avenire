import { CAPITAL } from '@/content/site';
import { dico, type Langue } from '@/i18n';

export function Anneau({ l, className = '' }: { l: Langue; className?: string }) {
  const t = dico(l).finances; let d = 0;
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={`${t.actionnariat} : ${CAPITAL.map(c => `${c.part} % ${t.capital[c.cle].toLowerCase()}`).join(', ')}`} className={className}>
      <g fill="none" strokeWidth="26" transform="rotate(-90 100 100)">{CAPITAL.map(c => { const o = d; d += c.part; return <circle key={c.cle} cx="100" cy="100" r="82" pathLength="100" stroke={c.couleur} strokeDasharray={`${c.part - 1.4} 100`} strokeDashoffset={-o} />; })}</g>
      <text x="100" y="102" textAnchor="middle" fontSize="32" fontWeight="600" letterSpacing="-1" fill="var(--color-bleu)">{t.anneau[0]}</text><text x="100" y="124" textAnchor="middle" fontSize="15" fill="var(--color-bleu)">{t.anneau[1]}</text>
    </svg>);
}
