// Tour 360 da loja (seção #tour): carrega o Pannellum só quando a seção chega perto, monta as três cenas
// (calçada, salão, balcão) com setas para andar e balões de informação, e liga as pílulas de cena.
// As fotos vêm tratadas de fonte/tour360.py (cor, tripé apagado, placas borradas). yaw 0 = meio da foto.
import { REDUZIDO } from './ease.js';

const seta = (yaw, pitch, cena, texto) => ({ yaw, pitch, type: 'scene', sceneId: cena, text: texto, cssClass: 'tour-ponto', createTooltipFunc: rotulo, createTooltipArgs: texto });
const info = (yaw, pitch, texto) => ({ yaw, pitch, type: 'info', cssClass: 'tour-ponto tour-info', createTooltipFunc: rotulo, createTooltipArgs: texto });
function rotulo(div, texto) {
  const s = document.createElement('span');
  s.textContent = texto;
  div.append(s);
}

const CENAS = {
  fachada: {
    title: 'Calçada', panorama: './img/tour/fachada.jpg', yaw: 0, pitch: 2,
    hotSpots: [seta(0, -6, 'salao', 'Entrar na loja'), info(144, 2, 'Em frente ao terminal urbano')],
  },
  salao: {
    title: 'Salão', panorama: './img/tour/salao.jpg', yaw: 0, pitch: 0,
    hotSpots: [seta(-83, -10, 'balcao', 'Ir ao caixa'), seta(86, -4, 'fachada', 'Sair pra rua'), info(0, 26, 'O mural da casa')],
  },
  balcao: {
    title: 'Balcão', panorama: './img/tour/balcao.jpg', yaw: 0, pitch: -6,
    hotSpots: [info(0, -22, 'Balcão de complementos'), seta(104, -8, 'salao', 'Voltar ao salão')],
  },
};

export function tour() {
  const vista = document.getElementById('tour-vista');
  if (!vista) return;
  const botoes = document.querySelectorAll('.tour__cena');
  let viewer = null;

  const marca = (id) => botoes.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cena === id)));
  const ir = (id) => {
    marca(id);
    if (viewer) viewer.loadScene(id);
    else carrega(id);
  };
  botoes.forEach((b) => b.addEventListener('click', () => ir(b.dataset.cena)));

  let carregando = null;
  function carrega(primeira = 'fachada') {
    carregando ??= import('pannellum/build/pannellum.js').then(() => {
      viewer = window.pannellum.viewer(vista, {
        default: {
          firstScene: primeira, autoLoad: true, hfov: innerWidth < 760 ? 90 : 105, minHfov: 50, maxHfov: 120,
          mouseZoom: false, // a roda continua rolando a página; o zoom fica nos botões
          showFullscreenCtrl: true, compass: false, sceneFadeDuration: 600,
          autoRotate: REDUZIDO ? 0 : -2, autoRotateInactivityDelay: 5000,
          strings: { loadingLabel: 'Carregando...', loadButtonLabel: 'Ver o tour', bylineLabel: '' },
        },
        scenes: CENAS,
      });
      viewer.on('scenechange', marca);
    });
    return carregando;
  }

  new IntersectionObserver((entradas, io) => {
    if (entradas.some((e) => e.isIntersecting)) { io.disconnect(); carrega(); }
  }, { rootMargin: '800px 0px' }).observe(vista);
}
