import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { pagina } from '../src/pagina.mjs';
import { split, filtro } from './diagramas.mjs';

export async function build() {
  await mkdir('dist', { recursive:true });
  await cp('public','dist',{recursive:true});
  await mkdir('dist/assets/diagramas',{recursive:true});
  await Promise.all([
    writeFile('dist/index.html', pagina()),
    writeFile('dist/assets/diagramas/split.svg', split()),
    writeFile('dist/assets/diagramas/filtro.svg', filtro()),
    ...['estilo.css','site.js'].map(async nome => writeFile('dist/'+nome, await readFile('src/'+nome))),
  ]);
}
if (process.argv[1] && import.meta.url===pathToFileURL(resolve(process.argv[1])).href) {
  await build();
  console.log('Site estático gerado em dist/');
}

