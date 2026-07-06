/* ============================================================
   L'Oasi del Benessere · interazioni sito
   ============================================================ */
(function () {
  "use strict";

  const header = document.getElementById("header");
  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");

  /* Header compatto allo scroll */
  const onScroll = () => {
    if (window.scrollY > 40) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Menu mobile */
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      navToggle.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  /* Anno corrente nel footer */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Se viene caricato images/logo.png, sostituisce il logo segnaposto SVG. */
  (function () {
    const test = new Image();
    test.onload = () => {
      document.querySelectorAll('img[src="images/logo.svg"]').forEach((img) => {
        img.src = "images/logo.png";
      });
    };
    test.src = "images/logo.png";
  })();

  /* Caricamento automatico foto: se il file esiste in images/ viene mostrato
     e il segnaposto rimosso. Basta caricare i file con questi nomi. */
  document.querySelectorAll("[data-photo]").forEach((el) => {
    const name = el.getAttribute("data-photo");
    const img = new Image();
    img.onload = () => {
      el.style.backgroundImage = `url("images/${name}.jpg")`;
      const ph = el.querySelector(".photo-placeholder");
      if (ph) ph.remove();
    };
    img.src = `images/${name}.jpg`;
  });

  /* Reveal on scroll */
  const revealTargets = document.querySelectorAll(
    ".about-media, .about-text, .service-card, .gallery-item, .section-head, .contact-info, .contact-map"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            entry.target.style.transitionDelay = (entry.target.classList.contains("service-card") || entry.target.classList.contains("gallery-item"))
              ? `${(i % 6) * 0.08}s`
              : "0s";
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("visible"));
  }
})();
