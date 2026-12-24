document.addEventListener("DOMContentLoaded", function() {
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", function() { nav.classList.toggle("open"); });
  }
  var filterBtns = document.querySelectorAll(".filter-btn");
  var cards = document.querySelectorAll(".watch-card");
  filterBtns.forEach(function(btn) {
    btn.addEventListener("click", function() {
      filterBtns.forEach(function(b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var cat = btn.dataset.filter;
      cards.forEach(function(c) {
        if (cat === "all" || c.dataset.category === cat) c.classList.remove("hidden");
        else c.classList.add("hidden");
      });
    });
  });
  var mainImg = document.getElementById("pdp-main-img");
  var thumbBtns = document.querySelectorAll(".pdp-thumb-btn");
  thumbBtns.forEach(function(btn) {
    btn.addEventListener("click", function() {
      thumbBtns.forEach(function(b) { b.classList.remove("active"); });
      btn.classList.add("active");
      if (mainImg) mainImg.src = btn.dataset.src;
    });
  });
  var form = document.getElementById("inquiry-form");
  if (form) {
    var params = new URLSearchParams(window.location.search);
    var modelParam = params.get("modelo") || params.get("model");
    var sel = form.querySelector("select[name='model']");
    if (modelParam && sel) {
      for (var i = 0; i < sel.options.length; i++) {
        if (sel.options[i].value.toLowerCase() === modelParam.toLowerCase()) sel.options[i].selected = true;
      }
    }
    form.addEventListener("submit", function(e) {
      e.preventDefault();
      var data = new FormData(form);
      var name = data.get("name") || "";
      var email = data.get("email") || "";
      var model = data.get("model") || "Coleccion OREVAL";
      var msg = data.get("message") || "";
      var subject = encodeURIComponent("OREVAL — Consulta / Reserva: " + model);
      var body = encodeURIComponent("Nombre: " + name + "
Email: " + email + "
Modelo: " + model + "

Mensaje:
" + msg);
      var status = document.getElementById("form-status");
      if (status) status.style.display = "block";
      window.location.href = "mailto:info@orevalwatches.com?subject=" + subject + "&body=" + body;
    });
  }
});
