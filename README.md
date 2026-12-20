# Gabriel Corrêa Advocacia — site estático

## Direção desta versão

A homepage foi readequada para uma linguagem mais sóbria, clara, elegante e padronizada, preservando a logo oficial, o conteúdo institucional, o contato por WhatsApp, o consentimento de analytics, a navegação e as rotas existentes.

O sistema visual usa fundo claro, Merriweather nas descrições e textos editoriais, Raleway nos títulos e controles, azul institucional `#20379C`, dourado `#9C7D22`, marrom `#473E26`, carvão `#242733` e `#f2f2f2`. O verde ficou reservado aos CTAs do WhatsApp. Os raios principais são de 6px e 16px; setas decorativas foram substituídas por marcadores discretos.

## Estrutura da homepage

A ordem da página é: Hero, lista de áreas, `#situacoes` modular, bloco institucional, `#como-funciona`, `#faq`, orientações jurídicas e contato. A lista `areas-list` usa linhas individualizadas como cards clicáveis, mantendo a grade responsiva e o espaçamento mobile. Cada linha e cada card-resumo usa `data-area-target` para levar à sessão de situações na mesma página.

Sem área selecionada, `#situacoes` exibe um card geral de cada uma das seis áreas. Ao selecionar uma área, o JavaScript oculta os resumos e mostra somente as situações específicas daquela área. O reset retorna à visão geral.

## Blog

`blog.css` é a camada editorial compatível com as classes do blog online (`blog-article-content`, `blog-featured-image`, `cro-blog-grid` etc.). O corpo do artigo é enquadrado em aproximadamente 85% do container, com largura de leitura confortável, e imagens de capa, figuras e imagens dentro da publicação são ocultadas. A folha também padroniza o índice do blog e mantém o WhatsApp como único CTA verde.

## Desenvolvimento e validação

```bash
./build.sh
node --check script.js
git diff --check
python3 -m http.server 3000 -d dist
```

A versão de produção é gerada em `dist/`. O build copia `blog.css` junto com a homepage, páginas auxiliares e assets.

## Analytics

Os IDs públicos continuam em `site-config.js` e estão vazios por padrão. O carregamento de GA4, Google Ads e Clarity depende do consentimento do visitante.
