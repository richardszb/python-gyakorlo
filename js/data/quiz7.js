/* 7. kvíz – OOP: attribútumok, öröklés, MRO */
window.QUIZZES = window.QUIZZES || [];
window.QUIZZES.push({
  id: 7,
  title: "OOP: attribútumok, öröklés, MRO",
  questions: [
    {
      id: "q7_1", quiz: 7, num: 1, type: "text", multiline: false,
      prompt: "Írj egy map() és belső függvényeként egy lambda függvényt, amelyik az [1, 2, 3, 4] bemenetből előállítja az [1, 3, 3, 5] kimenetet.\nKérések: az x változónevet használd; a „megengedő vagy” (|) műveletet használd a lambda függvényben: páros | 1 = páros + 1, páratlan | 1 = páratlan. A ### helyett írd meg a kódot!",
      code: "lst = [1, 2, 3, 4]\nuj_lista = ###\nprint(uj_lista)",
      answer: "list(map(lambda x: x | 1, lst))",
      explanation: "Az x | 1 a szám legalsó bitjét 1-re állítja: páros számnál ez +1, páratlannál nem változtat. A map() iterátort ad vissza, ezért kell köré a list()."
    },
    {
      id: "q7_2", quiz: 7, num: 2, type: "radio",
      prompt: "Melyik a helyes válasz?",
      code: "class Vásárlás:\n    darab = 1\n    érték = 20\n    def __init__(self):\n        self.ár_ft = 2\n        self.__keret = True",
      options: ["A darab és a __keret osztály változók (class variable).", "A darab és az érték példány változók (instance variable).", "A darab és az érték osztály változók (class variable).", "Az érték és a __keret osztályváltozók (class variable)."],
      correct: 2,
      explanation: "Az osztály törzsében közvetlenül megadott változók (darab, érték) osztályváltozók. A self.-fel az __init__-ben létrehozottak (ár_ft, __keret) példányváltozók."
    },
    {
      id: "q7_3", quiz: 7, num: 3, type: "radio",
      prompt: "A mint nevű modulban található make_mint() függvényt akarod meghívni. A kódod a következő sorral kezdődik: import mint\nMi a helyes formája a függvény meghívásának?",
      options: ["make_mint()", "mint.make_mint()", "mint.make_mint"],
      correct: 1,
      explanation: "Az import mint után a modul tartalmát modulnév.név formában érjük el, a hívás zárójelet is kér."
    },
    {
      id: "q7_4", quiz: 7, num: 4, type: "radio",
      prompt: "Mi a kimenet?",
      code: "class PéldaOsztály:\n    def __init__(self, val = 1):\n        self.__egy = val\n    def set_second(self, val = 2):\n        self.kettő = val\npéldány_1 = PéldaOsztály(2)\npéldány_1.set_second(3)\nprint(példány_1.__dict__)",
      options: ["AttributeError", "{'__egy': 2, 'kettő': 3}", "{'_PéldaOsztály__egy': 2, '_PéldaOsztály__kettő': 3}", "{'_PéldaOsztály__egy': 2, 'kettő': 3}"],
      correct: 3,
      explanation: "Name mangling: a két alsóvonással kezdődő attribútum (__egy) neve _OsztályNév__egy lesz. A kettő nem kezdődik __-sal, ezért változatlan marad."
    },
    {
      id: "q7_5", quiz: 7, num: 5, type: "radio",
      prompt: "Mi a kimenet?",
      code: "class Egyenes:\n    def __init__(self):\n        self.b = 1\n        self.__m = 2\n    def get_M(self):\n        return self.__m\n    def set_M(self, meredek):\n        self.__m = meredek\ne = Egyenes()\ne.set_M(3)\nprint(e.get_M())\nprint(e.__dict__)",
      options: ["2\n{'b': 1, '_Egyenes__m': 2}", "3\n{'b': 1, '_Egyenes__m': 3}", "AttributeError", "3\n{'b': 1, '__m': 3}"],
      correct: 1,
      explanation: "A set_M(3) átírja az értéket 3-ra. A __dict__-ben a privát attribútum mangled néven (_Egyenes__m) szerepel."
    },
    {
      id: "q7_6", quiz: 7, num: 6, type: "radio",
      prompt: "Mi a kimenete az alábbi kódnak?",
      code: "a = 1\ndef fun():\n    global a\n    a = 2\n    print(a)\n\na = 3\nfun()\nprint(a)",
      options: ["1\n3", "2\n3", "2\n2", "1\n2"],
      correct: 2,
      explanation: "A global a miatt a függvény a globális a-t írja át: a hívás előtt a = 3, a függvényben a = 2 és kiírja a 2-t, a függvény után a globális a már 2."
    },
    {
      id: "q7_7", quiz: 7, num: 7, type: "text", multiline: false,
      prompt: "Feltételezzük, hogy létezik egy Snakes nevű osztály. Készítsd el azt a Piton osztályt, ami a Snakes-ből származik. Csak az első sor kell!",
      answer: "class Piton(Snakes):"
    },
    {
      id: "q7_8", quiz: 7, num: 8, type: "text", multiline: false,
      prompt: "Mi a kimenet?\n(A math.hypot(a,b) függvény megadja az a és b befogójú derékszögű háromszög átfogóját float-ban.)",
      code: "import math\nclass Pont:\n    def __init__(self, x=0.0, y=0.0):\n        self.x = x\n        self.y = y\n    def pontok_tavolsaga(self, pont):\n        delta_x = abs(self.x - pont.x)\n        delta_y = abs(self.y - pont.y)\n        return math.hypot(delta_x, delta_y)\nA = Pont(-2, 5)\nB = Pont(1, 1)\nprint(A.pontok_tavolsaga(B))",
      answer: "5.0",
      explanation: "delta_x = |-2 - 1| = 3, delta_y = |5 - 1| = 4, hypot(3, 4) = 5.0. Float-ot ad vissza, ezért 5.0 és nem 5 (egy (3,4) tuple-t sem kapunk)."
    },
    {
      id: "q7_9", quiz: 7, num: 9, type: "radio",
      prompt: "Mi a kimenet?",
      code: "class Bal:\n    v = \"B\"\n    v_bal = \"BB\"\n    def oldal(self):\n        return \"bal\"\nclass Jobb:\n    v = \"J\"\n    v_jobb = \"JJ\"\n    def oldal(self):\n        return \"jobb\"\nclass Kozep(Jobb, Bal):\n    pass\npld = Kozep()\nprint(pld.v, pld.v_bal, pld.oldal())",
      options: ["J BB jobb", "J JJ bal", "B BB bal", "B BB jobb"],
      correct: 0,
      explanation: "Többszörös öröklésnél balról jobbra keres (MRO: Kozep → Jobb → Bal). A v és az oldal() már a Jobb-ban megvan, a v_bal csak a Bal-ban."
    },
    {
      id: "q7_10", quiz: 7, num: 10, type: "radio",
      prompt: "Mi a kimenet?",
      code: "class Pont:\n    def __init__(self):\n        self.x = 0\n        self.__y = 1\n    def get_Y(self):\n        return self.__y\n    def set_Y(self, ertek):\n        self.__y = ertek\nA = Pont()\nprint(A.__y)",
      options: ["ValueError", "1", "AttributeError", "(0, 1)"],
      correct: 2,
      explanation: "A __y kívülről _Pont__y néven érhető el (name mangling), A.__y nem létezik, ezért AttributeError."
    },
    {
      id: "q7_11", quiz: 7, num: 11, type: "radio",
      prompt: "Mi a kimenet?",
      code: "class A:\n    def függvény(self):\n        return \"A-ból\"\nclass B(A):\n    def függvény(self):\n        return \"B-ből \" + super().függvény()\nclass C(A):\n    def függvény(self):\n        return \"C-ből \" + super().függvény()\nclass D(C, B):\n    def függvény(self):\n        return \"D-ből \" + super().függvény()\nd = D()\nprint(d.függvény())",
      options: ["D-ből C-ből B-ből A-ból", "D-ből B-ből C-ből A-ból", "D-ből C-ből A-ból", "D-ből B-ből A-ból"],
      correct: 0,
      explanation: "A super() az MRO-t követi, nem a közvetlen szülőt: D → C → B → A. Ezért a C után a B következik, és csak utána az A."
    },
    {
      id: "q7_12", quiz: 7, num: 12, type: "radio",
      prompt: "Mi a kimenet?",
      code: "sor_1 = \"Boci, boci tarka\"\nsor_2 = \"Boci, boci\"\nsor_2 += \" tarka\"\nprint(sor_1 == sor_2, sor_1 is sor_2)\nsor_3 = sor_1\nprint(sor_3 is sor_1)",
      options: ["False False\nTrue", "False True\nFalse", "True False\nTrue", "True True\nTrue"],
      correct: 2,
      explanation: "A == az értéket hasonlítja (egyenlő), az is az azonosságot (ugyanaz az objektum). A += új stringet hoz létre, ezért sor_1 is sor_2 False. A sor_3 = sor_1 ugyanarra az objektumra mutat, ezért True."
    }
  ]
});
