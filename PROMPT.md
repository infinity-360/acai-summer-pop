# Purpa: site de açaiteria com o nome gigante que enche de açaí, o copo que pula na frente e o símbolo que cresce até cobrir a tela

## Antes de começar: pergunte

Antes de escrever qualquer código, faça estas perguntas, uma por vez e em linguagem simples (a pessoa pode não ser programadora):

1. **O que você quer fazer com este site?**
   - **Montar a demo como ela é**, para ver funcionando e trocar depois.
   - **Fazer o meu site** (de açaiteria, ou de um negócio vizinho: sorveteria, casa de milk-shake, poke, lanchonete, loja de bebidas, qualquer marca de rua com um produto fotogênico) com esta estrutura e este movimento.
   - **Usar só algumas peças** (o nome gigante com foto dentro que enche de tinta, o produto recortado como adesivo com as peças em volta que voam para dentro dele no clique, a faixa de frases que corre sozinha, o símbolo que cresce sobre uma foto presa até cobrir a tela, a palavra riscada e pichada por cima, a fita inclinada de fotos que corre sem fim, o cardápio de tamanhos com os copos crescendo, as figurinhas em duas fileiras, o celular desenhado com o app, o cartão de franquia, o rodapé com o nome cortado no pé) num site que já tenho.
2. Se for o site dela: o nome da açaiteria, os tamanhos e os preços, as bases, os complementos (e quantos vão por conta da casa), o horário, os canais de pedido (app próprio, WhatsApp, apps de entrega), o tempo de entrega, o e-mail e as redes, se tem franquia (e os números dela) e **que material já tem** (o logo, fotos do copo, dos complementos, da loja, da entrega). Avise desde já:
   - **o site é feito de imagens recortadas**: o copo e os doze complementos aparecem sem fundo, com um contorno branco de adesivo. Para o recorte sair limpo, cada um é fotografado de frente (o copo) ou de cima (os complementos), inteiro, num fundo claro e liso;
   - o copo, os complementos, as fotos da fita e a fachada da demo são gerados, e as duas fotos de açaí (a de dentro das letras e a da passagem) são de banco: não dá para "pôr o meu copo" por prompt. Ou a pessoa manda as fotos dela, ou o site fica com as da demo até ter, ou a série é gerada com as receitas de `arquivos/receitas/`;
   - **o nome da marca é o desenho do hero**: ele ocupa a largura inteira, numa linha no computador e em duas no celular ("PUR" e "PA"). Funciona com nome curto, de uma palavra, de até umas sete letras (o guia explica como partir no celular). O símbolo da demo é um copo de açaí em silhueta: a passagem usa o símbolo dela, se tiver um com silhueta forte;
   - **a pichação brinca com uma palavra do título** ("COPO" riscado, "BALDE" pintado; "TRÊS" riscado, "QUATRO" pintado): com o cardápio dela, a brincadeira precisa ser verdade (se são três complementos grátis, o título muda);
   - **preço, tempo de entrega e número de franquia não se inventam**: sem os dela, ficam marcados `[preencher]` ou a peça sai. Os números de franquia (lojas, investimento, retorno) só com os da circular de oferta dela.
3. Se forem peças: quais, e onde está o site que vai recebê-las.

Depois, em qualquer caminho, **monte primeiro a demo completa como descrita abaixo** e confira que ela roda: é o caminho testado e fica de referência. Só então aplique a marca ou extraia as peças, seguindo a seção "Personalizar" do guia. Termine com uma lista curta do que ainda é da demo e do que falta a pessoa mandar.

## A demo

Construa o site da **Purpa** (açaiteria fictícia: açaí no copo, monte do seu jeito, loja e delivery). Leia antes o guia do projeto desta pasta (`CLAUDE.md`, ou `AGENTS.md` no Codex e outros agentes: arquitetura, design system, as regras do movimento e do celular, como conferir e como personalizar) e olhe as imagens em `arquivos/conceito/`: são prints do site pronto, o alvo de cada momento, em `-desktop` (1440 × 900) e `-mobile` (390 × 844): `01-hero`, `02-passagem` (o copo-símbolo crescendo sobre a foto), `03-manifesto`, `04-cardapio`, `05-monte`, `06-delivery`, `07-franquia`, `08-fecho`, `09-rodape` (o fim da página) e `10-menu` (o menu aberto). Só no celular: as continuações `03b`, `04b` e `06b` das seções mais altas que a tela.

**Tudo o que o site usa já vem pronto em `arquivos/`:** o `index.html`, o `vite.config.js` (com o plugin que monta as seções), o código inteiro em `arquivos/src/` (nove seções em `src/sections/`, cada uma com o HTML e a folha de estilo dela, três folhas em `src/styles/`, o `main.js`, o símbolo em `src/img/simbolo.svg` e treze módulos em `src/motion/`) e, em `arquivos/public/`, o ícone e 20 imagens. Duas fotos de banco não vêm no pacote: o script `fonte/fotos.mjs` baixa (`npm run fotos`). Use tudo isso como está: não gere imagem nova, não reescreva os módulos e não troque nada por uma versão "mais simples". O trabalho é montar o projeto, instalar as dependências com as versões certas, copiar os arquivos para o lugar, baixar as duas fotos e conferir.

A ideia da página: **um cartaz de rua que vende açaí.** Bloco violeta chapado, letra preta gigante, verde-limão de pichação e o produto recortado como adesivo, com atitude e bom humor. Três coisas seguram a página, e elas são o produto: os tempos, as curvas e as medidas estão acertados e não se mexem.
- **O nome que enche de açaí.** PURPA ocupa a largura inteira do hero. Na abertura as letras são janelas para uma foto de açaí; depois uma tinta escura sobe de baixo para cima, com a superfície em onda, como o açaí enchendo o copo, e o copo pula do chão para a frente do nome.
- **O produto como adesivo.** O copo e os complementos recortados, com contorno branco grosso, boiam em volta, puxam para o lado do cursor com mola e, no clique, voam para dentro do copo.
- **A passagem pelo símbolo.** Sobre uma foto de açaí presa na tela, o símbolo da marca (um copo em silhueta) nasce pequeno, fica legível um instante e cresce até o corpo dele cobrir a tela: o violeta do copo já é o fundo da seção seguinte.

Nível de acabamento: site de premiação, com cara de marca de consumo jovem. Textos curtos, em caixa alta, gritados e bem-humorados.

---

## Parte 1 — O site

### Marca e tom
- **Purpa** (fictícia, de "polpa" + "púrpura"), em português do Brasil. Fala de açaí grosso, batido na hora, monte do seu jeito, delivery que chega geladinho. Fala com "você" e com gíria leve ("Bateu vontade?"). Nenhuma cidade.
- O símbolo é o copo em silhueta: a colher, a cobertura em domo, a tampa e o corpo (`src/img/simbolo.svg` e `public/favicon.svg`; o mesmo desenho, em SVG, no selo do topo e na passagem). O domo da cobertura volta como borda recortada em domos no cardápio e no rodapé. O e-mail (`oi@purpa.exemplo`) e os links de pedido e redes são de exemplo.
- Cores em papéis (`src/styles/tokens.css`), nunca pelo nome: `--bloco` `#7a22e6` (o violeta do hero, do manifesto e do rodapé), `--tinta` `#170a1f` (a letra gigante, os títulos, as bordas e as seções escuras), `--papel` `#fff6ea` (as seções claras), `--acento` `#c6ff3d` (o verde-limão: botão do menu, botão principal, pichação) e `--lilas` (o botão claro sobre o violeta). `?tema=uva` e `?tema=limao` trocam a paleta.
- Tipos (Google Fonts, livres para uso comercial): **Dela Gothic One** só no nome gigante (hero e rodapé); **Outfit** de 500 a 900 em todo o resto, títulos em 900 e caixa alta; **Rubik Wet Paint**, um pincel escorrido, só na pichação.
- Formas: bordas de 3 px na cor da tinta, sombra dura de 4 px sem desfoque (`--sombra`), botões em pílula que afundam no hover e no clique.

### O motion da casa (os números)
- **A abertura é por tempo** (`src/motion/abertura.js`, uns 2,6 s, sem tela de carregamento): a foto dentro das letras sai de um zoom de 1,25 em 1,9 s; aos 0,8 s a tinta sobe nas letras em 1,15 s, com a onda andando; aos 1,35 s o copo pula do chão (0,85 s, com um passo além do ponto); aos 1,75 s os complementos saltam de dentro do copo e grudam em volta (0,7 s, em ordem sorteada, 55 ms entre um e outro); as frases sobem por máscara e os botões chegam por último. Com `?pronto`, movimento reduzido ou link com âncora, a página nasce montada.
- **O hero vive** (`vivo.js`): os complementos boiam devagar e, com mouse, cada um puxa para o lado do cursor numa mola subamortecida (passa um pouco do ponto e volta), com força pela profundidade; o copo só inclina. **Clique num complemento** (`monta.js`): ele voa num arco até a boca do copo, afunda, o copo amassa com mola e o complemento nasce de novo no lugar.
- **Rolagem saindo do hero** (`camadas.js`): o nome desce devagar, o copo sobe um pouco e os complementos sobem mais rápido, cada um girando.
- **Entradas por marco**: títulos sobem por máscara, linha por linha; a pichação risca e pinta (`picho.js`); os copos do cardápio pulam do fio; o celular marca os complementos. Cada uma entra uma vez, por tempo, quando chega à tela.
- **Preso à rolagem, só imagem**: a passagem (a foto e o símbolo), as figurinhas e o celular do delivery. Texto nunca fica preso à rolagem.
- **Faixas que correm sozinhas** (`ticker.js`): o ticker do topo, a faixa da passagem e a comanda do manifesto. Sem fim e sem buraco, em qualquer largura de tela.
- Rolagem suave com o Lenis (com teto: o alvo da roda nunca fica mais que 1,6 tela à frente); no toque, a rolagem é a do aparelho.

### 01 — Hero (uma tela)
- Fundo violeta. No alto, o topo: o selo redondo com o copo e o nome "Purpa" (que some quando a página passa do hero), o botão "Cardápio" e o botão redondo verde-limão do menu. Logo abaixo, entre dois fios pretos, o **ticker** com as frases da casa separadas pelo copo-símbolo: "Açaí grosso de verdade", "Batido na hora", "Monte do seu jeito", "Chega geladinho", "Todo dia até as 23h".
- **PURPA gigante** de ponta a ponta, em SVG (`nome.js`): cada linha mede a tinta das próprias letras e ocupa a largura do palco; a altura que sobra estica as letras (até 1,75 vez). Dentro delas, a foto de açaí (desesticada para não deformar); por cima, a tinta que enche.
- **O copo** recortado, em pé no chão, no meio, na frente do nome; em volta, **seis complementos** (morango, banana, granola, leite em pó, paçoca, kiwi), cada um um botão ("Pôr morango no copo").
- No pé, nos dois cantos: à esquerda, "AÇAÍ GROSSO, BATIDO NA HORA" e os botões "Pedir agora" (verde-limão) e "Ver cardápio"; à direita, "DO SEU JEITO, ATÉ A SUA PORTA" e "Todo dia, das 11h às 23h · loja e delivery".
- No celular: o nome em duas linhas (PUR / PA), o copo no meio, quatro complementos (paçoca e kiwi saem), a frase da esquerda e os dois botões embaixo.

### 02 — A passagem
- Uma cena presa de 2,7 telas: a foto de açaí com a colher ocupa a tela e desce devagar por dentro da moldura; uma faixa "BATIDO NA HORA" anda de lado no alto. Por cima, o **copo-símbolo** violeta nasce girando, fica legível um instante e depois cresce (`passagem.js`) até o corpo dele passar das quinas da tela: o violeta cobre tudo e o manifesto, logo abaixo, já está nessa cor. O traço do símbolo fica nítido em qualquer tamanho.

### 03 — Manifesto
- "SEMPRE CABE / MAIS UM COPO" (72 px), no eixo da página. "COPO" é riscado por um traço verde-limão e "BALDE" é pintado embaixo, no pincel escorrido, da esquerda para a direita, com um tranco de mola no fim.
- **A comanda**: uma fita escura inclinada (−4°, de borda a borda e além) com seis fotos quadradas de borda clara e o texto de pedido nas duas bordas ("Pedido 0412 · 500 ml · açaí tradicional · morango..."), separadas por fios tracejados. As fotos e as duas bordas correm sozinhas, sem fim (as bordas em sentidos opostos).
- Dois blocos de texto em caixa alta, que entram por marco.

### 04 — Cardápio
- Fundo creme, com a borda de cima recortada em domos. "ESCOLHE O TAMANHO" e "Todos batidos na hora, na base que você quiser, com quatro complementos por conta da casa."
- **Quatro copos em pé sobre um fio**, crescendo da esquerda para a direita (300 ml, 500 ml, 700 ml e 1 litro), cada um com o número gigante, o preço numa pílula (R$ 15,90, R$ 22,90, R$ 28,90, R$ 36,90) e uma nota ("Pra matar a vontade", "O clássico", "Pra dividir (ou não)", "O balde"). Os copos pulam do fio quando a seção entra; no hover o copo pula e o preço acende em verde-limão. No 500 ml, o selo "O mais pedido" pendurado num barbante, balançando.
- Embaixo, as bases como etiquetas tortas: Tradicional, Com banana, Com morango, Zero açúcar, Cupuaçu.
- No celular: os quatro copos em 2 × 2, com fios.

### 05 — Monte o seu
- "~~TRÊS~~ QUATRO COMPLEMENTOS POR CONTA DA CASA": o mesmo risco e a mesma pichação, com "QUATRO" pintado por cima de "TRÊS". "São doze para escolher. Quer mais? Cada extra sai por R$ 3."
- **Doze complementos como figurinhas** (recortados, contorno branco, sombra dura), com o nome numa etiqueta escura, em duas fileiras que andam em sentidos opostos com a rolagem, de borda a borda. No hover, a figurinha cresce e gira.

### 06 — Delivery
- Seção escura. À esquerda: "PEDE QUE CHEGA GELADINHO", um parágrafo, três fatos com fios ("Até 40 min", "Embalagem térmica", "Monte no app") e os botões "Baixar o app" e "Pedir no WhatsApp".
- À direita, **um celular desenhado em HTML** (não é imagem: o cliente troca pelo app dele), inclinado, sobre um círculo violeta: a tela "Monte o seu" com o copo, os tamanhos, os complementos ("3 de 4 grátis") e o total com o botão "Pedir". O celular sobe e endireita com a rolagem, e três complementos se marcam sozinhos, um a um, quando ele aparece.

### 07 — Franquia
- Um cartão violeta de borda grossa: "ABRA UMA PURPA", um parágrafo, três números com fios (84 lojas abertas, investimento a partir de R$ 160 mil, retorno médio em 18 meses), o botão "Quero ser franqueado" e a foto da fachada inclinada. "Franquia" pichado ao fundo, no pé do cartão.

### 08 — Fecho e rodapé
- Seção escura: "BATEU VONTADE? / A GENTE BATE NA HORA." (a primeira linha em violeta, a segunda em creme), por máscara, e os botões "Pedir agora" e "Ver cardápio".
- **O rodapé** violeta sobe com a borda de domos: quatro colunas (Horário, Contato, Siga com três redes em círculos, Navegar), o **nome PURPA gigante**, ajustado à largura pelo JS e cortado no pé pela faixa escura de baixo, e o copo espiando da direita, que sobe girando quando o rodapé entra. A faixa: "© 2026 Purpa Açaí" e "Açaí grosso, batido na hora". A página termina nessa faixa.

### Menu
- O botão verde-limão abre uma gaveta escura pela direita em 0,25 s, com tudo já no lugar: cinco links grandes (Cardápio, Monte o seu, Delivery, Franquia, Contato), "Pedir agora" e o horário. Fecha pelo X, pelo fundo, pelo Esc e por qualquer link; os links levam à seção com rolagem suave.

### Interações e acessibilidade
- Todo clicável tem hover, foco visível (contorno verde-limão) e resposta ao clique e ao toque: o botão afunda na sombra; o complemento do hero dá um pulo com mola e ganha sombra; o copo do cardápio pula; a figurinha cresce; o link do rodapé ganha o fio; a rede afunda.
- O hero, o topo e a passagem não selecionam texto (são peça gráfica); o resto seleciona.
- `prefers-reduced-motion`: tudo no lugar, sem abertura, sem faixas correndo, sem rolagem suave.

---

## Parte 2 — Como construir (stack)

- **Vite sem framework**: HTML, CSS e JS puros. Crie o arquivo `package.json` escrevendo-o direto (não use `npm init` nem um template do `npm create`, que trazem campos e arquivos a mais), com `"type": "module"`, `"private": true` e os scripts `"dev": "vite"`, `"build": "vite build"`, `"preview": "vite preview"`, `"imagens": "node fonte/imagens.mjs"` e `"fotos": "node fonte/fotos.mjs"` (nome e versão à sua escolha), e instale com versão travada, escrito por extenso (`npm install`, não `npm i`), um comando por linha:
  - `npm install -E gsap@3.15.0 lenis@1.3.26`;
  - `npm install -E -D vite@8.3.5 sharp@0.35.5` (dependências de desenvolvimento: o Vite e o sharp, que os scripts de `fonte/` usam para gravar as imagens).
- **Copie os arquivos** com `cp` (as pastas inteiras de uma vez, um comando por linha, sem encadear com `&&`: em sessões com permissões restritas, comando composto pede aprovação):

  | de | para |
  |---|---|
  | `arquivos/index.html` | a raiz |
  | `arquivos/vite.config.js` | a raiz (o plugin `secoes` troca cada `<!-- @secao nome -->` por `src/sections/nome.html`; `base: './'`: o `dist/` abre em qualquer pasta da hospedagem) |
  | `arquivos/src/` (a pasta inteira) | `src/` |
  | `arquivos/public/` (a pasta inteira) | `public/` |
  | `arquivos/fonte/` (a pasta inteira) | `fonte/` (os scripts das imagens; eles gravam em `public/img/` a partir da pasta onde estão, por isso moram na raiz) |

  Os comandos, da raiz do projeto: `cp arquivos/index.html .`, `cp arquivos/vite.config.js .`, `cp -R arquivos/src src`, `cp -R arquivos/public public` e `cp -R arquivos/fonte fonte` (sem barra no fim do nome da pasta). Copie antes de existir uma pasta `src/`, `public/` ou `fonte/` na raiz (senão o `cp -R` cria `src/src/`); se alguma já existir de uma tentativa anterior, apague-a antes de copiar. A pasta `arquivos/` continua onde está: não entra no site nem no `dist/`.

  Confira depois da cópia: `src/main.js` e `src/img/simbolo.svg`; `src/motion/` com 13 módulos (`abertura.js`, `camadas.js`, `ease.js`, `manifesto.js`, `menu.js`, `monta.js`, `nome.js`, `passagem.js`, `picho.js`, `secoes.js`, `smooth.js`, `ticker.js`, `vivo.js`); `src/sections/` com 18 arquivos, um HTML e um CSS de cada parte (`nav`, `hero`, `passagem`, `manifesto`, `cardapio`, `monte`, `delivery`, `franquia`, `fecho`); `src/styles/` com `site.css`, `tokens.css` e `base.css`; `public/favicon.svg`; `public/img/` com 20 arquivos (`copo.webp`, `fachada.webp`, doze `extra-<nome>.webp` e, em `img/fotos/`, seis `f-<nome>.webp`); `fonte/imagens.mjs`, `fonte/fotos.mjs`, `fonte/recorta.swift` e `fonte/bruto/LEIA.txt`.
- **Baixe as duas fotos de banco**: `npm run fotos`. O script baixa do Pexels (licença livre, inclusive comercial) e grava `public/img/janela.webp` (a foto de dentro das letras) e `public/img/passagem.webp` (a da passagem), no tamanho que a página usa. Precisa de internet; se falhar, `arquivos/receitas/LEIA.md` tem as páginas das fotos. Sem elas, o nome abre vazio e a passagem fica sem foto.
- **CSS numa folha só, por `<link>`**: o `arquivos/index.html` já traz, no `<head>`, o script que liga o tema e a abertura antes de qualquer arquivo, a cor de fundo inline, a trava das transições, o `preload` da foto das letras e depois `<link rel="stylesheet" href="/src/styles/site.css">` (as fontes do Google Fonts, os tokens e as seções por `@import`). Mantenha assim e nunca importe CSS pelo JS: no dev do Vite ele chega depois dos módulos e a página aparece crua por um instante a cada recarregamento.
- **Travas da primeira pintura, não tire nenhuma**: nada tem transição enquanto o `<html>` não tem a classe `assentou` (o `main.js` liga depois de dois quadros); o copo, os complementos e o pé do hero ficam escondidos enquanto a abertura não começa (classe `abertura-on`, que cai sozinha em 4 s se o script não subir); e o nome só é medido com a fonte dele carregada de verdade (o `main.js` repete o `document.fonts.load` até a fonte chegar, porque ela vem por `@import` e, antes da folha do Google Fonts, o `load` resolve vazio: no Safari o nome saía medido na fonte reserva e vazava da tela).
- **Não rode `npm run imagens` na montagem da demo.** As imagens já estão prontas em `public/img/`; o script só serve quando houver foto nova em `fonte/bruto/` (ver o guia).
- Leia o cabeçalho dos módulos antes de mexer em qualquer coisa: cada um explica o que faz. O mapa de cada arquivo está no guia.
- `arquivos/conceito/` e `arquivos/receitas/` não entram no site.
- No fim:
  - `npm run build` passa sem erro e sem aviso de arquivo faltando; o `dist/` sai com `index.html`, `favicon.svg`, `img/` (22 arquivos, com as duas fotos baixadas) e `assets/` (o JS, o CSS e o `simbolo-<código>.svg`);
  - `npx vite preview` abre o site: o primeiro quadro é o violeta com o topo e o ticker; o nome mostra a foto por dentro e enche de tinta, o copo pula e os complementos saltam; o console fica limpo e recarregar nunca mostra a página sem estilo; `?tema=uva` e `?tema=limao` trocam a paleta e `?pronto` abre com tudo montado;
  - com a página parada no topo, em 1440 × 900, 1440 × 810, 1280 × 720 e 1920 × 1080: o nome de ponta a ponta, o copo inteiro na frente dele, os textos e os botões do pé sem encostar no copo nem nos complementos; com o mouse, os complementos puxam para o cursor e voltam com mola; clicar num complemento leva ele para dentro do copo e ele nasce de novo;
  - rolando devagar e depressa, e de volta: o nome desce e os complementos sobem girando ao sair do hero; na passagem a foto fica presa, o copo-símbolo nasce, fica legível e cresce até cobrir a tela de violeta, sem borda serrilhada; "COPO" é riscado e "BALDE" é pintado embaixo; a comanda e as faixas correm sozinhas e nunca acabam (nenhum buraco no fim da fita); os copos do cardápio pulam do fio e o selo balança; "QUATRO" aparece inteiro por cima de "TRÊS"; as figurinhas andam em sentidos opostos; o celular sobe e endireita e três complementos se marcam; o rodapé termina na faixa escura, sem nada violeta abaixo dela, com o copo espiando;
  - o menu abre pela direita, fecha pelo X, pelo fundo, pelo Esc e por um link, e o link leva à seção;
  - com o teclado: o Tab passa pelo topo, pelos seis complementos do hero, pelos botões e pelos links, com o contorno verde-limão visível; Enter num complemento o leva ao copo;
  - no celular (390 × 844, e também em telas baixas, 393 × 659 e 375 × 553) nada rola para o lado em nenhum momento (a abertura, o menu aberto, a passagem): o nome em duas linhas, o cardápio em 2 × 2, o celular desenhado embaixo do texto, "Franquia" inteiro no pé do cartão, o rodapé em duas colunas;
  - o `dist/` sobe em qualquer hospedagem estática, inclusive numa subpasta. Confira com um servidor estático de verdade, não com o `vite preview` (ele devolve o `index.html` para qualquer caminho e esconde arquivo faltando): crie uma pasta de teste ao lado da pasta do projeto, com um nome que não seja o do projeto (por exemplo `../purpa-servidor-teste/`), copie o `dist/` para dentro dela com o nome `site/` (`cp -R dist ../purpa-servidor-teste/site`), rode `python3 -m http.server 8765` dentro da pasta de teste (ou outra porta, se essa estiver ocupada), abra `http://localhost:8765/site/` e confira o console sem nenhum 404, a abertura do hero e as fotos chegando. Sem navegador, faça essa parte pelo terminal, pedindo cada arquivo com `curl -I http://localhost:8765/site/<caminho>` e conferindo que todos respondem 200. Guarde a lista num arquivo dentro da pasta de teste, um caminho por linha, e percorra com `while read f; do curl -sI "http://localhost:8765/site/$f" | head -1; done < lista.txt` (no zsh, um `for` sobre uma variável não separa as linhas). A lista sai de três lugares: (1) o que a página cita, com `grep -oE '(assets|img)/[A-Za-z0-9._/-]+' dist/index.html | sort -u` (dá o JS, o CSS e as 22 imagens, já com a pasta na frente); (2) `favicon.svg` (`echo favicon.svg`); (3) o símbolo que o CSS cita, com `grep -ohE 'simbolo-[A-Za-z0-9_-]+\.svg' dist/assets/*.css | sort -u | sed 's|^|assets/|'` (ele fica em `assets/`). Junte os três no `lista.txt` com `>` no primeiro comando e `>>` nos outros dois. São 26 arquivos ao todo. As fontes vêm do Google Fonts e não entram na lista; `href="#…"` (âncoras) e `mailto:` também não. Depois derrube o servidor e apague a pasta de teste;
  - as conferências de tela (a abertura, a rolagem, mouse e teclado, celular) pedem um navegador. Se você não tiver como ver a página, abra o site para a pessoa e confira com ela, item por item, em vez de dar por conferido; se não houver ninguém para olhar, termine dizendo com todas as letras o que ficou sem conferir.
