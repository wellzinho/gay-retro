# design.md — Design System Rio Gay Guide

## 0. Como usar este documento

Este arquivo define o **Design System base** do site Rio Gay Guide.

Ele deve ser usado junto com o arquivo `visual.md`.

- `design.md` define: cores, tokens, tipografia, componentes, espaçamentos, grid, radius, sombras, estados, acessibilidade e padrões de interface.
- `visual.md` define: direção visual, atmosfera, estilo retrô editorial, textura, imagens, duotone, halftone, uso prioritário das cores e composição visual.

A IA que criar o site deve seguir os dois arquivos:

1. **Primeiro:** respeitar este Design System.
2. **Depois:** aplicar a direção visual do `visual.md`.

O Design System não deve ser interpretado como uma estética SaaS. Ele é a base técnica e visual para uma marca de turismo gay premium, tropical, editorial e retrô no Rio de Janeiro.

---

# 1. Princípios do Design System

O Design System do Rio Gay Guide deve sustentar uma experiência:

- clara;
- tropical;
- editorial;
- retrô;
- premium;
- acessível;
- mobile-first;
- visualmente marcante;
- fácil de navegar;
- segura para conversão;
- alinhada à estética de revista tropical de viagem.

## 1.1 Objetivo do site

A landing page deve apresentar o Rio Gay Guide como referência de turismo gay no Rio de Janeiro.

A interface deve comunicar:

- confiança;
- segurança;
- desejo;
- autenticidade;
- Rio de Janeiro;
- praia;
- sol;
- cultura local;
- liberdade gay;
- curadoria insider;
- experiência premium.

## 1.2 Regra principal

O site deve usar componentes consistentes, mas sem parecer corporativo, SaaS ou genérico.

Os componentes devem parecer parte de uma marca editorial e tropical.

---

# 2. Cores

A paleta da marca é ampla. Para implementação, ela deve ser organizada em tokens.

## 2.1 Paleta principal

### Noite

Usar para contraste, textos principais, fundos escuros pontuais, playlist, footer, depoimentos e blocos premium.

| Token | HEX | Uso |
|---|---:|---|
| `--color-night-100` | `#A9B1B1` | Texto secundário em fundo escuro, bordas suaves |
| `--color-night-200` | `#818989` | Texto auxiliar, metadados, captions |
| `--color-night-300` | `#041414` | Texto principal escuro, fundo premium |
| `--color-night-400` | `#020C0C` | Fundo profundo, footer, playlist |
| `--color-night-500` | `#000000` | Contraste máximo, overlays |

### Verde Vivo

Usar como cor proprietária principal da marca, principalmente em CTAs, detalhes e blocos de marca.

| Token | HEX | Uso |
|---|---:|---|
| `--color-green-vivo-100` | `#DFFFDD` | Fundos suaves, cards tropicais |
| `--color-green-vivo-200` | `#99E297` | Verde principal visual, fundos tropicais, áreas claras |
| `--color-green-vivo-300` | `#1E721B` | CTA principal, links importantes, elementos de marca |
| `--color-green-vivo-400` | `#1E721B` | Hover, estados ativos, áreas fortes |
| `--color-green-vivo-500` | `#003600` | CTA hover escuro, contraste premium |

### Verde detalhe aprovado

O cliente indicou preferência pelo verde `#34C52F` para detalhes.

| Token | HEX | Uso |
|---|---:|---|
| `--color-green-detail` | `#34C52F` | Detalhes, ícones, linhas, microinterações, pequenos acentos, estados ativos |

Regra: `#34C52F` não deve ser usado como fundo dominante. Ele é uma cor de detalhe viva.

### Névoa

Usar como base clara, áreas de leitura e fundos com textura de papel.

| Token | HEX | Uso |
|---|---:|---|
| `--color-nevoa-100` | `#FFFFFF` | Branco, contraste máximo em áreas claras |
| `--color-nevoa-200` | `#F7F1F1` | Fundo claro principal, papel, áreas editoriais |
| `--color-nevoa-300` | `#E3DDDD` | Divisores, linhas, bordas leves |
| `--color-nevoa-400` | `#CFC9C9` | Bordas visíveis, elementos neutros |
| `--color-nevoa-500` | `#7F7979` | Texto auxiliar em fundo claro |

---

## 2.2 Paleta secundária

### Nublado

Usar para fundos frios, áreas de respiro, blocos editoriais suaves e composição com ciano.

| Token | HEX | Uso |
|---|---:|---|
| `--color-nublado-100` | `#D6E6F0` | Fundo claro azulado |
| `--color-nublado-200` | `#ADCDE1` | Blocos suaves, cards |
| `--color-nublado-300` | `#647782` | Texto auxiliar frio |
| `--color-nublado-400` | `#283B46` | Texto escuro frio, fundo editorial |
| `--color-nublado-500` | `#0D1E26` | Fundo escuro azulado |

### Verde Claro

Usar para áreas tropicais, fundos solares, cards leves e seções de respiro.

| Token | HEX | Uso |
|---|---:|---|
| `--color-verde-claro-100` | `#FFFFE8` | Fundo quente, quase papel |
| `--color-verde-claro-200` | `#E5F5CA` | Fundo tropical claro |
| `--color-verde-claro-300` | `#CBEC95` | Destaques suaves |
| `--color-verde-claro-400` | `#768956` | Texto secundário/ícones |
| `--color-verde-claro-500` | `#304310` | Texto escuro tropical |

---

## 2.3 Paleta de suporte

### Sol

Usar como acento de calor, energia e destaque.

| Token | HEX | Uso |
|---|---:|---|
| `--color-sol-100` | `#FFFFB2` | Fundo solar suave |
| `--color-sol-200` | `#FDEF8A` | Destaque leve |
| `--color-sol-300` | `#FCDF15` | Badges, selos, “Mais popular” |
| `--color-sol-400` | `#92810C` | Texto/ícone sobre amarelo |
| `--color-sol-500` | `#423100` | Contraste escuro solar |

### Elétrico

Usar como detalhe digital, gráfico e editorial.

| Token | HEX | Uso |
|---|---:|---|
| `--color-eletrico-100` | `#C7F2FF` | Fundo claro com energia |
| `--color-eletrico-200` | `#81ACEC` | Destaques frios |
| `--color-eletrico-300` | `#0459D9` | Acentos gráficos, links pontuais |
| `--color-eletrico-400` | `#02347E` | Contraste azul |
| `--color-eletrico-500` | `#00002E` | Fundo azul profundo |

### Ciano

Usar para praia, água, céu, frescor, transições e blocos solares.

| Token | HEX | Uso |
|---|---:|---|
| `--color-ciano-100` | `#DFFFFF` | Fundo claro, água suave |
| `--color-ciano-200` | `#B7F5FD` | Fundo ciano tropical |
| `--color-ciano-300` | `#70EBFB` | Destaques, duotone, elementos gráficos |
| `--color-ciano-400` | `#418892` | Texto/ícones em ciano |
| `--color-ciano-500` | `#001A24` | Fundo escuro azulado |

---

# 3. Uso prioritário das cores

A direção visual atual prioriza um site **claro, solar, tropical e praiano**.

## 3.1 Cores protagonistas

As cores que mais devem aparecer no site são:

1. Verde claro / verde tropical
2. Azul / ciano

## 3.2 Verde dominante

Usar bastante:

- `#99E297`
- `#DFFFDD`
- `#E5F5CA`

Aplicações:

- backgrounds de seção;
- cards tropicais;
- áreas de respiro;
- blocos editoriais;
- detalhes de marca;
- fundo do hero ou de seções claras.

## 3.3 Azul e ciano dominantes junto com verde

Usar bastante:

- `#C7F2FF`
- `#B7F5FD`
- `#70EBFB`

Aplicações:

- fundos de seção;
- transições;
- elementos gráficos;
- overlays;
- áreas de praia, mar, céu e frescor;
- duotone;
- detalhes em imagens.

## 3.4 Escuro com controle

Tons escuros devem ser usados apenas para contraste editorial.

Aplicações permitidas:

- playlist;
- footer;
- depoimentos;
- blocos premium;
- vida noturna;
- cards específicos.

O site não deve ser predominantemente escuro.

## 3.5 Amarelo como detalhe

Usar amarelo principalmente em:

- badges;
- labels;
- selos;
- “Mais popular”;
- pequenos detalhes;
- elementos de calor;
- chamadas promocionais.

---

# 4. Combinações de cor recomendadas

## 4.1 Fundo claro + texto escuro

- Fundo: `#F7F1F1`
- Texto: `#041414`
- Detalhe: `#34C52F` ou `#70EBFB`

Uso: áreas de leitura, FAQ, seções editoriais.

## 4.2 Fundo verde claro + texto escuro

- Fundo: `#99E297` ou `#DFFFDD`
- Texto: `#041414`
- Detalhe: `#34C52F` ou `#0459D9`

Uso: hero, personas, seções tropicais.

## 4.3 Fundo ciano + texto escuro

- Fundo: `#C7F2FF` ou `#B7F5FD`
- Texto: `#041414`
- Detalhe: `#1E721B` ou `#FCDF15`

Uso: praia, transições, last call, blocos visuais.

## 4.4 Fundo escuro + texto claro

- Fundo: `#041414` ou `#020C0C`
- Texto: `#FFFFFF`
- Texto secundário: `#A9B1B1`
- Detalhe: `#70EBFB`, `#99E297` ou `#FCDF15`

Uso: playlist, footer, depoimentos, produtos premium.

## 4.5 Badge solar

- Fundo: `#FCDF15`
- Texto: `#041414`
- Borda: opcional `#041414`

Uso: “Mais popular”, selos, tags, chamadas.

---

# 5. Acessibilidade de cor

Garantir contraste suficiente.

## Combinações seguras

- `#041414` sobre `#F7F1F1`
- `#041414` sobre `#DFFFDD`
- `#041414` sobre `#99E297`
- `#041414` sobre `#C7F2FF`
- `#041414` sobre `#FFFFB2`
- `#FFFFFF` sobre `#041414`
- `#FFFFFF` sobre `#003600`

## Evitar

- texto claro sobre ciano claro;
- texto amarelo sobre verde claro;
- texto cinza claro sobre fundo claro;
- botões com contraste insuficiente;
- texto longo sobre imagem sem overlay.

---

# 6. Tipografia

A identidade visual usa três famílias principais:

- Satoshi;
- Hepta Slab;
- Palmore.

Caso as fontes não estejam disponíveis, usar fallbacks similares.

---

## 6.1 Fonte principal de interface

### Fonte ideal

`Satoshi`

### Fallbacks

- Inter;
- Manrope;
- DM Sans;
- Helvetica Now;
- Neue Haas Grotesk.

### Uso

- navegação;
- botões;
- inputs;
- corpo de texto;
- labels;
- descrições;
- FAQ;
- listas;
- formulários;
- textos funcionais.

### Pesos recomendados

- Regular;
- Medium;
- Bold;
- Black.

---

## 6.2 Fonte editorial

### Fonte ideal

`Hepta Slab`

### Fallbacks

- Fraunces;
- Roboto Slab;
- Zilla Slab;
- Bitter;
- Arvo;
- Recoleta.

### Uso

- H1;
- H2;
- chamadas editoriais;
- títulos de seção;
- números grandes;
- títulos de cards premium;
- frases de impacto;
- headlines com cara de revista.

Esta fonte deve trazer sensação de editorial, retrô, viagem, moda e presença de marca.

---

## 6.3 Fonte de apoio / detalhe

### Fonte ideal

`Palmore`

### Fallbacks

- Recoleta;
- Cormorant Garamond;
- Playfair Display;
- Fraunces.

### Uso

- palavras em destaque;
- frases curtas;
- momentos editoriais;
- detalhes de campanha;
- chamadas especiais.

Usar com moderação.

---

# 7. Hierarquia tipográfica

A hierarquia deve parecer editorial e não SaaS.

## H1 — Hero principal

Uso: headline do hero.

- Fonte: Hepta Slab, Palmore ou fallback editorial.
- Peso: Bold ou Black.
- Mobile: `44px` a `56px`.
- Desktop: `72px` a `104px`.
- Line-height: `0.95` a `1.05`.
- Letter-spacing: `-2%` a `-4%`.
- Cor: `#041414` em fundo claro ou `#FFFFFF` em fundo escuro/imagem.

Regra: H1 deve parecer manchete de capa de revista.

## H2 — Títulos de seção

- Fonte: Hepta Slab ou fallback editorial.
- Peso: Bold.
- Mobile: `34px` a `44px`.
- Desktop: `48px` a `72px`.
- Line-height: `1.0` a `1.1`.
- Letter-spacing: `-1%` a `-3%`.

## H3 — Títulos de cards e produtos

- Fonte: Hepta Slab ou Satoshi Bold.
- Peso: Bold ou Black.
- Mobile: `24px` a `32px`.
- Desktop: `28px` a `40px`.
- Line-height: `1.1`.

## H4 — Subtítulos de blocos

- Fonte: Satoshi.
- Peso: Bold.
- Mobile: `20px` a `24px`.
- Desktop: `22px` a `28px`.
- Line-height: `1.2`.

## Label / Eyebrow

- Fonte: Satoshi Bold ou Black.
- Tamanho: `12px` a `14px`.
- Letter-spacing: `0.08em` a `0.14em`.
- Uppercase com moderação.
- Cor: `#1E721B`, `#0459D9`, `#92810C` ou `#34C52F`.

Regra: labels não devem virar fórmula repetitiva acima de todos os títulos. Usar apenas quando fizer sentido editorial.

## Corpo

- Fonte: Satoshi Regular.
- Mobile: `16px` a `18px`.
- Desktop: `18px` a `22px`.
- Line-height: `1.45` a `1.65`.
- Cor: `#041414` ou `#283B46`.

## Texto auxiliar

- Fonte: Satoshi Regular ou Medium.
- Mobile: `13px` a `15px`.
- Desktop: `14px` a `16px`.
- Line-height: `1.4`.
- Cor: `#647782`, `#7F7979` ou `#818989`.

---

# 8. Large headlines

Headlines são parte central da identidade.

## Priorizar

- headlines gigantes;
- títulos com escala de capa de revista;
- subtítulos próximos visualmente do título;
- headline e subheadline como composição única;
- blocos tipográficos densos;
- quebras de linha intencionais;
- palavras com peso editorial;
- títulos integrados a imagens.

## Evitar

- headline isolada;
- subheadline muito distante;
- title banners genéricos;
- palavra colorida aleatória;
- destaque sem intenção editorial;
- tiny all caps labels repetidos em todas as seções.

---

# 9. Grid e layout

## 9.1 Mobile-first

A página deve ser projetada primeiro para mobile.

### Breakpoints sugeridos

- Mobile: `390px`
- Tablet: `768px`
- Desktop: `1440px`

## 9.2 Container

### Mobile

- Margem lateral: `20px` a `24px`.

### Tablet

- Margem lateral: `40px`.

### Desktop

- Container: `1200px` a `1320px`.
- Margens laterais: `64px` a `96px`.

## 9.3 Composição

O layout deve parecer editorial.

Priorizar:

- grids assimétricos;
- blocos 50/50;
- imagens grandes;
- cards com tamanhos variados;
- textos que interagem com imagem;
- áreas de cor chapada;
- respiro;
- composição de revista;
- caminhos visuais;
- diagonais;
- arcs;
- curved layouts;
- zigzag compositions.

Evitar:

- grid previsível;
- tudo centralizado;
- três cards iguais em sequência;
- blocos brancos genéricos;
- layout SaaS.

---

# 10. Espaçamentos

A landing page deve respirar como editorial de viagem.

## Tokens de spacing

```css
--space-4: 4px;
--space-8: 8px;
--space-12: 12px;
--space-16: 16px;
--space-24: 24px;
--space-32: 32px;
--space-40: 40px;
--space-48: 48px;
--space-64: 64px;
--space-80: 80px;
--space-96: 96px;
--space-120: 120px;
--space-160: 160px;
```

## Espaçamento vertical entre seções

### Mobile

- `72px` a `96px`.

### Desktop

- `120px` a `180px`.

## Espaçamento interno de seções

- Hero: `120px` a `180px` no desktop.
- Seções comuns: `96px` a `140px`.
- Cards: `24px` a `40px`.
- Entre título e subtítulo: `12px` a `24px`.
- Entre subtítulo e conteúdo: `40px` a `72px`.

Regra: subtítulo deve ficar próximo da headline quando fizer parte da mesma composição editorial.

---

# 11. Border-radius

A marca usa formas orgânicas, leves e tropicais. Evitar cantos secos demais em componentes principais.

## Tokens

```css
--radius-xs: 8px;
--radius-sm: 12px;
--radius-md: 20px;
--radius-lg: 28px;
--radius-xl: 40px;
--radius-pill: 999px;
```

## Uso

- Botões: `999px`.
- Inputs: `999px`.
- Cards: `20px` a `32px`.
- Imagens editoriais: `20px` a `40px`.
- Containers grandes: `32px` a `48px`.

Observação: em composições retrô editoriais, alguns cards ou imagens podem usar cantos retos ou molduras impressas quando fizer sentido visual. O radius deve ser consistente com a estética da seção.

---

# 12. Sombras

A sombra deve ser suave e editorial. Evitar aparência de dashboard.

## Tokens

```css
--shadow-sm: 0px 8px 24px rgba(4, 20, 20, 0.08);
--shadow-md: 0px 16px 48px rgba(4, 20, 20, 0.12);
--shadow-lg: 0px 24px 80px rgba(4, 20, 20, 0.18);
```

## Uso

- Cards sobre fundo claro;
- elementos flutuantes;
- mockups;
- blocos glass;
- imagem destacada.

Em fundos escuros, priorizar bordas translúcidas e contraste ao invés de sombra pesada.

---

# 13. Componentes

## 13.1 Botão primário

Usar para conversão principal.

### Exemplos de CTAs

- Explorar Experiencias
- Quero o VIP Pass
- Planejar Meu Rio
- Reservar Tour Privado
- Me manda o guia gratis

### Estilo

```css
background: #1E721B;
color: #FFFFFF;
border: none;
border-radius: 999px;
min-height: 52px;
padding: 16px 24px;
font-family: Satoshi, Inter, sans-serif;
font-weight: 700;
font-size: 16px;
```

### Hover

```css
background: #003600;
```

### Uso do verde detalhe

`#34C52F` pode ser usado em detalhes do botão, hover secundário, ícone interno ou estado ativo.

## 13.2 Botão secundário

Usar para ações complementares.

### Estilo

```css
background: transparent;
color: #041414;
border: 1px solid #041414;
border-radius: 999px;
min-height: 52px;
padding: 16px 24px;
font-family: Satoshi, Inter, sans-serif;
font-weight: 700;
```

### Hover

```css
background: #DFFFDD;
border-color: #1E721B;
```

## 13.3 Link editorial

Usar em cards, playlist, navegação e chamadas secundárias.

```css
color: #041414;
font-family: Satoshi, Inter, sans-serif;
font-weight: 600;
text-decoration: underline;
text-underline-offset: 4px;
```

Hover:

```css
color: #1E721B;
```

---

# 14. Inputs

Usar principalmente no formulário de captura de lead.

## Input padrão

```css
background: #FFFFFF;
border: 1px solid #CFC9C9;
color: #041414;
border-radius: 999px;
min-height: 56px;
padding: 18px 24px;
font-family: Satoshi, Inter, sans-serif;
font-size: 16px;
```

Placeholder:

```css
color: #7F7979;
```

Focus:

```css
border-color: #1E721B;
box-shadow: 0 0 0 3px #DFFFDD;
```

## Input em fundo escuro

```css
background: rgba(255,255,255,0.08);
border: 1px solid rgba(255,255,255,0.24);
color: #FFFFFF;
```

Placeholder:

```css
color: #A9B1B1;
```

Focus:

```css
border-color: #70EBFB;
```

---

# 15. Cards

Cards devem parecer editoriais, não SaaS.

## 15.1 Regra geral

Todo card importante deve ter pelo menos 2 destes elementos:

- imagem;
- textura;
- fundo de papel;
- borda editorial;
- duotone;
- halftone;
- badge;
- sobreposição;
- cor chapada;
- tipografia forte;
- frame fotográfico.

## 15.2 Card claro

```css
background: #FFFFFF;
border: 1px solid rgba(4, 20, 20, 0.10);
border-radius: 24px;
padding: 24px;
box-shadow: 0px 8px 24px rgba(4, 20, 20, 0.08);
```

Uso: informações, FAQ, blocos de apoio.

## 15.3 Card tropical

```css
background: #DFFFDD;
border: 1px solid rgba(30, 114, 27, 0.16);
border-radius: 28px;
padding: 24px;
```

Uso: personas, segurança, benefícios.

## 15.4 Card ciano

```css
background: #C7F2FF;
border: 1px solid rgba(4, 89, 217, 0.16);
border-radius: 28px;
padding: 24px;
```

Uso: praia, playlist, transições, blocos leves.

## 15.5 Card escuro premium

```css
background: #041414;
color: #FFFFFF;
border: 1px solid rgba(255,255,255,0.12);
border-radius: 28px;
padding: 24px;
```

Texto secundário:

```css
color: #A9B1B1;
```

Destaques:

- `#70EBFB`
- `#99E297`
- `#FCDF15`

Uso: playlist, depoimentos, produto premium, footer.

## 15.6 Card com imagem

Imagem:

- grande;
- não usar thumbnail pequena;
- pode ser topo, lateral ou background;
- aplicar textura, frame, duotone ou halftone quando fizer sentido.

Overlay permitido:

```css
background: rgba(4,20,20,0.32);
```

---

# 16. Badges e tags

Badges devem parecer selos editoriais, não tags SaaS.

## Estilo base

```css
border-radius: 999px;
padding: 8px 14px;
font-family: Satoshi, Inter, sans-serif;
font-weight: 700;
font-size: 12px;
letter-spacing: 0.04em;
```

## Variações

### Badge Sol

```css
background: #FCDF15;
color: #041414;
```

Uso: “MAIS POPULAR”, destaque promocional.

### Badge Verde

```css
background: #DFFFDD;
color: #041414;
```

Uso: segurança, insider, guia.

### Badge Ciano

```css
background: #C7F2FF;
color: #041414;
```

Uso: praia, música, frescor.

### Badge escuro

```css
background: #041414;
color: #FFFFFF;
```

Uso: seções claras e chamadas editoriais.

---

# 17. Header / Navegação

## 17.1 Mobile

- Logo à esquerda.
- Menu hamburger à direita.
- CTA dentro do menu ou visível se couber.
- Altura: `64px` a `72px`.
- Fundo claro com textura ou glass sutil.
- Não sobrecarregar.

## 17.2 Desktop

- Logo à esquerda.
- Links principais no centro ou à direita.
- CTA à direita.
- Altura: `80px` a `96px`.
- Pode ser sticky.
- Pode usar glass effect com fundo claro.

## 17.3 Links sugeridos

- Experiencias
- Quem somos
- Depoimentos
- FAQ
- Guia gratis

CTA principal:

- Explorar Experiencias

---

# 18. FAQ / Accordion

FAQ deve ser funcional, mas ainda dentro da identidade editorial.

## Estilo

- Container máximo: `960px` a `1100px`.
- Item com `border-bottom: 1px solid #CFC9C9`.
- Pergunta: Satoshi Bold, `18px` a `24px`.
- Resposta: Satoshi Regular, `16px` a `18px`.
- Ícone: plus/minus ou seta.
- Fundo: `#F7F1F1`, `#DFFFDD` ou `#C7F2FF` com textura.

Hover:

```css
background: rgba(153,226,151,0.24);
```

---

# 19. Glass effect

Glass effect deve ser usado com moderação.

## Uso

- header sticky;
- selo de prova social;
- badges sobre imagem;
- cards flutuantes;
- stats;
- mockup/lead capture.

## Estilo

```css
background: rgba(255,255,255,0.14);
backdrop-filter: blur(18px);
border: 1px solid rgba(255,255,255,0.24);
border-radius: 28px;
```

Em fundo claro:

```css
background: rgba(255,255,255,0.62);
border: 1px solid rgba(4,20,20,0.12);
```

---

# 20. Imagens

A direção detalhada de imagem está em `visual.md`, mas o DS define regras funcionais.

## Regras de uso

- Usar imagens grandes.
- Evitar thumbnails pequenas em seções principais.
- Priorizar imagem como parte da composição.
- Garantir contraste quando houver texto sobre imagem.
- Usar overlay em imagens com texto.

## Ratio recomendado

- Hero: `4:5`, `3:2` ou full-bleed.
- Cards: `4:3`, `1:1` ou `3:4`.
- Playlist: `1:1`.
- Produtos: imagem no topo ou lateral, `4:3` ou `16:9`.
- Mockup de ebook: `3:4`.

---

# 21. Texturas gráficas

A direção visual exige textura de papel, halftone e duotone.

Este Design System recomenda que estes elementos sejam implementados como camadas reutilizáveis.

## 21.1 Paper texture layer

Aplicar em fundos claros:

```css
background-color: #F7F1F1;
background-image: url('/textures/paper.png');
background-size: cover;
background-blend-mode: multiply;
```

A textura deve ser sutil.

## 21.2 Halftone layer

Aplicar como overlay em imagens ou fundos selecionados.

```css
background-image: url('/textures/halftone.svg');
background-size: 420px auto;
opacity: 0.08;
mix-blend-mode: multiply;
```

Ajustar opacidade conforme contraste.

## 21.3 Duotone

Pode ser aplicado via:

- imagens preparadas;
- CSS blend modes;
- overlay colorido;
- pseudo-elementos;
- filtros SVG.

Regra: o resultado deve parecer editorial/impresso.

## 21.4 Ondas do calçadão

Usar como pattern SVG reutilizável.

Aplicações:

- separadores;
- fundos;
- cards;
- footer;
- transições;
- overlays sutis.

---

# 22. Estados e interação

## 22.1 Hover em cards

Cards podem ter:

- leve elevação;
- mudança de borda;
- revelação de imagem;
- movimento de seta;
- alteração sutil de cor.

Evitar hover tech ou exagerado.

## 22.2 Hover em botões

- mudar para tom mais escuro;
- seta pode deslocar levemente;
- transição suave.

```css
transition: all 180ms ease;
```

## 22.3 Animações

Se houver animação:

- suave;
- editorial;
- discreta;
- com sensação de camada;
- sem brilho neon;
- sem motion SaaS.

---

# 23. Acessibilidade

## 23.1 Legibilidade

- Corpo nunca menor que `16px` no mobile.
- Botões com altura mínima `52px`.
- Inputs com altura mínima `56px`.
- Não usar texto longo sobre imagem sem overlay.
- Garantir contraste suficiente.

## 23.2 Touch targets

- Mínimo de `44px`.
- Preferível `52px` para botões principais.

## 23.3 Navegação

- Header claro.
- CTA principal visível.
- FAQ em accordion.
- Produtos fáceis de comparar.
- Evitar excesso de interação escondida.

---

# 24. Tokens CSS recomendados

```css
:root {
  /* Noite */
  --color-night-100: #A9B1B1;
  --color-night-200: #818989;
  --color-night-300: #041414;
  --color-night-400: #020C0C;
  --color-night-500: #000000;

  /* Verde Vivo */
  --color-green-vivo-100: #DFFFDD;
  --color-green-vivo-200: #99E297;
  --color-green-vivo-300: #1E721B;
  --color-green-vivo-400: #1E721B;
  --color-green-vivo-500: #003600;

  /* Verde detalhe aprovado */
  --color-green-detail: #34C52F;

  /* Névoa */
  --color-nevoa-100: #FFFFFF;
  --color-nevoa-200: #F7F1F1;
  --color-nevoa-300: #E3DDDD;
  --color-nevoa-400: #CFC9C9;
  --color-nevoa-500: #7F7979;

  /* Nublado */
  --color-nublado-100: #D6E6F0;
  --color-nublado-200: #ADCDE1;
  --color-nublado-300: #647782;
  --color-nublado-400: #283B46;
  --color-nublado-500: #0D1E26;

  /* Verde Claro */
  --color-verde-claro-100: #FFFFE8;
  --color-verde-claro-200: #E5F5CA;
  --color-verde-claro-300: #CBEC95;
  --color-verde-claro-400: #768956;
  --color-verde-claro-500: #304310;

  /* Sol */
  --color-sol-100: #FFFFB2;
  --color-sol-200: #FDEF8A;
  --color-sol-300: #FCDF15;
  --color-sol-400: #92810C;
  --color-sol-500: #423100;

  /* Elétrico */
  --color-eletrico-100: #C7F2FF;
  --color-eletrico-200: #81ACEC;
  --color-eletrico-300: #0459D9;
  --color-eletrico-400: #02347E;
  --color-eletrico-500: #00002E;

  /* Ciano */
  --color-ciano-100: #DFFFFF;
  --color-ciano-200: #B7F5FD;
  --color-ciano-300: #70EBFB;
  --color-ciano-400: #418892;
  --color-ciano-500: #001A24;

  /* Radius */
  --radius-xs: 8px;
  --radius-sm: 12px;
  --radius-md: 20px;
  --radius-lg: 28px;
  --radius-xl: 40px;
  --radius-pill: 999px;

  /* Shadows */
  --shadow-sm: 0px 8px 24px rgba(4, 20, 20, 0.08);
  --shadow-md: 0px 16px 48px rgba(4, 20, 20, 0.12);
  --shadow-lg: 0px 24px 80px rgba(4, 20, 20, 0.18);

  /* Spacing */
  --space-4: 4px;
  --space-8: 8px;
  --space-12: 12px;
  --space-16: 16px;
  --space-24: 24px;
  --space-32: 32px;
  --space-40: 40px;
  --space-48: 48px;
  --space-64: 64px;
  --space-80: 80px;
  --space-96: 96px;
  --space-120: 120px;
  --space-160: 160px;

  /* Typography */
  --font-interface: 'Satoshi', 'Inter', 'Manrope', sans-serif;
  --font-editorial: 'Hepta Slab', 'Fraunces', 'Roboto Slab', serif;
  --font-detail: 'Palmore', 'Recoleta', 'Playfair Display', serif;
}
```

---

# 25. Critérios de aceite do Design System

O design só deve ser considerado correto se:

- usa os tokens definidos;
- prioriza verde e azul/ciano;
- mantém o site claro, solar e tropical;
- usa escuro apenas com controle;
- respeita a hierarquia tipográfica editorial;
- usa componentes consistentes;
- evita aparência SaaS;
- cria cards com cara editorial;
- garante contraste e legibilidade;
- funciona bem em mobile;
- usa botões e inputs acessíveis;
- permite aplicação da direção visual descrita em `visual.md`.

Se o resultado parecer uma UI genérica, mesmo usando as cores corretas, ainda está errado.
