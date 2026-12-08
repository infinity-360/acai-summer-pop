// Manifesto: o título sobe por máscara quando entra (a pichação é do motion/picho.js). A comanda corre sozinha (motion/ticker.js); os blocos de texto entram por marcos.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REDUZIDO } from './ease.js';

export function manifesto() {
  if (REDUZIDO) return;
  const linhas = document.querySelectorAll('.manifesto__titulo .linha > span');
  gsap.set(linhas, { yPercent: 115, opacity: 0 });
  const tl = gsap.timeline({ paused: true })
    .to(linhas, { yPercent: 0, duration: 0.8, ease: 'power4.out', stagger: 0.09 })
    .to(linhas, { opacity: 1, duration: 0.2, ease: 'none', stagger: 0.09 }, 0.09);
  ScrollTrigger.create({ trigger: '.manifesto__titulo', start: 'top 90%', once: true, onEnter: () => tl.play() });

  document.querySelectorAll('.manifesto .bloco').forEach((b) => {
    gsap.set(b, { y: 34, opacity: 0 });
    ScrollTrigger.create({ trigger: b, start: 'top 88%', once: true, onEnter: () => gsap.to(b, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }) });
  });
}
