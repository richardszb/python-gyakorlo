/* 12. kvíz – Gépi tanulás, matplotlib, pandas */
window.QUIZZES = window.QUIZZES || [];
window.QUIZZES.push({
  id: 12,
  title: "Gépi tanulás, matplotlib, pandas",
  questions: [
    {
      id: "q12_1", quiz: 12, num: 1, type: "radio",
      prompt: "Melyik kód kell a diagram jelmagyarázatának beállításaihoz?",
      options: ["plt.scatter()", "plt.annotate()", "plt.legend()", "plt.plot()"],
      correct: 2
    },
    {
      id: "q12_2", quiz: 12, num: 2, type: "radio",
      prompt: "Mit csinál a predict metódus a gépi tanulási modellben?",
      options: ["Megméri az adatbázis méretét.", "Meghatározza az adatminőséget.", "Előrejelzést ad a célváltozóra a tanított modellen.", "Ellenőrzi az algoritmus futásidejét."],
      correct: 2
    },
    {
      id: "q12_3", quiz: 12, num: 3, type: "text", multiline: false,
      prompt: "Értelmezd az alábbi kódrészletet, és írd le azt az utasítást (a ### helyett), amellyel a df nevű DataFrame ter oszlopát kétdimenziós DataFrame-ként az x változóhoz rendeled!",
      code: "df = pd.DataFrame({\n\"ter\": [15, 50, 60, 70, 80, 90, 100, 75, 30, 40],\n\"ar\":[45, 150, 180, 200, 220, 250, 290, 230, 100, 110]\n})\n###\ny = df[\"ar\"]\nx_train, x_test, y_train, y_test = train_test_split(x, y, test_size=0.2)\nmodel = LinearRegression()\nmodel.fit(x_train, y_train)",
      answer: "x = df[[\"ter\"]]",
      explanation: "A df['ter'] egydimenziós Series, a df[['ter']] (dupla szögletes zárójel) egyoszlopos, kétdimenziós DataFrame. A scikit-learn bemeneti adatai (x) mindig 2D-sek, a célváltozó (y) lehet 1D. Az idézőjel fajtája a Pythonban mindegy, de a Canvas a dupla idézőjeles alakot várta."
    },
    {
      id: "q12_4", quiz: 12, num: 4, type: "radio",
      prompt: "Melyik függvénnyel lehet egy DecisionTreeClassifier modell pontosságát meghatározni?",
      options: ["accuracy_score()", "train_test_split()", "predict()", "fit()"],
      correct: 0,
      explanation: "Az accuracy_score(y_valós, y_előre jelzett) a helyes találatok arányát adja. A fit() tanít, a predict() jósol, a train_test_split() szétválasztja az adatot."
    },
    {
      id: "q12_5", quiz: 12, num: 5, type: "radio",
      prompt: "Az aktivációs függvény nemlineárisan átalakítja a neuron súlyozott bemenetét, így segít abban, hogy a neurális háló nemlineáris összefüggéseket és komplex mintázatokat is megtanuljon.",
      options: ["Igaz", "Hamis"],
      correct: 0
    },
    {
      id: "q12_6", quiz: 12, num: 6, type: "radio",
      prompt: "Mi lesz a kimenet?",
      code: "from sklearn.linear_model import LinearRegression\nX = [[1], [2], [3]]\ny = [2, 4, 6]\nmodel = LinearRegression().fit(X, y)\nprint(model.predict([[5]]))",
      options: ["[2.]", "Hibát kapunk.", "[5.]", "[10.]"],
      correct: 3,
      explanation: "Az adatok az y = 2x egyenesre esnek, így x = 5-nél 10 a jóslat. A predict() numpy tömböt ad vissza, ezért [10.] a kiírás."
    },
    {
      id: "q12_7", quiz: 12, num: 7, type: "text", multiline: false,
      prompt: "Írd le azt az importutasítást, amellyel a Scikit-learn könyvtár metrics moduljából importálod az accuracy_score függvényt!",
      answer: "from sklearn.metrics import accuracy_score"
    },
    {
      id: "q12_8", quiz: 12, num: 8, type: "radio",
      prompt: "Mit jelent az, hogy egy modell „mélytanulási” (deep learning) alapú?",
      options: ["Ha képekkel dolgozik.", "Ha sok adatot használ.", "Ha egynél több rejtett rétege van a neurális hálónak.", "Ha bonyolult szabályokat használ."],
      correct: 2
    },
    {
      id: "q12_9", quiz: 12, num: 9, type: "radio",
      prompt: "Melyik metódussal lehet egy lineáris regresszió pontosságát meghatározni?",
      options: ["train_test_split()", "fit()", "score()", "predict()"],
      correct: 2,
      explanation: "A LinearRegression score() metódusa az R² értéket adja (1.0 = tökéletes illeszkedés). Az accuracy_score osztályozásra való, regresszióra nem."
    },
    {
      id: "q12_10", quiz: 12, num: 10, type: "radio",
      prompt: "Mi a dropout célja egy neurális hálózat tanítása során?",
      options: ["A tanítás során minden neuron súlyát nullára állítja.", "Felgyorsítja a hálózatot azzal, hogy eltávolítja az aktivációs függvényeket.", "A neuronok egy részét véletlenszerűen kikapcsolja a tanítás során, ezzel segít csökkenteni a túlilleszkedést.", "Megnöveli a tanítóadatok számát úgy, hogy minden adatot többször lemásol."],
      correct: 2,
      explanation: "Túlilleszkedés (overfitting): a modell a tanító adatot bemagolja, az újakon rosszul teljesít. A dropout véletlenszerűen kikapcsolt neuronokkal kényszeríti a hálót, hogy ne támaszkodjon néhány neuronra."
    },
    {
      id: "q12_11", quiz: 12, num: 11, type: "text", multiline: false,
      prompt: "Értelmezd az alábbi kódrészletet és helyettesítsd a ### jelet a megfelelő metódussal:",
      code: "lin_model = LinearRegression()\nlin_model.fit(X_train, y_train)\nbecsult_ertek = lin_model.###(X_test)\nprint(becsult_ertek[:5])\nprint(y_test[:5].values)",
      answer: "predict"
    },
    {
      id: "q12_12", quiz: 12, num: 12, type: "text", multiline: false,
      prompt: "A hiányzó adatokat helyettesítjük az átlagértékkel. Írd be a ### helyére kerülő kódot!",
      code: "df['Kor'] = df['Kor'].fillna(df['Kor'].###())",
      answer: "mean"
    },
    {
      id: "q12_13", quiz: 12, num: 13, type: "radio",
      prompt: "Mi lesz a kimenet?",
      code: "from sklearn.linear_model import LinearRegression\nX = [[1], [2], [3]]\ny = [2, 4, 6]\nmodel = LinearRegression().fit(X, y)\nprint(model.score(X, y))",
      options: ["100", "1", "1.0", "100%"],
      correct: 2,
      explanation: "A score() az R² értéket adja float-ként. A pontok tökéletesen egy egyenesen vannak, így R² = 1.0."
    },
    {
      id: "q12_14", quiz: 12, num: 14, type: "radio",
      prompt: "Igaz vagy hamis?\nA df.plot() utasítás a Matplotlib könyvtárat használja a df nevű DataFrame adatainak vizualizálásához.",
      options: ["Hamis", "Igaz"],
      correct: 1,
      explanation: "A pandas beépített plot() metódusa a háttérben a Matplotlib-et hívja."
    },
    {
      id: "q12_15", quiz: 12, num: 15, type: "radio",
      prompt: "Melyik jellemzője különbözteti meg a felügyelt tanulást a nem felügyelt tanulástól?",
      options: ["Célja az adatok klaszterezése.", "Nem igényel címkézett adatokat.", "Címkézett adatokból tanul a célváltozó előrejelzésére.", "Csak szöveges adatokat használ."],
      correct: 2,
      explanation: "Felügyelt tanulás: címkézett (célváltozót tartalmazó) adatból tanul. A klaszterezés és a címkék nélküli tanulás a nem felügyelt tanulás jellemzője."
    },
    {
      id: "q12_16", quiz: 12, num: 16, type: "text", multiline: false,
      prompt: "Egészítsd ki a kódot a megfelelő Matplotlib-függvénynévvel úgy, hogy a látogatók számát és az eladásokat piros pontokkal ábrázoló pontdiagramot készítsen!",
      code: "import matplotlib.pyplot as plt\nlátogatók = [120, 150, 180, 200, 170, 160, 140, 180, 190, 210, 190, 200]\neladások = [150, 180, 220, 240, 200, 230, 170, 190, 210, 250, 230, 220]\nplt.###(látogatók, eladások, color='red')\nplt.show()",
      answer: "scatter"
    },
    {
      id: "q12_17", quiz: 12, num: 17, type: "radio",
      prompt: "Mi a pontosság (Accuracy) definíciója?",
      options: ["A pontosság azt mutatja meg, hogy az összes valós pozitív eset közül hány helyeset talált meg a modell.", "A pontosság azt mutatja meg, hogy a modell az összes előrejelzés közül milyen arányban adott helyes választ.", "A pontosság azt méri, hogy az összes pozitív előrejelzés közül hány volt helyes."],
      correct: 1,
      explanation: "Accuracy = helyes előrejelzések / összes előrejelzés. Az első válasz a recall (visszahívás), a harmadik a precision (precizitás) definíciója."
    },
    {
      id: "q12_18", quiz: 12, num: 18, type: "radio",
      prompt: "Hány subplot-ot szeretnénk létrehozni az alábbi kóddal?",
      code: "fig, ax = plt.subplots(1, 2, figsize=(10, 10))",
      options: ["1", "2", "3", "10"],
      correct: 1,
      explanation: "A subplots(sorok, oszlopok): 1 sor × 2 oszlop = 2 részdiagram. A figsize csak a méretet adja (10×10 hüvelyk)."
    },
    {
      id: "q12_19", quiz: 12, num: 19, type: "radio",
      prompt: "Mi a kimeneti réteg feladata egy neurális hálózatban?",
      options: ["A túlilleszkedés megakadályozása dropout nélkül.", "A hálózat végső kimenetének, vagyis az előrejelzésnek az előállítása.", "A hálózat súlyainak automatikus törlése.", "A tanítóadatok véletlenszerű összekeverése."],
      correct: 1
    },
    {
      id: "q12_20", quiz: 12, num: 20, type: "radio",
      prompt: "Mi lesz a kimenet?",
      code: "df = pd.DataFrame({\n    'A': [5, 2, 3, 7],\n    'B': [4, 5, 6, 1]\n})\ndf['New'] = df.apply(lambda row: 1 if row['B'] > row['A'] else 0, axis=1)\nprint(df.New)",
      options: ["Hibát ad, mert hibás a szintaxis.", "0    1\n1    0\n2    0\n3    1\nName: New, dtype: int64", "'New' = [1, 0, 0, 1]\nName: New, dtype: int64", "0    0\n1    1\n2    1\n3    0\nName: New, dtype: int64"],
      correct: 3,
      explanation: "Soronként (axis=1) azt nézi, hogy B > A: 4>5 nem → 0, 5>2 igen → 1, 6>3 igen → 1, 1>7 nem → 0."
    },
    {
      id: "q12_21", quiz: 12, num: 21, type: "text", multiline: false,
      prompt: "Írd be a ### helyére a query metódus feltételét úgy, hogy kiválogassa azokat a sorokat, amelyekben az A oszlop értéke szerepel a [10, 20, 30] listában, vagy nagyobb 50-nél!",
      code: "df.query(###)",
      answer: "'A in [10, 20, 30] or A > 50'",
      explanation: "A query() feltétele egy string, tehát idézőjelben kell megadni (a Canvas idézőjel nélkül hibásnak vette). A listában szereplést az in, a „vagy” kapcsolatot az or jelöli."
    },
    {
      id: "q12_22", quiz: 12, num: 22, type: "radio",
      prompt: "Mit jelent az alábbi kódrészletben a test_size=0.2?",
      code: "x_train, x_test, y_train, y_test = train_test_split(adatok, célváltozó, test_size=0.2, random_state=42)",
      options: ["A tanító halmaz 20%-os arányra való beállítását.", "A tanító halmaz 80%-os arányra való beállítását."],
      correct: 1,
      explanation: "A test_size a tesztelő halmaz aránya (20%), így a maradék 80% a tanító halmaz. A random_state rögzíti a véletlen szétosztást, hogy az eredmény megismételhető legyen."
    },
    {
      id: "q12_23", quiz: 12, num: 23, type: "radio",
      prompt: "Mi a mesterséges neuron egyik alapvető feladata egy neurális hálózatban?",
      options: ["Mindig véletlenszerű kimenetet állít elő, függetlenül a bemenetektől.", "Automatikusan törli a hálózat hibás adatait.", "Kizárólag eltárolja a tanítóadatokat, és változatlanul továbbadja őket.", "A bemeneteket súlyozza, összegzi, majd egy aktivációs függvényen keresztül továbbítja az eredményt."],
      correct: 3
    }
  ]
});
