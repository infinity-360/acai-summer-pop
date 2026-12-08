// Abertura do hero, por tempo: o nome nasce como janela para a foto do açaí, enche de tinta de baixo para cima,
// o copo pula do chão para a frente do nome e os complementos saltam de trás dele e grudam em volta como adesivos.
import gsap from 'gsap';

export function abertura(nome, { pronto }) {
  const copo = document.querySelector('.hero__copo');
  const extras = [...document.querySelectorAll('.hero__extra')];
  const linhas = document.querySelectorAll('.hero__frase .linha > span');
  const extrasBase = document.querySelectorAll('.hero__botoes .botao, .hero__hora');
  const fila = [copo, ...extras, ...document.querySelectorAll('.hero__base > *')];

  if (pronto) {
    nome.estado.tinta = 1; nome.pinta();
    return null;
  }
  gsap.set(fila, { visibility: 'visible' });
  gsap.set(copo, { yPercent: 115, rotate: -8 });
  // cada complemento sai do centro do copo
  for (const el of extras) {
    const cx = copo.offsetWidth / 2 - (el.offsetLeft + el.offsetWidth / 2);
    const cy = copo.offsetHeight * 0.35 - (el.offsetTop + el.offsetHeight / 2);
    gsap.set(el, { x: cx, y: cy, scale: 0.2, opacity: 0, rotate: gsap.utils.random(-60, 60) });
  }
  gsap.set(linhas, { yPercent: 115, opacity: 0 });
  gsap.set(extrasBase, { y: 16, opacity: 0 });

  const tl = gsap.timeline({ delay: 0.15 });
  tl.fromTo(nome.estado, { zoom: 1.25 }, { zoom: 1, duration: 1.9, ease: 'power2.out', onUpdate: nome.encaixa }, 0)
    .to(nome.estado, { tinta: 1, fase: 2.4, duration: 1.15, ease: 'power2.inOut', onUpdate: nome.pinta }, 0.8)
    .to(copo, { yPercent: 0, rotate: 0, duration: 0.85, ease: 'back.out(1.5)' }, 1.35)
    .to(extras, {
      x: 0, y: 0, scale: 1, opacity: 1, rotate: 0, duration: 0.7, ease: 'back.out(2.2)',
      stagger: { each: 0.055, from: 'random' },
    }, 1.75)
    .to(linhas, { yPercent: 0, duration: 0.7, ease: 'power4.out', stagger: 0.07 }, 1.6)
    // a linha só acende quando as maiúsculas chegam à borda (senão o acento aparece sozinho antes)
    .to(linhas, { opacity: 1, duration: 0.2, ease: 'none', stagger: 0.07 }, 1.69)
    .to(extrasBase, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.06 }, 1.95)
  return tl;
}
