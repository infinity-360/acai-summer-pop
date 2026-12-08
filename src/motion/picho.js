// Pichação: quando o título entra, o risco de tinta passa por cima da palavra impressa e a palavra nova é pintada
// da esquerda para a direita, com um tranco de mola no fim. Vale para todo .picho da página.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REDUZIDO } from './ease.js';

export function pichos() {
  if (REDUZIDO) return;
  for (const p of document.querySelectorAll('.picho')) {
    const risco = p.querySelector('.picho__risco'), nova = p.querySelector('.picho__nova > span');
    gsap.set(risco, { scaleX: 0, rotation: -4 }); // a rotação vem explícita: o WebKit perde o rotate do CSS
    gsap.set(nova, { clipPath: 'inset(-30% 100% -40% -10%)', scale: 1.12 });
    const tl = gsap.timeline({ paused: true, delay: 0.55 })
      .to(risco, { scaleX: 1, duration: 0.32, ease: 'power2.in' })
      .to(nova, { clipPath: 'inset(-30% -10% -40% -10%)', duration: 0.5, ease: 'power2.out' }, 0.25)
      .to(nova, { scale: 1, duration: 0.6, ease: 'back.out(3)' }, 0.25);
    ScrollTrigger.create({ trigger: p, start: 'top 80%', once: true, onEnter: () => tl.play() });
  }
}
