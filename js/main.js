(() => {
  const config = window.SITE_CONFIG || {};
  const brandName = typeof config.brandName === "string" && config.brandName.trim()
    ? config.brandName.trim()
    : "Rituali";

  document.querySelectorAll("[data-brand]").forEach((element) => {
    element.textContent = brandName;
  });

  const email = typeof config.contactEmail === "string" ? config.contactEmail.trim() : "";
  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    const mailto = `mailto:${email}?subject=${encodeURIComponent("Informazioni sulla collezione")}`;
    document.querySelectorAll(".contact-email, .footer-email").forEach((link) => {
      link.href = mailto;
      link.hidden = false;
    });
    const contactStrip = document.querySelector(".contact-strip");
    if (contactStrip) contactStrip.hidden = false;
  }

  const instagram = typeof config.instagramUrl === "string" ? config.instagramUrl.trim() : "";
  if (instagram && /^https:\/\//i.test(instagram)) {
    document.querySelectorAll(".footer-instagram").forEach((link) => {
      link.href = instagram;
      link.hidden = false;
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Apri il menu" : "Chiudi il menu");
      nav.classList.toggle("is-open", !isOpen);
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Apri il menu");
        nav.classList.remove("is-open");
      });
    });
  }

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
})();
