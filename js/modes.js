/* Módválasztó (midterm / final): a választás megjegyződik, a fejlécből bármikor vissza lehet lépni */
(function (App) {
  'use strict';

  const MODE_KEY = 'python_gyakorlo_mode_v1';

  function readMode() {
    try {
      const m = localStorage.getItem(MODE_KEY);
      return m && App.MODES[m] ? m : null;
    } catch (e) {
      return null;
    }
  }

  function writeMode(mode) {
    try {
      localStorage.setItem(MODE_KEY, mode);
    } catch (e) {
      /* nem kritikus */
    }
  }

  /** Egy mód haladása a mentésből (a betöltött mód állapotához nem nyúl). */
  function peek(mode) {
    const quizzes = App.quizzesFor(mode);
    const ids = {};
    quizzes.forEach((z) => z.questions.forEach((q) => (ids[q.id] = true)));
    const total = Object.keys(ids).length;
    let correct = 0;
    let wrong = 0;
    try {
      const raw = JSON.parse(localStorage.getItem(App.MODES[mode].key) || 'null');
      const results = raw && raw.results && typeof raw.results === 'object' ? raw.results : {};
      Object.keys(results).forEach((id) => {
        if (!ids[id] || !results[id]) return;
        if (results[id].ok === true) correct++;
        else if (results[id].ok === false) wrong++;
      });
    } catch (e) {
      /* használhatatlan mentés: 0-ról indul */
    }
    return { total: total, quizzes: quizzes.length, correct: correct, wrong: wrong };
  }

  function card(mode, current) {
    const st = peek(mode);
    const pct = st.total ? Math.round(((st.correct + st.wrong) / st.total) * 100) : 0;
    const desc =
      mode === 'midterm'
        ? 'Az 1–6. kvíz anyaga: alapok, ciklusok, listák, függvények, OOP.'
        : 'Mind a 12 kvíz: a midterm anyaga + OOP-folytatás, JSON, Flask/FastAPI, pandas, gépi tanulás.';
    return (
      `<button type="button" data-action="pick-mode" data-mode="${mode}" ` +
      'class="text-left p-5 rounded-2xl border border-slate-700 bg-slate-900 hover:border-indigo-500 hover:bg-slate-800/80 transition focus:outline-none focus:ring-2 focus:ring-indigo-500">' +
      `<div class="flex items-center justify-between mb-2"><span class="text-xl font-bold text-white">${App.MODES[mode].label}</span>` +
      (current ? '<span class="text-[11px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">legutóbb ezt használtad</span>' : '') +
      '</div>' +
      `<p class="text-sm text-slate-400 mb-4">${desc}</p>` +
      `<div class="text-xs text-slate-300 mb-1.5">${st.quizzes} kvíz · ${st.total} kérdés</div>` +
      '<div class="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mb-2">' +
      `<div class="h-full bg-gradient-to-r from-indigo-500 to-emerald-400" style="width:${pct}%"></div></div>` +
      `<div class="text-xs"><span class="text-emerald-400">Tudom: ${st.correct}</span> · <span class="text-rose-400">Hibás: ${st.wrong}</span> · <span class="text-slate-400">${st.total - st.correct - st.wrong} hátra</span></div>` +
      '</button>'
    );
  }

  App.showModeScreen = function () {
    const el = document.getElementById('modeScreen');
    el.innerHTML =
      '<div class="max-w-3xl w-full mx-auto">' +
      '<div class="text-center mb-8"><div class="inline-flex w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/40 items-center justify-center text-indigo-400 font-bold mono text-xl mb-3">Py</div>' +
      '<h2 class="text-2xl sm:text-3xl font-bold text-white">Python Gyakorló</h2>' +
      '<p class="text-slate-400 mt-1">Mire gyakorolsz? Minden módnak külön haladása van.</p></div>' +
      '<div class="grid sm:grid-cols-2 gap-4">' +
      card('midterm', readMode() === 'midterm') +
      card('final', readMode() === 'final') +
      '</div>' +
      (App.state
        ? '<div class="text-center mt-6"><button type="button" data-action="close-mode-screen" class="text-sm text-slate-400 hover:text-slate-200 underline underline-offset-4">Vissza a gyakorláshoz</button></div>'
        : '') +
      '</div>';
    el.style.display = 'flex';
    App.modeScreenOpen = true;
  };

  App.hideModeScreen = function () {
    const el = document.getElementById('modeScreen');
    el.style.display = 'none';
    App.modeScreenOpen = false;
  };

  /** Mód indítása: kérdések és mentett haladás betöltése, felület frissítése. */
  App.startMode = function (mode) {
    if (App.state) App.stashDraft();
    App.mode = mode;
    writeMode(mode);
    App.loadQuestions();
    if (!App.loadState()) App.createFreshState();
    App.populateFilter();
    document.getElementById('modeLabel').textContent = App.MODES[mode].label + ' mód';
    document.title = 'Python Gyakorló – ' + App.MODES[mode].label;
    App.hideModeScreen();
    App.render();
    App.applyLayout();
  };

  /** Induláskor: az utoljára használt mód nyílik meg, ha még nincs, a módválasztó. */
  App.initMode = function () {
    const m = readMode();
    if (m) App.startMode(m);
    else App.showModeScreen();
  };
})((window.App = window.App || {}));
