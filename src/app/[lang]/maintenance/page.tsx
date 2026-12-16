import type { Metadata } from 'next';
import { Etat } from '@/components/Etat';
import { dico, langueDe, type Parametres } from '@/i18n';
// Servie par src/proxy.ts avec le code 503.
export async function generateMetadata({ params }: Parametres): Promise<Metadata> { return { title: `${dico(await langueDe(params)).commun.etats.maintenance.titre} | AVENI-RE`, robots: { index: false } }; }
export default function Page() { return <Etat quoi="maintenance" code={503} />; }
