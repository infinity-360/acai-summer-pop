// Lenis e ScrollTrigger no mesmo relógio (o do GSAP). No toque a rolagem é a nativa (o filtro devolve true: cancelar
// o touchend mataria o clique de todos os botões no celular).
// Teto: o alvo da roda nunca fica mais que TETO telas à frente da página, para um gesto violento não atravessar a
// passagem e o manifesto de uma vez. Nada de parada: o gesto nunca é engolido, só freado.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { REDUZIDO } from './ease.js';

gsap.registerPlugin(ScrollTrigger);

const TETO = 1.6;

export function criarScroll() {
  ScrollTrigger.config({ ignoreMobileResize: true });
  if (REDUZIDO) return null;
  const lenis = new Lenis({ lerp: 0.12, smoothWheel: true, syncTouch: false, anchors: { offset: -20 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  lenis.options.virtualScroll = (data) => {
    const { deltaY, event } = data;
    if (event.type.includes('touch') || event.ctrlKey || !deltaY) return true;
    const alvo = lenis.targetScroll;
    const dir = Math.sign(deltaY);
    const lim = lenis.animatedScroll + dir * TETO * innerHeight;
    const novo = dir > 0 ? Math.max(alvo, Math.min(alvo + deltaY, lim)) : Math.min(alvo, Math.max(alvo + deltaY, lim));
    data.deltaY = novo - alvo;
    if (Math.abs(data.deltaY) < 0.5) {
      if (event.cancelable) event.preventDefault();
      return false;
    }
    return true;
  };
  return lenis;
}
