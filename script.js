/* ===================================================
   Barreto Marcenaria — Interações
   =================================================== */
(function () {
  "use strict";

  // ----- Configuração WhatsApp -----
  // Substitua pelo número real no formato internacional (somente dígitos).
  var WHATSAPP_NUMBER = "5500000000000";
  var WHATSAPP_MSG =
    "Olá, vi o site da Barreto Marcenaria e gostaria de solicitar um orçamento para móveis planejados.";

  function buildWhatsappLink(message) {
    var text = encodeURIComponent(message || WHATSAPP_MSG);
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + text;
  }

  // Aplica o link a todos os botões de WhatsApp
  document.querySelectorAll(".js-whatsapp").forEach(function (el) {
    el.setAttribute("href", buildWhatsappLink());
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  // ----- Header com sombra ao rolar -----
  var header = document.getElementById("header");
  function onScroll() {
    if (window.scrollY > 12) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // ----- Menu mobile -----
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll(".nav__link").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ----- Reveal ao entrar na viewport -----
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // ----- Formulário -> WhatsApp -----
  var form = document.getElementById("orcamentoForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var nome = form.nome.value.trim();
      var whats = form.whatsapp.value.trim();
      var ambiente = form.ambiente.value;
      var msg = form.mensagem.value.trim();

      var texto =
        "Olá, vi o site da Barreto Marcenaria e gostaria de solicitar um orçamento para móveis planejados.\n\n" +
        "*Nome:* " + nome + "\n" +
        "*WhatsApp:* " + whats + "\n" +
        "*Ambiente desejado:* " + ambiente +
        (msg ? "\n*Mensagem:* " + msg : "");

      window.open(buildWhatsappLink(texto), "_blank", "noopener");
    });
  }

  // ----- Ano no rodapé -----
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
