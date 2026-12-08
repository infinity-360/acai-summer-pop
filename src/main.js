import { criarScroll } from './motion/smooth.js';
import { montarNome } from './motion/nome.js';
import { abertura } from './motion/abertura.js';
import { vivo } from './motion/vivo.js';
import { camadas } from './motion/camadas.js';
import { monta } from './motion/monta.js';
import { manifesto } from './motion/manifesto.js';
import { passagem } from './motion/passagem.js';
import { tickers, fotosDasFaixas } from './motion/ticker.js';
import { pichos } from './motion/picho.js';
import { secoes, nomeRodape } from './motion/secoes.js';
import { menu } from './motion/menu.js';
import { tour } from './motion/tour.js';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const raiz = document.documentElement;
requestAnimationFrame(() => requestAnimationFrame(() => raiz.classList.add('assentou')));

// A fonte vem por @import dentro da folha: enquanto a folha do Google Fonts não chega, não existe @font-face, e o
// fonts.load resolve na hora, vazio (no Safari a tinta saía medida na fonte reserva e o nome vazava da tela).
// Por isso repete até a fonte carregar de verdade, com teto de 2,5 s.
async function fonteDoNome() {
  const fim = performance.now() + 2500;
  while (performance.now() < fim) {
    const faces = await document.fonts.load('100px "Dela Gothic One"').catch(() => []);
    if (faces.length) return;
    await new Promise((r) => setTimeout(r, 60));
  }
}

async function iniciar() {
  window.__purpa = true;
  // a fonte do nome precisa estar carregada para medir a tinta das letras
  await fonteDoNome();
  const pronto = !raiz.classList.contains('abertura-on');
  raiz.classList.remove('abertura-on');
  tickers();
  fotosDasFaixas();
  const lenis = criarScroll();
  nomeRodape();
  menu(lenis);
  const nome = montarNome();
  const tl = abertura(nome, { pronto });
  const depois = () => { vivo(); camadas(); monta(); };
  if (tl) tl.eventCallback('onComplete', depois); else depois();
  passagem();
  manifesto();
  pichos();
  secoes();
  tour();

  ScrollTrigger.create({
    trigger: '.hero', start: 'bottom 80px',
    onEnter: () => raiz.classList.add('passou-hero'), onLeaveBack: () => raiz.classList.remove('passou-hero'),
  });
}
iniciar();
