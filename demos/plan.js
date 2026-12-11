(function () {
  "use strict";

  var params = new URLSearchParams(window.location.search);
  var key = String(params.get("plan") || "").toLowerCase();
  var data = window.webnexPlans;
  var demos = window.webnexDemos || {};
  var plan = data && data.byKey(key);
  var demo = demos[key];

  // OnePage has no package demo. A missing or bad key goes back to the list.
  if (!plan || !demo || key === "onepage") {
    window.location.replace("../packages.html#packages");
    return;
  }

  document.title = "Demo — " + plan.name + " | WebNex";
  document.body.dataset.plan = key;

  var style = document.createElement("style");
  style.textContent = demo.css || "";
  document.head.appendChild(style);

  var price = data.money(plan.price);
  var choose = "../edit.html?plan=" + encodeURIComponent(key);
  var meta = plan.name + " \u00B7 " + price + " \u00B7 " + plan.signature;

  document.getElementById("demo-meta").textContent = meta;
  document.getElementById("demo-choose").href = choose;

  var nav = (demo.nav || []).map(function (label) {
    return '<a href="#top">' + label + "</a>";
  }).join("");

  var header =
    '<header class="demo-head">' +
      '<a class="demo-brand" href="#top"><span class="demo-mark">' + demo.mark + "</span>" + demo.brand + "</a>" +
      '<nav class="demo-nav" aria-label="Demo navigation">' + nav + "</nav>" +
    "</header>";

  var footer =
    '<footer class="demo-foot">' +
      "<span>Demo site by WebNex</span>" +
      "<span>" + demo.brand + " is a made-up brand. The text and pictures are examples.</span>" +
      '<a href="' + choose + '">Choose ' + plan.name + " \u00B7 " + price + "</a>" +
    "</footer>";

  var root = document.getElementById("demo-root");
  root.innerHTML = header + demo.body + footer;

  // Forms in the demos are visual only.
  document.addEventListener("submit", function (event) {
    event.preventDefault();
  });

  // Gallery lightbox.
  var lightbox = document.getElementById("lightbox");
  var lbArt = document.getElementById("lb-art");
  var lbCap = document.getElementById("lb-cap");

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.addEventListener("click", function (event) {
    var tile = event.target.closest("[data-lightbox]");
    if (tile) {
      var background = window.getComputedStyle(tile).background;
      lbArt.style.background = background;
      lbCap.textContent = tile.getAttribute("data-label") || "Demo image";
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      return;
    }

    if (event.target.closest("[data-close]") || event.target === lightbox) {
      closeLightbox();
      return;
    }

    var langButton = event.target.closest(".lang-btn");
    if (langButton) {
      var lang = langButton.getAttribute("data-lang");
      document.querySelectorAll(".lang-btn").forEach(function (button) {
        button.classList.toggle("is-on", button === langButton);
      });
      document.querySelectorAll("[data-en]").forEach(function (node) {
        var value = node.getAttribute("data-" + lang);
        if (value !== null) node.innerHTML = value;
      });
      document.documentElement.lang = lang;
    }
  });

  // Motion demo: reveal sections when they enter the viewport.
  var reveal = document.querySelectorAll(".motion-reveal");
  if (reveal.length && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });
    reveal.forEach(function (node) { observer.observe(node); });
  } else {
    reveal.forEach(function (node) { node.classList.add("is-in"); });
  }
})();
