// Récupère sur aveni-re.com les PDF qui ne sont pas dans le dépôt. Lancé tout seul avant `dev` et `build`.
// Un fichier déjà présent n'est jamais remplacé. Trois essais, l'un après l'autre : le serveur d'origine est lent.
import { access, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const site = 'https://aveni-re.com/documents/';
const FICHIERS = { 'etats-financiers-2023': 'etats-financiers-2023/', 'etats-financiers-2022': 'etats-financiers-2022/', 'etats-financiers-2021': 'etats-financiers-2021/', 'rapport-esg-2024': 'Rapport-ESG-2024/' };
const present = p => access(p).then(() => true, () => false);

for (const [nom, page] of Object.entries(FICHIERS)) {
  const cible = join('public', 'pdf', `${nom}.pdf`);
  if (await present(cible)) continue;
  let cause = '';
  for (let essai = 1; essai <= 3; essai++) {
    try {
      process.stdout.write(essai === 1 ? `Téléchargement de ${nom}.pdf\n` : `  essai ${essai}\n`);
      const r = await fetch(site + page, { signal: AbortSignal.timeout(90_000) }), type = r.headers.get('content-type') ?? '';
      if (!r.ok || !type.includes('pdf')) throw new Error(`réponse ${r.status} ${type}`);
      const donnees = Buffer.from(await r.arrayBuffer());
      await mkdir(join('public', 'pdf'), { recursive: true }); await writeFile(cible, donnees); cause = ''; break;
    } catch (e) { cause = e.cause?.code ?? e.message; if (['ENOTFOUND', 'ECONNREFUSED', 'EAI_AGAIN'].includes(cause)) break; }
  }
  if (cause) console.log(`  absent : ${nom}.pdf (${cause}). À déposer à la main dans public/pdf, ou relancer « npm run assets ».`);
}
