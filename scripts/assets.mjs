// Copie en local le logo, les photos et les PDF publiés sur aveni-re.com.
// Lancé tout seul avant `dev` et `build`. Un fichier déjà présent n'est jamais retéléchargé :
// pour remplacer une image, dépose simplement la tienne sous le même nom.
import { access, mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const up = 'https://aveni-re.com/wp-content/uploads/';
const FICHIERS = [
  ['media/logo.png', up + '2026/02/LOGO1__1_-removebg-preview.png'],
  ['media/seminaire-incendie.jpg', up + 'elementor/thumbs/rawstudio-59-scaled-rw8n9jk2l44c9ibg0u9631ovch92ef9vfhh8rne7g8.jpg'],
  ['media/rh-awards.jpg', up + 'elementor/thumbs/912427920_1156957450429940_2551145496092515973_n-rwrpkpoaxsdg6brwi5f3ns16v0r7wo0y0mez63tsfs.jpg'],
  ['media/octobre-rose.jpg', up + 'elementor/thumbs/rawstudio-145-scaled-rvwvswtb0lda5nzuyriqjh5slm3nfa555karywrfp4.jpg'],
  ['media/cargo.jpg', up + '2025/08/cargo.jpg'],
  ['documents/notation.pdf', 'https://aveni-re.com/notation-financiere/'],
  ['documents/etats-financiers-2023.pdf', 'https://aveni-re.com/documents/etats-financiers-2023/'],
  ['documents/etats-financiers-2022.pdf', 'https://aveni-re.com/documents/etats-financiers-2022/'],
  ['documents/etats-financiers-2021.pdf', 'https://aveni-re.com/documents/etats-financiers-2021/'],
  ['documents/rapport-esg-2024.pdf', 'https://aveni-re.com/documents/Rapport-ESG-2024/'],
  ['documents/depliant-fr.pdf', 'https://aveni-re.com/depliant-fr/'],
  ['documents/depliant-en.pdf', 'https://aveni-re.com/depliant-en/'],
];

const present = p => access(p).then(() => true, () => false);

const resultats = await Promise.all(FICHIERS.map(async ([nom, url]) => {
  const cible = join('public', nom);
  if (await present(cible)) return null;
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(25_000) });
    const type = r.headers.get('content-type') ?? '';
    const attendu = nom.endsWith('.pdf') ? 'pdf' : 'image/';
    if (!r.ok || !type.includes(attendu)) throw new Error(`${r.status} ${type}`);
    await mkdir(dirname(cible), { recursive: true });
    await writeFile(cible, Buffer.from(await r.arrayBuffer()));
    return `  ok      ${nom}`;
  } catch (e) {
    return `  absent  ${nom} (${e.cause?.code ?? e.message})`;
  }
}));
const lignes = resultats.filter(Boolean);
if (lignes.length) console.log('Ressources aveni-re.com\n' + lignes.join('\n'));
