/**
 * API de leitura das receitas.
 * Cole em Extensoes > Apps Script na sua planilha, depois:
 * Implantar > Nova implantacao > App da Web
 *   Executar como: Eu | Quem tem acesso: Qualquer pessoa
 * Copie a URL gerada e cole no index.html (const API_URL).
 */
function doGet() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Receitas");
  var values = sheet.getDataRange().getValues();
  var headers = values.shift();
  var recipes = values
    .filter(function (row) { return String(row[9]).toLowerCase() !== "nao"; })
    .map(function (row) {
      var o = {};
      headers.forEach(function (h, i) { o[h] = row[i]; });
      return {
        slug: o.slug,
        title: o.titulo,
        mealTypes: String(o.tipos).split(";").map(function (s) { return s.trim(); }).filter(Boolean),
        taste: o.sabor || null,
        channel: o.canal,
        sourceLabel: o.canal,
        sourceUrl: o.link_original,
        ingredients: JSON.parse(o.ingredientes_json || "[]"),
        steps: String(o.preparo).split("\n").filter(Boolean),
        note: o.observacao || ""
      };
    });
  return ContentService
    .createTextOutput(JSON.stringify({ recipes: recipes }))
    .setMimeType(ContentService.MimeType.JSON);
}
