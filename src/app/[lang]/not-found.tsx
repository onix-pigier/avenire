import type { Metadata } from 'next';
import { Etat } from '@/components/Etat';
// Next ne donne pas la langue à ce fichier : le titre de l'onglet est dans les deux.
export const metadata: Metadata = { title: 'Page introuvable, page not found | AVENI-RE' };
export default function Introuvable() { return <Etat quoi="introuvable" code={404} liens />; }
