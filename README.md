# Colônia de Férias Cromática — "6 Semanas, 6 Aventuras"

Landing page estática (HTML + CSS + JS puro, sem build). Abra `index.html` no navegador ou publique a pasta em qualquer hospedagem estática.

## Estrutura
- `index.html` — conteúdo e seções
- `css/styles.css` — sistema de design (tokens no `:root`)
- `js/main.js` — loader, contagem regressiva, animações de rolagem, menu, formulário → WhatsApp
- `assets/favicon.svg`

## Vídeo do hero
O vídeo vem do YouTube Shorts (`_mAAZ54bXBc`), definido em `data-youtube` no `index.html`. Ele toca mudo, em loop e sem controles. O botão "Assistir com som" liga o áudio.
Para trocar o vídeo, mude só o ID no atributo `data-youtube`.
O YouTube não toca vídeos abertos direto do arquivo (`file://`). Para testar no computador, sirva a pasta, por exemplo com `python3 -m http.server`, e abra `http://localhost:8000`.

## Responsividade
Testado em 320, 360, 375, 390, 414, 430, 768, 820, 1024, 1280, 1440 e 1920 px de largura:
- sem rolagem lateral;
- título, prazo e CTA principal visíveis na primeira dobra;
- oficinas em 1 / 2 / 4 colunas;
- planos em 1 / 2 / 4 colunas;
- alvos de toque com pelo menos 44 px;
- texto corrido com pelo menos 16 px.

O botão flutuante do WhatsApp se esconde sozinho quando passaria por cima de preços, botões, perguntas do FAQ, do formulário ou do rodapé.

## Antes de publicar (checklist)
1. **WhatsApp**: configurado para (34) 3099-2622 em `CONFIG.whatsapp` (`js/main.js`).
2. **Prazo**: `CONFIG.prazo` já está em 30/11/2026 23:59 (Brasília).
3. **Endereço e redes**: rodapé em `index.html` ("Rua Exemplo, 123…", links do Instagram/YouTube).
4. **FAQ**: confirme faixa etária (4–12 anos), horários (8h–12h / 13h30–17h30) e lanche/almoço.
5. **Desconto para irmãos**: se houver percentual fixo, inclua no banner e no FAQ.
6. **6 semanas**: 07/12/2026 a 29/01/2027. As ilustrações de cada semana ficam em `assets/semanas/` e podem ser trocadas por fotos (mesmo nome, ou altere o `src`).
7. **Fotos e vídeo**: troque os `<span class="media-ph">` da galeria por `<img>` e descomente o `<video>` na seção "Vamos brincar".
8. **Depoimentos**: os 3 cards são modelos marcados como "Exemplo de depoimento" — substitua por depoimentos reais autorizados.
9. **Estrutura da escola**: revise a lista (salas de música, estúdio, palco, ateliê & cozinha).
