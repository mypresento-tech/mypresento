"use strict";

document.addEventListener("DOMContentLoaded", () => {
  initPricingToggle();

  initScrollReveal();
});

/*======================================
Pricing Toggle
======================================*/

function initPricingToggle() {
  const toggle = document.getElementById("pricingToggle");

  if (!toggle) return;

  toggle.addEventListener("change", () => {
    document.body.classList.toggle(
      "monthly",

      toggle.checked,
    );
  });
}

/*======================================
Reveal
======================================*/

function initScrollReveal() {
  const cards = document.querySelectorAll(".pricing-card");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    {
      threshold: 0.2,
    },
  );

  cards.forEach((card) => observer.observe(card));
}
