/*==========================================================
 MYPRESENTO
 Templates Page
 Part 1
==========================================================*/

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  initTemplateFilter();
  revealCards();
});

/*==========================================================
 TEMPLATE FILTER
==========================================================*/

function initTemplateFilter() {
  const filterButtons = document.querySelectorAll(".template-filter button");
  const templateItems = document.querySelectorAll(".template-item");

  if (!filterButtons.length || !templateItems.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      /* Active Button */

      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const filter = button.dataset.filter;

      templateItems.forEach((item) => {
        const category = item.dataset.category;

        if (filter === "all" || category === filter) {
          showCard(item);
        } else {
          hideCard(item);
        }
      });
    });
  });
}

/*==========================================================
 SHOW CARD
==========================================================*/

function showCard(card) {
  card.style.display = "block";

  requestAnimationFrame(() => {
    card.classList.remove("hide");

    card.classList.add("show");
  });
}

/*==========================================================
 HIDE CARD
==========================================================*/

function hideCard(card) {
  card.classList.remove("show");

  card.classList.add("hide");

  setTimeout(() => {
    card.style.display = "none";
  }, 300);
}

/*==========================================================
 INITIAL CARD REVEAL
==========================================================*/

function revealCards() {
  const cards = document.querySelectorAll(".template-card");

  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add("reveal");
    }, index * 80);
  });
}

/*==========================================================
 HELPER
==========================================================*/

function $(selector) {
  return document.querySelector(selector);
}

function $$(selector) {
  return document.querySelectorAll(selector);
}
/*==========================================================
 MYPRESENTO
 Templates Page
 Part 2
==========================================================*/

document.addEventListener("DOMContentLoaded", () => {
  initScrollReveal();

  if (window.innerWidth > 991) {
    initCardTilt();
  }
});

/*==========================================================
SCROLL REVEAL
==========================================================*/

function initScrollReveal() {
  const cards = document.querySelectorAll(".template-card");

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

  cards.forEach((card) => observer.observe(card));
}

/*==========================================================
3D CARD HOVER
==========================================================*/

function initCardTilt() {
  const cards = document.querySelectorAll(".template-card");

  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();

      const x = e.clientX - rect.left;

      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;

      const centerY = rect.height / 2;

      const rotateX = (centerY - y) / 18;

      const rotateY = (x - centerX) / 18;

      requestAnimationFrame(() => {
        card.style.transform = `perspective(1000px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-10px)`;
      });
    });

    card.addEventListener("mouseleave", () => {
      requestAnimationFrame(() => {
        card.style.transform =
          "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";
      });
    });
  });
}

/*==========================================================
IMAGE PARALLAX
==========================================================*/

document.querySelectorAll(".template-card").forEach((card) => {
  const image = card.querySelector(".browser img");

  if (!image) return;

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();

    const moveX = ((e.clientX - rect.left) / rect.width - 0.5) * 12;

    const moveY = ((e.clientY - rect.top) / rect.height - 0.5) * 12;

    requestAnimationFrame(() => {
      image.style.transform = `scale(1.05) translate(${moveX}px, ${moveY}px)`;
    });
  });

  card.addEventListener("mouseleave", () => {
    requestAnimationFrame(() => {
      image.style.transform = "scale(1) translate(0,0)";
    });
  });
});

/*==========================================================
LIGHT GLOW FOLLOW
==========================================================*/

document.querySelectorAll(".template-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;

    const y = e.clientY - rect.top;

    card.style.setProperty("--mouse-x", `${x}px`);

    card.style.setProperty("--mouse-y", `${y}px`);
  });
});

/*==========================================================
PERFORMANCE
==========================================================*/

window.addEventListener(
  "resize",
  debounce(() => {
    if (window.innerWidth <= 991) {
      document.querySelectorAll(".template-card").forEach((card) => {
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
/*==========================================================
 MYPRESENTO
 Templates Page
 Part 3
==========================================================*/

document.addEventListener("DOMContentLoaded", () => {
  initPreviewButtons();
  initChooseButtons();
  initSmoothScroll();
  initBackToTop();
});

/*==========================================================
LIVE PREVIEW
==========================================================*/

function initPreviewButtons() {
  document.querySelectorAll(".preview-template").forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();

      const url = this.getAttribute("href");

      if (!url || url === "#") return;

      window.open(url, "_blank");
    });
  });
}

/*==========================================================
USE TEMPLATE
==========================================================*/

function initChooseButtons() {
  document.querySelectorAll(".choose-template").forEach((button) => {
    button.addEventListener("click", function () {
      const template = this.dataset.template;

      if (!template) return;

      window.location.href = `signup.html?template=${encodeURIComponent(template)}`;
    });
  });
}

/*==========================================================
SMOOTH SCROLL
==========================================================*/

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");

      if (targetId === "#") return;

      const target = document.querySelector(targetId);

      if (!target) return;

      e.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",

        block: "start",
      });
    });
  });
}

/*==========================================================
BACK TO TOP
==========================================================*/

function initBackToTop() {
  let button = document.getElementById("backToTop");

  if (!button) {
    button = document.createElement("button");

    button.id = "backToTop";

    button.innerHTML = "↑";

    button.setAttribute("aria-label", "Back to Top");

    Object.assign(button.style, {
      position: "fixed",

      right: "25px",

      bottom: "25px",

      width: "48px",

      height: "48px",

      border: "none",

      borderRadius: "50%",

      background: "#2563eb",

      color: "#fff",

      fontSize: "20px",

      cursor: "pointer",

      boxShadow: "0 10px 25px rgba(0,0,0,.18)",

      opacity: "0",

      visibility: "hidden",

      transition: "all .3s",

      zIndex: "999",
    });

    document.body.appendChild(button);
  }

  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
      button.style.opacity = "1";
      button.style.visibility = "visible";
    } else {
      button.style.opacity = "0";
      button.style.visibility = "hidden";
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
PAGE LOADER
==========================================================*/

window.addEventListener("load", () => {
  document.body.classList.add("page-loaded");
});

/*==========================================================
UTILITY
==========================================================*/

function ready(callback) {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", callback);
  } else {
    callback();
  }
}

/*==========================================================
INITIALIZE EVERYTHING
==========================================================*/

ready(() => {
  console.log(
    "%cMyPresento Templates Loaded",
    "color:#2563eb;font-size:16px;font-weight:bold",
  );
});
