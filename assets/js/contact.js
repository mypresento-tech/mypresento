"use strict";

/*=========================================================
MyPresento - Contact Page
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {
  initScrollReveal();

  initContactForm();

  initHoverEffects();
});

/*=========================================================
SCROLL REVEAL
=========================================================*/

function initScrollReveal() {
  const elements = document.querySelectorAll(
    ".info-card,.contact-form,.feature-card,.accordion-item,.cta-box",
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal");

          requestAnimationFrame(() => {
            entry.target.classList.add("active");
          });

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    },
  );

  elements.forEach((item) => observer.observe(item));
}

/*=========================================================
CONTACT FORM
=========================================================*/

function initContactForm() {
  const form = document.querySelector(".contact-form form");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const inputs = form.querySelectorAll("input, textarea");

    let valid = true;

    inputs.forEach((input) => {
      if (input.value.trim() === "") {
        input.style.borderColor = "#ef4444";

        valid = false;
      } else {
        input.style.borderColor = "#dbe4f1";
      }
    });

    if (valid) {
      const button = form.querySelector("button");

      button.disabled = true;

      button.innerHTML = '<i class="fa-solid fa-check me-2"></i>Message Sent';

      setTimeout(() => {
        form.reset();

        button.disabled = false;

        button.innerHTML =
          'Send Message <i class="fa-solid fa-paper-plane ms-2"></i>';
      }, 2500);
    }
  });
}

/*=========================================================
INPUT EFFECT
=========================================================*/

document.querySelectorAll(".form-control").forEach((input) => {
  input.addEventListener("focus", () => {
    input.parentElement.classList.add("active");
  });

  input.addEventListener("blur", () => {
    input.parentElement.classList.remove("active");
  });
});

/*=========================================================
CARD HOVER
=========================================================*/

function initHoverEffects() {
  const cards = document.querySelectorAll(".info-card,.feature-card");

  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();

      const x = e.clientX - rect.left;

      const y = e.clientY - rect.top;

      const rotateY = (x / rect.width - 0.5) * 6;

      const rotateX = (y / rect.height - 0.5) * -6;

      card.style.transform = `perspective(900px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-6px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

/*=========================================================
ACCORDION ICON ANIMATION
=========================================================*/

document.querySelectorAll(".accordion-button").forEach((button) => {
  button.addEventListener("click", () => {
    setTimeout(() => {
      document.querySelectorAll(".accordion-item").forEach((item) => {
        if (
          item
            .querySelector(".accordion-button")
            .classList.contains("collapsed")
        ) {
          item.classList.remove("active");
        } else {
          item.classList.add("active");
        }
      });
    }, 200);
  });
});

/*=========================================================
WINDOW RESIZE
=========================================================*/

window.addEventListener("resize", () => {
  document.querySelectorAll(".info-card,.feature-card").forEach((card) => {
    card.style.transform = "";
  });
});
