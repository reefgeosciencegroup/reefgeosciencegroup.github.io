// Selector de idioma (ES por defecto, EN alternativo). Se guarda en localStorage "gp_lang",
// la misma clave que usa el geoportal, para que la elección se conserve al navegar.
(function () {
  var html = document.documentElement;
  function mark() {
    var l = html.getAttribute("data-lang");
    document.querySelectorAll(".langsw button").forEach(function (b) {
      var on = b.dataset.v === l; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on);
    });
  }
  function setLang(l) {
    try { localStorage.setItem("gp_lang", l); } catch (e) {}
    html.lang = l; html.setAttribute("data-lang", l); mark();
    var u = new URL(location.href); if (u.searchParams.has("lang")) { u.searchParams.set("lang", l); history.replaceState(null, "", u); }
  }
  mark();
  document.querySelectorAll(".langsw button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.dataset.v); });
  });
  var bur = document.querySelector(".burger"), menu = document.querySelector(".menu");
  if (bur) bur.addEventListener("click", function () {
    var o = menu.classList.toggle("open"); bur.setAttribute("aria-expanded", o);
  });
})();
