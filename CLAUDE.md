# Duck Tech — Landing Page oficial

Landing page da **Duck Tech**, empresa de sites, plataformas e sistemas web fundada em 2026 por Matheus Fernandes e Marcos Fernandes.
Stack: **Vite (template vanilla) + Tailwind CSS v4 (`@tailwindcss/vite`) + JavaScript puro**. Sem React, sem outras bibliotecas sem pedir antes.

**Estilo claro:** aplicado na branch `develop` (F01 a F12); falta publicar (`develop → main`). A referência visual é `docs/prototipo-site-claro.html` (desktop, 1440px). É só referência: **não copie o arquivo para produção**. O protótipo antigo (`docs/prototipo-duck-tech.html`) fica apenas como histórico.

## Como trabalhar comigo (obrigatório)

- Eu desenvolvo no **Windows (PowerShell + VS Code)**. Comandos sempre para PowerShell (`python`, não `python3`).
- Ainda estou aprendendo: **explique cada mudança de código linha a linha**, com o raciocínio. Se precisar instalar algo, explique o que é, por que é necessário e o comando.
- **Uma etapa por vez**, em passos pequenos. Ao fim de cada uma, espere meu OK ("ok", "vamos" ou "concordo").
- Toda resposta termina com "O que fizemos agora" e "Onde estamos". Avalie cada etapa quanto à facilidade de uso e à segurança.
- Tom calmo, em português.
- Mantenha documentação, protótipo e código alinhados.
- **Não faça commit, push nem merge sem eu pedir.**

## Git e testes

- Branches: `main` (publica o site), `develop` e `feature/Fxx-nome`, criada a partir de `develop`. PR com base `develop`.
- Publicação: um único PR `develop → main` no final, só quando eu pedir.
- Conventional Commits em português (`feat`, `fix`, `style`, `chore`, `test`, `ci`, `docs`), com `Refs: Fxx` no corpo. Um commit por assunto.
- `git add` sempre por nome de arquivo (nunca `.` nem `-A`).
- Antes de cada commit: `git status`, `git --no-pager diff`, `git diff --staged --stat`, `git diff --check`.
- Teste primeiro (falhando), depois o código. Prove que o teste protege com uma quebra proposital e reverta. Suíte inteira antes de cada commit.
- Merge só com o CI verde.

## Comandos

```powershell
npm install        # instala dependências
npm test           # testes (node:test + node-html-parser)
npm run dev        # servidor local em http://localhost:5173
npm run build      # gera a versão de produção em dist/
npm run preview    # testa a build localmente
```

**Site no ar:** https://coutfernandes.github.io/ducktech/ — `.github/workflows/deploy.yml` testa, gera e publica a cada push na `main`. `.github/workflows/ci.yml` testa os PRs. O `vite.config.js` usa `base: './'` por causa da subpasta `/ducktech/`.

## Estrutura

```
index.html                  # página inteira (seções em ordem)
src/style.css               # Tailwind + @theme (tokens) + @layer components
src/main.js                 # links do WhatsApp (data-wa) + inicialização dos módulos
src/nav.js                  # navbar ao rolar e link da seção atual
src/mobile-menu.js          # menu do celular
src/reveal.js               # seções surgindo ao rolar
public/img/                 # imagens publicadas
test/                       # testes
docs/prototipo-site-claro.html   # referência visual atual
docs/duck-tech-logo-pato.svg     # mascote grande (246 KB: otimizar antes de publicar)
docs/duck-head.png               # usado pelo protótipo
```

## Design system claro (tokens em `src/style.css`; blocos escuros usam a classe `.on-dark`)

| Uso | Cor |
|---|---|
| Fundo da página (off-white) | `#F2F0EA` |
| Texto e blocos escuros | `#141414` |
| Texto secundário | `#5E5B52` (sobre escuro: `#A9A69B`) |
| Vermelho decorativo (barras, círculos, traços) | `#E0443A` |
| Vermelho em texto e botões sobre claro | `#C7362D` |
| Vermelho em texto sobre escuro | `#E8554B` |
| Cáqui (linhas e ícones; não usar em texto sobre claro) | `#B5AD7E` |

O protótipo usa `#E0443A` em tudo, mas ele não atinge o contraste mínimo em texto (3,6:1 no off-white; 4,2:1 com branco). Por isso os dois tons extras.

- Fontes (Google Fonts): **Space Grotesk** (textos) e **JetBrains Mono** (rótulos).
- Títulos de seção em duas partes (negrito + fina), em caixa alta, com barra vermelha ao lado e número gigante esmaecido ao fundo (01 a 06).
- Linha curva cáqui, palavra circulada e cartões brancos com sombra suave.
- Diferenciais: faixa escura com onda no topo, **sem** o bloco "Nosso compromisso".

## Diferenças em relação ao protótipo

De propósito:
- Textos atuais do site no lugar dos textos do protótipo.
- Vermelho mais escuro em texto e botões (contraste).
- Menu do celular, "Pular para o conteúdo", mapa animado e janela de código continuam.
- Efeitos de hover dos cartões e a linha com pulso em "Como funciona" saíram.

Fora até confirmação:
- Cargos dos fundadores, selo "DESTAQUE", rótulos das telinhas, balões de conversa, Instagram e cidade.

## Regras

- **Manter os textos atuais** do site, mesmo onde o protótipo traz outros.
- Circular **"propósito"** (topo) e **"ideia"** (contato).
- Pato do topo: SVG leve com flutuação suave, parado em `prefers-reduced-motion`. Sem `duck-animado.gif`.
- Do conteúdo novo do protótipo, entra só o botão "Começar um projeto" em "Como funciona" (mensagem: "Olá, equipe Duck Tech! Gostaria de começar um projeto com vocês."). Cargos dos fundadores, balões de conversa, Instagram e cidade só entram se eu confirmar.
- Manter o menu do celular e o "Pular para o conteúdo", que o protótipo não tem. Manter o id `#como-funciona`.
- Botões sem animação. Texto alinhado à esquerda.
- Funcionar em 360px, 768px e 1440px, sem rolagem horizontal.
- Contraste mínimo 4.5:1 no texto, foco visível no teclado, `alt` nas imagens, `aria-hidden="true"` no que é decorativo.
- WhatsApp: `<a href="https://wa.me/5592991902330" target="_blank" rel="noopener" data-wa="MENSAGEM">`. O `main.js` monta o link. Número e mensagens não mudam.
- Nenhum segredo ou dado pessoal no código.

## Progresso

- [x] **F01** Testes e CI
- [x] **F02** Referência e documentação
- [x] **F03** Correções de links (botão de serviços e "Sistemas" no rodapé)
- [x] **F04** Base visual (cores, fontes, botões, cartões, foco)
- [x] **F05** Topo (menu, chamada, pato; sem "STACK", GIF e esfera)
- [x] **F06** Sobre (reusa o título em duas partes criado no F05, assim como F07 a F11)
- [x] **F07** Sistemas
- [x] **F08** Serviços
- [x] **F09** Diferenciais
- [x] **F10** Como funciona
- [x] **F11** Contato e rodapé
- [x] **F12** Revisão final (responsivo, acessibilidade, documentação, versão das GitHub Actions)
