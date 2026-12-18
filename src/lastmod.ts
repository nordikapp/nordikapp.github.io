// Date de dernière modification d'une page, tirée de l'historique git des fichiers qui la produisent.
// Le déploiement doit cloner l'historique complet (fetch-depth: 0), sinon toutes les dates sont celles du dernier commit.
import { execFileSync } from 'node:child_process';

const cache = new Map<string, number>();
const commitTime = (file: string) => {
  if (!cache.has(file)) {
    let t = 0;
    try {
      t = Number(execFileSync('git', ['log', '-1', '--format=%ct', '--', file], { encoding: 'utf8' }).trim()) || 0;
    } catch {}
    cache.set(file, t);
  }
  return cache.get(file)!;
};

// Fichiers communs à toutes les pages (gabarit, styles, textes d'interface, identité).
const shared = ['src/layouts/Base.astro', 'src/styles/global.css', 'src/i18n.ts', 'src/site.config.ts', 'src/schema.ts'];

export const lastmod = (files: string[]) => {
  const t = Math.max(...[...shared, ...files].map(commitTime));
  return new Date((t || Date.now() / 1000) * 1000).toISOString();
};
