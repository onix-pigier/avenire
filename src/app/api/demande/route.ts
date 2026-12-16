import { BRANCHES } from '@/content/site';
import { tropRapide } from '@/lib/limite';

const OBJETS: Record<string, string> = { facultative: 'Facultative', traite: 'Traité', visite: 'Visite de risque', formation: 'Formation', documents: 'Documents de gouvernance' };
const texte = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const erreur = (message: string, status: number) => Response.json({ message }, { status });

export async function POST(req: Request) {
  if (tropRapide(req, 'demande', 5)) return erreur('Trop de demandes en peu de temps. Réessayez dans dix minutes.', 429);
  const d = await req.json().catch(() => null) as Record<string, unknown> | null;
  if (!d) return erreur('Requête illisible.', 400);
  if (texte(d.site, 50)) return Response.json({ message: 'Demande envoyée.' }); // champ piège rempli par un robot

  const objet = OBJETS[texte(d.objet, 20)], societe = texte(d.societe, 120), email = texte(d.email, 160), message = texte(d.message, 4000), nom = texte(d.nom, 120), pays = texte(d.pays, 80), tel = texte(d.tel, 40);
  const branche = BRANCHES.find(b => b.slug === d.branche)?.nom ?? 'Non précisée';
  if (!objet || !nom || !pays || !societe || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return erreur('Vérifiez le nom, la compagnie, l’e-mail, le pays et le message.', 422);

  const { RESEND_API_KEY: cle, DEMANDE_DE: de, DEMANDE_A: a } = process.env;
  if (!cle || !de || !a) return erreur('L’envoi n’est pas encore configuré sur ce site. Rien n’est parti.', 503);

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${cle}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: de, to: a, reply_to: email, subject: `${objet} : ${societe.replace(/[\r\n]+/g, ' ')}`, text: `Objet : ${objet}\nBranche : ${branche}\nNom : ${nom}\nCompagnie : ${societe}\nPays : ${pays}\nTéléphone : ${tel || 'non donné'}\nE-mail : ${email}\n\n${message}` }),
  }).catch(() => null);
  return r?.ok ? Response.json({ message: 'Demande envoyée. Nous revenons vers vous par e-mail.' }) : erreur('L’envoi a échoué. Réessayez ou appelez-nous.', 502);
}
