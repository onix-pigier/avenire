/** Port d'Abidjan en aplats. Les groupes `data-plan` sont animés par Hero (GSAP). */
const LOIN = [[0, 70, 190], [64, 50, 260], [120, 80, 150], [196, 46, 230], [250, 90, 180], [334, 54, 300], [394, 70, 210], [470, 60, 160], [540, 84, 130], [1150, 70, 170], [1226, 50, 250], [1282, 90, 200], [1380, 60, 290]];
const PRES = [[20, 84, 130], [120, 62, 240], [196, 96, 170], [308, 70, 290], [392, 84, 140], [1180, 80, 150], [1276, 66, 230], [1356, 84, 180]];
const TEINTES = ['#0c2f70', '#fff', '#a9bfe8', '#1b448f', '#6f90cf', '#eb6d32'];
const PILES = [3, 4, 4, 3, 4, 4, 3, 2];
const n = (v: number) => Math.round(v * 10) / 10;

const Tour = ({ x, w, h }: { x: number; w: number; h: number }) => {
  const fenetres = [];
  for (let y = 705 - h + 18, r = 0; y < 680; y += 22, r++) for (let k = 0; k < 3; k++)
    if ((x + r * 7 + k * 5) % 4) fenetres.push(<rect key={`${r}-${k}`} x={n(x + 9 + k * w * .2)} y={y} width={n(w * .11)} height="9" fill={(x + r * 3 + k) % 5 ? '#c3d2ee' : '#ffffff'} />);
  return <g><rect x={x} y={705 - h} width={w} height={h + 60} fill="#8ea9d8" /><rect x={n(x + w * .68)} y={705 - h} width={n(w * .32)} height={h + 60} fill="#7d9bd0" />{fenetres}</g>;
};

export const Scene = () => (
  <svg viewBox="215 0 1225 900" preserveAspectRatio="xMinYMax slice" aria-hidden className="absolute inset-0 size-full">
    <circle data-plan="soleil" cx="905" cy="500" r="178" fill="#f4f6f9" />
    <g data-plan="nuages" fill="#f4f6f9"><rect x="1040" y="250" width="300" height="44" rx="22" /><rect x="1130" y="280" width="290" height="44" rx="22" /><rect x="560" y="390" width="210" height="34" rx="17" /><rect x="500" y="412" width="190" height="34" rx="17" /></g>
    <g data-plan="loin" fill="#cbd7ec">{LOIN.map(([x, w, h]) => <rect key={x} x={x} y={705 - h} width={w} height={h + 60} />)}</g>
    <g data-plan="pont" stroke="#fff" fill="none"><g strokeWidth="1.6">{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M1030 ${400 + i * 9}L${985 - i * 40} 655M1030 ${400 + i * 9}L${1075 + i * 34} 655`} />)}</g><path d="M560 655H1440" strokeWidth="9" /><path d="M1012 765 1030 392 1048 765" strokeWidth="10" strokeLinejoin="round" /></g>
    <g data-plan="pres">{PRES.map(([x, w, h]) => <Tour key={x} x={x} w={w} h={h} />)}</g>
    <rect y="700" width="1440" height="260" fill="#1b448f" />
    <path d="M80 748h120M330 738h70M1120 742h150M1320 768h80M240 800h60M1060 846h110M420 866h160M760 872h90" stroke="#4c74bd" strokeWidth="5" strokeLinecap="round" />
    <g data-plan="navire"><g data-plan="houle">
      {PILES.flatMap((h, i) => Array.from({ length: h }, (_, j) => { const x = 570 + i * 57, y = 664 - j * 27; return <g key={`${i}-${j}`}><rect x={x} y={y} width="55" height="25" fill={TEINTES[(i * 5 + j * 2 + (i >> 1)) % 6]} /><path d={`M${x + 11} ${y + 4}v17M${x + 22} ${y + 4}v17M${x + 33} ${y + 4}v17M${x + 44} ${y + 4}v17`} stroke="#071d49" strokeOpacity=".22" strokeWidth="3" /></g>; }))}
      <path fill="#fff" d="M470 690V590h84v100zM458 572h108v22H458z" /><path fill="#c9d8f6" d="M532 594h22v96h-22z" /><path fill="#0c2f70" d="M480 604h44v12h-44zM480 628h44v12h-44z" /><path fill="#eb6d32" d="M490 538h30v34h-30z" /><path fill="#c4531d" d="M510 538h10v34h-10z" />
      <path fill="#071d49" d="M430 690h622l34-32h20c-8 66-40 130-86 152H478c-26-28-44-72-48-120z" /><path fill="#0c2f70" d="M452 772h606a130 130 0 0 1-38 38H478a170 170 0 0 1-26-38z" /><path fill="#fff" d="M1040 702h34v9h-34z" />
    </g></g>
    <path data-plan="vague" fill="#0c2f70" d="M-120 842q60-16 120 0t120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0V960H-120z" />
  </svg>
);
