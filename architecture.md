# Arquitetura e decisões de design

## Homepage

A composição segue a ordem aprovada: hero, `areas-section`, `situations` modular, bloco institucional, `como-funciona`, `faq`, artigos e contato. A interface é clara e editorial: Raleway em títulos e componentes de interface, Merriweather em descrições e textos; azul institucional e dourado funcionam como acentos; o verde aparece somente no WhatsApp.

A lista `areas-list` é a navegação primária das áreas. Cada item possui `data-area-target` e mantém a pessoa na mesma página. A sessão `#situacoes` possui seis cards-resumo iniciais (`data-summary-card`) e cards detalhados (`data-situation-card`). `renderSituations()` alterna esses dois estados sem modal ou nova rota, atualiza título, resumo, rodapé e estado ativo, e preserva o tracking de WhatsApp.

## Processo

A seção `process-section` permanece como bloco claro de condução em três etapas — contar, organizar e decidir — com CTA direto para WhatsApp. O desenho evita excesso de elementos chamativos, setas e cores concorrentes.

## Blog

`blog.css` funciona como override compatível com o blog online. O artigo é colocado em um painel editorial com largura aproximada de 85% do container; parágrafos e listas também respeitam uma largura de leitura controlada. `.blog-featured-image`, imagens internas e figuras são ocultados para que a publicação não tenha imagem. O índice usa cards textuais sem mídia.

## Performance e acessibilidade

O redesign remove o carregamento das imagens dos cards de artigos da homepage e evita alegar métricas de Core Web Vitals sem trace. O conteúdo permanece em HTML semântico, com âncoras, `aria-live` na sessão filtrável, foco visível, `prefers-reduced-motion` e navegação por teclado.
