(() => {
  "use strict";

  const ROOT = document.getElementById("root");
  const PREFS_KEY = "anjo-consolador-v1";
  const colors = {
    bg: "#140e0c", surface: "#241815", surface2: "#31221c",
    fg: "#f4ecdf", muted: "#b7a894", gold: "#c6a15a", line: "#3a2a24",
  };

  const books = [
    ["mes", "Mês das Almas"], ["anjo", "Almas"], ["tercos", "Terços"],
    ["coroas", "Coroas"], ["almas", "Ofício das Almas"],
    ["oficio", "Ofício da Imaculada"], ["josefino", "Ofício Josefino"],
    ["jose", "São José"], ["via", "Vias-Sacras"], ["diarias", "Orações diárias"], ["jesus", "Jesus e sacramentos"], ["senhora", "Nossa Senhora"], ["espirito", "Espírito Santo"], ["santos", "Anjos e Santos"], ["indul", "Indulgências"],
  ];


  const ANJO_BIBLIO = "E. da S. V. (Redentorista), comp., O Anjo Consolador: piedosos exerc\u00edcios, leituras e ora\u00e7\u00f5es dedicadas \u00e0 venera\u00e7\u00e3o das almas do Purgat\u00f3rio. Petr\u00f3polis: Editora Vozes, edi\u00e7\u00e3o com imprimaturs de 1939\u20131940. Pagina\u00e7\u00e3o impressa da obra.";
  const anjoRef = (pages, note = "") => `${ANJO_BIBLIO} ${pages}.${note ? ` ${note}` : ""}`;
  const exactSources = {
  "sj-v24-sete-domingos-preparatoria": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 4–5 do PDF.",
  "sj-v24-corte": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 31–34 do PDF.",
  "sj-v24-corte-preces": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 34–36 do PDF.",
  "sj-v24-mes-abertura": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 39–40 do PDF.",
  "sj-v24-mes-final": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 41–43 do PDF.",
  "sj-v24-porto-salvacao": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 43–44 do PDF.",
  "sj-v24-responsorio": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 44–45 do PDF.",
  "sj-v24-doente": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 50 do PDF.",
  "sj-v24-mes-01": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 40–41 do PDF.",
  "sj-v24-mes-02": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 43–44 do PDF.",
  "sj-v24-mes-03": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 44–45 do PDF.",
  "sj-v24-mes-04": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 45–46 do PDF.",
  "sj-v24-mes-05": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 46–47 do PDF.",
  "sj-v24-mes-06": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 47–48 do PDF.",
  "sj-v24-mes-07": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 48–49 do PDF.",
  "sj-v24-mes-08": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 49–50 do PDF.",
  "sj-v24-mes-09": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 50–51 do PDF.",
  "sj-v24-mes-10": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 51–52 do PDF.",
  "sj-v24-mes-11": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 52–53 do PDF.",
  "sj-v24-mes-12": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 53–55 do PDF.",
  "sj-v24-marco-abertura": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 55–58 do PDF.",
  "sj-v24-marco-01": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 57 do PDF.",
  "sj-v24-marco-02": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 58 do PDF.",
  "sj-v24-marco-03": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 59 do PDF.",
  "sj-v24-marco-04": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 59 do PDF.",
  "sj-v24-marco-05": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 59–60 do PDF.",
  "sj-v24-marco-06": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 60 do PDF.",
  "sj-v24-marco-07": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 60–61 do PDF.",
  "sj-v24-marco-08": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 61 do PDF.",
  "sj-v24-marco-09": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 61–62 do PDF.",
  "sj-v24-marco-10": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 62 do PDF.",
  "sj-v24-marco-11": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 62–63 do PDF.",
  "sj-v24-marco-12": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 63 do PDF.",
  "sj-v24-marco-13": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 63 do PDF.",
  "sj-v24-marco-14": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 64 do PDF.",
  "sj-v24-marco-15": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 64 do PDF.",
  "sj-v24-marco-16": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 64–65 do PDF.",
  "sj-v24-marco-17": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 65 do PDF.",
  "sj-v24-marco-18": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 65–66 do PDF.",
  "sj-v24-marco-19": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 66 do PDF.",
  "sj-v24-marco-20": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 66 do PDF.",
  "sj-v24-marco-21": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 67 do PDF.",
  "sj-v24-marco-22": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 67 do PDF.",
  "sj-v24-marco-23": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 67–68 do PDF.",
  "sj-v24-marco-24": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 68 do PDF.",
  "sj-v24-marco-25": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 68–69 do PDF.",
  "sj-v24-marco-26": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 69 do PDF.",
  "sj-v24-marco-27": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 69 do PDF.",
  "sj-v24-marco-28": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 69–70 do PDF.",
  "sj-v24-marco-29": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 70 do PDF.",
  "sj-v24-marco-30": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 70–71 do PDF.",
  "sj-v24-marco-31": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 71 do PDF.",
  "sj-v24-confissao-antes": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 96–97 do PDF.",
  "sj-v24-confissao-depois": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 101 do PDF.",
  "sj-v24-comunhao-antes": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 105–107 do PDF.",
  "sj-v24-comunhao-depois": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 111–112 do PDF.",
  "sj-v24-missa": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 80–89 do PDF.",
  "sj-v24-visita-sacramento": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 90–93 do PDF.",
  "sj-v24-oracao-prodigiosa-maria": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 93–95 do PDF.",
  "sj-v24-triduo-familia": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 112–117 do PDF.",
  "sj-v24-consagracao-familias": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 118 do PDF.",
  "sj-v24-patrocinio-afliccoes": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 118–119 do PDF.",
  "sj-v24-discernimento": "Id a José — P. José Mach, edição de 1875 (tradução editorial do espanhol), p. 609–610 do PDF.",
  "sj-v24-bons-sacerdotes": "Id a José — P. José Mach, edição de 1875 (tradução editorial do espanhol), p. 612–613 do PDF.",
  "sj-v24-tomas-estudantes": "Id a José — P. José Mach, edição de 1875 (tradução editorial do espanhol), p. 613–614 do PDF.",
  "sj-v24-luis-castidade": "Id a José — P. José Mach, edição de 1875 (tradução editorial do espanhol), p. 615–616 do PDF.",
  "sj-v24-epaminondas": "Glória e Poder de São José — Pe. Ascânio Brandão, p. 120–123 do PDF.",
  "sj-v24-novena-preces": "Devoto Josephino — P. Eusébio Sacristán Villanueva, 5.ª edição, 1935, p. 71–80 do PDF.",

    "faber-agonia-moribundos": "Pe. Frederico William Faber, Tudo por Jesus — Caminhos fáceis do amor divino, tradução portuguesa, pp. 24–25.",
    "br-quinze": "Folheto digital ‘As quinze orações reveladas por Nosso Senhor à Santa Brígida’, reprodução fornecida pelo usuário, páginas internas 2–23. O folheto afirma que o texto provém de livro impresso em Tolosa em 1740, publicado pelo Pe. Adriano Parvilliers, SJ, e atribui aprovação a Pio IX em 31/05/1862; o documento de aprovação não acompanha a reprodução. A sequência principal já estava cadastrada no aplicativo; foram ajustadas as respostas finais conforme esta variante textual.",
    "kp-fe-morte": "Texto restaurado do acervo da versão 20; a fonte específica não estava vinculada no cadastro anterior.",
    "kp-perdao": "E. da S. V. (Redentorista), comp., O Anjo Consolador: piedosos exercícios, leituras e orações dedicadas à veneração das almas do Purgatório. Petrópolis: Editora Vozes, edição com imprimaturs de 1939–1940. Paginação impressa da obra. pp. 271–272.",
    "kp-preparacao": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965. Página 302 do PDF consultado.",
    "ms-levantar": "O Manuscrito do Purgatório. Página específica não vinculada no cadastro anterior.",
    "ms-muitas-vezes": "O Manuscrito do Purgatório. Página específica não vinculada no cadastro anterior.",
    "ms-refeicao": "O Manuscrito do Purgatório. Página específica não vinculada no cadastro anterior.",
    "ms-lavar": "O Manuscrito do Purgatório. Página específica não vinculada no cadastro anterior.",
    "ms-resolucoes": "O Manuscrito do Purgatório. Página específica não vinculada no cadastro anterior.",
    "ms-abandono": "O Manuscrito do Purgatório. Página específica não vinculada no cadastro anterior.",
    "pn-ato": "O Pai-Nosso das Almas do Purgatório, folheto, pp. 1–2.",
    "fl-agonia": "E. da S. V. (Redentorista), comp., O Anjo Consolador: piedosos exercícios, leituras e orações dedicadas à veneração das almas do Purgatório. Petrópolis: Editora Vozes, edição com imprimaturs de 1939–1940. Paginação impressa da obra. pp. 269–270.",
    "fl-partida": "E. da S. V. (Redentorista), comp., O Anjo Consolador: piedosos exercícios, leituras e orações dedicadas à veneração das almas do Purgatório. Petrópolis: Editora Vozes, edição com imprimaturs de 1939–1940. Paginação impressa da obra. pp. 270–272.",
    "fl-minha-morte": "E. da S. V. (Redentorista), comp., O Anjo Consolador: piedosos exercícios, leituras e orações dedicadas à veneração das almas do Purgatório. Petrópolis: Editora Vozes, edição com imprimaturs de 1939–1940. Paginação impressa da obra. pp. 264–266.",
    "fl-ladainha-boa-morte": "E. da S. V. (Redentorista), comp., O Anjo Consolador: piedosos exercícios, leituras e orações dedicadas à veneração das almas do Purgatório. Petrópolis: Editora Vozes, edição com imprimaturs de 1939–1940. Paginação impressa da obra. pp. 267–268.",
    "mes-preparacao-boa-morte": "E. da S. V. (Redentorista), comp., O Anjo Consolador: piedosos exercícios, leituras e orações dedicadas à veneração das almas do Purgatório. Petrópolis: Editora Vozes, edição com imprimaturs de 1939–1940. Paginação impressa da obra. pp. 262–263.",
    "mes-assistencia-moribundos": "Mons. Dr. José Basílio Pereira, Mês das Almas do Purgatório, 10.ª edição, 1943; página não vinculada no cadastro anterior.",
    "tres-ave-marias-imaculada": "Texto restaurado do acervo da versão 20; a fonte específica não estava vinculada no cadastro anterior.",
    "ato-fe-diario": "Texto restaurado do acervo da versão 20; a fonte específica não estava vinculada no cadastro anterior.",
    "ato-esperanca-diario": "Texto restaurado do acervo da versão 20; a fonte específica não estava vinculada no cadastro anterior.",
    "ato-caridade-diario": "Texto restaurado do acervo da versão 20; a fonte específica não estava vinculada no cadastro anterior.",
    "ato-contricao-diario": "Texto restaurado do acervo da versão 20; a fonte específica não estava vinculada no cadastro anterior.",
    "consagracao-virgem-diaria": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965. Página 7 do PDF consultado.",
    "oracao-anjo-guarda-manha": "E. da S. V. (Redentorista), comp., O Anjo Consolador: piedosos exercícios, leituras e orações dedicadas à veneração das almas do Purgatório. Petrópolis: Editora Vozes, edição com imprimaturs de 1939–1940. Paginação impressa da obra. p. 10.",
    "angelus-diario": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965. Página 11 do PDF consultado.",
    "regina-caeli-pascal": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965. Página 12 do PDF consultado.",
    "oracao-noite-diaria": "E. da S. V. (Redentorista), comp., O Anjo Consolador: piedosos exercícios, leituras e orações dedicadas à veneração das almas do Purgatório. Petrópolis: Editora Vozes, edição com imprimaturs de 1939–1940. Paginação impressa da obra. pp. 11–12.",
    "exame-consciencia-noite": "E. da S. V. (Redentorista), comp., O Anjo Consolador: piedosos exercícios, leituras e orações dedicadas à veneração das almas do Purgatório. Petrópolis: Editora Vozes, edição com imprimaturs de 1939–1940. Paginação impressa da obra. p. 12.",
    "aceitacao-morte": "E. da S. V. (Redentorista), comp., O Anjo Consolador: piedosos exercícios, leituras e orações dedicadas à veneração das almas do Purgatório. Petrópolis: Editora Vozes, edição com imprimaturs de 1939–1940. Paginação impressa da obra. p. 13.",
    "oracao-jesus-crucificado-diaria": "E. da S. V. (Redentorista), comp., O Anjo Consolador: piedosos exercícios, leituras e orações dedicadas à veneração das almas do Purgatório. Petrópolis: Editora Vozes, edição com imprimaturs de 1939–1940. Paginação impressa da obra. p. 49.",
    "alma-de-cristo": "E. da S. V. (Redentorista), comp., O Anjo Consolador: piedosos exercícios, leituras e orações dedicadas à veneração das almas do Purgatório. Petrópolis: Editora Vozes, edição com imprimaturs de 1939–1940. Paginação impressa da obra. pp. 49–50.",
    "preces-solenes-igreja-mundo": "Texto restaurado do acervo da versão 20; a fonte específica não estava vinculada no cadastro anterior.",
    "oracao-santissima-virgem-visita": "E. da S. V. (Redentorista), comp., O Anjo Consolador: piedosos exercícios, leituras e orações dedicadas à veneração das almas do Purgatório. Petrópolis: Editora Vozes, edição com imprimaturs de 1939–1940. Paginação impressa da obra. pp. 66–67.",
    "ind-atos": "Manual de Indulgências, edição de 1986, conforme referência registrada no cadastro anterior.",
    "ind-inspirai": "Manual de Indulgências, edição de 1986, conforme referência registrada no cadastro anterior.",
    "ind-dia": "Manual de Indulgências, edição de 1986, conforme referência registrada no cadastro anterior.",
    "ind-gracas": "Manual de Indulgências, edição de 1986, conforme referência registrada no cadastro anterior.",
    "ind-guarda": "Manual de Indulgências, edição de 1986, conforme referência registrada no cadastro anterior.",
    "ind-casa": "Manual de Indulgências, edição de 1986, conforme referência registrada no cadastro anterior.",
    "ind-adoro": "Manual de Indulgências, edição de 1986, conforme referência registrada no cadastro anterior.",
    "ind-banquete": "Manual de Indulgências, edição de 1986, conforme referência registrada no cadastro anterior.",
    "ind-tantum": "Manual de Indulgências, edição de 1986, conforme referência registrada no cadastro anterior.",
    "ind-espiritual": "Manual de Indulgências, edição de 1986, conforme referência registrada no cadastro anterior.",
    "ind-reparacao": "Manual de Indulgências, edição de 1986, conforme referência registrada no cadastro anterior.",
    "ind-rei": "Manual de Indulgências, edição de 1986, conforme referência registrada no cadastro anterior.",
    "ind-vinde": "Manual de Indulgências, edição de 1986, conforme referência registrada no cadastro anterior.",
    "ind-aqui": "Manual de Indulgências, edição de 1986, conforme referência registrada no cadastro anterior.",
    "ind-salve": "Manual de Indulgências, edição de 1986, conforme referência registrada no cadastro anterior.",
    "ind-sub": "Manual de Indulgências, edição de 1986, conforme referência registrada no cadastro anterior.",
    "ind-lembrai": "Manual de Indulgências, edição de 1986, conforme referência registrada no cadastro anterior.",
    "ind-mae": "Manual de Indulgências, edição de 1986, conforme referência registrada no cadastro anterior.",
    "ind-miserere": "Manual de Indulgências, edição de 1986, conforme referência registrada no cadastro anterior.",
    "ind-creio": "Manual de Indulgências, edição de 1986, conforme referência registrada no cadastro anterior.",
    "ind-magnificat": "Manual de Indulgências, edição de 1986, conforme referência registrada no cadastro anterior.",
    "ind-tedeum": "Manual de Indulgências, edição de 1986, conforme referência registrada no cadastro anterior.",
    "ind-unidade": "Manual de Indulgências, edição de 1986, conforme referência registrada no cadastro anterior.",
    "ind-invoc": "Manual de Indulgências, edição de 1986, conforme referência registrada no cadastro anterior.",
    "st-bento": "Texto restaurado do acervo da versão 20; a fonte específica não estava vinculada no cadastro anterior.",
    "st-jorge-espada": "Texto restaurado do acervo da versão 20; a fonte específica não estava vinculada no cadastro anterior.",
    "st-jorge-manto": "Texto restaurado do acervo da versão 20; a fonte específica não estava vinculada no cadastro anterior.",
    "st-jorge-chave": "Texto restaurado do acervo da versão 20; a fonte específica não estava vinculada no cadastro anterior.",
    "st-jorge-emprego": "Texto restaurado do acervo da versão 20; a fonte específica não estava vinculada no cadastro anterior.",
    "st-jorge-esperanca": "Texto restaurado do acervo da versão 20; a fonte específica não estava vinculada no cadastro anterior.",
    "st-jorge-cavaleiro": "Texto restaurado do acervo da versão 20; a fonte específica não estava vinculada no cadastro anterior.",
    "st-jorge-armas": "Texto restaurado do acervo da versão 20; a fonte específica não estava vinculada no cadastro anterior.",
    "st-barbara": "Texto restaurado do acervo da versão 20; a fonte específica não estava vinculada no cadastro anterior.",
    "es-criador": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965. Página 298 do PDF consultado.",
    "es-agostinho": "Texto restaurado do acervo da versão 20; a fonte específica não estava vinculada no cadastro anterior.",
    "es-invocacoes": "Texto restaurado do acervo da versão 20; a fonte específica não estava vinculada no cadastro anterior.",
    "ns-dolorosa": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965. Página 299 do PDF consultado.",
    "ns-estrela": "Texto restaurado do acervo da versão 20; a fonte específica não estava vinculada no cadastro anterior.",
    "ns-guadalupe": "Texto restaurado do acervo da versão 20; a fonte específica não estava vinculada no cadastro anterior.",
    "ns-saude": "Texto restaurado do acervo da versão 20; a fonte específica não estava vinculada no cadastro anterior.",
    "ns-caravaggio": "Texto restaurado do acervo da versão 20; a fonte específica não estava vinculada no cadastro anterior.",
    "hora-graca-universal": "Texto restaurado do acervo da versão 20; a fonte específica não estava vinculada no cadastro anterior.",
    "oracao-aniversario-batismo": "Texto restaurado do acervo da versão 20; a fonte específica não estava vinculada no cadastro anterior.",
    "esc-nov-trindade": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 146 do PDF.",
    "esc-nov-espirito-santo": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 161 do PDF.",
    "esc-nov-menino-deus": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 167 do PDF.",
    "esc-nov-eucaristia": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 180 do PDF.",
    "esc-nov-coracao-jesus": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 184 do PDF.",
    "esc-nov-ascensao": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 188 do PDF.",
    "esc-nov-cristo-geral": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 192 do PDF.",
    "esc-nov-virgem-festas": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 196 do PDF.",
    "esc-nov-dores-maria": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 199 do PDF.",
    "esc-nov-pureza-maria": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 214 do PDF.",
    "esc-nov-coracao-maria": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 220 do PDF.",
    "esc-nov-maria-geral": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 227 do PDF.",
    "esc-nov-santa-ana": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 240 do PDF.",
    "esc-nov-sao-joaquim": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 244 do PDF.",
    "esc-nov-filipe-neri": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 249 do PDF.",
    "esc-nov-santo-antonio": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 253 do PDF.",
    "esc-nov-sao-miguel": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 266 do PDF.",
    "esc-nov-santo-geral": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 275 do PDF.",
    "esc-cantico-benedictus": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 164 do PDF.",
    "esc-jac-circuncisao": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 176 do PDF.",
    "esc-cantico-doloroso-maria": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 203 do PDF.",
    "esc-oracao-maria-protetora": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 206 do PDF.",
    "esc-jac-festas-maria": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 231 do PDF.",
    "esc-salmo-laudate": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 247 do PDF.",
    "esc-responso-antonio": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 257 do PDF.",
    "esc-bendito-antonio": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 259 do PDF.",
    "esc-bendito-miguel": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 271 do PDF.",
    "esc-missa-metodo": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 287 do PDF.",
    "esc-confissao-comunhao": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 291 do PDF.",
    "esc-estacao-santissimo": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 317 do PDF.",
    "esc-visita-jubileu": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 320 do PDF.",
    "esc-visita-santissimo": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 344 do PDF.",
    "esc-hino-te-matrem": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 367 do PDF.",
    "esc-visita-maria": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Página 358 do PDF.",
    "alimento-completorio-noite": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965. Página 17 do PDF consultado.",
    "alimento-oferecimento-dia": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965. Página 10 do PDF consultado.",
    "alimento-oracoes-estudo-trabalho-refeicoes": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965. Página 13 do PDF consultado.",
    "alimento-oracao-agonizantes": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965. Página 284 do PDF consultado.",
    "alimento-oracao-enfermo": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965. Página 285 do PDF consultado.",
    "alimento-ladainha-todos-santos": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965. Página 285 do PDF consultado.",
    "alimento-metodo-missa": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965. Página 18 do PDF consultado.",
    "alimento-oracoes-tres-arcanjos": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965. Página 259 do PDF consultado.",
    "alimento-oracao-santos-anjos-guarda": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965. Página 260 do PDF consultado.",
    "alimento-oracao-joaquim-ana": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965. Página 261 do PDF consultado.",
    "ave-v23-fundamentais": "Ave Maria — Devocionário, páginas 4–8 do PDF consultado.",
    "ave-v23-manha": "Ave Maria — Devocionário, página 15 do PDF consultado.",
    "ave-v23-conversao": "Ave Maria — Devocionário, página 18 do PDF consultado.",
    "ave-v23-confissao": "Ave Maria — Devocionário, páginas 49–50 do PDF consultado.",
    "ave-v23-antes-comunhao": "Ave Maria — Devocionário, páginas 52–54 do PDF consultado.",
    "ave-v23-desejo-comunhao": "Ave Maria — Devocionário, páginas 55–56 do PDF consultado.",
    "ave-v23-depois-comunhao": "Ave Maria — Devocionário, páginas 58–60 do PDF consultado.",
    "mana-v23-trindade": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 149 do PDF consultado.",
    "mana-v23-trindade-oracao": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 149 do PDF consultado.",
    "mana-v23-espirito": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 151 do PDF consultado.",
    "mana-v23-espirito-verdade": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 155 do PDF consultado.",
    "mana-v23-menino-consagracao": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 157 do PDF consultado.",
    "mana-v23-ladainha-nome": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, páginas 157–161 do PDF consultado.",
    "mana-v23-sebastiao": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 265 do PDF consultado.",
    "mana-v23-roque": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 272 do PDF consultado.",
    "mana-v23-bras": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 273 do PDF consultado.",
    "mana-v23-rita": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 277 do PDF consultado.",
    "mana-v23-margarida": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, páginas 277–278 do PDF consultado.",
    "mana-v23-familia": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, páginas 279–280 do PDF consultado.",
    "mana-v23-filhos": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 279 do PDF consultado.",
    "mana-v23-papa": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 280 do PDF consultado.",
    "mana-v23-inimigos": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 281 do PDF consultado.",
    "mana-v23-castidade": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 281 do PDF consultado.",
    "mana-v23-humildade": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 281 do PDF consultado.",
    "mana-v23-paciencia": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 282 do PDF consultado.",
    "mana-v23-paz": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 282 do PDF consultado.",
    "mana-v23-fe": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 282 do PDF consultado.",
    "mana-v23-viajantes": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 283 do PDF consultado.",
    "mana-v23-vocacao": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, páginas 283–284 do PDF consultado.",
    "mana-v23-confessor": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, páginas 280–281 do PDF consultado.",
    "mana-v23-barbara": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, páginas 275–276 do PDF consultado.",
    "mana-v23-dons-espirito": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, páginas 152–154 do PDF consultado.",
    "mana-v23-pedro-paulo": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, páginas 260–261 do PDF consultado.",
    "mana-v23-francisco": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, páginas 261–262 do PDF consultado.",
    "mana-v23-antonio": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, páginas 262–263 do PDF consultado.",
    "mana-v23-padroeiros-mocidade": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, páginas 266–268 do PDF consultado.",
    "mana-v23-judas-tadeu": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 268 do PDF consultado.",
    "mana-v23-ines": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, páginas 269–270 do PDF consultado.",
    "mana-v23-rosa-lima": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 270 do PDF consultado.",
    "mana-v23-joao-batista": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, páginas 271–272 do PDF consultado.",
    "mana-v23-benedito": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, páginas 272–273 do PDF consultado.",
    "mana-v23-expedito": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 274 do PDF consultado.",
    "mana-v23-teresinha": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, páginas 274–275 do PDF consultado.",
    "mana-v23-filomena": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 276 do PDF consultado.",
    "mana-v23-pais-vivos": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, páginas 278–279 do PDF consultado.",
    "mana-v23-bispo": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 280 do PDF consultado.",
    "mana-v23-clero-vocacoes": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, páginas 282–283 do PDF consultado.",
    "sangue-v23-ladainha": "Devoção ao Preciosíssimo Sangue de Nosso Senhor — Devocionário, páginas 33–34 do PDF consultado.",
    "sangue-v23-invocacoes": "Devoção ao Preciosíssimo Sangue de Nosso Senhor — Devocionário, páginas 35–36 do PDF consultado.",
    "sangue-v23-flagelacao": "Devoção ao Preciosíssimo Sangue de Nosso Senhor — Devocionário, página 38 do PDF consultado.",
    "anjo-v23-miguel": "O Anjo Consolador, Editora Vozes, edição consultada, página 34 do PDF consultado.",
    "anjo-v23-exame": "O Anjo Consolador, Editora Vozes, edição consultada, páginas 34–35 do PDF consultado.",
    "anjo-v23-ambrosio": "O Anjo Consolador, Editora Vozes, edição consultada, páginas 41–42 do PDF consultado.",
    "anjo-v23-tomas-antes": "O Anjo Consolador, Editora Vozes, edição consultada, páginas 42–43 do PDF consultado.",
    "anjo-v23-tomas-depois": "O Anjo Consolador, Editora Vozes, edição consultada, páginas 44–45 do PDF consultado.",
    "anjo-v23-oferecimento": "O Anjo Consolador, Editora Vozes, edição consultada, página 45 do PDF consultado.",
    "anjo-v23-paixao": "O Anjo Consolador, Editora Vozes, edição consultada, página 45 do PDF consultado.",
    "anjo-v23-maria-comunhao": "O Anjo Consolador, Editora Vozes, edição consultada, página 46 do PDF consultado.",
    "mana-v23-ladainha-coracao": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, páginas 204–208 do PDF consultado.",
    "mana-v23-bendito-deus": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 197 do PDF consultado.",
    "mana-v23-cristo-rei": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 219 do PDF consultado.",
    "mana-v23-maria-luis": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 223 do PDF consultado.",
    "mana-v23-maria-estanislau": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, página 223 do PDF consultado.",
    "mana-v23-maria-sagrado-coracao": "Alimento das Almas Devotas (Maná), 22.ª edição, 1965, páginas 223–224 do PDF consultado.",

    "sangue-maria-almas": "Devoção ao Preciosíssimo Sangue de Nosso Senhor — Devocionário. Páginas 41 do PDF consultado.",
    "sangue-uniao-crucificado": "Devoção ao Preciosíssimo Sangue de Nosso Senhor — Devocionário. Páginas 28–29 do PDF consultado.",
    "mana-missa-inicio": "Alimento das Almas Devotas (Maná), 1965. Páginas 66–67 do PDF consultado.",
    "mana-missa-elevacao": "Alimento das Almas Devotas (Maná), 1965. Páginas 72–73 do PDF consultado.",
    "mana-missa-depois-consagracao": "Alimento das Almas Devotas (Maná), 1965. Páginas 73–74 do PDF consultado.",
    "mana-missa-agnus": "Alimento das Almas Devotas (Maná), 1965. Páginas 74 do PDF consultado.",
    "mana-sangue-devotos": "Alimento das Almas Devotas (Maná), 1965. Páginas 183 do PDF consultado.",
    "mana-almas-queridas": "Alimento das Almas Devotas (Maná), 1965. Páginas 190 do PDF consultado.",
    "mana-jaculatoria-coracao": "Alimento das Almas Devotas (Maná), 1965. Páginas 215 do PDF consultado.",
    "mana-comunhao-suplica": "Alimento das Almas Devotas (Maná), 1965. Páginas 133 do PDF consultado.",
    "esc-missa-oferecimento": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Páginas 288–289 do PDF consultado.",
    "pn-gertrudes": "O Pai-Nosso das Almas do Purgatório, folheto, pp. 1–2. Nota sobre a promessa: Catecismo sobre o Dogma do Purgatório, pp. 48–49 do PDF.",
    "via-ave-maria": "Ave Maria — Devocionário. Páginas 87–102 do PDF consultado.",
    "via-mana": "Alimento das Almas Devotas (Maná), 1965. Páginas 166–180 do PDF consultado.",
    "rosario-ave-maria": "Ave Maria — Devocionário. Páginas 72–86 do PDF consultado.",
    "rosario-mana": "Alimento das Almas Devotas (Maná), 1965. Páginas 238–243 do PDF consultado.",
    "rosario-escudo": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Páginas 328–333 do PDF consultado.",
    "esc-coroa-gozosa": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Páginas 334–337 do PDF consultado.",
    "esc-coroa-dolorosa": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Páginas 337–340 do PDF consultado.",
    "esc-coroa-gloriosa": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Páginas 340–343 do PDF consultado.",
    "sj-antes-comunhao": "O Anjo Consolador, Editora Vozes, edição com imprimaturs de 1939–1940. Páginas 44 do PDF consultado.",
    "sj-mana-patrocinio": "Alimento das Almas Devotas (Maná), 1965. Páginas 252 do PDF consultado.",
    "sj-mana-bernardino": "Alimento das Almas Devotas (Maná), 1965. Páginas 253 do PDF consultado.",
    "sj-mana-pai-nutricio": "Alimento das Almas Devotas (Maná), 1965. Páginas 255 do PDF consultado.",
    "sj-esc-saudar-coracao": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Páginas 53 do PDF consultado.",
    "esc-nov-sao-jose": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Páginas 236–239 do PDF consultado.",
    "esc-desterro-dia-01": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Páginas 53–55 do PDF consultado.",
    "esc-desterro-dia-02": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Páginas 56–59 do PDF consultado.",
    "esc-desterro-dia-03": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Páginas 59–61 do PDF consultado.",
    "esc-desterro-dia-04": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Páginas 62–65 do PDF consultado.",
    "esc-desterro-dia-05": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Páginas 66–69 do PDF consultado.",
    "esc-desterro-dia-06": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Páginas 69–72 do PDF consultado.",
    "esc-desterro-dia-07": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Páginas 73–77 do PDF consultado.",
    "esc-desterro-dia-08": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Páginas 77–82 do PDF consultado.",
    "esc-desterro-dia-09": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Páginas 82–86 do PDF consultado.",
    "esc-desterro-festa": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Páginas 87–90 do PDF consultado.",
    "esc-nov-desterro": "Manoel José, Escudo Admirável para os Males da Vida, 3.ª edição, Porto, 1802. Páginas 44–90 do PDF consultado.",

    "faber-confraria-precioso-sangue": "Pe. Frederico William Faber, Tudo por Jesus — Caminhos fáceis do amor divino, tradução portuguesa, pp. 9–11.",

    "oracao-manha-oferecimento": anjoRef("pp. 7–9"),
    "oracao-sao-jose-manha": anjoRef("p. 10"),
    "oracao-almas-noite": anjoRef("p. 12"),
    "missa-defuntos": anjoRef("pp. 14–34", "No aplicativo, foram mantidas as partes destinadas aos fiéis e omitidas as fórmulas próprias do sacerdote."),

    "comunhao": anjoRef("p. 47"),

    "terc-rosario-gozosos": anjoRef("pp. 53–59"),
    "terc-rosario-dolorosos": anjoRef("pp. 53–59"),
    "terc-rosario-gloriosos": anjoRef("pp. 53–59"),
    "terc-rosario-luminosos": "Acréscimo posterior: os mistérios luminosos não constam na edição de O Anjo Consolador consultada, cujo imprimatur é de 1939–1940.",
    "terc-ladainha-ns": anjoRef("pp. 58–59"),

    "visita-santissimo-sacramento": anjoRef("pp. 62–65"),
    "oracao-sao-jose-protetor-visita": anjoRef("p. 68"),
    "via-sacra-tradicional-14-estacoes": anjoRef("pp. 70–87"),

    "mes-matinas": anjoRef("pp. 211–212"),
    "mes-prima": anjoRef("pp. 212–213"),
    "mes-terca": anjoRef("pp. 214–215"),
    "mes-sexta": anjoRef("pp. 215–216"),
    "mes-noa": anjoRef("pp. 216–217"),
    "mes-vesperas": anjoRef("pp. 217–218"),
    "mes-completas": anjoRef("pp. 219–220"),
    "mes-oferecimento": anjoRef("p. 220"),
    "oferecimento-oficio": anjoRef("p. 220"),
    "responsorio": anjoRef("p. 221"),

    "mes-semana-domingo": anjoRef("pp. 222–224"),
    "mes-semana-segunda": anjoRef("pp. 222–224"),
    "mes-semana-terca": anjoRef("pp. 222–224"),
    "mes-semana-quarta": anjoRef("pp. 222–224"),
    "mes-semana-quinta": anjoRef("pp. 222–224"),
    "mes-semana-sexta": anjoRef("pp. 222–224"),
    "mes-semana-sabado": anjoRef("pp. 222–224"),
    "de-profundis": anjoRef("p. 225"),
    "coroa": anjoRef("pp. 226–227"),
    "mes-coroa-defuntos": anjoRef("pp. 226–227"),
    "ladainha": anjoRef("pp. 228–230"),
    "perpetuo-socorro": anjoRef("pp. 231–233"),
    "todas": anjoRef("p. 234"),
    "oracao-todas-almas": anjoRef("p. 234"),
    "mes-oracao-todas-almas": anjoRef("p. 234"),
    "pais": anjoRef("p. 234"),
    "oracao-pais-falecidos": anjoRef("p. 234"),
    "filho": anjoRef("p. 235"),
    "oracao-filho-falecido": anjoRef("p. 235"),
    "recem-falecido": anjoRef("p. 235"),
    "oracao-falecido-recente": anjoRef("p. 235"),
    "suplicas": anjoRef("pp. 236–237"),
    "mes-suplicas-almas": anjoRef("pp. 236–237"),
    "miguel": anjoRef("p. 238"),
    "oracao-sao-miguel-almas": anjoRef("p. 238"),
    "salve-mortos": anjoRef("p. 238"),
    "esquecidas": anjoRef("p. 239"),
    "cristo-redentor": anjoRef("p. 240"),
    "oracao-cristo-redentor-almas": anjoRef("p. 240"),

    "pai-nosso": anjoRef("pp. 254–255"),
    "pn-painosso": `${anjoRef("pp. 254–255")} Texto também presente no folheto O Pai-Nosso das Almas do Purgatório, pp. 1–2.`,
    "ave-maria": anjoRef("pp. 256–257"),
    "jaculatorias": anjoRef("pp. 259–261"),
    "tesouros": anjoRef("p. 262"),
    "fl-depois-expirar": anjoRef("pp. 272–273"),
  };

  function sourceFor(id, book) {
    if (exactSources[id]) return exactSources[id];
    if (book === "mes") return "Mons. Dr. José Basílio Pereira, Mês das Almas do Purgatório, 10.ª edição, 1943. A página específica não foi vinculada a esta oração.";
    if (id && (id.startsWith("ms-") || id === "manuscrito-intro")) return "O Manuscrito do Purgatório. A edição e a página específica não estão vinculadas no cadastro desta oração.";
    if (id && id.startsWith("pn-")) return "Folheto O Pai-Nosso das Almas do Purgatório, pp. 1–2.";
    return "";
  }

  function el(tag, text) {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    return node;
  }

  let lastActiveTab = "";

  // Mantém as seções como abas individuais, em uma única faixa horizontal.
  // Remove também a navegação por grupos da versão anterior, caso tenha ficado no DOM.
  function restoreIndividualTabs() {
    const oldGroupNav = ROOT.querySelector("#anjo-theme-nav");
    if (oldGroupNav) oldGroupNav.remove();

    const header = ROOT.querySelector("header:not(.sticky)");
    const row = header && header.querySelector(".overflow-x-auto");
    if (!row) return;

    row.setAttribute("aria-label", "Seções do devocionário");
    for (const button of row.querySelectorAll("button")) {
      button.hidden = false;
      button.style.removeProperty("display");
      button.removeAttribute("aria-hidden");
    }

    const active = row.querySelector("button[data-livro='1']");
    const activeLabel = active ? active.textContent.trim() : "";
    if (active && activeLabel && activeLabel !== lastActiveTab) {
      lastActiveTab = activeLabel;
      const left = active.offsetLeft - row.offsetLeft - (row.clientWidth - active.offsetWidth) / 2;
      row.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
    }
  }
  function readPrefs() {
    try { return JSON.parse(localStorage.getItem(PREFS_KEY) || "{}"); }
    catch { return {}; }
  }

  function makeBackupPanel(container) {
    if (!container || container.querySelector("#anjo-backup-panel")) return;
    const panel = el("section");
    panel.id = "anjo-backup-panel";
    panel.style.cssText = `margin:22px 0 12px;padding:16px;border:1px solid ${colors.line};border-radius:18px;background:${colors.surface};color:${colors.fg};`;
    const title = el("h2", "Cópia de segurança");
    title.style.cssText = "margin:0 0 6px;font:400 20px/1.25 Literata,Georgia,serif;";
    const note = el("p", "Exporte ou restaure seus favoritos, preferências de leitura e ponto em que parou. Guarde o arquivo JSON em um local seguro.");
    note.style.cssText = `margin:0 0 12px;color:${colors.muted};font:13px/1.5 Outfit,system-ui,sans-serif;`;
    const actions = el("div");
    actions.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;";
    const buttonStyle = `min-height:42px;padding:0 14px;border:1px solid ${colors.gold};border-radius:999px;background:${colors.gold};color:${colors.bg};font:500 12px Outfit,system-ui,sans-serif;cursor:pointer;`;
    const secondaryStyle = `min-height:42px;padding:0 14px;border:1px solid ${colors.line};border-radius:999px;background:${colors.surface2};color:${colors.fg};font:500 12px Outfit,system-ui,sans-serif;cursor:pointer;`;
    const exportButton = el("button", "Exportar meus dados");
    exportButton.type = "button";
    exportButton.style.cssText = buttonStyle;
    exportButton.addEventListener("click", () => {
      const payload = {
        app: "Anjo Consolador",
        schemaVersion: 1,
        exportedAt: new Date().toISOString(),
        prefs: readPrefs(),
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = el("a");
      link.href = url;
      link.download = `anjo-consolador-backup-${new Date().toISOString().slice(0,10)}.json`;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
      status.textContent = "Cópia de segurança exportada.";
    });
    const importButton = el("button", "Restaurar uma cópia");
    importButton.type = "button";
    importButton.style.cssText = secondaryStyle;
    const fileInput = el("input");
    fileInput.type = "file";
    fileInput.accept = ".json,application/json";
    fileInput.hidden = true;
    importButton.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", async () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;
      try {
        const data = JSON.parse(await file.text());
        if (data.app && data.app !== "Anjo Consolador") throw new Error("Este arquivo não é uma cópia do Anjo Consolador.");
        const incoming = data.prefs && typeof data.prefs === "object" ? data.prefs : data;
        if (!incoming || typeof incoming !== "object") throw new Error("O arquivo não contém preferências válidas.");
        if (!window.confirm("A restauração substituirá os favoritos e as preferências atuais. Deseja continuar?")) return;
        const next = {
          favorites: Array.isArray(incoming.favorites) ? incoming.favorites.filter((id) => typeof id === "string" && id.length < 120) : [],
          font: ["sm", "md", "lg", "xl"].includes(incoming.font) ? incoming.font : "md",
          name: typeof incoming.name === "string" ? incoming.name.slice(0,120) : "",
          novenaDay: Number.isInteger(incoming.novenaDay) && incoming.novenaDay >= 1 && incoming.novenaDay <= 9 ? incoming.novenaDay : 1,
          lastPrayerId: typeof incoming.lastPrayerId === "string" ? incoming.lastPrayerId : null,
          lastPrayerStep: Number.isInteger(incoming.lastPrayerStep) && incoming.lastPrayerStep >= 0 ? incoming.lastPrayerStep : 0,
          readingMode: incoming.readingMode === "continuous" ? "continuous" : "traditional",
          book: books.some(([id]) => id === incoming.book) ? incoming.book : "mes",
          parvoTempo: [0,1,2,3].includes(incoming.parvoTempo) ? incoming.parvoTempo : 0,
        };
        localStorage.setItem(PREFS_KEY, JSON.stringify(next));
        status.textContent = "Cópia restaurada. Reabrindo o aplicativo…";
        window.setTimeout(() => location.reload(), 250);
      } catch (error) {
        status.textContent = error && error.message ? error.message : "Não foi possível restaurar esta cópia.";
      } finally {
        fileInput.value = "";
      }
    });
    const status = el("p", "A cópia fica salva no seu aparelho; exporte-a periodicamente para não perdê-la.");
    status.setAttribute("role", "status");
    status.style.cssText = `margin:10px 0 0;color:${colors.muted};font:12px/1.45 Outfit,system-ui,sans-serif;`;
    actions.append(exportButton, importButton, fileInput);
    panel.append(title, note, actions, status);
    container.append(panel);
  }

  function mountBackup() {
    if (!ROOT) return;
    const selectedTab = [...ROOT.querySelectorAll("nav button")].find((b) => b.textContent.trim() === "Guardadas" && b.className.includes("text-gold"));
    if (!selectedTab) return;
    const main = ROOT.querySelector("div.mx-auto.min-h-dvh.max-w-lg");
    if (!main) return;
    const content = [...main.children].find((node) => node.classList && node.classList.contains("px-5") && node.classList.contains("pb-28"));
    makeBackupPanel(content);
  }

  function mountSourceNote() {
    if (!ROOT) return;
    const article = ROOT.querySelector("article[data-prayer-id]");
    if (!article) return;
    const id = article.dataset.prayerId || "";
    const book = article.dataset.prayerBook || "";
    const source = sourceFor(id, book);
    const old = article.querySelector("#anjo-source-note");
    if (!source) { if (old) old.remove(); return; }
    if (old && old.dataset.source === source) return;
    if (old) old.remove();
    const note = el("aside");
    note.id = "anjo-source-note";
    note.dataset.source = source;
    note.style.cssText = `margin:26px 0 18px;padding:14px 15px;border:1px solid ${colors.line};border-radius:16px;background:${colors.surface};`;
    const heading = el("p", "Fonte e referência");
    heading.style.cssText = `margin:0 0 5px;color:${colors.gold};font:500 10px/1.3 Outfit,system-ui,sans-serif;letter-spacing:.15em;text-transform:uppercase;`;
    const body = el("p", source);
    body.style.cssText = `margin:0;color:${colors.muted};font:12px/1.55 Outfit,system-ui,sans-serif;`;
    note.append(heading, body);
    article.append(note);
  }


  const weekdayNames = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  const weeklyPrayerIds = ["mes-semana-domingo", "mes-semana-segunda", "mes-semana-terca", "mes-semana-quarta", "mes-semana-quinta", "mes-semana-sexta", "mes-semana-sabado"];
  const weeklyPrayerTitles = ["Domingo — pelo sangue derramado no Horto", "Segunda-feira — pela flagelação", "Terça-feira — pela coroação de espinhos", "Quarta-feira — pelo caminho da Cruz", "Quinta-feira — pela instituição da Eucaristia", "Sexta-feira — pela Paixão e pelas santas Chagas", "Sábado — pelo lado de Cristo e por Maria"];
  const rosaryByWeekday = [
    ["terc-rosario-gloriosos", "Terço dos mistérios gloriosos"],
    ["terc-rosario-gozosos", "Terço dos mistérios gozosos"],
    ["terc-rosario-dolorosos", "Terço dos mistérios dolorosos"],
    ["terc-rosario-gloriosos", "Terço dos mistérios gloriosos"],
    ["terc-rosario-luminosos", "Terço dos mistérios luminosos"],
    ["terc-rosario-dolorosos", "Terço dos mistérios dolorosos"],
    ["terc-rosario-gozosos", "Terço dos mistérios gozosos"],
  ];

  function clickPrayerById(id, preferredTab) {
    const buttons = [...ROOT.querySelectorAll("button")];
    const direct = buttons.find((b) => b.dataset.prayerId === id || b.getAttribute("data-id") === id);
    if (direct) { direct.click(); return true; }
    const title = id === "mes-profundis" ? "De profundis" : id === "mes-nov-d" ? "" : "";
    if (preferredTab) {
      const tab = buttons.find((b) => b.textContent.trim() === preferredTab);
      if (tab) tab.click();
    }
    const tryFind = () => {
      const target = [...ROOT.querySelectorAll("button")].find((b) => {
        const txt = b.textContent.trim().toLocaleLowerCase("pt-BR");
        return title && txt === title.toLocaleLowerCase("pt-BR");
      });
      if (target) target.click();
    };
    window.setTimeout(tryFind, 80);
    window.setTimeout(tryFind, 350);
    return false;
  }

  function showNovenaMessage(message) {
    if (!ROOT) return;
    let toast = ROOT.querySelector("#anjo-novena-feedback");
    if (!toast) {
      toast = el("p");
      toast.id = "anjo-novena-feedback";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      toast.style.cssText = `position:fixed;left:16px;right:16px;bottom:86px;z-index:9999;max-width:560px;margin:0 auto;padding:12px 14px;border:1px solid ${colors.gold};border-radius:13px;background:${colors.surface};color:${colors.fg};font:13px/1.45 Outfit,system-ui,sans-serif;box-shadow:0 8px 28px #0008;`;
      ROOT.append(toast);
    }
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toast._hideTimer);
    toast._hideTimer = window.setTimeout(() => { toast.hidden = true; }, 5000);
  }

  function makeHomeDashboard() {
    if (!ROOT) return;
    const homeSelected = [...ROOT.querySelectorAll("nav button")].some((b) => b.textContent.trim() === "Hoje" && (b.className.includes("text-gold") || b.getAttribute("aria-current") === "page"));
    if (!homeSelected) return;
    const main = ROOT.querySelector("div.mx-auto.min-h-dvh.max-w-lg");
    if (!main || main.querySelector("#anjo-daily-devotions")) return;
    const content = [...main.children].find((node) => node.classList && node.classList.contains("px-5") && node.classList.contains("pb-28"));
    if (!content) return;
    const now = new Date();
    const day = now.getDate();
    const weekday = now.getDay();
    const meditationDay = Math.min(day, 30);
    const meditationId = `mes-nov-d${String(meditationDay).padStart(2, "0")}`;
    const rosary = rosaryByWeekday[weekday];
    const weeklyId = weeklyPrayerIds[weekday];
    const panel = el("section");
    panel.id = "anjo-daily-devotions";
    panel.style.cssText = `margin:0 0 22px;padding:16px;border:1px solid ${colors.line};border-radius:18px;background:${colors.surface};color:${colors.fg};`;
    const heading = el("p", "ROTEIRO DE ORAÇÃO DE HOJE");
    heading.style.cssText = `margin:0 0 12px;color:${colors.gold};font:500 10px/1.4 Outfit,system-ui,sans-serif;letter-spacing:.16em;`;
    panel.append(heading);
    const cards = [
      { label: "MEDITAÇÃO DO MÊS DAS ALMAS", title: `Meditação do dia ${String(meditationDay).padStart(2, "0")}`, id: meditationId, tab: "Mês das Almas", note: "Meditação correspondente ao dia do mês." },
      { label: "TERÇO DO DIA", title: rosary[1], id: rosary[0], tab: "Terços", note: `Hoje é ${weekdayNames[weekday]}.` },
      { label: "ORAÇÃO DA SEMANA PELAS ALMAS", title: weeklyPrayerTitles[weekday], id: weeklyId, tab: "Mês das Almas", note: "Oração semanal tradicional pelas almas do Purgatório." },
    ];

    // Devoções complementares fixas solicitadas para o roteiro semanal.
    if (weekday === 2 || weekday === 5) {
      cards.push({
        label: "TERÇO COMPLEMENTAR",
        title: "Lágrimas de sangue",
        id: "ns-lagrimas",
        tab: "Terços",
        note: "Devoção às terças e sextas-feiras.",
      });
    }
    if (weekday === 3) {
      cards.push({
        label: "OFÍCIO DO DIA",
        title: "Ofício Josefino",
        targetTitle: "Matinas",
        id: "josefino-matinas",
        tab: "Ofício Josefino",
        note: "Comece o Ofício Josefino por Matinas; as demais horas ficam na mesma aba.",
      });
    }
    for (const item of cards) {
      const card = el("button");
      card.type = "button";
      card.style.cssText = `display:block;width:100%;margin:0 0 9px;padding:13px 14px;text-align:left;border:1px solid ${colors.line};border-radius:14px;background:${colors.bg};color:${colors.fg};cursor:pointer;`;
      const label = el("span", item.label);
      label.style.cssText = `display:block;margin-bottom:5px;color:${colors.gold};font:500 9px/1.4 Outfit,system-ui,sans-serif;letter-spacing:.12em;`;
      const title = el("span", item.title);
      title.style.cssText = "display:block;font:400 18px/1.3 Literata,Georgia,serif;";
      const note = el("span", item.note);
      note.style.cssText = `display:block;margin-top:4px;color:${colors.muted};font:12px/1.4 Outfit,system-ui,sans-serif;`;
      card.append(label, title, note);
      card.addEventListener("click", () => {
        window.dispatchEvent(new CustomEvent("anjo-open",{detail:item.id}));
      });
            panel.append(card);
    }

    // Atalho direto para o índice geral de novenas. Usa o filtro nativo do aplicativo,
    // reunindo as novenas de todas as fontes sem duplicar nem manter listas paralelas.
    const novenaButton = el("button");
    novenaButton.type = "button";
    novenaButton.id = "anjo-open-all-novenas";
    novenaButton.setAttribute("aria-label", "Abrir a lista completa de novenas");
    novenaButton.style.cssText = `display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;margin:8px 0 12px;padding:16px;border:1px solid ${colors.gold};border-radius:15px;background:${colors.gold};color:${colors.bg};text-align:left;cursor:pointer;box-shadow:0 5px 18px #0003;`;
    const novenaCopy = el("span");
    novenaCopy.style.cssText = "display:block;min-width:0;";
    const novenaLabel = el("span", "Novenas");
    novenaLabel.style.cssText = "display:block;font:600 16px/1.3 Outfit,system-ui,sans-serif;";
    const novenaDescription = el("span", "Abrir todas as novenas do devocionário");
    novenaDescription.style.cssText = `display:block;margin-top:3px;color:${colors.bg};opacity:.82;font:12px/1.4 Outfit,system-ui,sans-serif;`;
    const novenaArrow = el("span", "→");
    novenaArrow.setAttribute("aria-hidden", "true");
    novenaArrow.style.cssText = "flex:none;font:500 25px/1 Outfit,system-ui,sans-serif;";
    novenaCopy.append(novenaLabel, novenaDescription);
    novenaButton.append(novenaCopy, novenaArrow);
    novenaButton.addEventListener("click", () => {
      const headerRow = ROOT.querySelector("header .overflow-x-auto");
      const normalize = (value) => (value || "").trim().toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const monthTab = [...(headerRow || ROOT).querySelectorAll("button")].find((b) => normalize(b.textContent) === normalize("Mês das Almas"));
      if (!monthTab) {
        showNovenaMessage("Não encontrei a navegação das seções. Abra a aba Orações e tente novamente.");
        return;
      }
      monthTab.click();
      const startedAt = Date.now();
      const openNovenaIndex = () => {
        const filterButton = [...ROOT.querySelectorAll("button")].find((b) => b !== novenaButton && normalize(b.textContent) === normalize("Novenas"));
        if (filterButton) {
          filterButton.click();
          return;
        }
        if (Date.now() - startedAt < 3000) {
          window.setTimeout(openNovenaIndex, 100);
        } else {
          showNovenaMessage("Não consegui abrir o índice de novenas. Confira se a versão completa foi publicada e atualize o aplicativo.");
        }
      };
      window.setTimeout(openNovenaIndex, 100);
    });
    panel.append(novenaButton);

    const caption = el("p", "O roteiro muda automaticamente conforme o dia da semana e a data do mês.");
    caption.style.cssText = `margin:4px 0 0;color:${colors.muted};font:11px/1.45 Outfit,system-ui,sans-serif;`;
    panel.append(caption);
    content.prepend(panel);
  }

  function mountPrayerCrossLinks() {
    const article = ROOT && ROOT.querySelector("article[data-prayer-id]");
    if (!article) return;
    const refs = [
      { re: /de profundis/i, title: "De profundis", tab: "Mês das Almas" },
      { re: /depois de expirar/i, title: "Depois de expirar", tab: "Almas" },
    ];
    for (const block of [...article.querySelectorAll("p,li")]) {
      if (block.dataset.anjoLinksDone) continue;
      const textValue = block.textContent || "";
      const ref = refs.find((x) => x.re.test(textValue));
      if (!ref) continue;
      block.dataset.anjoLinksDone = "1";
      const link = el("button", `Abrir ${ref.title} →`);
      link.type = "button";
      link.style.cssText = `display:inline-block;margin:7px 0 0 5px;padding:5px 10px;border:1px solid ${colors.gold};border-radius:999px;background:${colors.surface2};color:${colors.gold};font:500 11px Outfit,system-ui,sans-serif;cursor:pointer;`;
      link.addEventListener("click", () => {
        window.dispatchEvent(new CustomEvent("anjo-open",{detail:ref.title==="De profundis"?"mes-profundis":"fl-depois-expirar"}));
      });
      block.append(link);
    }
  }

  function enhance() {
    if (!ROOT) return;
    restoreIndividualTabs();
    mountBackup();
    mountSourceNote();
    makeHomeDashboard();
    mountPrayerCrossLinks();
  }

  if (ROOT) {
    const observer = new MutationObserver(() => enhance());
    observer.observe(ROOT, { childList: true, subtree: true });
    enhance();
  }
})();
