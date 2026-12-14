# Duck Tech — Landing Page oficial

Landing page da **Duck Tech**, empresa de sites, plataformas e sistemas web fundada em 2026 por Matheus Fernandes e Marcos Fernandes.
Stack: **Vite (template vanilla) + Tailwind CSS v4 (`@tailwindcss/vite`) + JavaScript puro**. Sem React, sem outras bibliotecas sem pedir antes.

A referência visual aprovada está em `docs/prototipo-duck-tech.html` (protótipo feito no Claude Design). Use-o como fonte da verdade para textos, espaçamentos, tamanhos e cores. Ele usa uma sintaxe de template própria (`{{ ... }}`, `<sc-for>`, `<sc-if>`, `class Component extends DCLogic`): **não copie essa sintaxe**, traduza para HTML estático + classes Tailwind + JS em `src/`.

## Como trabalhar comigo (obrigatório)

- Eu desenvolvo no **Windows (PowerShell + VS Code)**. Comandos sempre para PowerShell (`python`, não `python3`; `npm run dev`).
- Ainda estou aprendendo: **explique o que cada trecho faz** e o porquê. Se usar algo novo (biblioteca, API do navegador, recurso do Tailwind), explique e diga como instalar.
- Construímos **em partes**. Ao fim de cada parte: resuma **onde estamos, o que foi feito e o que vem a seguir**, e **espere meu ok** antes de seguir.
- Roteiro de cada parte: **testar tudo** (`npm run dev` + conferir no navegador, desktop e modo celular, console sem erros) → **revisar o código** (`git diff`) → **commitar** com mensagem no padrão Conventional Commits em português (ex.: `feat: seção sobre com mapa da arquitetura`) → **conferir a referência do commit** (`git log --oneline -1`). Avançar com calma.
- **Não faça commit nem push sem eu pedir.** Mostre o comando, eu rodo ou autorizo.
- Tom educado e calmo.

## Comandos

```powershell
npm install        # instala dependências
npm run dev        # servidor local em http://localhost:5173
npm run build      # gera a versão de produção em dist/
npm run preview    # testa a build localmente
```

**Site no ar:** https://coutfernandes.github.io/ducktech/ — publicado pelo GitHub Actions (`.github/workflows/deploy.yml`) a cada `git push` na `main`. O `vite.config.js` usa `base: './'` (caminhos relativos) por causa da subpasta `/ducktech/`.

**Commits:** sempre um commit por assunto, nunca misturar mudanças diferentes.

## Estrutura

```
index.html              # página inteira (seções em ordem)
vite.config.js          # plugin @tailwindcss/vite
public/img/duck-head.png      # cabeça do pato (navbar, rodapé, centro do mapa, favicon)
public/img/duck-mascote.png   # pato de boné com notebook sentado sobre o logo (card de contato; 480px, fundo preto, usa mix-blend-lighten)
src/style.css           # @import "tailwindcss" + @theme (tokens) + @layer components
src/main.js             # links do WhatsApp (data-wa) + inicialização dos módulos
src/hero-sphere.js      # esfera de partículas do hero (Canvas 2D)
docs/prototipo-duck-tech.html  # protótipo de referência
```

## Design system (já está em `src/style.css`)

Tokens `@theme`:
- Fundos: `duck-bg #0A0A0A` (página), `duck-card #141413` (cards), `duck-code #0E0E0D` (janelas de código)
- Marca: `duck-khaki #B5AD7E` (destaque principal, "TECH" da logo), `duck-khaki-light #D6CE9C` (ícones), `duck-khaki-tag #C9C08D` (selos de seção), `duck-yellow #FFD21F` (uso mínimo)
- Texto: branco (títulos), `duck-muted #9C9A90` (parágrafos), `duck-soft #CFCCC2` (apoio)
- Fontes: `font-sans` = Plus Jakarta Sans, `font-mono` = JetBrains Mono (Google Fonts no `<head>`)

Componentes (`@layer components`): `.btn`, `.btn-primary` (branco), `.btn-khaki`, `.btn-secondary` (translúcido + borda), `.nav-link`.

Regras visuais decididas (não mudar sem eu pedir):
- **Botões sem animação** (sem shimmer, sem elevação, sem glow).
- **Todo texto alinhado à esquerda** (nada centralizado, inclusive cabeçalhos de seção e etapas).
- Títulos: H1 `50px` desktop / `38px` celular; H2 de seção `34px` / `28px`; `line-height 1.2`, `tracking -0.025em`, bold.
- Selo de seção: `12px`, semibold, `tracking 0.16em`, caixa alta, cor `duck-khaki-tag`.
- Cards: `bg-duck-card`, `border border-white/8`, `rounded-[14px]`, `p-8`. Cards da mesma linha com **mesma altura** (grid) e botão/link preso na base (`mt-auto`).
- Paleta sóbria: preto + cáqui. Nada de neon, gradientes chamativos ou índigo.
- Container: `max-w-[1240px] mx-auto px-6`; seções com `py` ~96px no desktop.
- Contraste mínimo 4.5:1 no texto; `aria-hidden="true"` em SVG decorativo; animações respeitam `prefers-reduced-motion`.

WhatsApp: todo botão de ação é `<a href="https://wa.me/5592991902330" target="_blank" rel="noopener" data-wa="MENSAGEM">`. O `main.js` monta o link com `encodeURIComponent`. Cada botão tem mensagem própria do contexto (ver protótipo).

## Progresso

- [x] **Parte 1** — Vite + Tailwind v4 + tokens + fontes
- [x] **Parte 2** — Navbar fixa (pato + "DUCK **TECH**" + links + botão) e Hero ("Sua ideia tem propósito. Nós a tornamos tecnologia." + esfera de partículas em `src/hero-sphere.js`)
- [x] **Parte 3** — Sobre (`#sobre`) com mapa animado da arquitetura
- [x] **Parte 4** — Sistemas & Soluções (`#sistemas`) e Serviços (`#servicos`)
- [x] **Parte 5** — Diferenciais (`#diferenciais`) e Como trabalhamos (`#como-funciona`)
- [x] **Parte 6** — Card de contato (`#contato`) e rodapé
- [x] **Parte 7** — Menu hambúrguer no celular, acessibilidade (skip link, foco visível, contraste), SEO (meta description, Open Graph) e deploy no GitHub Pages

## Especificação das partes restantes (detalhes exatos no protótipo)

### Parte 3 — Sobre
- 2 colunas. Esquerda: selo `SOBRE A DUCK TECH`, H2 "Tecnologia com propósito, design com identidade.", parágrafo institucional (fundação em 2026 por Matheus e Marcos Fernandes), 3 pílulas com borda (`Soluções 100% personalizadas`, `Acompanhamento próximo`, `Foco em resultado`).
- Direita: **mapa animado da arquitetura**, sem card/borda/fundo em volta:
  - Linha mono `~/duck-tech/arquitetura` (com "arquitetura" em `duck-khaki-light`). Sem selo "Camada segura".
  - Área de ~400px de altura, **sem fundo pontilhado**. Centro: cabeça do pato num círculo `104px` (`bg-duck-bg`, borda `duck-khaki`, glow) com 2 anéis pulsando (scale .8→1.7, fade, 3s, defasados 1.5s).
  - 4 módulos posicionados nos cantos (18%/82% x 21%/79%), flutuando ±6px (6s, alternados): Interface (React • Next.js), API & regras (Node.js • TypeScript), Dados (PostgreSQL), Monitoramento (Logs e alertas). Cada um: ícone 32px com borda cáqui, título 14px, subtítulo 11px.
  - Um `<svg>` decorativo atrás com 4 curvas Bézier dos módulos ao centro, `stroke-dasharray 4 7` animado (dados "trafegando"; as de baixo em sentido inverso).
  - Abaixo, janela de código `duck-tech / projeto.ts` (3 bolinhas cinza, `bg-duck-code`): `01 const site = DuckTech()`, `02 buildSolution("web")`, `03 design + code`, `04 deploy` + barra de progresso cáqui enchendo em loop. **Sem cursor piscando** (removido a pedido).
  - Keyframes em `@layer`/CSS próprio; desativar com `prefers-reduced-motion`.
- Abaixo: grid de 3 cards (01 Inovação, 02 Tecnologia, 03 Conexão) com número em `duck-khaki-tag`.

### Parte 4 — Sistemas & Soluções + Serviços
- Sistemas: cabeçalho (selo, H2 "Sistemas desenvolvidos para a sua operação.", subtítulo). 3 cards verticais com check-list e botão "Solicitar demonstração" na base: **Sistemas de PDV** (Estacionamento, Supermercado, Farmácia, Restaurante, Posto de Gasolina), **Sistemas Web** (Clínica Médica, Clínica de Odontologia, Clínica de Pets) — **card central em destaque**: borda `duck-khaki` + glow suave e botão `.btn-khaki`, **sem selo "EM DESTAQUE"** —, **Landing Pages** (Eventos, Shows, Palestras, Portfólio, Seminários).
- Serviços: cabeçalho + grid 2x2 de cards: ícone 44px, número, título, descrição, tags pequenas e link "Saber mais →" (estático) com `data-wa` próprio. 01 Sites institucionais e Landing Pages, 02 Plataformas Web e SaaS, 03 Sistemas Web Personalizados, 04 Manutenção e Suporte.

### Parte 5 — Diferenciais + Como trabalhamos
- Diferenciais: cabeçalho + faixa "NOSSO COMPROMISSO" (box com borda fina, divisória vertical) + grid 2x2 (ícone à esquerda): Design sob medida, Performance e escalabilidade, Comunicação direta, Suporte contínuo.
- Como trabalhamos: cabeçalho + 3 etapas (01 Briefing e descoberta, 02 Design e desenvolvimento, 03 Entrega e suporte), círculo numerado 56px com borda cáqui, **alinhadas à esquerda**, ligadas por uma linha horizontal sutil (gradiente cáqui) do centro do primeiro ao centro do último círculo (some no celular). Botão `.btn-khaki` "Começar um projeto" à esquerda.

### Parte 6 — Contato + Rodapé
- Card de contato no **estilo janela de código**, `max-w-[1040px]` centralizado: barra `duck-tech / contato.ts` com 3 bolinhas; corpo em 2 colunas (texto | mascote 240px (pato com notebook) encostado na base). Sem a linha "01 // vamos começar". H2 "Sua próxima ideia merece sair do papel." (**sem cursor piscando**), parágrafo, botões "Começar um projeto" (primário) e "Falar com a equipe" (secundário), e `contato: (92) 99190-2330` em mono.
- Rodapé 4 colunas: DUCK TECH (pato + descrição), NAVEGAÇÃO, SERVIÇOS, CONTATO ((92) 99190-2330, Brasil). Linha inferior: `© 2026 Duck Tech. Todos os direitos reservados.` | `Privacidade | Termos | Feito com tecnologia e identidade.`
