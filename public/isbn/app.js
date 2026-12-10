(function () {
  "use strict";
  document.documentElement.classList.replace("no-js", "js");

  var ZIP_URL = "downloads/isbn-ismn-barcode-indesign.zip";
  var LICENCE_URL = "downloads/LICENSE.txt";
  var PAD_X = 4.4; // = STYLE.sidePaddingX in the script (inside runInDesign, so not reachable here)

  var EN = {
    "doc.title": "ISBN / ISMN Barcode Generator for Adobe InDesign",
    "doc.desc": "Free InDesign script that draws a print-ready EAN-13 barcode for ISBN-13 and ISMN-13: GS1 dimensions, outlined text, one undo step.",
    "skip": "Skip to content",
    "slug": "Press proof · ISBN / ISMN barcode",
    "nav.label": "Main navigation",
    "nav.demo": "Try it",
    "nav.features": "Features",
    "nav.install": "Install",
    "nav.download": "Download",
    "hero.kicker": "Free script for Adobe InDesign",
    "hero.h1a": "Your book’s barcode, ready for the ",
    "hero.h1b": "press",
    "hero.h1c": ".",
    "hero.lede": "Type the ISBN or ISMN. The script draws a vector EAN-13 barcode on your page, with GS1 dimensions, outlined text and a white background, grouped as one object.",
    "cta.zip": "Download for InDesign",
    "cta.zipSub": "ZIP · script and PDF guides",
    "cta.try": "Try it ↓",
    "demo.title": "Live proof",
    "demo.input": "ISBN-13, ISMN-13 or ISBN-10",
    "demo.examples": "Examples",
    "demo.note": "This preview runs the same code as the file you download. In InDesign the digits are set in OCR-B, if installed, at exact GS1 sizes.",
    "features.kicker": "§ 01 · What it does",
    "features.h2": "What the printer checks, done before you look.",
    "f1.t": "ISBN-13 and ISMN-13",
    "f1.p": "Books (978 / 979) and printed music (9790). The type is detected from the prefix.",
    "f2.t": "Checked before drawing",
    "f2.p": "Length, prefix and check digit are checked first. Errors show inside the dialog, which stays open until they are fixed.",
    "f3.t": "ISBN-10 to ISBN-13",
    "f3.p": "An old ISBN-10 is converted with a new check digit, keeping your hyphens.",
    "f4.t": "GS1 dimensions",
    "f4.p": "Quiet zones of 11X left and 7X right, guard bars extended by 5X, size 80–200%.",
    "f5.t": "OCR-B digits",
    "f5.p": "Set in OCR-B when it is installed, otherwise Arial, always at the same visual height.",
    "f6.t": "EAN-5 price add-on",
    "f6.p": "An optional five-digit code on the right, for example 90000 for “no price”, with its own quiet zone.",
    "f7.t": "Print-ready file",
    "f7.p": "The bars merge into one compound path and the text is outlined. The printer needs no fonts.",
    "f8.t": "Safe for your document",
    "f8.p": "The whole barcode undoes in one step, units and rulers are restored, and your settings are kept for next time.",
    "ticket.kicker": "§ 02 · Job ticket",
    "ticket.h2": "At default settings",
    "ticket.head": "Output",
    "t.width": "Bar width",
    "t.total": "Total width",
    "t.height": "Bar height",
    "t.range": "Size range",
    "t.digits": "Digits",
    "t.digitsV": "OCR-B, 1.7 mm tall",
    "t.colours": "Colours",
    "t.coloursV": "Bars Black · background Paper",
    "install.kicker": "§ 03 · Install",
    "install.h2": "Three steps. No restart.",
    "s1": "In InDesign, open <span class=\"path\">Window → Utilities → Scripts</span>.",
    "s2": "In the Scripts panel, right-click <span class=\"path\">User</span> and choose <span class=\"path\">Reveal in Explorer</span> (on a Mac: <span class=\"path\">Reveal in Finder</span>).",
    "s3": "Copy the <span class=\"path\">.js</span> file from the ZIP into that folder. It appears in the list at once.",
    "usage": "To use it, open the document, go to the back-cover page and double-click the script. To centre the barcode on a frame, select the frame first.",
    "download.kicker": "§ 04 · Download",
    "download.h2": "Download",
    "download.lede": "Free for personal and commercial use. Version <span data-version>v54</span>.",
    "download.zip": "Download ZIP",
    "download.guide": "User guide (PDF)",
    "download.guideHref": "downloads/guide-en.pdf",
    "download.js": "Script only (.js)",
    "lic1": "Free for personal and commercial use.",
    "lic2": "The barcodes you make are yours.",
    "lic3": "Selling or redistributing the script is not allowed.",
    "lic4": "No warranty. Always scan the proof before printing.",
    "lic.full": "Full licence text",
    "req": "Adobe InDesign with ExtendScript · developed on InDesign 21 (Windows) · needs an open document · Arial, Helvetica or Myriad Pro, and optionally OCR-B.",
    "colophon": "Set in GFS Didot, Literata and JetBrains Mono",
    "top": "Top ↑"
  };

  var MSG = {
    el: {
      prompt: "Γράψτε έναν κωδικό για να δείτε το δοκίμιο.",
      valid: "Έγκυρο {type}-13 · ψηφίο ελέγχου {d}",
      converted: "ISBN-10 → ISBN-13 · ",
      offline: "Η ζωντανή προεπισκόπηση λειτουργεί όταν η σελίδα ανοίγει από τον διακομιστή του site.",
      aria: "Γραμμωτός κώδικας {type} {code}",
      caption: "Πλάτος μπαρών {w} mm · X = {x} mm · ύψος {h}%",
      width: "{w} mm · X = {x} mm",
      total: "{t} mm με το φόντο",
      height: "{h} mm · φρουροί +{g} mm",
      range: "{a}–{b}% του ονομαστικού"
    },
    en: {
      prompt: "Type a code to see the proof.",
      valid: "Valid {type}-13 · check digit {d}",
      converted: "ISBN-10 → ISBN-13 · ",
      offline: "The live preview works when the page is opened from the website’s server.",
      aria: "{type} barcode {code}",
      caption: "Bar width {w} mm · X = {x} mm · height {h}%",
      width: "{w} mm · X = {x} mm",
      total: "{t} mm with background",
      height: "{h} mm · guards +{g} mm",
      range: "{a}–{b}% of nominal"
    }
  };
  // The script's error messages are Greek; English equivalents keyed by the Greek text (unknown ones stay Greek).
  var ERR_EN = {
    "Μη έγκυρος κωδικός. Ελέγξτε μήκος και ψηφίο ελέγχου.": "Not a valid code. Check the length and the check digit.",
    "Το ISBN-13 πρέπει να ξεκινά με 978 ή 979.": "An ISBN-13 must start with 978 or 979.",
    "Μη έγκυρο ISBN-10. Ελέγξτε το ψηφίο ελέγχου.": "Not a valid ISBN-10. Check the check digit."
  };

  var EL = {};
  var lang = "el";
  var lib = null;
  var lastState = null;

  function t(key, vars) {
    var s = MSG[lang][key];
    for (var k in vars) s = s.split("{" + k + "}").join(vars[k]);
    return s;
  }
  function num(n, digits) {
    var s = n.toFixed(digits);
    return lang === "el" ? s.replace(".", ",") : s;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]; });
  }

  /* ---------- Language ---------- */
  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (!(key in EL)) EL[key] = el.innerHTML;
      el.innerHTML = lang === "en" && EN[key] ? EN[key] : EL[key];
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":"), attr = p[0], key = p[1], store = "@" + key;
        if (!(store in EL)) EL[store] = el.getAttribute(attr);
        el.setAttribute(attr, lang === "en" && EN[key] ? EN[key] : EL[store]);
      });
    });
    if (!("doc.title" in EL)) {
      EL["doc.title"] = document.title;
      EL["doc.desc"] = document.querySelector('meta[name="description"]').content;
    }
    document.title = lang === "en" ? EN["doc.title"] : EL["doc.title"];
    document.querySelector('meta[name="description"]').content = lang === "en" ? EN["doc.desc"] : EL["doc.desc"];
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    try { localStorage.setItem("lang", lang); } catch (e) {}
    fillDynamic();
  }

  /* ---------- Values read from the downloaded script and files ---------- */
  var version = null, zipSize = null;

  function fillDynamic() {
    if (version) document.querySelectorAll("[data-version]").forEach(function (el) { el.textContent = version; });
    if (zipSize) document.querySelectorAll("[data-zip-size]").forEach(function (el) { el.textContent = " · " + zipSize(); });
    if (lib) {
      var S = lib.SPEC, D = S.dimensions, N = S.structure.TOTAL_MODULES, o = lib.DEFAULT_OPTIONS;
      var x = o.widthMM / N;
      var scale = x / D.NOMINAL_X_MM;
      var nominal = N * D.NOMINAL_X_MM;
      document.querySelector("[data-caption]").textContent = t("caption", { w: num(o.widthMM, 0), x: num(x, 3), h: o.barHeightPct });
      setT("width", t("width", { w: num(o.widthMM, 0), x: num(x, 3) }));
      setT("total", t("total", { t: num((D.QUIET_LEFT_X + N + D.QUIET_RIGHT_X + 2 * PAD_X) * x, 1) }));
      setT("height", t("height", { h: num(D.NOMINAL_BAR_HEIGHT_MM * scale * o.barHeightPct / 100, 1), g: num(D.GUARD_EXTENSION_X * x, 1) }));
      setT("range", t("range", { a: D.MIN_MAGNIFICATION_PCT, b: D.MAX_MAGNIFICATION_PCT }) + " (" + num(nominal * D.MIN_MAGNIFICATION_PCT / 100, 2) + "–" + num(nominal * D.MAX_MAGNIFICATION_PCT / 100, 2) + " mm)");
    }
    if (lastState) showStatus(lastState);
  }
  function setT(key, text) { document.querySelector('[data-t="' + key + '"]').textContent = text; }

  /* ---------- Live proof ---------- */
  var svg = document.getElementById("barcode");
  var input = document.getElementById("code");
  var status = document.getElementById("status");
  var field = input.parentNode;
  var chips = document.querySelectorAll("[data-sample]");

  function renderBarcode(code, display, type, redraw) {
    var S = lib.SPEC, D = S.dimensions, N = S.structure.TOTAL_MODULES;
    var qL = D.QUIET_LEFT_X, qR = D.QUIET_RIGHT_X;
    var x0 = PAD_X + qL;                       // first bar, in modules (X)
    var W = PAD_X + qL + N + qR + PAD_X;       // background width
    var barH = D.NOMINAL_BAR_HEIGHT_MM / D.NOMINAL_X_MM * lib.DEFAULT_OPTIONS.barHeightPct / 100;
    var top = 10, bottom = top + barH, guardBottom = bottom + D.GUARD_EXTENSION_X;
    var H = guardBottom + 5.6;
    var pattern = lib.buildEAN13Pattern(code, S.encoding);

    var bars = "";
    for (var i = 0; i < pattern.length;) {
      if (pattern.charAt(i) !== "1") { i++; continue; }
      var j = i;
      while (pattern.charAt(j) === "1") j++;
      var guard = i < 3 || (i >= 45 && i < 50) || i >= 92;
      bars += '<rect x="' + (x0 + i) + '" y="' + top + '" width="' + (j - i) + '" height="' + ((guard ? guardBottom : bottom) - top) + '"/>';
      i = j;
    }

    var base = bottom + 1.2 + 6.4 * 0.74;     // digits just under the normal bars (font-size 6.4 in CSS)
    var hri = lib.getHRISegments(code, S.hriLayout).map(function (s) {
      var cx = x0 + (s.startModule + s.endModule) / 2;
      var fit = s.text.length > 1 ? ' textLength="' + ((s.endModule - s.startModule) * 0.9) + '" lengthAdjust="spacing"' : "";
      return '<text x="' + cx + '" y="' + base + '" text-anchor="middle"' + fit + '>' + esc(s.text) + '</text>';
    }).join("");

    var cxMain = PAD_X + (qL + N + qR) / 2;
    var dimY = H + 4.5, labY = H + 9.2, tk = 1.4;
    function dim(a, b, label) {
      return '<line x1="' + a + '" y1="' + dimY + '" x2="' + b + '" y2="' + dimY + '"/>' +
        '<line x1="' + a + '" y1="' + (dimY - tk) + '" x2="' + a + '" y2="' + (dimY + tk) + '"/>' +
        '<line x1="' + b + '" y1="' + (dimY - tk) + '" x2="' + b + '" y2="' + (dimY + tk) + '"/>' +
        '<text x="' + ((a + b) / 2) + '" y="' + labY + '" text-anchor="middle">' + label + '</text>';
    }
    function corner(x, y, sx, sy) {
      return '<path class="crop-k" d="M' + (x + sx * 2) + ' ' + y + 'h' + (sx * 5) + 'M' + x + ' ' + (y + sy * 2) + 'v' + (sy * 5) + '"/>';
    }
    var marks = dim(PAD_X, x0, qL + "X") + dim(x0, x0 + N, N + "X = " + num(lib.DEFAULT_OPTIONS.widthMM, 0) + " mm") + dim(x0 + N, x0 + N + qR, qR + "X") +
      corner(0, 0, -1, -1) + corner(W, 0, 1, -1) + corner(0, H, -1, 1) + corner(W, H, 1, 1);

    svg.setAttribute("viewBox", "-9 -9 " + (W + 18) + " " + (H + 22));
    svg.innerHTML =
      '<rect class="bg" x="0" y="0" width="' + W + '" height="' + H + '"/>' +
      '<g class="bars">' + bars + '</g>' +
      '<text class="isbn" x="' + cxMain + '" y="7.4" text-anchor="middle">' + esc(type + " " + display) + '</text>' +
      '<g class="hri">' + hri + '</g>' +
      '<g class="marks">' + marks + '</g>';
    // Stagger index for the rise animation, set through CSSOM: the CSP blocks style attributes.
    svg.querySelectorAll(".bars rect").forEach(function (r, k) { r.style.setProperty("--i", k); });
    // Like the script: the line above the bars never runs past the quiet zones.
    var line = svg.querySelector(".isbn"), max = qL + N + qR;
    if (line.getComputedTextLength && line.getComputedTextLength() > max) {
      line.setAttribute("textLength", max);
      line.setAttribute("lengthAdjust", "spacingAndGlyphs");
    }
    svg.classList.toggle("redraw", !!redraw);
    svg.classList.remove("is-invalid");
  }

  function showStatus(st) {
    lastState = st;
    var before = status.textContent;
    status.className = "status" + (st.kind === "ok" ? " ok" : st.kind === "err" ? " err" : "");
    field.classList.toggle("is-err", st.kind === "err");
    chips.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-sample") === input.value)); });
    if (st.kind === "ok") {
      status.textContent = (st.converted ? t("converted") + st.code + " · " : "") + t("valid", { type: st.type, d: st.code.charAt(12) });
      svg.setAttribute("aria-label", t("aria", { type: st.type, code: st.display }));
    } else if (st.kind === "err") {
      var m = st.msg.replace(/^ΣΦΑΛΜΑ:\s*/, "");
      status.textContent = lang === "en" && ERR_EN[m] ? ERR_EN[m] : m;
    } else {
      status.textContent = t(st.kind);
    }
    // Replay the fade only when the message changes, so typing does not flicker.
    if (status.textContent !== before) { void status.offsetWidth; status.classList.add("tick"); }
  }

  function update(redraw) {
    var raw = input.value;
    if (!raw.replace(/\s/g, "")) { svg.classList.add("is-invalid"); return showStatus({ kind: "prompt" }); }
    var conv = lib.convertISBN10(raw);
    if (conv && conv.error) { svg.classList.add("is-invalid"); return showStatus({ kind: "err", msg: conv.error }); }
    var code = conv ? conv.code : raw.replace(/[\s-]/g, "");
    var type = code.substr(0, 4) === "9790" ? "ISMN" : "ISBN";
    var err = lib.validateCode(type, code);
    if (err) { svg.classList.add("is-invalid"); return showStatus({ kind: "err", msg: err }); }
    var display = conv ? conv.text : lib.displayCode(raw, code);
    renderBarcode(code, display, type, redraw);
    showStatus({ kind: "ok", code: code, type: type, display: display, converted: !!conv });
  }

  var timer;
  input.addEventListener("input", function () {
    clearTimeout(timer);
    timer = setTimeout(function () { update(true); }, 120);
  });
  // Enter on an invalid code shakes the field: the error is already shown, this says "not accepted".
  document.querySelector(".demo").addEventListener("submit", function (e) {
    e.preventDefault();
    clearTimeout(timer);
    if (lib) update(true);
    if (!field.classList.contains("is-err")) return;
    field.classList.remove("shake"); void field.offsetWidth; field.classList.add("shake");
  });
  field.addEventListener("animationend", function () { field.classList.remove("shake"); });
  // Downloads give no page feedback of their own: stamp the link for a moment.
  document.querySelectorAll("a[download]").forEach(function (a) {
    a.addEventListener("click", function () {
      a.classList.add("is-started");
      clearTimeout(a._t);
      a._t = setTimeout(function () { a.classList.remove("is-started"); }, 2400);
    });
  });
  chips.forEach(function (b) {
    b.addEventListener("click", function () {
      input.value = b.getAttribute("data-sample");
      update(true);
    });
  });
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang")); });
  });

  /* ---------- The script's pure functions, the licence and the ZIP size ---------- */
  // barcode-lib.js is generated by build.ps1 from the InDesign script (no eval, so a strict CSP works).
  if (window.ISBNLib) {
    lib = window.ISBNLib;
    version = lib.VERSION;
    fillDynamic();
    update(false);
  } else {
    input.disabled = true;
    chips.forEach(function (b) { b.disabled = true; });
    showStatus({ kind: "offline" });
  }

  fetch(LICENCE_URL).then(function (r) { return r.ok ? r.text() : null; }).then(function (txt) {
    if (txt) document.querySelector("[data-licence]").textContent = txt;
  }).catch(function () {});

  fetch(ZIP_URL, { method: "HEAD" }).then(function (r) {
    var bytes = +r.headers.get("content-length");
    if (!r.ok || !bytes) return;
    zipSize = function () { return bytes >= 1048576 ? num(bytes / 1048576, 1) + " MB" : Math.round(bytes / 1024) + " KB"; };
    fillDynamic();
  }).catch(function () {});

  /* ---------- Scroll reveals ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll("[data-reveal]").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll("[data-reveal]").forEach(function (el) { el.classList.add("in"); });
  }

  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  applyLang(saved === "en" ? "en" : "el");
})();
