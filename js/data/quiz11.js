/* 11. kvíz – Pandas, Big Data */
window.QUIZZES = window.QUIZZES || [];
window.QUIZZES.push({
  id: 11,
  title: "Pandas, Big Data",
  questions: [
    {
      id: "q11_1", quiz: 11, num: 1, type: "radio",
      prompt: "Ilyen módon törölhetünk egy sort a dfp nevű adatkeretből:",
      code: "dfp.drop(45, inplace=True)",
      options: ["True", "False"],
      correct: 0,
      explanation: "A drop() alapértelmezetten (axis=0) sort töröl, az index-címke alapján; az inplace=True helyben módosítja az adatkeretet."
    },
    {
      id: "q11_2", quiz: 11, num: 2, type: "radio",
      prompt: "Mit ad vissza a következő lekérdezés?",
      code: "df = pd.DataFrame({\n    'nev': ['Anna', 'Béla', 'Csaba', 'Béla'],\n    'kor': [22, 35, 29, 35]\n})\nprint(df['nev'].value_counts())",
      options: ["Listázza a nevek hosszát.", "Megadja, hogy hány darab egyedi név van.", "Megadja, hogy hányszor fordulnak elő az egyedi nevek.", "Csak az első egyedi nevet adja vissza."],
      correct: 2,
      explanation: "A value_counts() minden egyedi értékhez megadja a gyakoriságát (Béla: 2, Anna: 1, Csaba: 1). Az egyedi értékek számát az nunique() adná."
    },
    {
      id: "q11_3", quiz: 11, num: 3, type: "radio",
      prompt: "Hogyan szűrjük le a query metódus segítségével a df nevű DataFrame-ben azokat a sorokat, ahol az 'A' oszlopban lévő érték nagyobb, mint 10?",
      options: ["df.query('A > 10')", "df.query('A' != 10)", "df.query('A >= 11')", "df.query('A' >= 10)"],
      correct: 0,
      explanation: "A query() feltétele egyetlen string, az oszlopnevek idézőjel nélkül szerepelnek benne."
    },
    {
      id: "q11_4", quiz: 11, num: 4, type: "radio",
      prompt: "Melyik pandas metódust használjuk egy dataframe létrehozásához dictionary-ből?",
      options: ["pd.DataFrame()", "pd.dict_to_dataframe()", "pd.make_dataframe()", "pd.create_dataframe()"],
      correct: 0
    },
    {
      id: "q11_5", quiz: 11, num: 5, type: "radio",
      prompt: "Az alábbi kód használható annak megállapítására, hogy a df adatkeretben összesen hány érték NaN:",
      code: "df.isnull().sum().sum()",
      options: ["True", "False"],
      correct: 0,
      explanation: "Az isnull() logikai értékeket ad; az első sum() oszloponként összegez, a második sum() ezeket adja össze."
    },
    {
      id: "q11_6", quiz: 11, num: 6, type: "text", multiline: false,
      prompt: "A ### helyére írd meg a kódot, amellyel létrehozod a df nevű DataFrame 'Total' oszlopát. Ebbe az új oszlopba a 'Db' és az 'Ár' oszlopok értékeiből számítsd ki az egyes cikkek összértékét.\nNe használj szóközöket! Figyelj az ékezetekre!",
      code: "import pandas as pd\ndata = { 'Cikk': ['Cipő1', 'Póló1', 'Nadrág1', 'Cipő2', 'Póló2', 'Nadrág2'],\n         'Db': [10, 15, 8, 12, 20, 6],\n         'Ár': [50, 20, 40, 55, 25, 45] }\ndf = pd.DataFrame(data)\n###",
      answer: "df['Total']=df['Db']*df['Ár']   (vagy: df.Total=df.Db*df.Ár)",
      explanation: "Az oszlopok elemenkénti szorzata új oszlopot ad. A feladat kérte, hogy ne legyenek szóközök, ezért a szóközös változatot a Canvas hibásnak vette."
    },
    {
      id: "q11_7", quiz: 11, num: 7, type: "radio",
      prompt: "A kód kiegészíti egy új oszloppal a df DataFrame-et, és ebben az oszlopban I (igen) ill. N (nem) jelenti a feltételnek való megfelelést:",
      code: "df['25_feletti'] = df['kor'].apply(lambda x: 'I' if x > 25 else 'N')",
      options: ["Hamis", "Igaz"],
      correct: 1
    },
    {
      id: "q11_8", quiz: 11, num: 8, type: "text", multiline: false,
      prompt: "Mi a kimenet?",
      code: "class E:\n    def __init__(self, val):\n        self.b = val\n        self.__m = 2\n    def get_M(self):\n        return self.__m\n    def set_M(self, meredek):\n        self.__m = meredek\ne = E(2)\ne.set_M(1)\nprint(e.__dict__)",
      answer: "{'b': 2, '_E__m': 1}",
      explanation: "b = 2 (a val paraméterből), __m → _E__m, értéke a set_M(1) miatt 1."
    },
    {
      id: "q11_9", quiz: 11, num: 9, type: "radio",
      prompt: "Ha a fenti adatkeret neve LA, akkor a 'sales' oszlopot el lehet érni mindkét módon: LA.sales valamint LA.['sales']",
      code: "   district  sales  stores\n0         1  231.0      12\n1         2  156.0      13\n2         3   10.0      16\n3         4  519.0       2\n4         5  437.0       6",
      options: ["True", "False"],
      correct: 1,
      explanation: "Az LA.sales és az LA['sales'] is jó, de az LA.['sales'] szintaktikailag hibás: pont és szögletes zárójel nem kombinálható."
    },
    {
      id: "q11_10", quiz: 11, num: 10, type: "radio",
      prompt: "Mit ad vissza az alábbi kód?",
      code: "df = pd.DataFrame({\n    'A': [1, 2, 3],\n    'B': [4, 5, 6]\n})\nprint(df.iloc[1])",
      options: ["Az első oszlop értékeit.", "Hibát ad, mert hibás a szintaxis.", "Az 1-es indexű sor értékeit.", "A sorindexet."],
      correct: 2,
      explanation: "Az iloc pozíció (sorszám) alapján választ ki sort (0-tól számolva), a második sor tehát A=2, B=5."
    },
    {
      id: "q11_11", quiz: 11, num: 11, type: "radio",
      prompt: "Melyik metódust használjuk hiányzó értékeket tartalmazó rekordok eltávolítására egy df nevű DataFrame-ből?",
      options: ["df.fillna()", "df.clean()", "df.dropna()", "df.remove_nulls()"],
      correct: 2,
      explanation: "dropna() → a hiányos sorok eldobása, fillna() → a hiányzó értékek kitöltése."
    },
    {
      id: "q11_12", quiz: 11, num: 12, type: "radio",
      prompt: "Mi lesz az eredménye a következő kódrészletben az index paraméter hamisra állításának?",
      code: "compact.to_csv('rpi_data_processed.csv', index=False)",
      options: ["Az index-nek igaznak kellene lennie, hogy ne vezessünk be új index oszlopot.", "Nem jön létre az index oszlop a CSV fájlban.", "Az index-nek minden esetben igaznak kell lennie.", "A .csv kiterjesztés létrehozása miatt kell, hogy igaz legyen."],
      correct: 1
    },
    {
      id: "q11_13", quiz: 11, num: 13, type: "radio",
      prompt: "A Big Data meghatározása a következő:\naz olyan hatalmas méretű, gyorsan változó, vagy összetett adatok, amelyek tárolása, feldolgozása és elemzése a hagyományos adattároló és elemző módszerek segítségével nem lehetséges.",
      options: ["True", "False"],
      correct: 0
    },
    {
      id: "q11_14", quiz: 11, num: 14, type: "radio",
      prompt: "Hogyan választhatunk ki egy oszlopot a df nevű DataFrame-ből?",
      options: ["df.get_column('column_name')", "df['column_name']", "df.select_column('column_name')", "df.column('column_name')"],
      correct: 1
    },
    {
      id: "q11_15", quiz: 11, num: 15, type: "radio",
      prompt: "Melyik NEM tartozik a Big Data klasszikus \"5V\" dimenziója közé?",
      options: ["Volume (mennyiség)", "Variety (változatosság)", "Visibility (láthatóság)", "Velocity (sebesség)"],
      correct: 2,
      explanation: "Az 5V: Volume (mennyiség), Velocity (sebesség), Variety (változatosság), Veracity (megbízhatóság), Value (érték)."
    },
    {
      id: "q11_16", quiz: 11, num: 16, type: "radio",
      prompt: "Milyen metódus állítja elő az alábbi kimenetet a Tit nevű dataframe-ből?",
      code: "<class 'pandas.core.frame.DataFrame'>\nRangeIndex: 915 entries, 0 to 914\nData columns (total 12 columns):\nPassengerId    915 non-null int64\nSurvived       915 non-null int64\nPclass         915 non-null int64\nName           915 non-null object\nGender         915 non-null object\nAge            738 non-null float64\nSibSp          915 non-null int64",
      options: ["Tit.info()", "Tit.head()", "Tit.describe()"],
      correct: 0,
      explanation: "Az info() az oszlopok típusát és a nem hiányzó (non-null) értékek számát mutatja; a head() az első sorokat, a describe() statisztikai összegzést ad."
    },
    {
      id: "q11_17", quiz: 11, num: 17, type: "radio",
      prompt: "Melyik Python csomagnak része az egy- vagy többdimenziós tömbök (array) kezelése?",
      options: ["pandas", "numpy", "math", "matplotlib"],
      correct: 1
    },
    {
      id: "q11_18", quiz: 11, num: 18, type: "radio",
      prompt: "Melyik pandas metódust használjuk adatok mentésére CSV fájlba?",
      options: ["save_csv()", "write_csv()", "export_csv()", "to_csv()"],
      correct: 3
    },
    {
      id: "q11_19", quiz: 11, num: 19, type: "radio",
      prompt: "Melyik a helyes sorrend a Big Data adatfeldolgozási lépéseire?",
      options: ["Tárolás → Elemzés → Adatgyűjtés → Tisztítás", "Adatgyűjtés → Tisztítás → Tárolás → Elemzés", "Adatgyűjtés → Elemzés → Tisztítás → Tárolás", "Tisztítás → Adatgyűjtés → Tárolás → Elemzés"],
      correct: 1
    },
    {
      id: "q11_20", quiz: 11, num: 20, type: "radio",
      prompt: "Az alábbiak közül melyik strukturált adat?",
      options: ["fénykép", ".docx", ".pdf", ".csv"],
      correct: 3,
      explanation: "A strukturált adat fix séma szerint, sorokba és oszlopokba rendezett (CSV, adatbázis-tábla); a fénykép, a docx és a pdf nem."
    },
    {
      id: "q11_21", quiz: 11, num: 21, type: "radio",
      prompt: "Melyik utasítást használjuk, ha az 'Oldal' nevű új oszlopot hozzá akarjuk tenni a GB nevű DataFrame-hez?",
      options: ["GB.add_column('Oldal')", "insert_column(GB, 'Oldal')", "GB['Oldal'] = GB['Lap'] * 2", "GB.['Oldal'] = GB.['Lap'] * 2"],
      correct: 2,
      explanation: "Új oszlop létrehozása értékadással: df['új_oszlop'] = kifejezés. A GB.['Oldal'] szintaxishiba."
    },
    {
      id: "q11_22", quiz: 11, num: 22, type: "radio",
      prompt: "Melyik Python csomagot használják leggyakrabban adatmanipulációra?",
      options: ["folium", "matplotlib", "pandas", "seaborn"],
      correct: 2
    },
    {
      id: "q11_23", quiz: 11, num: 23, type: "radio",
      prompt: "A globális adatállomány mennyisége évente __________________ növekszik.",
      options: ["lineárisan", "random", "exponenciálisan", "négyzetesen"],
      correct: 2
    },
    {
      id: "q11_24", quiz: 11, num: 24, type: "radio",
      prompt: "Dobd el a df nevű dataframe 'district' oszlopát a drop metódussal helyben. Ne hozz létre új adatkeretet.",
      code: "   district  sales  stores\n0         1  231.0      12\n1         2  156.0      13\n2         3   10.0      16\n3         4  519.0       2\n4         5  437.0       6",
      options: ["df.drop('district', axis=1)", "sales = df.drop('district', axis=0, inplace=True)", "df.drop('district', axis=1, inplace=True)", "sales = df.drop('district', axis=1)"],
      correct: 2,
      explanation: "Oszlop törléséhez axis=1 kell (axis=0 a sor), „helyben” módosításhoz inplace=True. Az inplace=True None-t ad vissza, ezért értékadás (sales = …) értelmetlen lenne."
    }
  ]
});
