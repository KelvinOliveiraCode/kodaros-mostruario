# Kodaros, Mostruário de landing pages

[English](README.en.md)

100 páginas de demonstração, cada uma com a identidade visual do seu nicho.

## O que é

Mostruário público de 100 landing pages de demonstração. Cada página em `sites/<slug>/` tem paleta, tipografia, marca vetorial e conteúdo escritos para um nicho de negócio. O hub em `index.html` reúne busca, filtro e visualização das páginas.

O hub segue a identidade da Kodaros. A capa de cada página é um print real do topo dela.

## Stack

HTML, CSS e JavaScript puros no site. Node.js apenas nas ferramentas de apoio em `tools/*.mjs` e no servidor local `server.js`, em Express.

O site é publicado no GitHub Pages e na Vercel.

## Estrutura

```text
/
├── index.html              hub com splash, busca, filtro e viewer
├── server.js               servidor local em Express (porta 3000)
├── assets/
│   ├── css/
│   │   ├── kit.css         fundação compartilhada (grid, tipografia, componentes)
│   │   └── hub.css         estilo do hub (identidade Kodaros)
│   ├── js/
│   │   ├── hub.js          lógica do hub (filtro, busca, viewer)
│   │   └── site.js         menu mobile das páginas
│   ├── data/
│   │   └── sites.js        manifesto com as 100 páginas
│   ├── covers/            100 capas 1440x1080
│   └── img/               logo, favicon e imagem de compartilhamento
├── sites/
│   └── <slug>/             uma pasta por página
│       ├── index.html
│       ├── style.css
│       └── assets/         marca, hero e imagens em SVG
├── tools/                  geração, validação, contraste, capas e servidor
├── docs/
│   └── BUILD.md            manual de construção das páginas
├── package.json
└── .nojekyll               necessário para GitHub Pages
```

## Como usar

### Servidor local

```bash
npm install
npm run dev
# abre em http://localhost:3000
```

Alternativa sem Express:

```bash
node tools/serve.mjs
# abre em http://127.0.0.1:8790/
```

### Validar as páginas

```bash
node tools/validate.mjs
# ou apenas alguns slugs:
node tools/validate.mjs atelie-lumina alvorada
```

### Auditar contraste (WCAG AA)

Com o servidor local rodando:

```bash
node tools/contrast.mjs
```

### Regerar as capas

```bash
node tools/covers.mjs
```

## Publicação

No GitHub Pages o site sai da branch `main`, pasta raiz, com o `.nojekyll` já presente:

https://kelvinoliveiracode.github.io/kodaros-mostruario/

Na Vercel o deploy é estático do site público. `server.js`, `tools` e os arquivos de configuração ficam fora pelo `.vercelignore`:

https://kodarosmostruario.vercel.app

## Links

Site principal da Kodaros: https://kodaroslanding.vercel.app

## Licença

Este repositório não tem arquivo `LICENSE`. Projeto de demonstração de autoria de Kelvin Oliveira.
