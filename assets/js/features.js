/* ==========================================================
   MYPRESENTO
   Features JS
   Part 1
========================================================== */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  initScrollReveal();
  initNavbarScroll();
  initSmoothScroll();
});

/*==========================================================
SCROLL REVEAL
==========================================================*/

function initScrollReveal() {
  const elements = document.querySelectorAll(
    ".feature-card, \
         .ai-card, \
         .growth-item, \
         .workflow-step, \
         .why-card, \
         .integration-card",
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal");

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    },
  );

  elements.forEach((el) => observer.observe(el));
}

/*==========================================================
NAVBAR EFFECT
==========================================================*/

function initNavbarScroll() {
  const header = document.querySelector(".header");

  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
      header.classList.add("header-scrolled");
    } else {
      header.classList.remove("header-scrolled");
    }
  });
}

/*==========================================================
SMOOTH SCROLL
==========================================================*/

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));

      if (!target) return;

      e.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",

        block: "start",
      });
    });
  });
}
document.addEventListener("DOMContentLoaded", () => {
  initScrollReveal();
  initNavbarScroll();
  initSmoothScroll();

  initBackToTop();
  initAICards();
  initWorkflowHover();
  initHeroParallax();
});

function initBackToTop() {
  let button = document.getElementById("backToTop");

  if (!button) {
    button = document.createElement("button");

    button.id = "backToTop";

    button.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

    document.body.appendChild(button);
  }

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      button.classList.add("show");
    } else {
      button.classList.remove("show");
    }
  });

  button.addEventListener("click", () => {
    window.scrollTo({
      top: 0,

      behavior: "smooth",
    });
  });
}

/*==========================================================
AI CARD HOVER EFFECT
==========================================================*/

function initAICards() {
  const cards = document.querySelectorAll(".ai-card");

  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();

      const x = e.clientX - rect.left;

      const y = e.clientY - rect.top;

      const rotateX = (rect.height / 2 - y) / 18;

      const rotateY = (x - rect.width / 2) / 18;

      requestAnimationFrame(() => {
        card.style.transform = `
                    perspective(1000px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    translateY(-8px)
                `;
      });
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

/*==========================================================
WORKFLOW HOVER
==========================================================*/

function initWorkflowHover() {
  const steps = document.querySelectorAll(".workflow-step");

  steps.forEach((step) => {
    step.addEventListener("mouseenter", () => {
      step.classList.add("active");
    });

    step.addEventListener("mouseleave", () => {
      step.classList.remove("active");
    });
  });
}

/*==========================================================
FLOATING HERO IMAGE
==========================================================*/

function initHeroParallax() {
  const heroImage = document.querySelector(".hero-image");

  if (!heroImage) return;

  window.addEventListener("mousemove", (e) => {
    const moveX = (e.clientX - window.innerWidth / 2) * 0.01;

    const moveY = (e.clientY - window.innerHeight / 2) * 0.01;

    requestAnimationFrame(() => {
      heroImage.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
  });
}

/*==========================================================
WINDOW RESIZE
==========================================================*/

window.addEventListener(
  "resize",

  debounce(() => {
    if (window.innerWidth < 992) {
      document.querySelectorAll(".ai-card").forEach((card) => {
        card.style.transform = "";
      });
    }
  }, 200),
);

/*==========================================================
DEBOUNCE
==========================================================*/

function debounce(func, delay) {
  let timer;

  return function () {
    clearTimeout(timer);

    timer = setTimeout(() => {
      func.apply(this, arguments);
    }, delay);
  };
}
/* ==========================================================
   MYPRESENTO
   Features JS
   Part 3
==========================================================*/

/*==========================================================
MOUSE GLOW EFFECT
==========================================================*/

function initMouseGlow() {
  const cards = document.querySelectorAll(".feature-card, .ai-card, .why-card");

  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();

      const x = e.clientX - rect.left;

      const y = e.clientY - rect.top;

      card.style.setProperty("--mouse-x", `${x}px`);

      card.style.setProperty("--mouse-y", `${y}px`);
    });
  });
}

/*==========================================================
CTA ANIMATION
==========================================================*/

function initCTAAnimation() {
  const cta = document.querySelector(".cta-box");

  if (!cta) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          cta.classList.add("reveal");

          observer.unobserve(cta);
        }
      });
    },
    {
      threshold: 0.25,
    },
  );

  observer.observe(cta);
}

/*==========================================================
COUNTER
==========================================================*/

function initCounters() {
  const counters = document.querySelectorAll("[data-counter]");

  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const counter = entry.target;

      const target = Number(counter.dataset.counter);

      let current = 0;

      const increment = Math.max(1, Math.ceil(target / 80));

      const timer = setInterval(() => {
        current += increment;

        if (current >= target) {
          current = target;

          clearInterval(timer);
        }

        counter.textContent = current;
      }, 20);

      observer.unobserve(counter);
    });
  });

  counters.forEach((counter) => observer.observe(counter));
}

/*==========================================================
PAGE LOADED
==========================================================*/

window.addEventListener("load", () => {
  document.body.classList.add("page-loaded");
});

/*==========================================================
PERFORMANCE
==========================================================*/

window.addEventListener(
  "scroll",

  throttle(() => {
    document.body.classList.toggle(
      "page-scroll",

      window.scrollY > 10,
    );
  }, 100),
);

/*==========================================================
THROTTLE
==========================================================*/

function throttle(callback, delay) {
  let wait = false;

  return function () {
    if (wait) return;

    callback.apply(this, arguments);

    wait = true;

    setTimeout(() => {
      wait = false;
    }, delay);
  };
}

/*==========================================================
FINAL INITIALIZATION
==========================================================*/

document.addEventListener("DOMContentLoaded", () => {
  initMouseGlow();

  initCTAAnimation();

  initCounters();
});

/*==========================================================
CONSOLE
==========================================================*/

console.log(
  "%cMyPresento Features Loaded",

  "color:#2563eb;font-size:15px;font-weight:bold",
);
document.addEventListener("DOMContentLoaded", () => {
  // Part 1
  initScrollReveal();
  initNavbarScroll();
  initSmoothScroll();

  // Part 2
  initBackToTop();
  initAICards();
  initWorkflowHover();
  initHeroParallax();

  // Part 3
  initMouseGlow();
  initCTAAnimation();
  initCounters();
});
