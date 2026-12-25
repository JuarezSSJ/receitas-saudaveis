# Receitas Saudáveis — GitHub Pages + Google Planilhas

O site fica no GitHub Pages e as 152 receitas moram numa planilha
do Google. Você edita a planilha e o site atualiza sozinho, sem subir arquivo novo.
Se a planilha estiver fora do ar, o site usa uma cópia embutida de reserva.

Arquitetura: Google Planilhas (base) → Apps Script (API JSON somente leitura)
→ GitHub Pages (site). Favoritos, "já fiz" e lista de compras continuam salvos
no navegador de cada aparelho.

## Passo a passo

### 1. Criar a base na planilha
1. Crie uma planilha nova em sheets.google.com.
2. Arquivo > Importar > Fazer upload do `receitas.csv` > "Substituir planilha".
3. Renomeie a aba para `Receitas` (nome exato, o script procura por ele).
4. Cada linha é uma receita. Colunas:
   - `tipos`: Café da manhã, Lanche, Almoço, Jantar (separe com `;` se for mais de um)
   - `ingredientes_json`: lista no formato
     `[{"name":"Ovo","quantity":"2","suggested":false}]`
     (`"suggested":true` marca quantidade sugerida)
   - `preparo`: um passo por linha (Alt+Enter dentro da célula)
   - `ativa`: `sim` mostra no site, `nao` esconde sem apagar

### 2. Publicar a API (Apps Script)
1. Na planilha: Extensões > Apps Script.
2. Apague o conteúdo e cole o código do arquivo `apps-script.gs`. Salve.
3. Implantar > Nova implantação > engrenagem > App da Web.
   - Executar como: **Eu**
   - Quem tem acesso: **Qualquer pessoa**
4. Autorize e copie a URL gerada (termina com `/exec`).
   Essa URL é só de leitura: quem tiver o link vê as receitas, mas não edita nada.

### 3. Conectar o site
1. Abra o `index.html`, ache a linha `const API_URL = "";`
   e cole a URL entre as aspas.
2. Suba `index.html` e `.nojekyll` no repositório do GitHub.
3. Settings > Pages > Deploy from a branch > `main` > `/ (root)`.

Pronto: editar a planilha = atualizar o site (pode levar alguns segundos).
Para adicionar receita nova, é só acrescentar uma linha na planilha.
