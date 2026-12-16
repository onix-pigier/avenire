import { Bouton, TetePage } from '@/components/ui';
export default function Introuvable() { return <TetePage titre="Cette page n’existe pas" intro="L’adresse a changé, ou elle est mal écrite." action={<Bouton href="/" ton="principal">Revenir à l’accueil</Bouton>} />; }
