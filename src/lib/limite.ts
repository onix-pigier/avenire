const FENETRE = 10 * 60_000;
const passages = new Map<string, number[]>();

/** Limite par adresse IP, en mémoire. Suffit pour un serveur unique ; avec plusieurs instances, passer par Redis. */
export function tropRapide(req: Request, quoi: string, max: number) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'inconnue', cle = `${quoi}:${ip}`, t = Date.now();
  const recents = (passages.get(cle) ?? []).filter(p => t - p < FENETRE);
  if (passages.size > 5000) for (const [k, v] of passages) if (t - v[v.length - 1] > FENETRE) passages.delete(k);
  if (recents.length >= max) return true;
  passages.set(cle, [...recents, t]);
  return false;
}
