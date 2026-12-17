import type { ReactNode } from 'react';

/** Cargo de la marque : c'est lui qui avance sur la ligne de flottaison pendant l'ouverture. */
const Cargo = () => <svg viewBox="0 0 120 52" aria-hidden className="h-11 w-auto"><path fill="#eb6d32" d="M44 12h13v12H44zM72 12h13v12H72z" /><path fill="#1b448f" d="M58 12h13v12H58zM44 0h13v11H44zM86 25h13v9H86z" /><path fill="#a9bfe8" d="M58 0h13v11H58zM44 25h13v9H44zM72 25h13v9H72z" /><path fill="#0c2f70" d="M58 25h13v9H58zM86 12h13v12H86z" /><path fill="#14203a" d="M18 8h18v26H18z" /><path fill="#fff" d="M22 13h10v4H22z" /><path fill="#eb6d32" d="M23 0h8v8h-8z" /><path fill="#071d49" d="M4 34h112c-3 9-9 15-16 18H16C9 49 5 42 4 34z" /></svg>;

/** Exécuté pendant la lecture du HTML, sans attendre React : police, page et photo du haut font avancer le cargo.
 *  Le rideau se lève dès que tout est là, et au plus tard après 1,4 s : un réseau lent ne retient jamais la page. */
const SUIVI = `(()=>{const h=document.documentElement;if(h.classList.contains('deja'))return;
const p=v=>h.style.setProperty('--p',v),debut=performance.now();let n=0,parti=0;
const pas=()=>parti||p(.12+.29*++n);
const partir=()=>{if(parti)return;parti=1;p(1);setTimeout(()=>{h.classList.add('leve');try{sessionStorage.setItem('ouvert','1')}catch(e){}setTimeout(()=>h.classList.add('deja'),560)},200)};
const page=new Promise(r=>document.readyState==='loading'?document.addEventListener('DOMContentLoaded',r):r());
const photo=page.then(()=>{const i=document.querySelector('img[fetchpriority=high]');return i&&!i.complete?new Promise(r=>{i.addEventListener('load',r);i.addEventListener('error',r)}):0});
const t=[page,photo,page.then(()=>document.fonts.ready)];t.forEach(x=>x.then(pas));
Promise.all(t).then(()=>setTimeout(partir,Math.max(0,400-performance.now()+debut)));setTimeout(partir,1400)})()`;

/** Écran d'ouverture, une seule fois par visite. */
export const Ouverture = ({ nom, children }: { nom: string; children: ReactNode }) => (<>
  <div id="ouverture" role="status" aria-label={nom} className="fixed inset-0 z-100 grid place-items-center rounded-b-panneau bg-white">
    <div className="w-[min(420px,74vw)]"><div className="mb-14 grid place-items-center">{children}</div>
      <div className="relative pr-[104px]"><div className="cargo"><span className="block w-0"><Cargo /></span></div></div>
      <div className="-mt-1 h-1.5 overflow-hidden rounded-full bg-clair"><div className="jauge h-full origin-left rounded-full bg-bleu" /></div></div>
  </div>
  <script dangerouslySetInnerHTML={{ __html: SUIVI }} />
</>);
