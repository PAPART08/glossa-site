(function () {
  "use strict";

  // Download links: the public release on the site repo.
  var RELEASE = "https://github.com/PAPART08/glossa-site/releases/latest/download/";
  var FILES = { mac: "Glossa-mac.dmg", win: "Glossa-windows-setup.exe", zip: "Glossa-windows.zip" };
  document.querySelectorAll("[data-dl]").forEach(function (a) {
    var f = FILES[a.getAttribute("data-dl")];
    // Hero and closing buttons scroll to the download section; the ones there download.
    if (a.closest("#download")) {
      a.href = RELEASE + f;
      // Each installer click shows up in GoatCounter as an event, e.g. "download-mac".
      a.setAttribute("data-goatcounter-click", "download-" + a.getAttribute("data-dl"));
    }
  });

  // Header rule once the page scrolls
  var head = document.querySelector(".site-head");
  var onScroll = function () { head.classList.toggle("scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---- Video: a large play button over the poster; native controls take over once it plays ----
  var film = document.getElementById("film-video");
  var filmPlay = document.querySelector(".film-play");
  if (film && filmPlay) {
    filmPlay.hidden = false;
    filmPlay.addEventListener("click", function () { film.play(); });
    film.addEventListener("play", function () { filmPlay.hidden = true; });
  }

  // ---- Linked-panels demo ----
  var DATA = window.GLOSSA_PASSAGES || {};
  var panels = Array.prototype.slice.call(document.querySelectorAll(".panel"));
  var form = document.getElementById("demo-form");
  var input = document.getElementById("demo-ref");
  var chips = Array.prototype.slice.call(document.querySelectorAll(".demo-try button"));
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var ALIASES = {
    "2tim": "2tim", "2ti": "2tim", "2timothy": "2tim", "iitim": "2tim", "iitimothy": "2tim",
    "ps": "ps", "psa": "ps", "psalm": "ps", "psalms": "ps",
    "rom": "rom", "ro": "rom", "romans": "rom",
    "isa": "isa", "is": "isa", "isaiah": "isa"
  };

  function keyFor(text) {
    var t = String(text).toLowerCase().replace(/[\s.]/g, "");
    var m = t.match(/^(\d?[a-z]+)(\d+):(\d+)$/);
    if (!m || !ALIASES[m[1]]) return null;
    var k = ALIASES[m[1]] + m[2] + ":" + m[3];
    return DATA[k] ? k : null;
  }

  function esc(s) {
    return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }
  function verseHTML(text) {
    return esc(text).replace(/\bLORD\b/g, '<span class="sc">Lord</span>');
  }

  var error = null;
  function showError(msg) {
    if (!error) {
      error = document.createElement("p");
      error.className = "demo-error";
      error.setAttribute("role", "status");
      document.querySelector(".demo-bar").appendChild(error);
    }
    error.textContent = msg;
  }

  var current = null;
  function show(key, opts) {
    var p = DATA[key];
    if (!p) return;
    var moved = current !== null && current !== key;
    current = key;
    if (error) error.textContent = "";
    chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c.getAttribute("data-key") === key)); });
    if (!opts || !opts.keepInput) input.value = p.typed;

    panels.forEach(function (panel, i) {
      var bible = panel.getAttribute("data-bible");
      if (bible) {
        var verses = p.bibles[bible] || [];
        var html = "";
        if (bible === "KJV" && p.kjvTitle) html += '<div class="title">' + esc(p.kjvTitle) + "</div>";
        verses.forEach(function (v) {
          html += '<div class="v' + (v[0] === p.verse ? " on" : "") + '"><sup>' + v[0] + "</sup>" + verseHTML(v[1]) + "</div>";
        });
        var text = panel.querySelector(".panel-text");
        text.innerHTML = html;
        // Like the app: the panel scrolls so the linked verse sits at the top, with a line of the one before.
        var on = text.querySelector(".v.on");
        text.scrollTop = on ? Math.max(0, on.offsetTop - text.offsetTop - 30) : 0;
        panel.querySelector(".panel-ref").textContent = p.chapter;
        var x = panel.querySelector(".xrefs");
        if (x) x.innerHTML = "<b>Cross references for " + esc(p.ref) + "</b>" +
          p.xrefs.map(function (r) { return "<span>" + esc(r) + "</span>"; }).join(", ");
        if (moved && !reduce) { text.classList.remove("fade"); void text.offsetWidth; text.classList.add("fade"); }
      } else {
        panel.querySelector("[data-ref]").textContent = p.ref;
      }
      if (moved && !reduce) {
        // The link chips pulse one after another: the passage travelling across the linked panels.
        setTimeout(function () {
          panel.classList.remove("moved"); void panel.offsetWidth; panel.classList.add("moved");
        }, i * 90);
      }
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var k = keyFor(input.value);
    if (k) show(k, { keepInput: false });
    else showError("This demo has four passages: try one of the buttons. In Glossa itself, any reference works.");
  });
  chips.forEach(function (c) {
    c.addEventListener("click", function () { show(c.getAttribute("data-key")); });
  });
  show("2tim2:15");

  // Heavy-weight Plus Jakarta Sans sets a wide gap before a closing period or comma; pull it in on headings.
  document.querySelectorAll("h2").forEach(function (h) {
    var t = h.lastChild;
    if (t && t.nodeType === 3 && /[.,]$/.test(t.nodeValue)) {
      var p = document.createElement("span");
      p.className = "pn"; p.textContent = t.nodeValue.slice(-1);
      t.nodeValue = t.nodeValue.slice(0, -1);
      h.appendChild(p);
    }
  });

  // ---- Citation popover in the Ask example ----
  var pop = document.getElementById("cite-pop");
  var answer = document.querySelector(".answer");
  var openBtn = null;
  function openCite(btn) {
    var src = document.getElementById(btn.getAttribute("data-cite"));
    if (!src) return;
    pop.innerHTML = esc(src.getAttribute("data-quote")) + "<small>" + esc(src.textContent) + "</small>";
    pop.hidden = false;
    var top = btn.offsetTop + btn.offsetHeight + 8;
    pop.style.top = top + "px";
    document.querySelectorAll(".sources li").forEach(function (li) { li.classList.toggle("hl", li === src); });
    if (openBtn && openBtn !== btn) openBtn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-expanded", "true");
    openBtn = btn;
  }
  function closeCite() {
    pop.hidden = true;
    document.querySelectorAll(".sources li").forEach(function (li) { li.classList.remove("hl"); });
    if (openBtn) openBtn.setAttribute("aria-expanded", "false");
    openBtn = null;
  }
  document.querySelectorAll(".cite").forEach(function (btn) {
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", "Show source " + btn.textContent);
    btn.addEventListener("mouseenter", function () { openCite(btn); });
    btn.addEventListener("focus", function () { openCite(btn); });
    btn.addEventListener("click", function () { openCite(btn); });
  });
  answer.addEventListener("mouseleave", closeCite);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeCite(); });
  document.addEventListener("click", function (e) { if (!answer.contains(e.target)) closeCite(); });
})();
