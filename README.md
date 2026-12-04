# Filogenia Viva

Jogos e protótipos sobre a evolução de abelhas, formigas e vespas da Amazônia, em diálogo com os saberes tradicionais.

Site: https://rogeriobie2016-ship-it.github.io/filogenia-viva/

Projeto em concepção e prototipagem. Só o jogo 1 (Árvore viva) tem versão jogável, na capa do site.

## Onde editar sem programar

- `data/tree.json`: a árvore do jogo 1 (nós, textos e fichas).
- `data/agrupamentos.json`: os outros modos de agrupar (ninho, ferroada, vida em grupo, nome).
- `data/jogos.json`: o catálogo e a página de cada jogo. Só use o selo `jogavel` para o que realmente funciona.
- `data/equipe.json`: nomes, vínculos, e-mails e LinkedIn. O link do LinkedIn só aparece quando o campo está preenchido.
- `data/referencias.json`: a lista de referências (ABNT).
- `src/config.js`: o menu e o arquivo da proposta. O PDF fica em `public/proposta/`.

## Rodar e publicar

```
npm install
npm run dev      # http://localhost:4321/filogenia-viva/
npm run build    # gera dist/
node scripts/capturas.mjs   # telas em 390 e 1440 px (com o servidor de desenvolvimento ligado na porta 4417)
```

O GitHub Pages serve o ramo `gh-pages`. Para publicar, copie o conteúdo de `dist/` para a raiz desse ramo, sem apagar a pasta `apresentacao/` (a apresentação do JECCTI mora só lá) nem o arquivo `.nojekyll`.
