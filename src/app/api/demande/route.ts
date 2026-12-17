import { branches, dico, estLangue } from '@/i18n';
import { tropRapide } from '@/lib/limite';

const OBJETS: Record<string, string> = { facultative: 'Facultative', traite: 'Traité', visite: 'Visite de risque', formation: 'Formation', documents: 'Documents de gouvernance' };
const texte = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const erreur = (message: string, status: number) => Response.json({ message }, { status });

export async function POST(req: Request) {
  const d = await req.json().catch(() => null) as Record<string, unknown> | null, l = estLangue(d?.langue) ? d.langue : 'fr', t = dico(l).api;
  if (tropRapide(req, 'demande', 5)) return erreur(t.demandes, 429);
  if (!d) return erreur(t.illisible, 400);
  if (texte(d.site, 50)) return Response.json({ message: t.envoye }); // champ piège rempli par un robot

  const objet = OBJETS[texte(d.objet, 20)], societe = texte(d.societe, 120), email = texte(d.email, 160), message = texte(d.message, 4000), nom = texte(d.nom, 120), pays = texte(d.pays, 80), tel = texte(d.tel, 40);
  const branche = branches('fr').find(b => b.slug === d.branche)?.nom ?? 'Non précisée';
  if (!objet || !nom || !pays || !societe || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return erreur(t.verifiez, 422);

  const { RESEND_API_KEY: cle, DEMANDE_DE: de, DEMANDE_A: a } = process.env;
  if (!cle || !de || !a) return erreur(t.nonConfigure, 503);

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST', signal: AbortSignal.timeout(10_000),
    headers: { authorization: `Bearer ${cle}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: de, to: a, reply_to: email, subject: `${objet} : ${societe.replace(/[\r\n]+/g, ' ')}`, text: `Objet : ${objet}\nLangue : ${l === 'fr' ? 'français' : 'anglais'}\nBranche : ${branche}\nNom : ${nom}\nCompagnie : ${societe}\nPays : ${pays}\nTéléphone : ${tel || 'non donné'}\nE-mail : ${email}\n\n${message}` }),
  }).catch(() => null);
  return r?.ok ? Response.json({ message: t.envoye }) : erreur(t.echec, 502);
}
