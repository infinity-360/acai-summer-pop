// Depois da abertura o hero não para: os complementos boiam devagar e, com mouse, cada um puxa para o lado do
// cursor numa mola subamortecida (passa um pouco do ponto e volta), com força pela "profundidade" de cada um.
// O copo só inclina de leve. Usa as propriedades `translate` e `rotate` (as transformações do GSAP ficam livres).
import gsap from 'gsap';
import { REDUZIDO } from './ease.js';

const MOLA = 110, ATRITO = 8.5; // atrito abaixo do crítico (2·√110 ≈ 21): sobra um balanço curto

export function vivo() {
  if (REDUZIDO) return;
  const hero = document.querySelector('.hero');
  const comMouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const pecas = [...hero.querySelectorAll('.hero__extra')].map((el, i) => ({
    el, prof: 18 + ((i * 7) % 5) * 9, base: parseFloat(getComputedStyle(el).getPropertyValue('--r')) || 0,
    fase: i * 1.7, amp: 5 + (i % 3) * 2.5, x: 0, y: 0, vx: 0, vy: 0,
  }));
  const copo = { el: hero.querySelector('.copo'), prof: 7, base: 0, fase: 0, amp: 0, x: 0, y: 0, vx: 0, vy: 0, copo: true };
  const todas = [...pecas, copo];
  const mouse = { x: 0, y: 0 };
  if (comMouse) {
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      mouse.y = ((e.clientY - r.top) / r.height) * 2 - 1;
    });
    hero.addEventListener('pointerleave', () => { mouse.x = 0; mouse.y = 0; });
  }

  // encostou num complemento: ele dá um pulinho com mola e ganha um empurrão para longe do cursor
  if (comMouse) for (const p of pecas) {
    p.el.addEventListener('pointerenter', () => {
      if (gsap.isTweening(p.el)) return;
      gsap.fromTo(p.el, { scale: 1.16 }, { scale: 1, duration: 0.9, ease: 'elastic.out(1, 0.32)', overwrite: 'auto' });
      p.vx += mouse.x >= 0 ? -260 : 260; p.vy -= 180;
    });
  }

  let visivel = true, antes = performance.now(), quadro = 0;
  new IntersectionObserver(([e]) => {
    visivel = e.isIntersecting;
    if (visivel && !quadro) { antes = performance.now(); quadro = requestAnimationFrame(passo); }
  }).observe(hero);

  function passo(agora) {
    quadro = 0;
    if (!visivel) return;
    const dt = Math.min(0.033, (agora - antes) / 1000); antes = agora;
    const t = agora / 1000;
    for (const p of todas) {
      const alvoX = mouse.x * p.prof, alvoY = mouse.y * p.prof * 0.6;
      p.vx += (MOLA * (alvoX - p.x) - ATRITO * p.vx) * dt; p.x += p.vx * dt;
      p.vy += (MOLA * (alvoY - p.y) - ATRITO * p.vy) * dt; p.y += p.vy * dt;
      const boia = Math.sin(t * 1.1 + p.fase) * p.amp;
      const giro = p.copo ? p.x * 0.22 : Math.sin(t * 0.8 + p.fase) * 4 + p.vx * 0.02;
      p.el.style.translate = `${p.x.toFixed(2)}px ${(p.y + boia).toFixed(2)}px`;
      p.el.style.rotate = `${(p.base + giro).toFixed(2)}deg`;
    }
    quadro = requestAnimationFrame(passo);
  }
  quadro = requestAnimationFrame(passo);
}
