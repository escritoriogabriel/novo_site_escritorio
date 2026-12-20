# Briefing de redesign — 19/12/2026

## Fontes consultadas

- Site oficial atual: https://www.gabrielcorrea.adv.br/
- Índice do blog: https://www.gabrielcorrea.adv.br/blog/
- Referência de artigo: https://www.gabrielcorrea.adv.br/blog/pensao-alimenticia-atrasada-ou-revisao-valor/
- Requisitos do usuário: `/home/ubuntu/upload/pasted_content.txt`

## Modo

Redesign · Preserve. Manter logo oficial, navegação, WhatsApp, conteúdo e estrutura geral; substituir o vocabulário visual por uma composição clara, sóbria, elegante e uniforme.

## Sistema visual

Fundo principal claro #F2F2F2 e branco para leitura; azul #20379C como cor institucional; dourado #9C7D22 e marrom #473E26 como acentos discretos; carvão #242733 para texto; verde reservado exclusivamente ao botão de WhatsApp; vermelho apenas para situações criminais urgentes. Tipografia de títulos Raleway e textos editoriais Merriweather, com fallbacks locais. Raios de 6px em controles e 16px em blocos maiores. Sem setas decorativas: links usam sublinhado, marcador, ponto ou texto explícito.

## Blog

Artigos devem ter largura de leitura de aproximadamente 85% do container, sem imagem de capa ou imagem dentro da publicação. O conteúdo deve ser enquadrado, com coluna editorial confortável, headings, listas, citações e CTA padronizados.

## Interação

A sessão `#situacoes` continua modular por área. Sem área selecionada, mostra um card geral de cada área com tag e descrição breve; ao selecionar uma área, mostra as situações completas fornecidas no briefing, com o estado criminal urgente destacado em vermelho.
