// Prepara as imagens do site a partir dos PNG de fonte/bruto/ (a lista e os formatos: fonte/bruto/LEIA.txt).
// uso: npm run imagens [-- nome...]    (sem nome: tudo o que estiver em bruto/; só mexe no que estiver lá)
// - copo.png: recortado (Vision, recorta.swift), contorno branco de adesivo, → public/img/copo.webp
// - complementos.png: grade 3 × 2, cada célula recortada e com contorno → public/img/extra-<nome>.webp
// - fachada.png e as f-*.png da comanda: fotos → public/img/fachada.webp e public/img/fotos/
// - janela.webp e passagem.webp (fotos de banco) não saem daqui: fonte/fotos.mjs
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { existsSync, mkdirSync, statSync } from 'node:fs';

const AQUI = import.meta.dirname;
const BRUTO = join(AQUI, 'bruto');
const SAI = join(AQUI, '..', 'public', 'img');
mkdirSync(SAI, { recursive: true });
const pedidos = process.argv.slice(2);
const quer = (n) => !pedidos.length || pedidos.includes(n);

// recorte com alfa: no macOS (14 ou mais novo) o recorta.swift faz sozinho; em outro sistema, recorte antes com
// qualquer removedor de fundo e salve como <nome>-recorte.png ao lado da foto. Um -recorte.png que já existe é usado
// como está; no macOS ele é refeito quando a foto é mais nova que ele.
function recorta(origem, destino) {
  if (existsSync(destino) && (process.platform !== 'darwin' || statSync(destino).mtimeMs >= statSync(origem).mtimeMs)) return;
  if (process.platform !== 'darwin') throw new Error(`falta ${destino}: recorte ${origem} com um removedor de fundo e salve com esse nome (PNG transparente)`);
  execFileSync('swift', [join(AQUI, 'recorta.swift'), origem, destino], { stdio: 'inherit' });
}

// contorno de adesivo: o alfa engordado vira uma silhueta branca por baixo do objeto
async function adesivo(png, borda) {
  const img = sharp(png).ensureAlpha();
  const { width, height } = await img.metadata();
  const pad = borda * 2;
  const base = await img.extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  // engorda o alfa (desfoque + corte duro, em passos separados: o sharp faria o corte antes do desfoque) e
  // suaviza só um pixel na borda
  const borrado = await sharp(base).extractChannel('alpha').blur(borda * 0.5).png().toBuffer();
  const duro = await sharp(borrado).threshold(24).png().toBuffer();
  const alfa = await sharp(duro).blur(0.6).extractChannel(0).raw().toBuffer();
  const W = width + pad * 2, H = height + pad * 2;
  const branco = await sharp({ create: { width: W, height: H, channels: 3, background: '#ffffff' } })
    .joinChannel(alfa, { raw: { width: W, height: H, channels: 1 } }).png().toBuffer();
  const junto = await sharp(branco).composite([{ input: base }]).png().toBuffer();
  return sharp(junto).trim({ threshold: 1 }).png().toBuffer();
}

async function salva(buf, nome, largura) {
  const s = sharp(buf).resize({ width: largura, withoutEnlargement: true });
  const meta = await s.clone().toBuffer({ resolveWithObject: true });
  await s.webp({ quality: 86, alphaQuality: 92 }).toFile(join(SAI, `${nome}.webp`));
  console.log(`${nome}.webp ${meta.info.width}×${meta.info.height} (ar ${(meta.info.width / meta.info.height).toFixed(3)})`);
}

if (quer('copo') && existsSync(join(BRUTO, 'copo.png'))) {
  const r = join(BRUTO, 'copo-recorte.png');
  recorta(join(BRUTO, 'copo.png'), r);
  const trim = await sharp(r).trim({ threshold: 1 }).png().toBuffer();
  await salva(await adesivo(trim, 14), 'copo', 900);
}

// folhas de complementos (grade 3 × 2): cada célula é recortada e ganha o contorno de adesivo
const FOLHAS = {
  complementos: ['morango', 'banana', 'granola', 'leite', 'pacoca', 'kiwi'],
  complementos2: ['uva', 'coco', 'granulado', 'castanha', 'avela', 'condensado'],
};
// uma folha em bruto/ é cortada nas seis células (extra-<nome>.png); doze fotos separadas com esses nomes também servem
for (const [folha, nomes] of Object.entries(FOLHAS)) {
  const src = join(BRUTO, `${folha}.png`);
  if (quer(folha) && existsSync(src)) {
    const { width, height } = await sharp(src).metadata();
    const cw = Math.floor(width / 3), ch = Math.floor(height / 2);
    for (let i = 0; i < 6; i++) {
      await sharp(src).extract({ left: (i % 3) * cw, top: Math.floor(i / 3) * ch, width: cw, height: ch }).toFile(join(BRUTO, `extra-${nomes[i]}.png`));
    }
  }
  for (const nome of nomes) {
    const cel = join(BRUTO, `extra-${nome}.png`);
    if (!(quer(folha) || quer(nome)) || !existsSync(cel)) continue;
    const r = join(BRUTO, `extra-${nome}-recorte.png`);
    recorta(cel, r);
    const trim = await sharp(r).trim({ threshold: 1 }).png().toBuffer();
    await salva(await adesivo(trim, 10), `extra-${nome}`, 420);
  }
}

if (quer('fachada') && existsSync(join(BRUTO, 'fachada.png'))) await salva(await sharp(join(BRUTO, 'fachada.png')).png().toBuffer(), 'fachada', 1400);

// fotos da comanda (quadradas): f-*.png; f-balcao é um recorte quadrado da janela
mkdirSync(join(SAI, 'fotos'), { recursive: true });
for (const f of ['f-loja', 'f-complementos', 'f-mural', 'f-tigela', 'f-mesas', 'f-balcao']) {
  const src = join(BRUTO, `${f}.png`);
  if (quer(f) && existsSync(src)) await salva(await sharp(src).resize(720, 720, { fit: 'cover' }).png().toBuffer(), `fotos/${f}`, 720);
}
// na demo, a do balcão é um recorte quadrado de uma foto deitada (janela.png); uma f-balcao.png própria vale antes
if (quer('f-balcao') && !existsSync(join(BRUTO, 'f-balcao.png')) && existsSync(join(BRUTO, 'janela.png'))) {
  const buf = await sharp(join(BRUTO, 'janela.png')).extract({ left: 0, top: 0, width: 1024, height: 1024 }).png().toBuffer();
  await salva(await sharp(buf).resize(720, 720).png().toBuffer(), 'fotos/f-balcao', 720);
}

// as duas fotos de banco (a da passagem e a de dentro das letras) saem do fonte/fotos.mjs (npm run fotos)

