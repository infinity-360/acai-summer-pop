// A cena presa da passagem. A foto (com sobra) desce devagar por dentro da moldura; a faixa anda de lado.
// O símbolo da marca (o copo) nasce pequeno e inteiro, como um adesivo, fica um instante legível e depois cresce
// até o corpo do copo cobrir a tela: o violeta dele já é o fundo do manifesto, que vem logo abaixo.
import gsap from 'gsap';
import { REDUZIDO } from './ease.js';

export function passagem() {
  const simbolo = document.querySelector('.passagem__simbolo');
  // quanto o símbolo precisa crescer para o corpo do copo passar das quinas da tela
  // (largura pelo CSS, que não muda com a escala). O corpo do copo tem meia altura de 29 unidades (de 100 de
  // largura) e a boca mais estreita, embaixo, meia largura de 29: cresce até essas medidas passarem da tela.
  const cobre = () => {
    const u = parseFloat(getComputedStyle(simbolo).width) / 100;
    return (Math.max(innerWidth, innerHeight) / 2 / (29 * u)) * 1.3;
  };
  if (REDUZIDO) { gsap.set(simbolo, { scale: 1 }); return; }
  const st = { trigger: '.passagem', start: 'top bottom', end: 'bottom bottom', scrub: true };
  gsap.fromTo('.passagem__foto', { yPercent: -7, scale: 1.08 }, { yPercent: 5, scale: 1, ease: 'none', scrollTrigger: st });
  gsap.fromTo('.passagem__faixa', { xPercent: 0 }, { xPercent: -10, ease: 'none', scrollTrigger: st });

  gsap.set(simbolo, { scale: 0, rotation: -25 });
  gsap.timeline({ scrollTrigger: { trigger: '.passagem', start: 'top 30%', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true } })
    .to(simbolo, { scale: 1, rotation: 0, duration: 0.18, ease: 'back.out(2)' })
    .to(simbolo, { scale: 1.08, duration: 0.2, ease: 'none' })
    .to(simbolo, { scale: cobre, duration: 0.62, ease: 'power3.in' });
}
