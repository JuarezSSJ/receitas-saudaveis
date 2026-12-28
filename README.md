# Receitas Saudáveis — GitHub Pages + Google Planilhas

Site com 152 receitas saudáveis, sincronizado com a planilha
"Receitas Saudáveis - Base" no Google Planilhas. Editar a planilha
atualiza o site sozinho (pode levar alguns segundos). Se a planilha
estiver fora do ar, o site usa uma cópia embutida de reserva.

## Publicar no GitHub Pages
1. Crie um repositório no GitHub (ex.: `receitas-saudaveis`).
2. Suba `index.html` e `.nojekyll` na raiz ("Add file > Upload files").
3. Settings > Pages > Deploy from a branch > `main` > `/ (root)`.
4. O site abre em `https://SEU-USUARIO.github.io/receitas-saudaveis/`.

## Editar as receitas
Na planilha, aba `Receitas`, uma receita por linha:
- `tipos`: Café da manhã, Lanche, Almoço, Jantar (separe com `;`)
- `ingredientes_json`: `[{"name":"Ovo","quantity":"2","suggested":false}]`
  (`"suggested":true` = quantidade sugerida)
- `preparo`: um passo por linha (Alt+Enter na célula)
- `ativa`: `sim` mostra no site, `nao` esconde sem apagar

Favoritos, "já fiz" e lista de compras ficam salvos no navegador
de cada aparelho.
