// Faixas que correm sozinhas: repete as frases até a metade da faixa passar da tela mais larga provável e duplica
// o conjunto (a animação anda -50%, então as duas metades precisam ser iguais). A velocidade é em px/s.
// A comanda é mais larga que a tela (135vw, inclinada), por isso enche mais.
export function tickers() {
  const FAIXAS = [['.ticker__fila', 70, 1.1], ['.faixa__fila', 120, 1.1], ['.comanda__fotos', 55, 1.5], ['.comanda__texto', 45, 1.5]];
  for (const [sel, vel, folga] of FAIXAS) {
    for (const fila of document.querySelectorAll(sel)) {
      const base = [...fila.children];
      const alvo = Math.max(innerWidth, screen.width || 0, 1920) * folga;
      let n = 0;
      while (fila.scrollWidth < alvo && n++ < 40) for (const el of base) fila.append(copia(el));
      const metade = fila.scrollWidth;
      for (const el of [...fila.children]) fila.append(copia(el));
      fila.style.animationDuration = `${(metade / vel).toFixed(1)}s`;
    }
  }
}

// Foto com loading="lazy" dentro de uma faixa que anda por animação: o Safari só olha a posição do layout e não
// carrega as que entram pela animação. Quando a faixa chega a uma tela de distância, todas passam a carregar.
export function fotosDasFaixas() {
  const io = new IntersectionObserver((vistas) => {
    for (const v of vistas) if (v.isIntersecting) {
      for (const img of v.target.querySelectorAll('img[loading="lazy"]')) img.loading = 'eager';
      io.unobserve(v.target);
    }
  }, { rootMargin: '100% 0px' });
  for (const f of document.querySelectorAll('.comanda__fotos')) io.observe(f);
}

// as cópias são enfeite: o leitor de tela lê só o conjunto original
function copia(el) {
  const c = el.cloneNode(true);
  c.setAttribute('aria-hidden', 'true');
  for (const img of c.querySelectorAll('img')) img.alt = '';
  return c;
}
