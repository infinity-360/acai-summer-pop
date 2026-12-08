# Guia do projeto — Purpa

(Salve como `CLAUDE.md` na raiz do projeto se você usa o Claude Code, ou como `AGENTS.md` se usa o Codex, o Cursor ou outro agente. O conteúdo é o mesmo.)

Site da Purpa, uma açaiteria fictícia (açaí no copo, monte do seu jeito, loja e delivery). Vite sem framework, GSAP com ScrollTrigger, Lenis, fontes Dela Gothic One, Outfit e Rubik Wet Paint (Google Fonts). **Um cartaz de rua: bloco violeta chapado, o nome gigante que mostra uma foto por dentro e enche de tinta, o produto recortado como adesivo e uma pichação verde-limão por cima das palavras.** O código já vem pronto em `arquivos/src/`, a página no `arquivos/index.html` e as imagens em `arquivos/public/` (duas fotos de banco chegam pelo `npm run fotos`): o trabalho é montar, conferir e, depois, personalizar. A régua é site de premiação: os tempos, as curvas e as medidas estão acertados. Se algo parece "ok", ainda não está pronto.

## Arquitetura
- **Uma seção por arquivo.** O `index.html` só tem o `<head>` e a ordem das partes (`<!-- @secao hero -->` etc.); o plugin `secoes` do `vite.config.js` troca cada marca pelo `src/sections/<nome>.html`, no dev e no build. Cada parte tem o HTML e a folha dela lado a lado em `src/sections/` (`hero.html` e `hero.css`). Os textos, os preços e os dados estão nesses HTML; o JS não guarda texto.
- **O CSS é uma folha só**, `src/styles/site.css` (por `@import`, nesta ordem: as fontes do Google Fonts, `tokens.css`, `base.css` e a folha de cada seção), ligada por `<link>` no `<head>`. Antes dela, inline: o script que liga o tema (`?tema=`), a classe `js`, a `reduzido` e a `abertura-on`; a cor de fundo; a trava das transições; e o `preload` da foto das letras. Nunca importe CSS pelo JS: no dev do Vite ele chega depois dos módulos e a página pinta crua por um instante a cada recarregamento.
- **Módulos** (`src/motion/`; cada um explica o que faz no cabeçalho):

  | arquivo | o que faz |
  |---|---|
  | `src/main.js` | espera a fonte do nome carregar de verdade (até 2,5 s), liga tudo na ordem, tira a `abertura-on`, marca `assentou` depois de dois quadros e a `passou-hero` (o nome do topo some) |
  | `ease.js` | `REDUZIDO` (movimento reduzido) |
  | `smooth.js` | o Lenis no relógio do GSAP, com teto de 1,6 tela por gesto da roda; no toque, a rolagem nativa |
  | `ticker.js` | as faixas que correm sozinhas (ticker, faixa da passagem, fotos e bordas da comanda): repete até cobrir a tela mais larga, duplica o conjunto e acerta a velocidade em px/s; carrega as fotos da comanda quando ela chega perto |
  | `nome.js` | o nome gigante em SVG: mede a tinta das letras num canvas, ocupa a largura, estica a altura (teto de 1,75), põe a foto dentro (desesticada) e desenha a tinta em onda |
  | `abertura.js` | a abertura por tempo: zoom da foto, tinta subindo, copo pulando, complementos saltando, frases e botões |
  | `vivo.js` | depois da abertura: os complementos boiam e puxam para o cursor numa mola (`MOLA` 110, `ATRITO` 8,5); o copo inclina; usa as propriedades `translate` e `rotate` |
  | `monta.js` | o clique num complemento: o arco até a boca do copo, o copo amassa, o complemento nasce de novo |
  | `camadas.js` | saindo do hero, nome, copo e complementos se separam em profundidade |
  | `passagem.js` | a cena presa: a foto desce por dentro da moldura, a faixa anda, o copo-símbolo nasce e cresce até cobrir a tela |
  | `manifesto.js` | o título por máscara e os blocos de texto por marco |
  | `picho.js` | todo `.picho`: o risco passa e a palavra nova é pintada da esquerda para a direita |
  | `secoes.js` | as seções do meio: figurinhas presas à rolagem, copos do cardápio, celular e complementos marcados, fecho e copo do rodapé; `nomeRodape()` ajusta o nome gigante do rodapé à largura |
  | `menu.js` | a gaveta do menu: botão, fundo, Esc, links, foco |
- **Parâmetros de URL**: `?tema=uva|limao` troca a paleta; `?pronto` abre a página já montada (sem a abertura), o mesmo que acontece com movimento reduzido ou com um link que chega numa âncora.

## Design system
- **Cores em papéis**, nunca pelo nome (`tokens.css`): `--bloco` (o violeta: hero, manifesto, rodapé, cartão da franquia), `--tinta` (a letra gigante, os títulos, as bordas, as seções escuras), `--papel` (as seções claras, o botão claro), `--acento` (o verde-limão: botão principal, botão do menu, pichação, foco) e `--lilas` (o botão claro sobre o violeta). Os temas trocam esses papéis de uma vez; o `<style>` do `<head>` repete `--bloco` e `--tinta` para a primeira pintura.
- **Tipos**: `--f-nome` (Dela Gothic One) só no nome gigante; `--f-titulo` (Outfit) em tudo o mais, títulos em 900, caixa alta e espaçamento de −0,02em; `--f-picho` (Rubik Wet Paint) só na pichação.
- **Escala**: `--su` é 1 px de verdade a partir de 1280 de largura, encolhe abaixo e nunca cresce (no celular, a régua é 390). Títulos de seção em 64 px (72 no manifesto, 80 no fecho), corpo de 17–18; no celular, 38 a 44 e 16–19. `--margem` é a margem lateral (16 a 40 px).
- **Formas**: `--borda` (3 px, 2,5 no celular) na cor da tinta; `--sombra` dura, sem desfoque (4 px; 3 no celular). Botões (`.botao`, `.botao--acento`) em pílula com borda e sombra: afundam no hover e no clique. A borda de domos (cardápio e rodapé) é uma máscara de `radial-gradient` num `::before`.
- **O adesivo**: produto recortado com contorno branco grosso. O contorno vem pronto no arquivo (`fonte/imagens.mjs` engorda o alfa do recorte); não faça por `filter: drop-shadow` no navegador.
- **A pichação** (`.picho` em `manifesto.css`): `.picho__velha` (a palavra impressa), `.picho__risco` (o traço) e `.picho__nova`, um invólucro com a posição (`translate`, `rotate`) e um `<span>` dentro, que é o que o GSAP anima. Não junte os dois: no Safari o GSAP descarta o `translate` do CSS do elemento que ele anima e a palavra sai do lugar.

## Regras de movimento
- **A abertura é só do hero e é por tempo**, não por rolagem, e não é tela de carregamento: a página rola desde o primeiro quadro. Ela espera a fonte do nome (ou 2,5 s).
- **O nome é medido na fonte certa.** A medida da tinta das letras é a peça mais frágil do site: o `main.js` repete `document.fonts.load` até a fonte chegar. Não troque por um `await document.fonts.ready` simples nem tire a espera.
- **Texto entra por tempo, num marco**, uma vez. Preso à rolagem, só imagem: a passagem, as figurinhas, o celular, o nome e os complementos saindo do hero.
- **As faixas correm sozinhas e não acabam.** As duas metades da faixa precisam ser iguais (a animação anda −50%): o vão entre os itens vai em `padding` ou `margin` de cada item, nunca em `gap`.
- **GSAP e CSS no mesmo elemento**: o GSAP lê e reescreve o `transform`. Elemento com `translate` ou `rotate` no CSS que o GSAP também anima sai torto no Safari: ponha a posição num invólucro, ou deixe a rotação só com o GSAP.
- **Nada tem transição antes de `assentou`.** Sem a trava, as peças escondidas piscam na primeira pintura.
- **Freio sem parada**: o teto do Lenis segura um gesto violento, mas nunca engole o gesto nem prende a página. Não ponha seção presa por tempo nem `snap`.
- **Hover só com mouse** (`@media (hover: hover)`); foco do teclado e toque dão a mesma resposta. Todo clicável novo ganha os três.
- `prefers-reduced-motion`: sem abertura, sem Lenis, sem faixas correndo, sem mola, tudo no lugar (`.reduzido` no `<html>`).

## Celular: regras que não se quebram
- **Nunca rolar para o lado**, em nenhum momento (a abertura, o menu, a passagem, a fita inclinada). Se algo vazar, conserte a origem; `overflow-x: clip` no `html` e no `body` é só a rede de segurança (`clip`, não `hidden`, que quebra o `sticky` da passagem). A fita e as figurinhas, mais largas que a tela de propósito, ficam dentro de seções com `overflow-x: clip`.
- **O script nunca briga com o dedo.** No toque a rolagem é a do aparelho (o filtro do Lenis devolve `true` para o toque). Nunca cancele o `touchend` (mata o clique de todos os botões) e nunca chame `scrollTo` enquanto o dedo rola.
- **O palco não muda de tamanho a cada quadro.** Alturas em `svh`, nunca `100vh` nem `dvh` (a barra do Safari some e volta). O nome do hero reencaixa por `ResizeObserver`: ele só mexe em atributos do SVG, que é barato.
- **A primeira pintura nunca é crua.** CSS por `<link>`, a cor de fundo inline, as peças do hero escondidas até a abertura e o nome montado só com a fonte carregada.
- **Imagens**: tudo fora da primeira tela com `loading="lazy"`. Foto dentro de uma faixa que anda por animação não carrega sozinha no Safari: o `ticker.js` liga as da comanda quando ela chega perto (faça o mesmo numa faixa nova).
- Composição própria: o nome em duas linhas (`data-celular="PUR PA"` em `hero.html`), quatro complementos em volta do copo, a frase e os botões embaixo; o cardápio em 2 × 2; o celular desenhado embaixo do texto; os números da franquia em coluna; o rodapé em duas colunas. A quebra é 760 px.
- Alvos de toque de 44 px. Conferir em 390 × 844, 393 × 659 e 375 × 553 (iPhone com as barras do Safari), e no Safari de verdade o nome do hero e a pichação.

## Como checar
- `npm run build` sem erro e sem aviso de arquivo faltando.
- `npx vite preview`: o primeiro quadro é o violeta com o topo; o nome enche de tinta, o copo pula, os complementos saltam; recarregar nunca mostra a página crua; console limpo.
- Página parada no topo, em 1440 × 900, 1440 × 810, 1280 × 720 e 1920 × 1080: o nome de ponta a ponta; o copo inteiro, sem cortar no pé; os textos do pé sem encostar no copo nem nos complementos.
- **O adesivo de perto**: amplie o copo e as figurinhas a 300% e olhe o contorno branco. Não pode haver anel cinza do fundo antigo nem buraco no contorno.
- Rolando de cima a baixo, devagar e depressa, e de volta: a passagem cobre a tela sem borda serrilhada; as duas pichações aparecem inteiras ("QUATRO" fica por cima do topo da seção dele); as faixas nunca acabam; os copos pulam; o celular marca três complementos; o rodapé termina na faixa escura.
- Clique, teclado (Tab com o contorno verde-limão, Enter num complemento, Esc no menu) e toque em todo botão e link.
- Celular nos três tamanhos (nada rola para o lado) e o `dist/` numa subpasta, com um servidor estático de verdade (o prompt diz como): sem 404.

## Personalizar

Vale para qualquer mudança, agora ou depois.

### As três perguntas
1. É a demo, o site da pessoa, ou peças soltas?
2. Que material ela já tem (o logo e o símbolo, fotos do produto e dos complementos, da loja e da entrega, o cardápio com tamanhos e preços, os canais de pedido, os contatos, os números da franquia) e o que falta?
3. O que ela quer manter da demo (o nome que enche de tinta, o produto como adesivo, o clique que monta o copo, a passagem pelo símbolo, a pichação, a comanda, o cardápio de copos, as figurinhas, o celular do app, a franquia, o rodapé com o nome)?

### O que muda e onde

Os caminhos são de `src/sections/`, salvo quando dito.

| o quê | onde | precisa de material novo? |
|---|---|---|
| Nome da marca | `nav.html` (`.nav__nome` e o `aria-label`), `hero.html` (o `.sr` do `<h1>`, `data-nome` e `data-celular`), `fecho.html` (`.rodape__nome`, a faixa de baixo e o e-mail), o `<title>` e a `description` do `index.html`, o nome no app (`delivery.html`, `.app__marca`) e no título da franquia | não. Ver "O nome gigante" |
| Símbolo | o mesmo desenho em quatro lugares: `src/img/simbolo.svg` (o separador do ticker), `public/favicon.svg`, o `<svg>` do selo em `nav.html` e o `<svg class="passagem__simbolo">` em `passagem.html`. Ver "A passagem" | o símbolo dela, em SVG, de silhueta cheia |
| Ticker e faixa | `hero.html` (`.ticker__fila`, as frases) e `passagem.html` (`.faixa__fila`) | não. O JS repete as frases sozinho: três a seis curtas bastam |
| Hero | `hero.html`: as duas frases do pé (duas linhas cada), os botões e a linha do horário; os seis complementos (o `aria-label` de cada botão e a imagem) | o copo e os complementos dela, recortados (ver "Material da pessoa") |
| Manifesto | `manifesto.html`: o título (com a pichação: `.picho__velha`, a palavra riscada, e `.picho__nova`, a pintada, e o `.sr` com a frase que vale), o texto das duas bordas da comanda, as seis fotos (o `alt` de cada uma) e os dois blocos de texto | seis fotos quadradas da loja dela, se quiser trocar |
| Cardápio | `cardapio.html`: um `<a class="tamanho">` por tamanho (`--alt` é a altura do copo, de 0 a 1, e cresce da esquerda para a direita), o número, a unidade, o preço, a nota; o selo vai no tamanho que mais sai; as bases na lista | os preços dela. Três ou cinco tamanhos cabem: confira a largura nos dois aparelhos |
| Monte o seu | `monte.html`: o título com a pichação (ela tem de ser verdade: se são três grátis, troque a brincadeira ou tire o `.picho`), a frase do extra e as duas fileiras de figurinhas (imagem e nome) | as fotos dos complementos dela |
| Delivery | `delivery.html`: o título, o parágrafo, os três fatos, os botões (os `href` de exemplo apontam para a própria seção: troque pelo link do app e por `https://wa.me/55DDDNUMERO`) e a tela do app desenhado (a marca, os tamanhos, os complementos, o total) | o tempo de entrega de verdade; o link do app e o WhatsApp. Sem app próprio, troque "Baixar o app" pelo app de entrega que ela usa |
| Franquia | `franquia.html`: o título, o parágrafo, os três números, o botão e a foto. Sem franquia, tire a seção do `index.html` (e o link "Franquia" do menu e do rodapé) | os números da circular de oferta dela e uma foto da loja |
| Fecho e rodapé | `fecho.html`: o título (as duas linhas), os botões, o horário, o e-mail, o WhatsApp, as três redes (cada `<a>` com o `href` e o `aria-label`), os links e a faixa de baixo | os contatos |
| Menu | `nav.html`: os cinco links da gaveta, o botão e o horário do pé | não |
| Cores | `tokens.css` (os papéis e os temas `uva` e `limao`), a lista de temas no script do `<head>`, o `theme-color` e o `<style>` inline do `index.html` | não. Para adotar um tema como padrão, copie os papéis dele para o `:root`. O verde-limão sobre o violeta e a tinta quase preta são o contraste do cartaz: troque os dois juntos |
| Letras | `--f-nome`, `--f-titulo` e `--f-picho` em `tokens.css`, o `@import` do Google Fonts em `site.css` e o nome da fonte em `main.js` (`fonteDoNome`) | só fonte livre para uso comercial; para o nome, uma bem larga e pesada, sem letra fina |
| Seção nova | um HTML e um CSS em `src/sections/`, o `@import` do CSS em `site.css`, a marca `<!-- @secao nome -->` no `index.html` e, na `<section>`, um `id` | não |

### O nome gigante
- O hero escreve o nome de `data-nome` (computador) e de `data-celular` (celular), em `hero.html`. Cada espaço quebra a linha: na demo, `data-nome="PURPA"` dá uma linha e `data-celular="PUR PA"`, duas. Para duas palavras na mesma linha, use `&nbsp;` entre elas.
- Cada linha ocupa a largura inteira e estica a altura até 1,75 vez: palavra curta fica alta, palavra longa fica baixa. Nome de até umas sete letras funciona numa linha no computador; mais longo, ou de duas palavras, fica melhor em duas linhas também lá (`data-nome="AÇAÍ BOM"`).
- Parta onde as linhas ficam com larguras parecidas: cada linha é esticada até a largura toda, então uma linha de duas letras ao lado de uma de cinco fica com a letra muito maior.
- O rodapé ajusta o nome à largura sozinho (`nomeRodape()` em `secoes.js`).
- Trocou a letra do nome: troque o nome da fonte em `fonteDoNome()` (`main.js`), senão o nome é medido na fonte reserva e vaza da tela.

### A passagem
- O símbolo (`<svg class="passagem__simbolo">`, `viewBox="0 0 100 120"`) cresce até "o corpo" cobrir a tela: a conta está em `passagem.js` (`cobre()`, a meia altura do corpo, 29 unidades) e o ponto de onde ele cresce, no `transform-origin` (50% 74%) e no `translate` (−50% −74%) de `passagem.css`. Com outro símbolo, ache a parte mais larga e cheia dele (o miolo), ponha a origem no centro dela e acerte as 29 unidades para a meia altura dela. Um símbolo vazado no miolo (um anel, uma letra fina) nunca cobre a tela: aí use um círculo cheio com o símbolo dentro.
- A cor do símbolo é `--bloco`, a mesma do fundo do manifesto: é o que costura as duas cenas. Não mude uma sem a outra.

### Material da pessoa

O site não tem vídeo nem 3D: são 22 imagens. Para cada uma, do mais simples ao mais trabalhoso: (1) manter a da demo; (2) usar a foto da pessoa no formato certo; (3) gerar com as receitas de `arquivos/receitas/` (o `LEIA.md` dá a ordem e o que anexar como referência).

- **Toda foto nova passa pelo `fonte/imagens.mjs`.** Salve a foto em PNG em `fonte/bruto/`, com o nome da foto que ela substitui (`copo.png`, `complementos.png`, `fachada.png`, `f-entrega.png`...; a lista e os formatos estão em `fonte/bruto/LEIA.txt`), e rode `npm run imagens` da raiz do projeto. Ele grava em `public/img/` cada imagem na largura e com o nome que o HTML já usa, recorta o copo e os complementos e desenha o contorno de adesivo. Só mexe nas fotos que estão em `bruto/`. Nunca solte um JPG ou PNG grande direto em `public/img/`.
- **O copo**: de frente, inteiro, em pé, num fundo claro e liso, iluminado por igual. Ele aparece no hero, no cardápio (em quatro alturas), no app desenhado e no rodapé. O script imprime a proporção dele: ponha em `--copo-ar` (`hero.css`) e no `width`/`height` da `<img class="copo">`.
- **Os complementos**: duas folhas de seis, numa grade 3 × 2, um item sozinho por célula, de cima, em fundo claro e liso (ou doze fotos separadas: salve cada uma como `extra-<nome>.png` e o recorte sai igual). Mudaram os complementos, mude os nomes em `FOLHAS` (`imagens.mjs`), os arquivos citados em `hero.html` e `monte.html` e os nomes das etiquetas.
- **Os recortes**: no macOS (14 ou mais novo) o script recorta sozinho, pelo `fonte/recorta.swift`; em outro sistema, recorte antes com qualquer removedor de fundo e salve como `fonte/bruto/<nome>-recorte.png` (PNG transparente, do tamanho da foto). Depois, olhe o contorno a 300%.
- **As fotos da comanda**: seis, quadradas, da loja e de quem come (sem rosto em close, ou com autorização de imagem).
- **A foto de dentro das letras** (`janela.webp`) e **a da passagem** (`passagem.webp`) são de banco e vêm do `npm run fotos` (`fonte/fotos.mjs`). Para usar as suas: foto deitada de 2400 px, salva em WebP com o mesmo nome em `public/img/` (o sharp converte: `npx sharp-cli` ou um trecho como o de `fotos.mjs`). A das letras precisa de cor forte e quente em toda a área (ela só aparece dentro das letras, por um segundo); a da passagem, de um assunto no centro (o símbolo nasce no meio dela). Ao trocar, tire a linha dela de `fotos.mjs`, senão o script baixa a da demo por cima.
- **O app desenhado** é HTML (`delivery.html`): troque a marca, os tamanhos, os complementos e o total por texto. Um print do app de verdade dela também serve, numa `<img>` dentro de `.celular__tela`, em pé, na proporção 9 : 19.
- Diga à pessoa, sem rodeio: o copo, os complementos, as fotos da fita e a fachada da demo são gerados e não se "editam" por prompt. Ou ela manda as fotos dela, ou gera a série com as receitas, ou o site fica com as da demo até ter. Nenhuma imagem da demo leva marca nem letreiro, então todas servem a qualquer açaiteria.

### Regras ao trocar
- Nada de dado inventado como se fosse da pessoa: preço, tamanho, tempo de entrega, horário, número de lojas, investimento, retorno, contatos e redes que ela não mandou ficam `[preencher]` (nunca no hero nem num título).
- Franquia: os números (lojas, investimento, retorno) vêm da circular de oferta de franquia dela; promessa de retorno sem base é propaganda enganosa. Na dúvida, mostre só o que está na circular, ou tire a seção.
- A pichação tem de ser verdade: "QUATRO" por cima de "TRÊS" só se forem quatro grátis. O texto do cardápio e o do app dizem o mesmo número.
- Mantenha o que dá o efeito: o nome de ponta a ponta, com foto dentro e a tinta que enche; o produto recortado com contorno branco grosso e sombra dura; o bloco de cor chapado; a pichação em poucas palavras; o texto curto, em caixa alta, com humor.
- Os links da demo não ligam para ninguém: os botões de pedido, o WhatsApp, o e-mail e as redes são de exemplo. Troque todos e teste cada um antes de publicar.
- Nada de cidade real na demo; no site da pessoa, use o endereço dela.
- Termine com a lista do que ainda é da demo: as 22 imagens (o copo, os doze complementos, as seis fotos da comanda, a fachada e as duas fotos de banco), o nome, o símbolo, as frases do ticker, os quatro tamanhos com os preços, as cinco bases, os doze complementos e o preço do extra, os fatos do delivery, a tela do app, os números da franquia, o horário, o e-mail, os links de pedido e as redes.
