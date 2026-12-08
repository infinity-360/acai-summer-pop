// O nome gigante do hero, em SVG: cada linha mede a tinta das próprias letras e ocupa a largura do palco; a altura
// que sobra estica as letras (até um teto). Dentro das letras, a foto (desesticada para não deformar); por cima,
// a "tinta": um padrão com uma superfície em onda que sobe de baixo para cima, como o açaí enchendo o copo.
// Desktop: as linhas de data-nome; celular: as de data-celular. Cada espaço quebra a linha (para duas palavras na
// mesma linha, use &nbsp;).
const TETO_ESTICA = 1.75;
const CELULAR = matchMedia('(max-width: 760px)');
const NS = 'http://www.w3.org/2000/svg';

export function montarNome() {
  const palco = document.querySelector('.hero__palco');
  const caixa = palco.querySelector('.nome__linhas');
  const foto = './img/janela.webp';
  const estado = { tinta: 0, zoom: 1, fase: 0 };  // fase declarada: sem ela o GSAP avisa "Invalid property"
  let linhas = [];

  function mede(texto, fonte) {
    const ctx = document.createElement('canvas').getContext('2d');
    ctx.font = `100px ${fonte}`;
    const m = ctx.measureText(texto);
    return { x: -m.actualBoundingBoxLeft, y: -m.actualBoundingBoxAscent, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight, h: m.actualBoundingBoxAscent + m.actualBoundingBoxDescent };
  }

  function monta() {
    const textos = (CELULAR.matches ? caixa.dataset.celular : caixa.dataset.nome).split(' ');
    caixa.replaceChildren();
    linhas = textos.map((t, i) => {
      const svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('class', 'nome');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('preserveAspectRatio', 'none');
      svg.innerHTML = `<defs>
          <pattern id="nome-foto-${i}" patternUnits="userSpaceOnUse"><image href="${foto}" preserveAspectRatio="xMidYMid slice"/></pattern>
          <pattern id="nome-tinta-${i}" patternUnits="userSpaceOnUse"><path fill="var(--tinta)"/></pattern></defs>
        <text fill="url(#nome-foto-${i})">${t}</text><text fill="url(#nome-tinta-${i})">${t}</text>`;
      caixa.append(svg);
      const fonte = getComputedStyle(svg.querySelector('text')).fontFamily;
      const tinta = mede(t, fonte);
      svg.setAttribute('viewBox', `${tinta.x} ${tinta.y} ${tinta.w} ${tinta.h}`);
      const [padrao, padraoTinta] = svg.querySelectorAll('pattern');
      for (const [k, v] of Object.entries({ x: tinta.x - tinta.w, y: tinta.y - tinta.h, width: tinta.w * 3, height: tinta.h * 3 })) padraoTinta.setAttribute(k, v);
      return { svg, tinta, padrao, img: svg.querySelector('image'), onda: padraoTinta.querySelector('path'), i, n: textos.length, estica: 1 };
    });
    encaixa();
    pinta();
  }

  function encaixa() {
    const W = palco.clientWidth;
    const vao = parseFloat(getComputedStyle(caixa).rowGap) || 0;
    const H = palco.clientHeight - vao * (linhas.length - 1);
    const naturais = linhas.map((l) => (W * l.tinta.h) / l.tinta.w);
    const soma = naturais.reduce((a, b) => a + b, 0);
    const estica = Math.min(TETO_ESTICA, H / soma);
    linhas.forEach((l, k) => {
      l.estica = estica;
      const altura = naturais[k] * estica;
      l.svg.style.height = `${altura}px`;
      // a foto cobre o nome inteiro: cada linha mostra a sua faixa dela, sem deformar
      const { x, y, w, h } = l.tinta;
      const larg = w * 1.1 * estado.zoom;
      const alt = Math.max((larg / 1.5) / estica, h * 1.1 * estado.zoom) * 1.18;
      l.padrao.setAttribute('x', x - (larg - w) / 2);
      l.padrao.setAttribute('y', y + (h - alt) * ((k + 0.5) / l.n));
      l.padrao.setAttribute('width', larg); l.padrao.setAttribute('height', alt);
      l.img.setAttribute('width', larg); l.img.setAttribute('height', alt);
    });
  }

  // a onda: comprimento ~1/3 da linha, altura ~7% da letra na tela (desesticada); a fase anda enquanto enche
  function pinta() {
    for (const l of linhas) {
      const { w, h } = l.tinta;
      const comp = w / 3.2;
      const amp = Math.min(h * 0.07, (comp * 0.16)) / Math.max(1, l.estica * 0.75);
      const cheio = Math.min(1, Math.max(0, estado.tinta));
      // 0 = nível abaixo do pé (sem tinta); 1 = acima do topo, com folga para a crista sair inteira
      const nivel = (h + amp) - cheio * (h + amp * 3);
      l.onda.setAttribute('transform', `translate(${w} ${h})`);
      if (cheio >= 1) { l.onda.setAttribute('d', `M${-w} ${-h}H${w * 2}V${h * 2}H${-w}Z`); continue; }
      const fase = ((estado.fase || 0) % 1) * comp;
      let d = `M${-comp * 2 + fase} ${nivel}`;
      for (let x = -comp * 2 + fase; x < w + comp; x += comp) {
        d += `q${comp / 4} ${-amp} ${comp / 2} 0t${comp / 2} 0`;
      }
      d += `V${h * 2}H${-comp * 2}Z`;
      l.onda.setAttribute('d', d);
    }
  }

  monta();
  new ResizeObserver(encaixa).observe(palco);
  CELULAR.addEventListener('change', monta);
  return { estado, pinta, encaixa };
}
