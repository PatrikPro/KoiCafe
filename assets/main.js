/* ZRNO — shared interactions: nav state, mobile menu, scroll reveals, layered parallax */
(function () {
  "use strict";

  // sticky nav state
  var nav = document.getElementById("siteHeader");
  if (nav) {
    var onScrollNav = function () { nav.classList.toggle("scrolled", window.scrollY > 40); };
    addEventListener("scroll", onScrollNav, { passive: true });
    onScrollNav();
  }

  // mobile menu (accessible)
  var burger = document.getElementById("menuToggle");
  var links = document.getElementById("mainNav");
  if (burger && links) {
    burger.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  // reveal on scroll
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.18 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  // layered parallax (only if motion is allowed)
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // pause background videos when user prefers reduced motion
  (function(){
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){
      document.querySelectorAll('video').forEach(function(v){
        try{v.removeAttribute('autoplay');v.pause();}catch(e){}
      });
    }
  })();
  if (reduce) return;

  var hero = document.getElementById("hero");
  var depthEls = [].slice.call(document.querySelectorAll("[data-depth]"));
  var parEls = [].slice.call(document.querySelectorAll("[data-par]"));
  var ticking = false, pointerX = 0, pointerY = 0;

  function frame() {
    var y = window.scrollY, vh = window.innerHeight;
    if (depthEls.length && y < vh) {
      depthEls.forEach(function (el) {
        var d = parseFloat(el.dataset.depth);
        var px = pointerX * d * 40, py = pointerY * d * 40;
        el.style.transform = "translate(calc(-50% + " + px + "px), calc(-50% + " + (y * d + py) + "px))";
      });
    }
    parEls.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) {
        var prog = (vh - r.top) / (vh + r.height);
        el.style.transform = "translateY(" + ((prog - 0.5) * parseFloat(el.dataset.par) * -120) + "px)";
      }
    });
    ticking = false;
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }

  if (depthEls.length || parEls.length) {
    addEventListener("scroll", req, { passive: true });
    addEventListener("resize", req, { passive: true });
    if (hero && matchMedia("(hover: hover)").matches) {
      hero.addEventListener("pointermove", function (e) {
        var r = hero.getBoundingClientRect();
        pointerX = ((e.clientX - r.left) / r.width - 0.5) * 2;
        pointerY = ((e.clientY - r.top) / r.height - 0.5) * 2;
        req();
      });
      hero.addEventListener("pointerleave", function () { pointerX = 0; pointerY = 0; req(); });
    }
    frame();
  }
})();
