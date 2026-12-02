/* 10. kvíz – Flask, Jinja2, fájlkezelés, datetime */
window.QUIZZES = window.QUIZZES || [];
window.QUIZZES.push({
  id: 10,
  title: "Flask, Jinja2, fájlkezelés, datetime",
  questions: [
    {
      id: "q10_1", quiz: 10, num: 1, type: "radio",
      prompt: "Melyik szintaxist használja a Jinja2 sablonnyelv egy feltételes elágazás (if) kezelésére?",
      options: ["[[ if user.is_admin ]] . . . [[ endif ]]", "<% if user.is_admin %> . . . <% endif %>", "{{ if user.is_admin }} . . . {{ endif }}", "{% if user.is_admin %} . . . {% endif %}"],
      correct: 3,
      explanation: "Jinja2-ben a {% … %} az utasítások (if, for), a {{ … }} a kiírás, a {# … #} a megjegyzés jele."
    },
    {
      id: "q10_2", quiz: 10, num: 2, type: "radio",
      prompt: "Mi a muvelet.txt fájl tartalma a kód végrehajtása után?",
      code: "n, i = 5, 3\ntry:\n    with open('muvelet.txt', 'w') as f:\n        f.write(str((i+1)*n) + \":\" + str(n) + \" = \" + str(i+1))\nexcept IOError as e:\n    print(\"I/O error\")",
      options: ["15:5 = 3", "I/O error lép fel, ezért üres lesz a fájl.", "I/O error lép fel, ezért nem jön létre a fájl.", "20:5 = 4"],
      correct: 3,
      explanation: "(i+1)*n = 4*5 = 20, n = 5, i+1 = 4 → \"20:5 = 4\"."
    },
    {
      id: "q10_3", quiz: 10, num: 3, type: "radio",
      prompt: "Mit jelent az errno.EACCES által képviselt érték?",
      options: ["Permission denied", "Too many open files", "No such file or directory", "Bad file number"],
      correct: 0,
      explanation: "EACCES: Permission denied · EMFILE: Too many open files · ENOENT: No such file or directory (FileNotFoundError) · EBADF: Bad file number · EEXIST: File exists."
    },
    {
      id: "q10_4", quiz: 10, num: 4, type: "radio",
      prompt: "Mi a Jinja2 a webfejlesztésben?",
      options: ["Egy Python nyelvű webkiszolgáló, amely HTTP-kéréseket kezel", "Egy adatbázis-kezelő rendszer Python alapokon", "Egy sablonmotor Python nyelvhez, amely HTML-oldalak dinamikus generálását segíti", "Egy JavaScript-alapú CSS keretrendszer"],
      correct: 2
    },
    {
      id: "q10_5", quiz: 10, num: 5, type: "radio",
      prompt: "Mit csinál a request.get_json() függvény a fenti Flask példában?",
      code: "from flask import Flask, request, jsonify\napp = Flask(__name__)\n\n@app.route('/api/data', methods=['POST'])\ndef receive_data():\n    data = request.get_json()\n    name = data.get('name')\n    return jsonify({\"message\": f\"Hello, {name}!\"})\n\nif __name__ == '__main__':\n    app.run(debug=True)",
      options: ["Elmenti a JSON-t adatbázisba SQL formában.", "Létrehoz egy új végpontot, amely JSON-t küld vissza.", "Beolvassa a POST kérésben érkező JSON-adatot, és Python szótárrá alakítja.", "Konvertálja a HTML-űrlapot JSON formátummá."],
      correct: 2,
      explanation: "A get_json() a kérés törzsében érkező JSON-t Python dictionary-vé alakítja; a jsonify() fordítva, a válaszhoz készít JSON-t."
    },
    {
      id: "q10_6", quiz: 10, num: 6, type: "radio",
      prompt: "Mit csinál a render_template() függvény a Flask keretrendszerben?",
      options: ["JSON-választ generál API-kérésekhez sablon alapján", "Adatbázis-kapcsolatot hoz létre és SQL-lekérdezéseket futtat", "Betölt egy HTML sablont, és dinamikus adatokat ágyaz bele, hogy visszatérjen egy teljes HTML-oldallal", "Elindítja a Flask szervert a megadott sablonkóddal"],
      correct: 2
    },
    {
      id: "q10_7", quiz: 10, num: 7, type: "radio",
      prompt: "Az alábbi FastAPI alkalmazásban mit kap az item_id paraméter, ha a böngészőből a GET /items/5 címet kérjük le?",
      code: "from fastapi import FastAPI\napp = FastAPI()\n@app.get(\"/items/{item_id}\")\ndef read_item(item_id: int):\n    return {\"item_id\": item_id}",
      options: ["Hibát kapunk, mert a függvénynek nincs request paramétere.", "A \"5\" szöveget (str).", "Az 5 egész számot (int), a válasz pedig {\"item_id\": 5}.", "A teljes \"/items/5\" útvonalat."],
      correct: 2,
      explanation: "Az útvonal {item_id} részét a FastAPI a paraméter névvel köti össze, a típusannotáció (int) alapján pedig automatikusan konvertálja."
    },
    {
      id: "q10_8", quiz: 10, num: 8, type: "radio",
      prompt: "Mi a program kimenete?",
      code: "from datetime import timedelta, date, datetime\ndelta = timedelta(weeks=1, days=1, hours=1)\ndelta2 = delta * 2\nd = date(2025, 11, 4) + delta2\nprint(d)\ndt = datetime(2025, 10, 4, 9, 45) + delta2\nprint(dt)",
      options: ["2025-11-20\n2025-11-20 10:45:00", "2025-11-20\n2025-10-20 11:45:00", "2025-11-20\n2025-10-20 10:45:00", "2025-10-20 11:45:00\n2025-11-20"],
      correct: 1,
      explanation: "delta = 8 nap 1 óra, delta2 = 16 nap 2 óra. A date-hez csak a napok adódnak hozzá (2025-11-04 + 16 nap = 2025-11-20), a datetime-hoz az órák is: 2025-10-04 09:45 + 16 nap 2 óra = 2025-10-20 11:45."
    },
    {
      id: "q10_9", quiz: 10, num: 9, type: "radio",
      prompt: "Melyik szintaxist használja a Jinja2 sablonmotor HTML-ben a változók kiíratására?",
      options: ["<% variable %>", "[[ variable ]]", "{{ variable }}", "{% variable %}"],
      correct: 2
    },
    {
      id: "q10_10", quiz: 10, num: 10, type: "text", multiline: false,
      prompt: "Mi a kimenet?",
      code: "class A:\n    def __init__(self):\n        self.a = 1\n        self.__b = 2\n    def getB(self):\n        return self.__b\n    def setB(self, ertek):\n        self.__b = ertek\nB = A()\nB.setB(0)\nprint(B.__dict__)",
      answer: "{'a': 1, '_A__b': 0}",
      explanation: "Name mangling: __b → _A__b (a kis- és nagybetű számít: a névből csak az alsóvonások kerülnek elé az osztálynévvel). A setB(0) miatt az érték 0."
    },
    {
      id: "q10_11", quiz: 10, num: 11, type: "radio",
      prompt: "Mi az open() függvény mode argumentum értéke, ha egy TXT fájl tartalmát szeretnénk beolvasni?",
      options: ["\"Rb\"", "\"Wt\"", "\"rt\" vagy \"r\"", "\"wt\" vagy \"w\""],
      correct: 2,
      explanation: "r = read, w = write (felülír), a = append; t = text (alapértelmezett), b = bináris. A mód kisbetűs."
    },
    {
      id: "q10_12", quiz: 10, num: 12, type: "radio",
      prompt: "A kódrészlet egy útvonalat definiál, amely a weboldal gyökeréhez (\"/\") rendeli a home függvényt.",
      code: "@app.route('/')\ndef home():\n    return 'Welcome!'",
      options: ["Hamis", "Igaz"],
      correct: 1
    },
    {
      id: "q10_13", quiz: 10, num: 13, type: "radio",
      prompt: "Mi a Flask a Python világában?",
      options: ["Egy Pythonban írt adatbázis-migrációs eszköz", "Egy könnyen kezelhető, bővíthető webkeretrendszer Python nyelven", "Egy Python-alapú adatvizualizációs könyvtár", "Egy gépi tanulási könyvtár neurális hálókhoz"],
      correct: 1
    },
    {
      id: "q10_14", quiz: 10, num: 14, type: "radio",
      prompt: "Mi a szerepe a debug=True paraméternek az app.run() hívásnál?",
      options: ["Csak akkor szükséges, ha HTTPS-t akarunk használni.", "Engedélyezi az automatikus újratöltést és a részletes hibakeresést fejlesztés közben.", "Elrejti a hibákat, hogy a felhasználó ne lássa őket.", "Átkapcsolja az alkalmazást termelési (production) módba."],
      correct: 1,
      explanation: "Fejlesztéshez való: kódváltozáskor újraindítja a szervert és részletes hibaoldalt mutat. Éles (production) környezetben nem szabad bekapcsolva hagyni."
    },
    {
      id: "q10_15", quiz: 10, num: 15, type: "radio",
      prompt: "Melyik a helyes formátumú kimenet?",
      code: "from datetime import date\nimport time\nnow = time.time()\nd = date.fromtimestamp(now)\nprint(d)",
      options: ["2026-Nov-18", "26-November-18", "2026-11-18", "2026/11/18"],
      correct: 2,
      explanation: "A date objektum print-elve ISO formátumban jelenik meg: ÉÉÉÉ-HH-NN."
    },
    {
      id: "q10_16", quiz: 10, num: 16, type: "radio",
      prompt: "Melyik errno konstans tartozik a class 'FileNotFoundError' exception osztályhoz?",
      options: ["errno.ENOENT", "errno.EMFILE", "errno.EEXIST", "errno.EACCES"],
      correct: 0,
      explanation: "ENOENT = „No such file or directory” (FileNotFoundError). Az EACCES a PermissionError-hoz tartozik."
    }
  ]
});
