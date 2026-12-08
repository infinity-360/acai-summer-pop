// Gaveta do menu: abre e fecha pelo botão, pelo fundo, pelo Esc e por qualquer link; devolve o foco ao botão.
export function menu(lenis) {
  const raiz = document.documentElement;
  const botao = document.querySelector('.nav__menu');
  const caixa = document.getElementById('menu');
  const gaveta = caixa.querySelector('.menu__gaveta');
  const abre = (sim) => {
    raiz.classList.toggle('menu-aberto', sim);
    botao.setAttribute('aria-expanded', String(sim));
    caixa.setAttribute('aria-hidden', String(!sim));
    if (sim) { lenis?.stop(); setTimeout(() => gaveta.querySelector('a, button')?.focus(), 60); }
    else { lenis?.start(); botao.focus({ preventScroll: true }); }
  };
  botao.addEventListener('click', () => abre(!raiz.classList.contains('menu-aberto')));
  caixa.querySelectorAll('[data-fecha]').forEach((el) => el.addEventListener('click', () => abre(false)));
  caixa.querySelectorAll('.menu__links a, .menu__pe a').forEach((a) => a.addEventListener('click', () => abre(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && raiz.classList.contains('menu-aberto')) abre(false); });
}
