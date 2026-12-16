import 'server-only';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** Renvoie l'adresse d'un fichier de /public s'il existe, sinon null : l'appelant affiche alors son dessin de repli. */
export const media = (nom?: string) => (nom && existsSync(join(process.cwd(), 'public', nom)) ? `/${nom}` : null);
