// Movimento das seções do meio: tudo por marcos (entra uma vez) ou preso à rolagem só onde é deslocamento.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REDUZIDO } from './ease.js';

const entra = (alvo, fn, start = 'top 82%') => ScrollTrigger.create({ trigger: alvo, start, once: true, onEnter: fn });

export function secoes() {
  // figurinhas: repete cada fileira para sobrar largura e anda em sentidos opostos com a rolagem
  for (const fila of document.querySelectorAll('.figurinhas__fila')) {
    for (const li of [...fila.children]) fila.append(li.cloneNode(true));
    if (REDUZIDO) continue;
    const s = Number(fila.dataset.sentido);
    const curso = () => innerWidth * 0.45;
    gsap.fromTo(fila, { x: () => (s < 0 ? 0 : -curso()) - innerWidth * 0.1 }, {
      x: () => (s < 0 ? -curso() : 0) - innerWidth * 0.1, ease: 'none',
      scrollTrigger: { trigger: '.figurinhas', start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
    });
  }
  if (REDUZIDO) { document.querySelectorAll('.chip[data-i]').forEach((c) => c.classList.add('marcado')); return; }

  // cardápio: os copos pulam do fio, do menor para o maior
  const copos = document.querySelectorAll('.tamanho__copo img');
  gsap.set(copos, { yPercent: 40, scale: 0.6, opacity: 0 });
  entra('.tamanhos', () => gsap.to(copos, { yPercent: 0, scale: 1, opacity: 1, duration: 0.7, ease: 'back.out(2)', stagger: 0.09, clearProps: 'transform' }), 'top 78%');

  // delivery: o celular sobe e endireita um pouco com a rolagem; os complementos se marcam sozinhos quando ele aparece
  gsap.fromTo('.celular__corpo', { y: 90, rotation: 16 }, {
    y: -50, rotation: 6, ease: 'none', scrollTrigger: { trigger: '.delivery', start: 'top bottom', end: 'bottom top', scrub: true },
  });
  const chips = [...document.querySelectorAll('.chip[data-i]')];
  entra('.celular', () => chips.forEach((c, i) => gsap.delayedCall(0.5 + i * 0.4, () => {
    c.classList.add('marcado');
    gsap.fromTo(c, { scale: 0.85 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });
  })), 'top 70%');

  // títulos de fecho por máscara; o copo do rodapé sobe espiando
  const linhas = document.querySelectorAll('.fecho__titulo .linha > span');
  gsap.set(linhas, { yPercent: 115, opacity: 0 });
  entra('.fecho__titulo', () => {
    gsap.to(linhas, { yPercent: 0, duration: 0.8, ease: 'power4.out', stagger: 0.1 });
    gsap.to(linhas, { opacity: 1, duration: 0.2, ease: 'none', stagger: 0.1, delay: 0.09 });
  }, 'top 88%');
  const copo = document.querySelector('.rodape__copo');
  gsap.set(copo, { yPercent: 70, rotation: 20 });
  entra('.rodape__palco', () => gsap.to(copo, { yPercent: 0, rotation: 8, duration: 1, ease: 'back.out(1.6)' }), 'top 85%');
}

// o nome do rodapé ocupa a largura toda (mede e ajusta a fonte)
export function nomeRodape() {
  const el = document.querySelector('.rodape__nome');
  const ajusta = () => {
    el.style.setProperty('--fs-nome', '100px');
    const w = el.scrollWidth;
    el.style.setProperty('--fs-nome', `${(100 * el.parentElement.clientWidth * 0.96) / w}px`);
  };
  ajusta();
  new ResizeObserver(ajusta).observe(el.parentElement);
}
