import type { Metadata } from 'next';
import { Etat } from '@/components/Etat';
import { dico, langueDe, type Parametres } from '@/i18n';
// Servie par src/proxy.ts avec le code 410.
export async function generateMetadata({ params }: Parametres): Promise<Metadata> { return { title: `${dico(await langueDe(params)).commun.etats.supprimee.titre} | AVENI-RE`, robots: { index: false } }; }
export default function Page() { return <Etat quoi="supprimee" code={410} liens/>; }
