/* Page behaviors for Hark's component library: the nav, the theme toggle, tables and images. style-gates: data */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement;
  root.classList.add("js");
  var LOGO = '<svg width="SIZE" height="SIZE" viewBox="0 0 36 36" fill="none" aria-hidden="true"><path fill="currentColor" d="M25.096 30c-.072 0-.12-.048-.168-.12-4.776-6.384-12.216-10.8-20.736-11.688C4.048 18.168 4 18.096 4 18s.048-.168.192-.192c8.52-.888 15.96-5.304 20.736-11.688.048-.072.096-.12.168-.12s.096.024.168.072A15.02 15.02 0 0 1 31.12 18a15.02 15.02 0 0 1-5.856 11.928c-.072.048-.096.072-.168.072"/></svg>';

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function each(a, f) { return (a || []).map(f).join(""); }
  function navLink(s) { return '<a href="#' + esc(s.id) + '" data-for="' + esc(s.id) + '">' + esc(s.getAttribute("data-nav")) + "</a>"; }
  // A section the page hides (an owner-only one, until the app says who is reading) drops out of
  // the nav, and comes back when the page shows it. The link's own display is set, since .seg a sets one.
  function syncNav() {
    [].slice.call(doc.querySelectorAll("a[data-for]")).forEach(function (a) {
      var s = doc.getElementById(a.getAttribute("data-for"));
      a.style.display = s && s.closest("[hidden]") ? "none" : "";
    });
  }
  function autoNav() {
    var sections = [].slice.call(doc.querySelectorAll("section[data-nav]"));
    var header = doc.querySelector("header.nav[data-auto]");
    if (header) {
      var keep = header.querySelector(".lang-switch");
      header.innerHTML = '<nav class="seg" aria-label="Sections">' + each(sections, navLink) + "</nav>" +
        '<button class="theme-btn" id="theme-btn" type="button" aria-label="Switch to dark theme"></button>';
      if (keep) header.appendChild(keep);
    }
    [].slice.call(doc.querySelectorAll(".foot nav[data-auto]")).forEach(function (n) {
      n.innerHTML = '<a href="#top">Top</a>' + each(sections, navLink);
    });
    syncNav();
    if (sections.length && window.MutationObserver) {
      new MutationObserver(syncNav).observe(doc.body, { attributes: true, attributeFilter: ["hidden"], subtree: true });
    }
    [].slice.call(doc.querySelectorAll(".table-wrap table")).forEach(function (t) {
      var names = [].map.call(t.querySelectorAll("thead th"), function (th) { return th.textContent.trim(); });
      [].slice.call(t.querySelectorAll("tbody tr")).forEach(function (tr) {
        [].slice.call(tr.children).forEach(function (c, i) {
          if (c.tagName !== "TD") return;
          if (!c.textContent.trim() && !c.querySelector("img, svg")) c.classList.add("is-empty");
          else if (names[i] && !c.hasAttribute("data-label")) c.setAttribute("data-label", names[i]);
        });
      });
    });
    [].slice.call(doc.querySelectorAll(".compare table")).forEach(function (t) {
      t.parentNode.style.setProperty("--compare-cols", t.querySelectorAll("thead th").length);
      [].slice.call(t.querySelectorAll(".compare__media .chip")).forEach(function (chip) {
        chip.closest("th").appendChild(chip);
      });
      [].slice.call(t.querySelectorAll("tbody tr")).forEach(function (tr) {
        var head = tr.querySelector("th"), label = head ? head.textContent.trim() : "";
        [].slice.call(tr.querySelectorAll("td")).forEach(function (td) {
          if (label && !td.hasAttribute("data-label")) td.setAttribute("data-label", label);
        });
      });
    });
    [].slice.call(doc.querySelectorAll(".step__figure img, .band img")).forEach(function (im) {
      var mark = function () { if (im.naturalHeight > im.naturalWidth) im.parentNode.classList.add("is-portrait"); };
      if (im.complete) mark(); else im.addEventListener("load", mark);
    });
    [].slice.call(doc.querySelectorAll(".hark-mark:empty")).forEach(function (m) { m.innerHTML = LOGO.replace(/SIZE/g, m.getAttribute("data-size") || "20"); });
  }

  // Gives each day of plans a toggle and opens the first day. hark-trip.css shows the toggle, and
  // closes the other days, only on a phone.
  function dayToggles() {
    [].slice.call(doc.querySelectorAll(".timeline > li")).forEach(function (day, i) {
      var what = day.querySelector(".timeline__what");
      if (!what || !what.querySelector(".plan") || what.querySelector(".day__toggle")) return;
      var btn = doc.createElement("button");
      btn.type = "button";
      btn.className = "day__toggle";
      var label = function () {
        var open = day.classList.contains("is-open");
        btn.textContent = open ? "Hide details" : "Show details";
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      };
      if (i === 0) day.classList.add("is-open");
      btn.addEventListener("click", function () { day.classList.toggle("is-open"); label(); });
      label();
      what.appendChild(btn);
    });
  }

  function behaviors() {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var btn = doc.getElementById("theme-btn"), mq = window.matchMedia("(prefers-color-scheme: dark)");
    try { var saved = localStorage.getItem("hark-theme"); if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved); } catch (e) { /* storage blocked: follow the system theme */ }
    function current() { var t = root.getAttribute("data-theme"); return t === "light" || t === "dark" ? t : (mq.matches ? "dark" : "light"); }
    function label() { if (btn) btn.setAttribute("aria-label", current() === "dark" ? "Switch to light theme" : "Switch to dark theme"); }
    if (btn) btn.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("hark-theme", next); } catch (e) { /* storage blocked: the choice lasts this visit */ }
      label();
    });
    label();

    var seg = doc.querySelector(".seg");
    if (seg) {
      var links = [].slice.call(seg.querySelectorAll("a"));
      var targets = links.map(function (a) { return doc.getElementById(a.getAttribute("href").slice(1)); });
      var active = -2;
      var reveal = function (i) {
        if (i < 0) return;
        var a = links[i];
        var l = a.offsetLeft - 8, r = a.offsetLeft + a.offsetWidth + 8;
        if (l < seg.scrollLeft || r > seg.scrollLeft + seg.clientWidth) seg.scrollTo({ left: l, behavior: reduce ? "auto" : "smooth" });
      };
      var sync = function (force) {
        var line = window.innerHeight * 0.32, cur = -1;
        targets.forEach(function (t, i) { if (t && !t.closest("[hidden]") && t.getBoundingClientRect().top <= line) cur = i; });
        if (cur === active && !force) return;
        active = cur;
        links.forEach(function (a, i) { if (i === cur) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
        reveal(cur);
      };
      var ticking = false;
      window.addEventListener("scroll", function () {
        if (ticking) return; ticking = true;
        window.requestAnimationFrame(function () { sync(false); ticking = false; });
      }, { passive: true });
      window.addEventListener("resize", function () { sync(true); }, { passive: true });
      if (window.MutationObserver) new MutationObserver(function () { sync(true); }).observe(doc.body, { attributes: true, attributeFilter: ["hidden"], subtree: true });
      if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { sync(true); });
      sync(true);
    }

  }

  function start() {
    autoNav();
    dayToggles();
    behaviors();
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", start);
  else start();
})();


/* digitalizzia: header sticky, pill dourada no header/footer e CTA de cadastro */
(function () {
  "use strict";
  function makePill(extraClass) {
    var a = document.createElement("a");
    a.href = "https://www.instagram.com/digitalizzia";
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.className = "digitalizzia-pill " + extraClass;
    a.textContent = "built by @digitalizzia";
    return a;
  }
  function init() {
    if (document.querySelector(".digitalizzia-pill")) return;
    var style = document.createElement("style");
    style.id = "digitalizzia-style";
    style.textContent =
      "header{position:sticky!important;top:0!important;z-index:999!important;overflow:visible!important}" +
      ".digitalizzia-pill{display:inline-block;background:linear-gradient(135deg,#f9e08a,#d4af37);color:#3a2a00!important;font:600 11px/1.4 system-ui,-apple-system,sans-serif;padding:3px 10px;border-radius:999px;text-decoration:none!important;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.35)}" +
      ".digitalizzia-pill:hover{filter:brightness(1.07)}" +
      ".digitalizzia-pill-header{position:absolute;left:10px;bottom:-12px;z-index:1000}" +
      ".digitalizzia-footer{flex:1 1 100%;width:100%;box-sizing:border-box;text-align:center;padding:16px 12px 20px}" +
      ".digitalizzia-cta{display:inline-block;flex:0 0 auto;align-self:center;margin-left:8px;background:#16a34a;color:#fff!important;font:700 13px/1.2 system-ui,-apple-system,sans-serif;padding:9px 16px;border-radius:999px;text-decoration:none!important;white-space:nowrap;box-shadow:0 2px 10px rgba(22,163,74,.45)}" +
      ".digitalizzia-cta:hover{background:#15803d}";
    document.head.appendChild(style);
    var header = document.querySelector("header");
    if (header) {
      header.appendChild(makePill("digitalizzia-pill-header"));
      var cta = document.createElement("a");
      cta.href = "https://app.hub.xyz/r/PYXHUB";
      cta.target = "_blank";
      cta.rel = "noopener noreferrer";
      cta.className = "digitalizzia-cta";
      cta.textContent = location.pathname.indexOf("/es/") === 0 ? "Regístrate gratis" : "Cadastre-se grátis";
      header.appendChild(cta);
    }
    var footer = document.querySelector("footer") || document.querySelector(".foot");
    if (footer) {
      var wrap = document.createElement("div");
      wrap.className = "digitalizzia-footer";
      wrap.appendChild(makePill("digitalizzia-pill-footer"));
      footer.appendChild(wrap);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();


/* digitalizzia: botoes das lojas removidos (nao so relinkados) em todas as
   paginas PT/ES, mantendo o texto do passo; e botao flutuante do Instagram no
   padrao vagasalvador/rendaturbinada: pilula escura "Fale com a gente" +
   bolinha em degrade roxo/rosa/laranja com icone do Instagram, canto inferior
   direito, link ig.me/m/laurahub.ia. */
(function () {
  "use strict";
  var STORE_TEXT = /app store|google play|baixar na|dispon[i\u00ed]vel no|descargar en|disponible en|get it on|download on/i;
  var STORE_HREF = /play\.google\.com|apps\.apple\.com|itunes\.apple\.com/i;

  function dropEmptyWrappers(el) {
    var parent = el.parentElement;
    el.remove();
    while (parent && parent !== document.body && !parent.textContent.trim() &&
           !parent.querySelector("a, button, img, svg, input, iframe")) {
      var next = parent.parentElement;
      parent.remove();
      parent = next;
    }
  }

  function removeStoreButtons() {
    [].slice.call(document.querySelectorAll("a, button, [role='button']")).forEach(function (el) {
      var label = (el.textContent || "") + " " + (el.getAttribute("aria-label") || "") +
                  " " + (el.getAttribute("title") || "");
      if (STORE_TEXT.test(label) || STORE_HREF.test(el.getAttribute("href") || "")) dropEmptyWrappers(el);
    });
    [].slice.call(document.querySelectorAll("img")).forEach(function (img) {
      if (STORE_TEXT.test(img.getAttribute("alt") || "")) dropEmptyWrappers(img);
    });
    // Selo/div solto cujo texto e so o da loja (ex.: "Baixar na App Store").
    [].slice.call(document.querySelectorAll("div, span, li")).forEach(function (el) {
      var text = (el.textContent || "").trim();
      if (text.length <= 48 && STORE_TEXT.test(text) &&
          !el.querySelector("h1, h2, h3, h4, p")) dropEmptyWrappers(el);
    });
  }

  function instagramButton() {
    // Remove o botao flutuante anterior, fora do padrao, seja qual for a classe.
    [].slice.call(document.querySelectorAll("a")).forEach(function (a) {
      var label = ((a.textContent || "") + " " + (a.getAttribute("aria-label") || "")).trim();
      if (/ig\.me\/m\/laurahub\.ia/i.test(a.getAttribute("href") || "") ||
          /fale com a gente|habla con nosotros|direct (no|de) instagram/i.test(label)) a.remove();
    });
    if (document.querySelector(".x-ig")) return;
    var es = /^es\b/i.test(document.documentElement.lang || "") || location.pathname.indexOf("/es/") === 0;
    var style = document.createElement("style");
    style.textContent =
      ".x-ig{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:60;display:flex;align-items:center;gap:8px;text-decoration:none;color:#fff;font:600 14px/1 Geist,system-ui,sans-serif}" +
      ".x-ig__dot{width:54px;height:54px;border-radius:50%;display:grid;place-items:center;flex:none;background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fdf497 5%,#fd5949 45%,#d6249f 60%,#285aeb 90%);box-shadow:0 10px 28px rgba(214,36,159,.45)}" +
      ".x-ig__txt{background:rgba(10,10,10,.85);padding:8px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.13);white-space:nowrap}" +
      "@media (max-width:420px){.x-ig__dot{width:48px;height:48px}.x-ig{bottom:calc(84px + env(safe-area-inset-bottom))}.x-ig__txt{display:none}}";
    document.head.appendChild(style);
    var a = document.createElement("a");
    a.className = "x-ig";
    a.href = "https://ig.me/m/laurahub.ia";
    a.target = "_blank";
    a.rel = "noopener";
    a.setAttribute("aria-label", es ? "Direct de Instagram @laurahub.ia" : "Direct no Instagram @laurahub.ia");
    a.innerHTML = '<span class="x-ig__txt">' + (es ? "Habla con nosotros" : "Fale com a gente") + "</span>" +
      '<span class="x-ig__dot" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.25"/><circle cx="17.4" cy="6.6" r="1.15" fill="#fff" stroke="none"/></svg></span>';
    document.body.appendChild(a);
  }

  function init() { removeStoreButtons(); instagramButton(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
