# Trabalho — backup do que não estava no GitHub

Snapshot de 03/12/2026 de tudo do Workspace que não estava em nenhum repositório remoto.

## Academico/
- `SISOP/videoaulas-dubladas/` — as 6 videoaulas finais de Sistemas Operacionais.
- `SISOP/videoaulas-projeto/` — código que gera as videoaulas (roteiros, TTS, engine). O `build/` foi omitido (é regerado pelo projeto); `node_modules` e `.venv` também.
- `SISOP/site/` — site da disciplina.
- `POO2/` — material de estudo e resoluções comentadas (.docx/.pdf).
- Slides/PDFs de aula ficaram de fora de propósito.

## Modding/
- `testes_gerais/` — projeto de testes (sem git).

## Programacao/
- `basalto/` — site Next.js (só tinha git local, sem remoto). Histórico completo em `_alteracoes-nao-enviadas/basalto-historico.bundle` (`git clone basalto-historico.bundle basalto`).
- `UVVSteam/` — atividade de UML/GUI/Jogos (Snake em C#).
- `motion-grafics/` — projeto Remotion + vídeos renderizados em `out/`.
- `Breach/app/public/acervo/` — imagens que o repo `thebreach` ignora no git.

## _alteracoes-nao-enviadas/
Mudanças locais em repositórios que já existem no GitHub:
- `ecosystems_hollows-nao-commitado.patch` — `git apply` dentro de Lx-xz/ecosystems-hollows.
- `breach-compendium-staged.patch` — alteração no `.gitignore` de Lx-xz/breach.
- `fluxos-branch-claude-magical-fermat.patch` — commit local do branch `claude/magical-fermat-fem1n6` de olxxz/fluxos (`git am`).

Os demais repositórios (cobblemon_ecosystems, pokebook, Breach/app, Breach/compendium, fluxos) já estavam 100% no GitHub.

Arquivos `.env.local` e o banco do fluxos **não** estão aqui (repositório público).
