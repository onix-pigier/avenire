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
const face = (lon: number, lat: number) => ({ y: -(lon + 90) * rad, x: lat * rad * .75 });

function peindre() {
  const c = document.createElement('canvas'); c.width = 4096; c.height = 2048;
  const x = c.getContext('2d')!, trace = geoPath(geoEquirectangular().fitSize([4096, 2048], { type: 'Sphere' }), x);
  x.fillStyle = '#0c2f70'; x.fillRect(0, 0, 4096, 2048);
  for (const [forme, couleur] of [[terres.reste, '#1b448f'], [terres.couverture, '#a9bfe8'], [terres.cima, '#eb6d32']] as const) { x.beginPath(); trace(forme as unknown as MultiPolygon); x.fillStyle = couleur; x.fill(); }
  x.beginPath(); trace(terres.frontieres as unknown as MultiLineString); x.strokeStyle = '#0c2f70'; x.lineWidth = 4; x.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

export default function Globe3D({ actif, choisir }: { actif: number; choisir: (i: number) => void }) {
  const boite = useRef<HTMLDivElement>(null), api = useRef<{ viser: (i: number) => void } | null>(null), rappel = useRef(choisir), initial = useRef(actif);
  const [sansWebgl, setSansWebgl] = useState(false);
  useEffect(() => { rappel.current = choisir; }, [choisir]);

  useEffect(() => {
    const el = boite.current!;
    let rendu: THREE.WebGLRenderer;
    try { rendu = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { setSansWebgl(true); return; }
    rendu.setPixelRatio(Math.min(devicePixelRatio, 2)); el.appendChild(rendu.domElement);
    Object.assign(rendu.domElement.style, { touchAction: 'pan-y', cursor: 'grab', display: 'block' });
    const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, .1, 20); camera.position.z = 4.3;
    const globe = new THREE.Group(); globe.rotation.order = 'XYZ'; scene.add(globe);
    const texture = peindre();
    globe.add(new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), new THREE.MeshBasicMaterial({ map: texture })));

    // Bureaux : pastille + cible de clic plus large, et liaisons depuis Abidjan
    const blanc = new THREE.MeshBasicMaterial({ color: '#ffffff' }), noir = new THREE.MeshBasicMaterial({ color: '#071d49' }), invisible = new THREE.MeshBasicMaterial({ visible: false });
    const cibles: THREE.Mesh[] = [], pastilles = BUREAUX.map((b, i) => {
      const g = new THREE.Group(), p = point(b.lon, b.lat, 1.004); g.position.copy(p); g.lookAt(p.clone().multiplyScalar(2));
      const cible = new THREE.Mesh(new THREE.SphereGeometry(.075, 12, 8), invisible); cible.userData.i = i; cibles.push(cible);
      const coeur = new THREE.Mesh(new THREE.CircleGeometry(.015, 32), noir); coeur.position.z = .003;
      g.add(new THREE.Mesh(new THREE.CircleGeometry(.027, 40), blanc), coeur, cible); globe.add(g); return g;
    });
    const a = point(BUREAUX[0].lon, BUREAUX[0].lat, 1.004);
    const arcs = BUREAUX.slice(1).map(b => {
      const f = point(b.lon, b.lat, 1.004), m = a.clone().add(f).normalize().multiplyScalar(1 + a.distanceTo(f) * .32);
      const t = new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, m, f), 48, .0045, 8), blanc);
      globe.add(t); return t;
    });

    let visible = true, anime = 0, sale = true;
    const viser = (i: number) => {
      const f = face(BUREAUX[i].lon, BUREAUX[i].lat), y = globe.rotation.y + ((f.y - globe.rotation.y + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
      gsap.to(globe.rotation, { x: f.x, y, duration: calme ? 0 : 1.3, ease: 'power3.inOut', overwrite: true, onUpdate: () => { sale = true; } });
      pastilles.forEach((p, k) => gsap.to(p.scale, { x: k === i ? 1.7 : 1, y: k === i ? 1.7 : 1, duration: calme ? 0 : .5, ease: 'back.out(3)', onUpdate: () => { sale = true; } }));
    };
    const depart = face(BUREAUX[initial.current].lon, BUREAUX[initial.current].lat);
    globe.rotation.set(depart.x, calme ? depart.y : depart.y - 1.6, 0); viser(initial.current); api.current = { viser };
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

    const taille = new ResizeObserver(() => { rendu.setSize(el.clientWidth, el.clientHeight); sale = true; }); taille.observe(el);
    const vue = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); vue.observe(el);
    const boucle = () => { anime = requestAnimationFrame(boucle); if (visible && sale) { sale = false; rendu.render(scene, camera); } }; boucle();

    return () => {
      cancelAnimationFrame(anime); taille.disconnect(); vue.disconnect(); gsap.killTweensOf([globe.rotation, ...pastilles.map(p => p.scale)]); api.current = null;
      scene.traverse(o => { if (o instanceof THREE.Mesh) o.geometry.dispose(); }); texture.dispose(); rendu.dispose(); d.remove();
    };
  }, []);

  useEffect(() => { api.current?.viser(actif); }, [actif]);
  return <div ref={boite} className="size-full" role="img" aria-label="Globe : zone CIMA en orange, pays couverts en bleu clair, bureaux d’Abidjan, Dakar, Douala et Tunis">{sansWebgl && <div className="m-[8%] size-[84%] rounded-full bg-bleu" />}</div>;
}
