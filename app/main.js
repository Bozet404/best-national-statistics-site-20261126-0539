/* NusaStat — titik masuk situs. Merangkai navigasi dan perute hash. */
"use strict";

(function () {
  NUSA_VIEWS.buildNav();
  window.addEventListener("hashchange", NUSA_VIEWS.route);
  NUSA_VIEWS.route();
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
