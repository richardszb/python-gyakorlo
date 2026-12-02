/* Belépési pont */
(function (App) {
  'use strict';

  function start() {
    App.bindEvents();
    App.initMode();

    // a ragadós oldalsáv a fejléc tényleges magasságához igazodik
    window.addEventListener('resize', App.applyLayout);
    window.addEventListener('load', App.applyLayout);
  }

  start();
})((window.App = window.App || {}));
