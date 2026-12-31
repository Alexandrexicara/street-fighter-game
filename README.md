# Rival Arena — jogo de luta arcade 2D

Rival Arena é um jogo de luta original, desenvolvido em HTML5 Canvas, CSS e JavaScript puro. Não precisa de servidor, banco de dados ou instalação de dependências para jogar.

## Jogar localmente
1. Baixe o repositório ou abra a pasta no computador.
2. Abra `index.html` em um navegador moderno.
3. Se quiser testar a instalação/offline (PWA), publique em HTTPS.

## Publicar no Netlify
O repositório já inclui `netlify.toml`. No Netlify, importe este repositório do GitHub e mantenha:
- Build command: vazio
- Publish directory: `.`
- Base directory: vazio

## Controles — jogador 1
- A / D: mover para esquerda e direita
- W: pular
- S: defender / agachar
- J: soco
- K: chute
- L: golpe especial (consome 35 de energia)
- Shift: dash
- Esc: pausar

## Dois jogadores no mesmo teclado
Selecione **2 JOGADORES LOCAL** no menu:
- Jogador 1: A / D / W / S + J / K / L
- Jogador 2: setas + 1 / 2 / 3 do teclado principal
- Enter: dash do jogador 2

## Conteúdo implementado
- Três lutadores selecionáveis para o jogador 1 e rivais alternativos controlados pela CPU.
- Modo solo contra CPU com três níveis de dificuldade.
- Modo local para dois jogadores.
- Movimento, salto, defesa, agachamento e dash.
- Socos, chutes, golpes especiais em projéteis, energia e dano bloqueado.
- Sistema de combos, atordoamento, empurrão, partículas e efeitos sonoros sintetizados.
- Melhor de três rounds, cronômetro, placar, vitória, derrota e empate.
- Três variações visuais de cenário.
- Controles touch para celular e interface responsiva.
- PWA instalável e cache offline dos arquivos centrais.

## Arquivos
- `index.html`: interface, menu, seleção de lutador e HUD.
- `style.css`: layout responsivo e identidade visual.
- `game.js`: motor de luta, física, IA, ataques, colisões, renderização e áudio.
- `manifest.webmanifest`, `sw.js`, `icon.svg`: instalação, modo offline e ícone.
- `netlify.toml`: configuração de publicação estática.

## Identidade e direitos
Kaio, Brasa, Luna, Nyx, Rival Arena, cenários e arte vetorial procedural são criações originais deste projeto. O jogo usa mecânicas gerais do gênero de luta, sem reutilizar personagens, marcas, músicas ou imagens oficiais de outras franquias.
