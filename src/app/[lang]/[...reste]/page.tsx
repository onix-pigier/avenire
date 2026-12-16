import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { dico, langueDe, type Parametres } from '@/i18n';
// Toute adresse inconnue arrive ici. Hors du groupe (site) : sans écran d'attente, la réponse est un vrai 404.
export async function generateMetadata({ params }: Parametres): Promise<Metadata> { return { title: `${dico(await langueDe(params)).commun.etats.introuvable.titre} | AVENI-RE`, robots: { index: false } }; }
export default function Reste() { notFound(); }
