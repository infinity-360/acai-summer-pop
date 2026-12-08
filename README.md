# Açaí Summer Pop

Site da **Açaí Summer Pop**, sorvetes e açaí na Rua Rio Branco, 571, Centro, Apucarana-PR (em frente ao terminal urbano), com **tour virtual 360°** da loja e pedidos pelo iFood e WhatsApp.

**Site no ar:** https://infinity-360.github.io/acai-summer-pop/

## Rodar
```
npm install
npm run dev      # desenvolvimento
npm run build    # gera o dist/
```

- Vite sem framework, GSAP, Lenis e Pannellum (tour 360).
- As fotos 360 ficam em `fonte/bruto/360/`; `python fonte/tour360.py` corrige cor e luz, apaga o tripé, borra as placas e grava em `public/img/tour/`.
- O guia do projeto está em `CLAUDE.md`.
- Cada push no `main` publica o site pelo GitHub Pages (`.github/workflows/pages.yml`).
