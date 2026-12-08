// Baixa as duas fotos de banco da demo (Pexels, licença livre para uso comercial, sem atribuição obrigatória) e grava
// em public/img/, no tamanho que a página usa. Elas não vêm no pacote: vêm da fonte, por este script.
//
// uso (na raiz do projeto): npm run fotos
//
// - passagem.webp: a foto presa por trás do copo que cresce (a passagem do hero para o manifesto);
// - janela.webp: a foto de dentro das letras do nome, na abertura do hero.
// Créditos e páginas das fotos: arquivos/receitas/LEIA.md (e a seção "Personalizar" do guia, para trocar pelas suas).
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const SAI = join(import.meta.dirname, '..', 'public', 'img');
const cdn = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=2800`;

const FOTOS = [
  { id: 36457777, arquivo: 'passagem.webp', nome: 'tigela de açaí com colher de prata (y glmmes)' },
  { id: 34227829, arquivo: 'janela.webp', nome: 'tigela de açaí com frutas vermelhas' },
];

await mkdir(SAI, { recursive: true });
for (const f of FOTOS) {
  const resposta = await fetch(cdn(f.id));
  if (!resposta.ok) throw new Error(`não consegui baixar a foto ${f.id} (${resposta.status}): baixe pela página em arquivos/receitas/LEIA.md`);
  const original = Buffer.from(await resposta.arrayBuffer());
  await sharp(original).resize({ width: 2400, withoutEnlargement: true }).webp({ quality: 86, alphaQuality: 92 }).toFile(join(SAI, f.arquivo));
  console.log(`ok public/img/${f.arquivo}  ← ${f.nome}`);
}
