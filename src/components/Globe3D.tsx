'use client';
import { geoEquirectangular, geoPath } from 'd3-geo';
import type { MultiLineString, MultiPolygon } from 'geojson';
import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import terres from '@/content/globe.json';
import { BUREAUX } from '@/content/site';

const rad = Math.PI / 180;
/** Longitude/latitude vers un point de la sphère, aligné sur la texture équirectangulaire de Three. */
const point = (lon: number, lat: number, r = 1) => new THREE.Vector3(r * Math.cos(lat * rad) * Math.cos(lon * rad), r * Math.sin(lat * rad), -r * Math.cos(lat * rad) * Math.sin(lon * rad));
/** Rotation qui amène un lieu face à la caméra. */
const face = (lon: number, lat: number) => ({ y: -(lon + 90) * rad, x: lat * rad });
/** Côté où poser l'étiquette de chaque ville, pour qu'aucune n'en couvre une autre : Abidjan, Dakar, Douala, Tunis. */
const COTES = [['-100%', '30%', -12], ['-100%', '-50%', -16], ['0', '-50%', 16], ['0', '-110%', 12]] as const;
/** Vue : la ville choisie tire la caméra vers elle, l'Afrique reste au centre. */
const vue = (i: number) => face(6 + (BUREAUX[i].lon - 6) * .6, 10 + (BUREAUX[i].lat - 10) * .55);

function peindre() {
  const c = document.createElement('canvas'); c.width = 4096; c.height = 2048;
  const x = c.getContext('2d')!, trace = geoPath(geoEquirectangular().fitSize([4096, 2048], { type: 'Sphere' }), x);
  x.fillStyle = '#0f3a86'; x.fillRect(0, 0, 4096, 2048);
  for (const [forme, couleur] of [[terres.reste, '#2c5cb0'], [terres.couverture, '#a9bfe8'], [terres.cima, '#eb6d32']] as const) { x.beginPath(); trace(forme as unknown as MultiPolygon); x.fillStyle = couleur; x.fill(); }
  x.beginPath(); trace(terres.frontieres as unknown as MultiLineString); x.strokeStyle = '#0f3a86'; x.lineWidth = 3.5; x.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

export default function Globe3D({ actif, choisir, description }: { actif: number; choisir: (i: number) => void; description: string }) {
  const boite = useRef<HTMLDivElement>(null), etiquettes = useRef<(HTMLButtonElement | null)[]>([]), api = useRef<{ viser: (i: number) => void } | null>(null), rappel = useRef(choisir), initial = useRef(actif);
  const [sansWebgl, setSansWebgl] = useState(false);
  useEffect(() => { rappel.current = choisir; }, [choisir]);

  useEffect(() => {
    const el = boite.current!;
    let rendu: THREE.WebGLRenderer;
    try { rendu = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { setSansWebgl(true); return; }
    rendu.setPixelRatio(Math.min(devicePixelRatio, 2)); el.appendChild(rendu.domElement);
    Object.assign(rendu.domElement.style, { touchAction: 'pan-y', cursor: 'grab', display: 'block' });
    const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, .1, 20); camera.position.z = 3.55;
    const globe = new THREE.Group(); globe.rotation.order = 'XYZ'; scene.add(globe);
    const texture = peindre();
    globe.add(new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), new THREE.MeshBasicMaterial({ map: texture })));

    // Bureaux : pastille + cible de clic plus large, et liaisons depuis Abidjan
    const blanc = new THREE.MeshBasicMaterial({ color: '#ffffff' }), noir = new THREE.MeshBasicMaterial({ color: '#071d49' }), invisible = new THREE.MeshBasicMaterial({ visible: false });
    const cibles: THREE.Mesh[] = [], pastilles = BUREAUX.map((b, i) => {
      const g = new THREE.Group(), p = point(b.lon, b.lat, 1.004); g.position.copy(p); g.lookAt(p.clone().multiplyScalar(2));
      const cible = new THREE.Mesh(new THREE.SphereGeometry(.06, 12, 8), invisible); cible.userData.i = i; cibles.push(cible);
      const coeur = new THREE.Mesh(new THREE.CircleGeometry(.0085, 32), noir); coeur.position.z = .002;
      g.add(new THREE.Mesh(new THREE.CircleGeometry(.0165, 40), blanc), coeur, cible); globe.add(g); return g;
    });
    const a = point(BUREAUX[0].lon, BUREAUX[0].lat, 1.004);
    const arcs = BUREAUX.slice(1).map(b => {
      const f = point(b.lon, b.lat, 1.004), cote = new THREE.Vector3().crossVectors(a, f).normalize().multiplyScalar(a.distanceTo(f) * (b.lon < 0 ? -.22 : .22)), m = a.clone().add(f).normalize().multiplyScalar(1 + a.distanceTo(f) * .45).add(cote);
      const t = new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, m, f), 64, .0032, 8), blanc);
      globe.add(t); return t;
    });

    let visible = true, anime = 0, sale = true;
    const viser = (i: number) => {
      const f = vue(i), y = globe.rotation.y + ((f.y - globe.rotation.y + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
      gsap.to(globe.rotation, { x: f.x, y, duration: calme ? 0 : 1.3, ease: 'power3.inOut', overwrite: true, onUpdate: () => { sale = true; } });
      pastilles.forEach((p, k) => gsap.to(p.scale, { x: k === i ? 1.6 : 1, y: k === i ? 1.6 : 1, duration: calme ? 0 : .5, ease: 'back.out(3)', onUpdate: () => { sale = true; } }));
    };
    const depart = vue(initial.current);
    globe.rotation.set(depart.x, calme ? depart.y : depart.y - 1.4, 0); viser(initial.current); api.current = { viser };
    if (!calme) arcs.forEach((t, i) => { const n = t.geometry.index!.count, o = { n: 0 }; t.geometry.setDrawRange(0, 0); gsap.to(o, { n, delay: 1 + i * .25, duration: 1, ease: 'power2.inOut', onUpdate: () => { t.geometry.setDrawRange(0, Math.floor(o.n / 3) * 3); sale = true; } }); });

    // Glisser pour tourner, cliquer pour choisir
    let prise: { x: number; y: number; rx: number; ry: number; bouge: boolean } | null = null;
    const bas = (e: PointerEvent) => { gsap.killTweensOf(globe.rotation); prise = { x: e.clientX, y: e.clientY, rx: globe.rotation.x, ry: globe.rotation.y, bouge: false }; rendu.domElement.setPointerCapture(e.pointerId); };
    const glisse = (e: PointerEvent) => { if (!prise) return; const dx = e.clientX - prise.x, dy = e.clientY - prise.y; if (Math.hypot(dx, dy) > 5) prise.bouge = true; globe.rotation.y = prise.ry + dx * .006; if (e.pointerType === 'mouse') globe.rotation.x = THREE.MathUtils.clamp(prise.rx + dy * .006, -.9, .9); sale = true; };
    const haut = (e: PointerEvent) => {
      if (prise && !prise.bouge) { const r = el.getBoundingClientRect(), v = new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), rayon = new THREE.Raycaster(); rayon.setFromCamera(v, camera); const t = rayon.intersectObjects(cibles)[0]; if (t) rappel.current(t.object.userData.i); }
      prise = null;
    };
    const lache = () => { prise = null; };
    const d = rendu.domElement; d.addEventListener('pointerdown', bas); d.addEventListener('pointermove', glisse); d.addEventListener('pointerup', haut); d.addEventListener('pointercancel', lache);

    const taille = new ResizeObserver(() => { const w = el.clientWidth, h = el.clientHeight; rendu.setSize(w, h); camera.aspect = w / h; camera.position.z = w < h ? 3.55 / Math.min(1, w / h) : 3.55; camera.updateProjectionMatrix(); sale = true; }); taille.observe(el);
    const oeil = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); oeil.observe(el);
    // Les étiquettes sont du HTML : nettes, lisibles au lecteur d'écran, et replacées à chaque image.
    const monde = new THREE.Vector3(), vers = new THREE.Vector3();
    const placer = () => BUREAUX.forEach((_, i) => {
      const e = etiquettes.current[i]; if (!e) return;
      pastilles[i].getWorldPosition(monde); const devant = monde.clone().normalize().dot(vers.copy(camera.position).sub(monde).normalize());
      monde.project(camera); const [dx, dy, ecart] = COTES[i];
      e.style.transform = `translate(${(monde.x + 1) / 2 * el.clientWidth + ecart}px, ${(1 - monde.y) / 2 * el.clientHeight}px) translate(${dx}, ${dy})`;
      e.style.opacity = devant > .12 ? '1' : '0'; e.style.pointerEvents = devant > .12 ? 'auto' : 'none';
    });
    const boucle = () => { anime = requestAnimationFrame(boucle); if (visible && sale) { sale = false; rendu.render(scene, camera); placer(); } }; boucle();

    return () => {
      cancelAnimationFrame(anime); taille.disconnect(); oeil.disconnect(); gsap.killTweensOf([globe.rotation, ...pastilles.map(p => p.scale)]); api.current = null;
      scene.traverse(o => { if (o instanceof THREE.Mesh) o.geometry.dispose(); }); texture.dispose(); rendu.dispose(); d.remove();
    };
  }, []);

  useEffect(() => { api.current?.viser(actif); }, [actif]);
  return (
    <div className="absolute inset-0 select-none overflow-hidden">
      <div ref={boite} className="size-full" role="img" aria-label={description}>{sansWebgl && <div className="grid size-full place-items-center"><div className="aspect-square h-[78%] rounded-full bg-cobalt" /></div>}</div>
      {!sansWebgl && BUREAUX.map((b, i) => <button key={b.ville} ref={e => { etiquettes.current[i] = e; }} type="button" tabIndex={-1} aria-hidden onClick={() => choisir(i)} className={`absolute left-0 top-0 h-9 rounded-full px-3.5 text-[15px] font-semibold opacity-0 shadow-[0_6px_16px_#071d4940] transition-[background-color,color,opacity] duration-300 ${i === actif ? 'bg-orange text-nuit' : 'bg-white text-bleu hover:bg-clair'}`}>{b.ville}</button>)}
    </div>
  );
}
