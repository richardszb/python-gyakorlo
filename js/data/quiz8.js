/* 8. kvíz – JSON, modulok, FastAPI, Pydantic */
window.QUIZZES = window.QUIZZES || [];
window.QUIZZES.push({
  id: 8,
  title: "JSON, modulok, FastAPI, Pydantic",
  questions: [
    {
      id: "q8_1", quiz: 8, num: 1, type: "radio",
      prompt: "Mi a kimenet?",
      code: "list_1 = [x for x in range(5)]\nlist_2 = list(map(lambda x: 2**x, list_1))\nlist_3 = list(map(lambda x: x*x, list_2))\nprint(list_3)",
      options: ["[0, 1, 4, 16, 64, 256]", "[1, 4, 16, 64, 256]", "(0, 1, 4, 16, 64, 256)", "[0, 1, 4, 16, 64]"],
      correct: 1,
      explanation: "range(5) → 0..4 (öt elem). 2**x → [1, 2, 4, 8, 16], ezek négyzete → [1, 4, 16, 64, 256]."
    },
    {
      id: "q8_2", quiz: 8, num: 2, type: "radio",
      prompt: "Mi a kimenet?",
      code: "class A:\n    def __init__(self):\n        self.x = 1\n        self.__y = 2\n    def getY(self):\n        return self.__y\n    def setY(self, value):\n        self.__y = value\na = A()\na.setY(3)\nprint(a.__dict__)",
      options: ["{'x': 1, '__y': 2}", "{'x': 1, '__y': 3}", "AttributeError", "{'x': 1, '_A__y': 3}"],
      correct: 3,
      explanation: "Name mangling: __y → _A__y, az érték a setY(3) miatt 3."
    },
    {
      id: "q8_3", quiz: 8, num: 3, type: "radio",
      prompt: "Mi a kimenet?",
      code: "class PéldaClass:\n    def __init__(self, val):\n        self.val = val\npld_1 = PéldaClass(0)\npld_2 = PéldaClass(2)\npld_3 = pld_1\npld_3.val += 1\nprint(pld_1 is pld_2)\nprint(pld_3 is pld_1)\nprint(pld_1.val, pld_2.val, pld_3.val)",
      options: ["True\nFalse\n0 2 1", "False\nFalse\n1 2 1", "False\nTrue\n1 2 1", "False\nTrue\n0 2 1"],
      correct: 2,
      explanation: "A pld_3 = pld_1 nem másol, hanem ugyanarra az objektumra mutat. A pld_3.val += 1 ezért a pld_1.val-t is növeli: 1 2 1."
    },
    {
      id: "q8_4", quiz: 8, num: 4, type: "radio",
      prompt: "Elemezd a kódot! Melyik a helyes válasz?",
      code: "import json\nwith open(\"adatok.json\", \"r\") as fajl:\n    adatok = json.load(fajl)\n    print(adatok)\n    print(json.dumps(adatok, indent=4))",
      options: ["A json.load() függvény a adatok.json fájl tartalmát dictionary-ként olvassa be.", "A json.dumps() függvény a adatok.json fájl tartalmát dictionary-ként olvassa be.", "A json.load() függvény a adatok.json fájl tartalmát listaként olvassa be.", "A json.dumps() függvény a adatok.json fájl tartalmát listaként olvassa be."],
      correct: 0,
      explanation: "json.load(fájl) fájlból olvas és Python objektumot (itt dictionary-t) ad. A json.dumps() objektumból készít JSON szöveget (stringet)."
    },
    {
      id: "q8_5", quiz: 8, num: 5, type: "radio",
      prompt: "A json.dumps(adatok, fajl) függvénnyel az adatok dictionary-t JSON formátumban írjuk ki a ki.json fájlba.",
      code: "import json\nadatok = {\n    \"nev\": \"Anna\",\n    \"kor\": 25,\n    \"varos\": \"Budapest\"\n}\nwith open(\"ki.json\", \"w\") as fajl:\n    json.dumps(adatok, fajl)",
      options: ["Hamis", "Igaz"],
      correct: 0,
      explanation: "A dumps() stringet ad vissza, nem ír fájlba. Fájlba a json.dump(adatok, fajl) ír (s nélkül)."
    },
    {
      id: "q8_6", quiz: 8, num: 6, type: "radio",
      prompt: "Melyik Python utasítás írja ki egy JSON fájlba egy dictionary tartalmát?",
      options: ["json.dump()", "json.print()", "json.dumps()", "json.write()"],
      correct: 0,
      explanation: "dump → fájlba ír, dumps → stringet készít; load → fájlból olvas, loads → stringből olvas (az s a „string”)."
    },
    {
      id: "q8_7", quiz: 8, num: 7, type: "radio",
      prompt: "Mire való az indent=4 paraméter?",
      options: ["4 karakteres behúzással jeleníti meg a dictionary tartalmát.", "Sorfolytonos megjelenítésre.", "A dictionary kulcs - érték párjainak felsorolására.", "A kiírás 4-es tagolására."],
      correct: 0
    },
    {
      id: "q8_8", quiz: 8, num: 8, type: "radio",
      prompt: "Melyik kód fogja helyesen példányosítani a Point osztályt?",
      code: "class Point:\n    pass",
      options: ["P = Point()", "p = Point", "P = point", "P = point()"],
      correct: 0,
      explanation: "A példányosítás az osztálynév zárójellel: Point(). Point zárójel nélkül csak az osztályra hivatkozik, a kis point nevű osztály pedig nem létezik."
    },
    {
      id: "q8_9", quiz: 8, num: 9, type: "radio",
      prompt: "Igaz-e a következő állítás?\nA with kulcsszó egy kontextuskezelőt használ, amely automatikusan gondoskodik a fájl megfelelő lezárásáról, még akkor is, ha kivétel keletkezik a fájlműveletek során.",
      code: "with open('adat.json', \"r\") as f:\n    ###",
      options: ["Igaz", "Hamis"],
      correct: 0
    },
    {
      id: "q8_11", quiz: 8, num: 11, type: "text", multiline: false,
      prompt: "Írd le a pi importálását a math modulból. Új névnek a PI-t szeretnénk használni.",
      answer: "from math import pi as PI"
    },
    {
      id: "q8_12", quiz: 8, num: 12, type: "radio",
      prompt: "Mit kell írni a ### helyére, hogy a kód beolvassa a bemenet.json fájl tartalmát?",
      code: "import json\nwith open(\"bemenet.json\", \"r\") as fajl:\n    adatok = json.###(fajl)\n    print(adatok)\n    print(json.dumps(adatok, indent=4))",
      options: ["read", "load", "upload", "dump"],
      correct: 1
    },
    {
      id: "q8_13", quiz: 8, num: 13, type: "radio",
      prompt: "Mi a JSON rövidítés feloldása?",
      options: ["Joint Structure Object Namespace", "Java Syntax Over Network", "JavaScript Object Notation", "Java Serialized Output Name"],
      correct: 2
    },
    {
      id: "q8_14", quiz: 8, num: 14, type: "radio",
      prompt: "Melyik állítás írja le helyesen a POST, GET, PUT és DELETE HTTP metódusok általános szerepét?",
      options: ["Ezek a metódusok a kliens és szerver közti adatküldés és adatkezelés különböző módjait határozzák meg webes alkalmazásokban.", "Ezek a metódusok titkosítják a HTTP-kéréseket, hogy biztonságos kapcsolatot biztosítsanak.", "Ezek csak a szerveroldali fájlok közvetlen módosítását végzik el futás közben.", "Ezek kizárólag statikus HTML-oldalak gyorsabb betöltésére szolgálnak."],
      correct: 0,
      explanation: "GET: adat lekérése, POST: új adat küldése/létrehozása, PUT: meglévő módosítása, DELETE: törlés. A titkosítás nem ezek dolga (az a HTTPS)."
    },
    {
      id: "q8_15", quiz: 8, num: 15, type: "radio",
      prompt: "Mi a KurzusFajlKezelo osztály célja a következő kódban?",
      code: "import json\nclass KurzusFajlKezelo:\n    ut = \"kurzusok.json\"\n\n    def kurzusok_olvasas(self):\n        try:\n            with open(self.ut, \"r\") as be:\n                kurzusok = json.load(be)\n        except FileNotFoundError:\n            return []\n        return kurzusok\n\n    def kurzusok_iras(self, kurzusok):\n        with open(self.ut, \"w\") as ki:\n            json.dump(kurzusok, ki, indent=4)",
      options: ["Adatbázis-kezelés SQL lekérdezésekkel.", "Bináris fájlok olvasása és írása.", "Szöveges fájlok soronkénti feldolgozása.", "JSON formátumú fájlok olvasása és írása kurzusadatok kezelésére."],
      correct: 3,
      explanation: "json.load / json.dump → JSON fájl olvasása és írása. Ha a fájl nem létezik, az olvasás üres listát ad vissza."
    },
    {
      id: "q8_16", quiz: 8, num: 16, type: "radio",
      prompt: "Mire használható a Swagger UI?",
      options: ["Egy webes felület biztosítására, amelyen keresztül API-k dokumentációja és tesztelése végezhető.", "Python kód statikus típusellenőrzésére.", "Adatbázisok kezelésére és SQL lekérdezések futtatására.", "Grafikus felhasználói felületek (GUI) létrehozására Pythonban."],
      correct: 0,
      explanation: "A FastAPI automatikusan generál Swagger UI-t (alapértelmezetten a /docs címen), ahol a végpontok kipróbálhatók."
    },
    {
      id: "q8_17", quiz: 8, num: 17, type: "radio",
      prompt: "Mire használható az Uvicorn Pythonban?",
      options: ["Grafikus felhasználói felületek (GUI) létrehozására.", "Egy aszinkron webkiszolgáló futtatására, amely támogatja az ASGI (Asynchronous Server Gateway Interface) szabványt.", "Adatbázisok kezelésére és SQL lekérdezések futtatására."],
      correct: 1,
      explanation: "Az Uvicorn az ASGI-kiszolgáló, ezen fut például a FastAPI alkalmazás."
    },
    {
      id: "q8_18", quiz: 8, num: 18, type: "radio",
      prompt: "Melyik állítás igaz a Pydantic modellekre vonatkozóan Pythonban?",
      options: ["A Pydantic modellek automatikusan validálják és konvertálják az adatokat a megadott típusok szerint.", "A Pydantic modellek nem támogatják az alapértelmezett értékek használatát attribútumokhoz.", "A Pydantic modellek nem használhatók osztályok öröklésére.", "A Pydantic modellek kizárólag JSON formátumú adatokat tudnak kezelni."],
      correct: 0,
      explanation: "A Pydantic a típusannotációk alapján validál és konvertál (pl. a \"5\" szövegből int lesz); támogat alapértékeket és öröklést is."
    }
  ]
});
