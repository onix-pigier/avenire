import { CAPITAL } from '@/content/site';

export const Anneau = ({ className = '' }: { className?: string }) => { let d = 0; return (
  <svg viewBox="0 0 200 200" role="img" aria-label={`Capital : ${CAPITAL.map(c => `${c.part} % ${c.nom.toLowerCase()}`).join(', ')}`} className={className}>
    <g fill="none" strokeWidth="24" transform="rotate(-90 100 100)">{CAPITAL.map(c => { const o = d; d += c.part; return <circle key={c.nom} cx="100" cy="100" r="82" pathLength="100" stroke={c.couleur} strokeDasharray={`${c.part - 1.4} 100`} strokeDashoffset={-o} />; })}</g>
    <text x="100" y="102" textAnchor="middle" fontSize="30" fontWeight="600" letterSpacing="-1" fill="var(--color-bleu)">17,55</text><text x="100" y="124" textAnchor="middle" fontSize="15" fill="var(--color-bleu)">Md FCFA</text>
  </svg>); };
