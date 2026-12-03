# Videoaulas SISOP (tópicos 1 a 6) — continuar com narração

Este projeto gera as 6 videoaulas de Sistemas Operacionais (prova final do Luiz) a partir de roteiros em Python.
Os vídeos já existem **sem narração**. O próximo passo é **adicionar uma voz narrando**, já que aqui há acesso à internet para os serviços de voz.

## Como funciona

- `roteiro_t1.py` … `roteiro_t6.py`: cada um tem `G` (título, cor, nome do arquivo) e `SCENES`, uma lista de cenas.
- `stage.html`: desenha cada quadro em 1920×1080 (fontes vêm de `node_modules/@fontsource*`).
- `engine.py`: abre o `stage.html` no Chromium (Playwright), tira um JPEG de cada passo, faz os crossfades com Pillow,
  codifica uma cena por arquivo com ffmpeg e junta tudo em `out/`. Tem cache: só refaz o que mudou.
- `tts.py`: transforma texto em fala, com cache em `build/<roteiro>/tts/`.

Tipos de cena: `cover`, `chapter`, `bullets`, `box`, `timeline`, `table`, `cards`, `vs`, `share`, `term`, `quiz`.
Cada tipo revela o conteúdo em **passos** (um tópico, uma linha da tabela, um cartão, um evento da linha do tempo…).

## Preparar o ambiente (uma vez)

```bash
python3 -m pip install playwright pillow edge-tts
python3 -m playwright install chromium
npm install            # baixa as fontes (package.json)
ffmpeg -version        # precisa do ffmpeg e do ffprobe no PATH
```

## Rodar

```bash
PLANONLY=1 python3 engine.py roteiro_t1          # só mostra cenas, duração e quantos caracteres de narração
python3 engine.py roteiro_t1 --preview 3,4       # gera JPEGs de conferência em build/roteiro_t1/prev_*.jpg
python3 engine.py roteiro_t1                     # vídeo completo em out/
```

Provedor de voz pela variável `TTS`:
- `TTS=edge` (padrão, **grátis**): vozes neurais da Microsoft. `TTS_VOICE=pt-BR-FranciscaNeural` (padrão) ou `pt-BR-AntonioNeural`. `TTS_RATE=+5%` acelera.
- `TTS=elevenlabs`: precisa de `ELEVENLABS_API_KEY` (e opcionalmente `ELEVENLABS_VOICE_ID`). **Nunca grave a chave em arquivo do projeto**; use variável de ambiente.
- `TTS=off`: sem narração. `TTS=test`: bipes, só para testar o encadeamento.

## Como adicionar a narração

Em cada cena, acrescente a chave `say`:
- uma **string** → falada no primeiro passo da cena;
- uma **lista** → uma fala por passo que aparece com transição (na ordem). Use `''` para pular um passo.

Quais passos contam (os que têm transição):
- `bullets`: um por tópico · `timeline`: um por evento · `table`: um por linha (+1 se tiver `foot`)
- `cards`: um por cartão (+1 se `foot`) · `vs`: um por item das duas colunas, coluna A primeiro (+1 se `foot`)
- `share`: um por fatia (+1 se `foot`) · `cover`, `chapter`, `box`: um
- `term`: dois — o terminal vazio (antes de digitar) e a legenda `cap`, se houver
- `quiz`: dois — a pergunta (antes da contagem) e a revelação da resposta

A duração de cada passo vira **o maior** entre o tempo de leitura e a fala + 0,6 s. Então a fala nunca é cortada.

Exemplo:

```python
{'type': 'bullets', 'title': 'CTSS e Projeto MAC', 'items': [...4 itens...],
 'say': ['O CTSS foi criado por Fernando Corbató, no MIT, em 1961.',
         'E foi nele que apareceram as senhas, pela primeira vez.',
         'O termo daemon também vem daí.',
         'E o Projeto MAC levou 200 usuários para o CTSS em seis meses.']},
```

### Estilo da fala (importante)

- Português do Brasil, tom de professor conversando com um aluno, frases curtas. **Não leia o slide palavra por palavra**: explique, dê o contexto e repita o ponto que cai na prova.
- O Luiz tem TDAH: falas diretas, sem enrolação, com uma ideia por passo.
- Escreva como se fala: "ls traço l", "barra etc", "dois-pontos", "mil novecentos e setenta e três" pode ficar como "1973" (a voz lê bem números).
  Símbolos: `|` = "pipe", `>` = "maior", `>>` = "dois maiores", `~` = "til", `*` = "asterisco", `#` = "cerquilha" (ou "jogo da velha"), `$` = "cifrão".
- Nas perguntas: a fala da pergunta termina com algo como "Pense um pouco." e a da resposta explica por que as outras estão erradas quando ajudar.
- Mantenha a narração de um vídeo em torno de 8 a 12 mil caracteres (confira com `PLANONLY=1`).

## Ordem sugerida

1. Escrever o `say` do `roteiro_t1.py`, rodar `PLANONLY=1` para ver caracteres e duração.
2. Gerar o vídeo 1, assistir a uns trechos e ajustar voz/velocidade com o Luiz.
3. Fazer os outros cinco.

No Windows, se o ffmpeg reclamar dos caminhos nas listas `concat`, troque `\` por `/` nas linhas `file '...'` do `engine.py`.
