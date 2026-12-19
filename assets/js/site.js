/* Kodaros, interacoes leves compartilhadas pelas 100 paginas de demonstracao.
   Menu mobile acessivel, filtros de catalogo e validacao inline de formulario. */

(function () {
  "use strict";

  function initDrawer() {
    var toggle = document.querySelector(".nav-toggle");
    var drawer = document.querySelector(".mobile-drawer");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      document.body.style.overflow = open ? "hidden" : "";
    }

    toggle.addEventListener("click", function () {
      setOpen(!drawer.classList.contains("is-open"));
    });

    drawer.addEventListener("click", function (ev) {
      if (ev.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && drawer.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function initTabs() {
    var bars = document.querySelectorAll("[data-filter-bar]");
    Array.prototype.forEach.call(bars, function (bar) {
      var targetId = bar.getAttribute("data-filter-bar");
      var grid = document.getElementById(targetId);
      if (!grid) return;

      var buttons = bar.querySelectorAll("[data-filter]");
      var items = grid.querySelectorAll("[data-group]");

      Array.prototype.forEach.call(buttons, function (btn) {
        btn.addEventListener("click", function () {
          var chosen = btn.getAttribute("data-filter");
          Array.prototype.forEach.call(buttons, function (b) {
            b.setAttribute("aria-selected", String(b === btn));
          });
          Array.prototype.forEach.call(items, function (item) {
            var match = chosen === "todos" || item.getAttribute("data-group") === chosen;
            item.hidden = !match;
          });
        });
      });
    });
  }

  function initForms() {
    var forms = document.querySelectorAll(".demo-form");
    Array.prototype.forEach.call(forms, function (form) {
      var feedback = form.querySelector(".form-feedback");
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var nameInput = form.querySelector('[name="nome"]');
        var contactInput = form.querySelector('[name="contato"]');
        var msgInput = form.querySelector('[name="mensagem"]');

        var nameVal = nameInput ? nameInput.value.trim() : "";
        var contactVal = contactInput ? contactInput.value.trim() : "";
        var msgVal = msgInput ? msgInput.value.trim() : "";

        if (nameVal.length < 2) {
          showFeedback(feedback, "Informe seu nome para continuar.", true);
          if (nameInput) nameInput.focus();
          return;
        }
        if (contactVal.length < 5) {
          showFeedback(feedback, "Informe um telefone ou email válido.", true);
          if (contactInput) contactInput.focus();
          return;
        }

        var summary = msgVal
          ? "Mensagem registrada nesta demonstração. Nenhum dado foi enviado externamente."
          : "Solicitação registrada nesta demonstração. Nenhum dado foi enviado externamente.";
        showFeedback(feedback, "Obrigado, " + nameVal + ". " + summary, false);
        form.reset();
      });
    });
  }

  function showFeedback(el, text, isError) {
    if (!el) return;
    el.hidden = false;
    el.textContent = text;
    el.className = "form-feedback " + (isError ? "is-err" : "is-ok");
  }

  function init() {
    initDrawer();
    initTabs();
    initForms();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
