# Requisitos persistentes

## Visual

- Fundo claro, aparência sóbria, elegante e padronizada.
- Preservar logo, conteúdo útil, rotas, navegação, consentimento e CTA do WhatsApp.
- Raleway para títulos e controles; Merriweather para descrições e corpo editorial.
- Paleta: `#20379C`, `#9C7D22`, `#473E26`, `#242733` e `#f2f2f2`.
- Border radius preferencial de 6px em controles e 16px em cartões e painéis.
- Verde somente no botão/CTA do WhatsApp; vermelho reservado à situação criminal urgente quando ela for adicionada ao conteúdo.
- Evitar setas decorativas; indicar links por texto, sublinhado e marcador discreto.

## Homepage

A seção `areas-list` deve permanecer em formato de lista. Ao clicar em uma linha ou card-resumo, o site deve atualizar a sessão `#situacoes` na mesma página, mostrando apenas as situações correspondentes à área selecionada, com título, resumo e estado visual ativo. Sem seleção, mostrar um card geral por área. O reset deve retornar à visão geral sem abrir modal nem exigir nova página.

A seção de processo deve permanecer no layout claro de três etapas e a FAQ deve usar `id="faq"`.

## Blog

- O conteúdo das páginas de artigo deve ocupar aproximadamente 85% do container disponível.
- A publicação não deve exibir imagem de capa, imagem interna ou figura editorial.
- O índice do blog deve usar cards textuais, sem mídia principal.
- `blog.css` deve ser carregado depois da folha base nas páginas do blog.
