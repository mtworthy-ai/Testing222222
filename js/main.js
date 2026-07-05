/* Rooster Marketing homepage — interaction layer.
   All effects are progressive enhancement; the page is fully
   usable with JS disabled. */

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- sticky header state ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile nav ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var mobileNav = document.getElementById("mobileNav");
  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      var open = mobileNav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    mobileNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        mobileNav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  revealEls.forEach(function (el) {
    var delay = el.getAttribute("data-delay");
    if (delay) el.style.setProperty("--reveal-delay", delay + "ms");
  });
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- animated counters ---------- */
  var counters = document.querySelectorAll("[data-count]");
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (prefersReducedMotion) { el.textContent = target; return; }
    var duration = 1400;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(function (el) { el.textContent = el.getAttribute("data-count"); });
  }

  /* ---------- cursor-tracked glow on cards ---------- */
  if (!prefersReducedMotion) {
    document.querySelectorAll(".service-card").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  /* ---------- subtle 3D tilt ---------- */
  if (!prefersReducedMotion && matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".tilt").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var rx = ((e.clientY - r.top) / r.height - 0.5) * -4;
        var ry = ((e.clientX - r.left) / r.width - 0.5) * 4;
        el.style.transform = "perspective(800px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) translateY(-6px)";
      });
      el.addEventListener("pointerleave", function () {
        el.style.transform = "";
      });
    });
  }

  /* ---------- magnetic buttons ---------- */
  if (!prefersReducedMotion && matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".btn--magnetic").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
        var dy = (e.clientY - (r.top + r.height / 2)) * 0.28;
        btn.style.transform = "translate(" + dx + "px, " + dy + "px)";
      });
      btn.addEventListener("pointerleave", function () {
        btn.style.transform = "";
      });
    });
  }

  /* ---------- testimonial rotator ---------- */
  var quotes = [
    {
      text: "Rooster took the time to understand our business before a single pixel moved. The new site and campaigns have transformed our pipeline.",
      author: "Marketing Director — B2B Technology client"
    },
    {
      text: "One team handling brand, web, SEO and paid means nothing gets lost between agencies. The results speak for themselves.",
      author: "Founder — eCommerce client"
    },
    {
      text: "Bespoke really means bespoke. The website was designed around our KPIs and it shows in every metric we track.",
      author: "Head of Growth — FinTech client"
    }
  ];
  var quoteText = document.getElementById("quoteText");
  var quoteAuthor = document.getElementById("quoteAuthor");
  var quoteCard = document.querySelector(".quote__card");
  var dots = document.querySelectorAll(".quote__dots button");
  var quoteIndex = 0;
  var quoteTimer = null;

  function showQuote(i) {
    quoteIndex = i;
    quoteCard.classList.add("is-fading");
    setTimeout(function () {
      quoteText.textContent = quotes[i].text;
      quoteAuthor.textContent = quotes[i].author;
      dots.forEach(function (d, j) { d.classList.toggle("is-active", j === i); });
      quoteCard.classList.remove("is-fading");
    }, prefersReducedMotion ? 0 : 380);
  }
  function startQuoteTimer() {
    if (prefersReducedMotion) return;
    clearInterval(quoteTimer);
    quoteTimer = setInterval(function () {
      showQuote((quoteIndex + 1) % quotes.length);
    }, 6000);
  }
  if (quoteText && dots.length) {
    dots.forEach(function (d, i) {
      d.addEventListener("click", function () {
        showQuote(i);
        startQuoteTimer();
      });
    });
    startQuoteTimer();
  }

  /* ---------- footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
