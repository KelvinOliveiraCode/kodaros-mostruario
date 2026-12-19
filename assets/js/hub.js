/* Kodaros, hub do mostruario com 100 paginas.
   Carrega o manifesto, filtra por nicho/busca, renderiza previas editoriais
   e abre cada pagina em modal com alternancia Desktop / Mobile. */

(function () {
  "use strict";

  var SITES = (window.KODAROS_SITES || []).filter(function (s) {
    return s && s.slug && s.pal;
  });

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };

  var state = {
    query: "",
    cats: new Set(),
    sort: "default"
  };

  var bySlug = {};
  SITES.forEach(function (s) { bySlug[s.slug] = s; });

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function norm(s) {
    return String(s)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  var SEARCH_INDEX = {};
  SITES.forEach(function (s) {
    SEARCH_INDEX[s.slug] = norm(
      [s.brand, s.niche, s.cat, s.city, s.tagline, s.blurb, s.price, s.slug].join(" ")
    );
  });

  function matches(site) {
    if (state.cats.size && !state.cats.has(site.cat)) return false;
    if (state.query) {
      var terms = norm(state.query).split(/\s+/).filter(Boolean);
      var hay = SEARCH_INDEX[site.slug];
      for (var i = 0; i < terms.length; i++) {
        if (hay.indexOf(terms[i]) === -1) return false;
      }
    }
    return true;
  }

  function visibleSites() {
    var list = SITES.filter(matches);
    if (state.sort === "az") {
      list.sort(function (a, b) { return a.brand.localeCompare(b.brand, "pt-BR"); });
    } else if (state.sort === "cat") {
      list.sort(function (a, b) {
        return a.cat.localeCompare(b.cat, "pt-BR") || a.brand.localeCompare(b.brand, "pt-BR");
      });
    }
    return list;
  }

  function cardMarkup(site) {
    var accent = (site.pal && site.pal.acc) || "#38A3B8";
    var cover = site.cover || ("assets/covers/" + site.slug + ".jpg");
    return (
      '<button class="card" type="button" data-slug="' + esc(site.slug) + '" style="--card-accent:' + esc(accent) + '">' +
        '<div class="card__preview">' +
          '<img class="card__photo" src="' + esc(cover) + '" alt="Prévia de ' + esc(site.brand) + '" width="768" height="480" loading="lazy" decoding="async" referrerpolicy="no-referrer">' +
        '</div>' +
        '<div class="card__body">' +
          '<div class="card__preview-top">' +
            '<span class="card__cat">' + esc(site.cat) + '</span>' +
          '</div>' +
          '<span class="card__brand">' + esc(site.brand) + '</span>' +
          '<span class="card__niche">' + esc(site.niche) + '</span>' +
          '<span class="card__meta">' +
            '<span>' + esc(site.city) + '</span>' +
            '<span class="card__action">Abrir</span>' +
          '</span>' +
        '</div>' +
      '</button>'
    );
  }

  function render() {
    var list = visibleSites();
    var grid = $("#grid");
    grid.innerHTML = list.map(cardMarkup).join("");

    var empty = $("#empty");
    if (!list.length) {
      empty.hidden = false;
      grid.innerHTML = "";
    } else {
      empty.hidden = true;
    }

    var filtered = Boolean(state.query || state.cats.size);
    if ($("#result-line")) $("#result-line").hidden = !filtered;
    $("#reset").hidden = !filtered;
  }

  function buildChips() {
    var counts = {};
    SITES.forEach(function (s) { counts[s.cat] = (counts[s.cat] || 0) + 1; });
    var cats = Object.keys(counts).sort(function (a, b) {
      return counts[b] - counts[a] || a.localeCompare(b, "pt-BR");
    });

    $("#chips").innerHTML = cats
      .map(function (c) {
        return (
          '<button class="chip" type="button" data-cat="' + esc(c) + '" aria-pressed="false">' +
          esc(c) + "</button>"
        );
      })
      .join("");

    $$("#chips .chip").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cat = btn.getAttribute("data-cat");
        if (state.cats.has(cat)) {
          state.cats.delete(cat);
          btn.setAttribute("aria-pressed", "false");
        } else {
          state.cats.add(cat);
          btn.setAttribute("aria-pressed", "true");
        }
        render();
      });
    });
  }

  var viewer, stage, frame, loading, lastFocus = null;
  var locks = 0;

  function lock() {
    locks++;
    document.body.style.overflow = "hidden";
  }

  function unlock() {
    locks = Math.max(0, locks - 1);
    if (!locks) document.body.style.overflow = "";
  }

  function setPreviewMode(mode) {
    if (!stage) return;
    var isMobile = mode === "mobile";
    stage.classList.toggle("is-mobile", isMobile);
    $$(".mode-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-mode") === mode));
    });
  }

  function openSite(slug, push) {
    var site = bySlug[slug];
    if (!site) return;

    lastFocus = document.activeElement;
    $("#viewer__name").textContent = site.brand;
    $("#viewer__meta").textContent = site.niche + " · " + site.city;
    $("#viewer__link").href = "sites/" + site.slug + "/index.html";
    $("#opennew").href = "sites/" + site.slug + "/index.html";

    setPreviewMode("desktop");
    loading.hidden = false;
    frame.src = "sites/" + site.slug + "/index.html";

    viewer.hidden = false;
    lock();
    requestAnimationFrame(function () {
      viewer.classList.add("is-open");
    });

    if (push !== false) {
      try { history.pushState({ slug: slug }, "", "#" + slug); } catch (e) {}
    }
    $("#closeviewer").focus();
  }

  function closeSite(pop) {
    viewer.classList.remove("is-open");
    unlock();
    setTimeout(function () {
      viewer.hidden = true;
      frame.src = "about:blank";
    }, 180);
    if (pop !== false) {
      try { history.pushState({}, "", location.pathname + location.search); } catch (e) {}
    }
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function init() {
    viewer = $("#viewer");
    stage = $("#viewer-stage");
    frame = $("#viewer-frame");
    loading = $("#viewer-loading");

    buildChips();
    render();

    $("#search").addEventListener("input", function (e) {
      state.query = e.target.value.trim();
      render();
    });

    $("#sort").addEventListener("change", function (e) {
      state.sort = e.target.value;
      render();
    });

    $("#reset").addEventListener("click", function () {
      state.query = "";
      state.cats.clear();
      $("#search").value = "";
      $$("#chips .chip").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
      render();
    });

    $("#grid").addEventListener("click", function (e) {
      var card = e.target.closest(".card");
      if (card) openSite(card.getAttribute("data-slug"));
    });

    $("#closeviewer").addEventListener("click", function () { closeSite(); });

    $$(".mode-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setPreviewMode(btn.getAttribute("data-mode"));
      });
    });

    frame.addEventListener("load", function () {
      loading.hidden = true;
      try {
        var doc = frame.contentDocument;
        if (!doc) return;
        doc.addEventListener("click", function (ev) {
          var chip = ev.target.closest && ev.target.closest(".demo-chip");
          if (chip) {
            ev.preventDefault();
            closeSite();
          }
        });
      } catch (err) {}
    });

    var burger = $("#navBurger");
    var drawer = $("#drawer");

    function setDrawer(open) {
      if (!burger || !drawer) return;
      drawer.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      if (open) lock(); else unlock();
    }

    if (burger && drawer) {
      burger.addEventListener("click", function () {
        setDrawer(!drawer.classList.contains("is-open"));
      });
      drawer.addEventListener("click", function (e) {
        if (e.target.closest("a")) setDrawer(false);
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && drawer.classList.contains("is-open")) {
          setDrawer(false);
        }
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !viewer.hidden) closeSite();
    });

    window.addEventListener("popstate", function (e) {
      var slug = (e.state && e.state.slug) || location.hash.replace("#", "");
      if (slug && bySlug[slug]) openSite(slug, false);
      else if (!viewer.hidden) closeSite(false);
    });

    var topnav = $("#topnav");
    if (topnav) {
      var onScroll = function () {
        topnav.classList.toggle("is-scrolled", window.scrollY > 12);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    var initialSlug = location.hash.replace("#", "");
    if (initialSlug && bySlug[initialSlug]) openSite(initialSlug, false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
