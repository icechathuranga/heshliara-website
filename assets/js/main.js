/* HESHLIARA (PVT) LTD — site behaviour (vanilla JS, no dependencies) */
(function () {
  "use strict";

  /* ---- email the enquiry form sends to ---- */
  var ENQUIRY_EMAIL = "heshliara@gmail.com";

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---- current year ---- */
  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- sticky header shadow ---- */
  var header = $(".site-header");
  var onScroll = function () {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- mobile nav ---- */
  var toggle = $(".nav-toggle");
  var navList = $("#nav-list");
  if (toggle && navList) {
    var setNav = function (open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      navList.classList.toggle("open", open);
    };
    toggle.addEventListener("click", function () {
      setNav(toggle.getAttribute("aria-expanded") !== "true");
    });
    navList.addEventListener("click", function (e) {
      if (e.target.closest("a")) setNav(false);
    });
  }

  /* ---- lightbox gallery ---- */
  var shots = $$(".shot");
  var lb = $("#lightbox");
  if (lb && shots.length) {
    var lbImg = $(".lb-img", lb);
    var lbCap = $(".lb-caption", lb);
    var items = shots.map(function (b) {
      return { src: b.getAttribute("data-full"), cap: b.getAttribute("data-caption") || "" };
    });
    var idx = 0;
    var lastFocus = null;

    var render = function () {
      var it = items[idx];
      lbImg.setAttribute("src", it.src);
      lbImg.setAttribute("alt", it.cap);
      lbCap.textContent = it.cap;
    };
    var open = function (i) {
      idx = i; render();
      lb.classList.add("open");
      lb.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      lastFocus = document.activeElement;
      $(".lb-close", lb).focus();
    };
    var close = function () {
      lb.classList.remove("open");
      lb.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    };
    var step = function (d) { idx = (idx + d + items.length) % items.length; render(); };

    shots.forEach(function (b, i) {
      b.addEventListener("click", function () { open(i); });
    });
    $(".lb-close", lb).addEventListener("click", close);
    $(".lb-next", lb).addEventListener("click", function () { step(1); });
    $(".lb-prev", lb).addEventListener("click", function () { step(-1); });
    lb.addEventListener("click", function (e) {
      if (e.target === lb) close();
    });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    });
  }

  /* ---- enquiry form -> opens email client via mailto ---- */
  var form = $("#enquiry");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (form.name.value || "").trim();
      var contact = (form.contact.value || "").trim();
      var message = (form.message.value || "").trim();
      if (!name || !contact) {
        (name ? form.contact : form.name).focus();
        return;
      }
      var subject = "Enquiry from " + name + " — SuRamya / HESHLIARA";
      var body =
        "Name: " + name + "\n" +
        "Phone or email: " + contact + "\n\n" +
        (message || "(no message)") + "\n";
      window.location.href =
        "mailto:" + ENQUIRY_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
    });
  }
})();
