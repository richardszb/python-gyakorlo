/* 9. kvíz – OOP: operátorok, dekorátor, kivételek */
window.QUIZZES = window.QUIZZES || [];
window.QUIZZES.push({
  id: 9,
  title: "OOP: operátorok, dekorátor, kivételek",
  questions: [
    {
      id: "q9_1", quiz: 9, num: 1, type: "radio",
      prompt: "Mi a kimenet?",
      code: "class Szamok:\n    def __init__(self, szamok):\n        self.szamok = szamok\n    def __str__(self):\n        return str(self.szamok)\n    def __getitem__(self, index):\n        return self.szamok[index]\n    def __setitem__(self, index, value):\n        self.szamok[index] = value\n\nsz_1 = Szamok([1,2,3,4,5])\nfor i in sz_1:\n    sz_1.__setitem__(i-1, i**2)\nprint(sz_1.__str__())",
      options: ["[0, 1, 4, 9, 16]", "AttributeError", "[1, 4, 9, 16, 25]", "0 1 4 9 16"],
      correct: 2,
      explanation: "A __getitem__ miatt az objektum bejárható (0, 1, 2… indexekkel kérdez, amíg IndexError nem jön). Az i az elem értéke: az első körben i = 1, ezért a 0. helyre 1² kerül, aztán a 2. elem a 4, és így tovább → [1, 4, 9, 16, 25]."
    },
    {
      id: "q9_2", quiz: 9, num: 2, type: "radio",
      prompt: "Mi a kimenet?",
      code: "class Egyenes:\n    def __init__(self,m=3,b=2):\n        self.b = b\n        self.__m = m\n    def get_m(self):\n        return self.__m\n    def set_m(self, érték):\n        self.__m = érték\ne = Egyenes()\ne.set_m(2)\ne.b = 3\nprint(f'y = {e.get_m()}x + {e.b}')",
      options: ["y = 2x + 2", "AttributeError", "y = 3x + 2", "y = 2x + 3"],
      correct: 3,
      explanation: "Az alapértékek m=3, b=2; a set_m(2) az m-et 2-re, az e.b = 3 a b-t 3-ra állítja → y = 2x + 3. A b publikus, kívülről is átírható."
    },
    {
      id: "q9_3", quiz: 9, num: 3, type: "radio",
      prompt: "Mi a kimenet?",
      code: "class Szam:\n    def __init__(self, szam):\n        self.szam = szam\n    def __str__(self):\n        return str(self.szam)\n    def __floordiv__(self, other):\n        return Szam(self.szam // other.szam)\n    def __mod__(self, other):\n        return Szam(self.szam % other.szam)\n\nsz1 = Szam(13)\nsz2 = Szam(5)\nprint(sz1.__mod__(sz2))\nprint(sz1.__floordiv__(sz2))",
      options: ["2\n3", "AttributeError", "3\n2", "3\n3"],
      correct: 2,
      explanation: "13 % 5 = 3 (maradék), 13 // 5 = 2 (egész osztás). A print a __str__-t használja."
    },
    {
      id: "q9_4", quiz: 9, num: 4, type: "radio",
      prompt: "Mi a kimenet?",
      code: "class Pizza:\n    def __init__(self, tipus, extra, meret):\n        self.t = tipus\n        self.e = extra\n        self.m = meret\n    def inform(self):\n        return f\"típus: {self.t}, extra: {self.e}, méret: {self.m} cm\"\nclass Rendeles(Pizza):\n    def inform(self):\n        return f\"Rendelés - {super().inform()}\"\nclass Gyartas:\n    def gyart(tipus, extra, meret):\n        if tipus == \"sajtos\":\n            return Rendeles(tipus, extra, meret)\n        elif tipus == \"sonkás\":\n            return Rendeles(tipus, extra, meret)\n        else:\n            return \"Ismeretlen típus!\"\npizza1 = Gyartas.gyart(\"sonkás\", \"brokkoli\", 30)\npizza2 = Gyartas.gyart(\"zöldséges\", \"oliva\", 40)\nprint(pizza1.inform())\nprint(pizza2)",
      options: ["Rendelés - típus: sonkás, extra: brokkoli, méret: 30 cm", "Rendelés - típus: sonkás, extra: brokkoli, méret: 30 cm\nRendelés - típus: zöldséges, extra: oliva, méret: 40 cm", "típus: sonkás, extra: brokkoli, méret: 30 cm\nIsmeretlen típus!", "Rendelés - típus: sonkás, extra: brokkoli, méret: 30 cm\nIsmeretlen típus!"],
      correct: 3,
      explanation: "A Gyartas.gyart(...) az osztályon hívva sima függvény (nincs self), ezért működik. A sonkás Rendeles példány lesz (az inform() a super()-rel előtagot fűz), a zöldséges ismeretlen típus, ezért a pizza2 egy sima string."
    },
    {
      id: "q9_5", quiz: 9, num: 5, type: "radio",
      prompt: "Mi a kimenet?",
      code: "sor_1 = \"Tavaszi szél\"\nsor_2 = \" vizet áraszt\"\nsor_3 = sor_1 + sor_2\nsor_1 += sor_2\nprint(sor_3 is sor_1)\nprint(sor_1 == sor_3)",
      options: ["False\nFalse", "True\nTrue", "False\nTrue", "True\nFalse"],
      correct: 2,
      explanation: "Mindkét művelet új stringet hoz létre: a két objektum különböző (is → False), de a tartalmuk azonos (== → True)."
    },
    {
      id: "q9_6", quiz: 9, num: 6, type: "radio",
      prompt: "Mi a muvelet.txt fájl tartalma a kód végrehajtása után?",
      code: "n, i = 4, 2\ntry:\n    with open('muvelet.txt', 'w') as f:\n        f.write(str((i+1)*n) + \":\" + str(n) + \" = \" + str(i+1))\nexcept IOError as e:\n    print(\"I/O error\")",
      options: ["12:3 = 4", "12:4 = 3", "I/O error lép fel, ezért üres lesz a fájl.", "I/O error lép fel, ezért nem jön létre a fájl."],
      correct: 1,
      explanation: "(i+1)*n = 12, n = 4, i+1 = 3 → \"12:4 = 3\". A 'w' mód létrehozza a fájlt, hiba nincs."
    },
    {
      id: "q9_7", quiz: 9, num: 7, type: "radio",
      prompt: "Mi a kimenet?",
      code: "def dekorátor(függvény):\n    def belső_fv(a):\n        print(\"xxx\", end=' ')\n        függvény(a)\n        print(\"yyy\")\n    return belső_fv\n\n@dekorátor\ndef köszönés(nev):\n    print(f\"Szia {nev}!\", end=' ')\n\nköszönés(\"Anna\")",
      options: ["xxx\nSzia Anna!\nyyy", "AttributeError", "xxx\nSzia!\nyyy", "xxx Szia Anna! yyy"],
      correct: 3,
      explanation: "A @dekorátor miatt a köszönés(\"Anna\") valójában a belső_fv(\"Anna\") hívás. Az első két print end=' '-vel nem tör sort, csak az utolsó print(\"yyy\") → egy sorban: xxx Szia Anna! yyy"
    },
    {
      id: "q9_8", quiz: 9, num: 8, type: "radio",
      prompt: "Mi a kimenet?",
      code: "class BankSzámla:\n    def __init__(self, tulajd, egyenl):\n        self.tulajd = tulajd\n        self.egyenl = egyenl\n        print(f\"{self.tulajd} egyenlege {self.egyenl}.\")\n    def befizet(self, val):\n        self.egyenl += val\n        print(f\"Egyenleg: {self.egyenl}.\")\n    def __del__(self):\n        print(f\"Számla lezárva.\")\nszámla = BankSzámla(\"Kata\", 10000)\nszámla.befizet(20000)",
      options: ["Kata egyenlege 10000.\nEgyenleg: 30000.", "Kata egyenlege 100000.\nEgyenleg: 120000.\nSzámla lezárva.", "AttributeError", "Kata egyenlege 10000.\nEgyenleg: 30000.\nSzámla lezárva."],
      correct: 3,
      explanation: "A __del__ destruktor akkor fut, amikor az objektum megsemmisül; itt ez a program végén történik, ezért a „Számla lezárva.” az utolsó sor."
    },
    {
      id: "q9_9", quiz: 9, num: 9, type: "radio",
      prompt: "Mi a kimenet?",
      code: "class Állat:\n    def beszél(self):\n        return \"Az állat beszél\"\nclass Kutya(Állat):\n    def beszél(self):\n        return \"A kutya ugat.\"\nclass Macska(Állat):\n    def beszél(self):\n        return \"A macska nyávog.\"\nállatok = [Kutya(), Macska()]\nprint(állatok[1].beszél())",
      options: ["A kutya ugat.", "Az állat beszél.", "A macska nyávog.\nA kutya ugat.", "A macska nyávog."],
      correct: 3,
      explanation: "Polimorfizmus: az 1-es indexű elem a Macska példány, annak a felülírt beszél() metódusa fut."
    },
    {
      id: "q9_10", quiz: 9, num: 10, type: "radio",
      prompt: "Mi a kimenet?",
      code: "class Állat:\n    def beszél(self):\n        return \"Az állat beszél.\"\nclass Kutya(Állat):\n    def beszél(self):\n        return f\"{str(super().beszél())} A kutya ugat.\"\nclass Macska(Állat):\n    def beszél(self):\n        return f\"{str(super().beszél())} A macska nyávog.\"\nállatok = [Macska(), Kutya()]\nprint(állatok[1].beszél())",
      options: ["Az állat beszél. A macska nyávog.", "A kutya ugat.", "Az állat beszél.", "Az állat beszél. A kutya ugat."],
      correct: 3,
      explanation: "Az 1-es indexű elem a Kutya, a metódusa a super().beszél()-lel az Állat szövegét is előre teszi: „Az állat beszél. A kutya ugat.”"
    },
    {
      id: "q9_11", quiz: 9, num: 11, type: "radio",
      prompt: "Mi a kimenet?",
      code: "class Szam:\n    def __init__(self, szam):\n        self.szam = szam\n    def __str__(self):\n        return str(self.szam)\n    def __floordiv__(self, other):\n        return Szam(self.szam // other.szam)\n    def __mod__(self, other):\n        return Szam(self.szam % other.szam)\n\nsz1 = Szam(7)\nsz2 = Szam(4)\nprint(sz2.__mod__(sz1))\nprint(sz2.__floordiv__(sz1))",
      options: ["AttributeError", "3\n1", "3\n0", "4\n0"],
      correct: 3,
      explanation: "Figyeld a sorrendet: sz2 a bal oldali operandus, tehát 4 % 7 = 4 és 4 // 7 = 0."
    },
    {
      id: "q9_12", quiz: 9, num: 12, type: "radio",
      prompt: "A @staticmethod dekorátorral ellátott osztálymetódus logikailag egységbe van zárva egy osztállyal, de nem módosítja a példányait/osztályattribútumokat.",
      options: ["Igaz", "Hamis"],
      correct: 0,
      explanation: "A staticmethod nem kap self-et vagy cls-t, így nem fér hozzá a példányhoz/osztályhoz; a classmethod viszont a cls-en keresztül igen."
    },
    {
      id: "q9_13", quiz: 9, num: 13, type: "radio",
      prompt: "Mi a kimenet?",
      code: "class Személy:\n    __fő = 0\n    def __init__(self, név):\n        self.név = név\n        Személy.__fő += 1\n\n    @classmethod\n    def get_létszám(cls):\n        return cls.__fő\n\nszemély1 = Személy(\"X\")\nszemély2 = Személy(\"Y\")\nszemély3 = Személy(\"Z\")\nprint(személy2.get_létszám())",
      options: ["2", "3", "AttributeError", "0"],
      correct: 1,
      explanation: "A __fő osztályváltozó mind a három példányosításnál nő eggyel (az osztályon, nem a példányon), a @classmethod pedig az osztályváltozót olvassa → 3. Az osztályon belül a name mangling mindenhol ugyanúgy érvényesül, ezért nincs hiba."
    },
    {
      id: "q9_14", quiz: 9, num: 14, type: "radio",
      prompt: "Mi a kimenet?",
      code: "class A:\n    def a_method(self):\n        return \"A happened\"\nclass B:\n    def b_method(self):\n        return \"B happened\"\nclass C:\n    def __init__(self, b):\n        self.b = b\n    def a_method(self):\n        return self.b.b_method()\nc_instance = C(B())\nprint(c_instance.a_method())",
      options: ["C happened", "AttributeError", "B happened", "A happened"],
      correct: 2,
      explanation: "Kompozíció: a C példány egy B objektumot tárol, és az a_method() továbbhívja annak b_method()-ját."
    },
    {
      id: "q9_15", quiz: 9, num: 15, type: "radio",
      prompt: "Mi a kimenet?",
      code: "dic = { \"x\" : 12, \"y\" : 5, \"z\" : 13}\nfor key in dic:\n    if dic[key] < 10:\n        del dic[key]\nprint(dic)",
      options: ["{ 'x' : 12, 'y' : None, 'z' : 13}", "RuntimeError", "AttributeError", "{ 'x' : 12, 'z' : 13}"],
      correct: 1,
      explanation: "Bejárás közben nem lehet a szótár méretét változtatni: RuntimeError: dictionary changed size during iteration. Megoldás: for key in list(dic): …"
    },
    {
      id: "q9_16", quiz: 9, num: 16, type: "text", multiline: false,
      prompt: "Mi a kimenet?",
      code: "class P:\n    def __init__(self):\n        self.x = 2\n        self.__y = 3\n    def getY(self):\n        return self.__y\n    def setY(self, value):\n        self.__y = value\nA = P()\nA.setY(1)\nprint(A.__dict__)",
      answer: "{'x': 2, '_P__y': 1}",
      explanation: "Name mangling: __y → _P__y. Az érték a setY(1) miatt 1; a kulcsok string formában, aposztróffal jelennek meg."
    },
    {
      id: "q9_17", quiz: 9, num: 17, type: "radio",
      prompt: "Mi a kimenet?",
      code: "ABC = \"abcdef\"\nabc = \"\".join([e for i, e in enumerate(ABC) if i % 2 != 0])\nprint(abc)",
      options: ["ace", "AttributeError", "abc", "bdf"],
      correct: 3,
      explanation: "A páratlan indexű karakterek (1, 3, 5): b, d, f."
    },
    {
      id: "q9_18", quiz: 9, num: 18, type: "radio",
      prompt: "Mi a kimenete a következő kódnak, ha a fajl.txt-hez nincs hozzáférési engedélyünk?",
      code: "import errno\ntry:\n    s = open(\"fajl.txt\", \"rt\")\n    print(\"beolvasva\")\n    ###\n    s.close()\nexcept IOError as err:\n    if err.errno == errno.ENOENT:\n        print(\"I/O hiba\")\n    else:\n        print(\"egyéb hiba\")",
      options: ["beolvasva", "I/O hiba", "Permission denied", "egyéb hiba"],
      correct: 3,
      explanation: "Az open() már az elején hibát dob (PermissionError), így a „beolvasva” sem íródik ki. Az errno EACCES, nem ENOENT (az „nincs ilyen fájl”), ezért az else ág fut: egyéb hiba."
    }
  ]
});
