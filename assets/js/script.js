/*=========================================
        MyPresento JavaScript
=========================================*/

document.addEventListener("DOMContentLoaded", function () {
  /*==============================
        Sticky Header
    ==============================*/

  const header = document.querySelector(".header-area");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 60) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  /*==============================
        Smooth Scroll
    ==============================*/

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const target = document.querySelector(this.getAttribute("href"));

      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
        });
      }
    });
  });
  /*=========================================
            HERO
=========================================*/

  /*==========================================
        HERO INTERACTIONS
==========================================*/

  document.addEventListener("DOMContentLoaded", function () {
    const preview = document.querySelector(".browser-window");
    const hero = document.querySelector(".hero");
    const cards = document.querySelectorAll(".floating-card");

    /*==========================================
            3D TILT EFFECT
    ==========================================*/

    if (preview && window.innerWidth > 991) {
      hero.addEventListener("mousemove", (e) => {
        const rect = preview.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = (x / rect.width - 0.5) * 10;
        const rotateX = (y / rect.height - 0.5) * -10;

        preview.style.transform = `perspective(1200px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-8px)`;
      });

      hero.addEventListener("mouseleave", () => {
        preview.style.transform =
          "perspective(1200px) rotateX(0deg) rotateY(0deg)";
      });
    }

    /*==========================================
            FLOATING CARDS
    ==========================================*/

    cards.forEach((card, index) => {
      let offset = index * 1.5;

      function animate() {
        offset += 0.02;

        const y = Math.sin(offset) * 10;

        card.style.transform = `translateY(${y}px)`;

        requestAnimationFrame(animate);
      }

      animate();
    });

    /*==========================================
            PARALLAX SCROLL
    ==========================================*/

    window.addEventListener("scroll", () => {
      const scroll = window.scrollY;

      if (preview) {
        preview.style.transform += ` translateY(${scroll * 0.04}px)`;
      }
    });

    /*==========================================
            HERO FADE UP
    ==========================================*/

    const heroContent = document.querySelector(".hero-content");
    const heroPreview = document.querySelector(".hero-preview");
    const stats = document.querySelector(".hero-stats");

    [heroContent, heroPreview, stats].forEach((el, i) => {
      if (!el) return;

      el.style.opacity = "0";
      el.style.transform = "translateY(40px)";
      el.style.transition = "all .8s cubic-bezier(.22,1,.36,1)";

      setTimeout(
        () => {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
        },
        250 + i * 250,
      );
    });

    /*==========================================
            COUNT UP STATS
    ==========================================*/

    const counters = document.querySelectorAll(".stat-box h3");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const counter = entry.target;

          const text = counter.innerText;

          const number = parseInt(text.replace(/\D/g, ""));

          const suffix = text.replace(/[0-9]/g, "");

          let current = 0;

          const increment = Math.ceil(number / 50);

          const timer = setInterval(() => {
            current += increment;

            if (current >= number) {
              current = number;

              clearInterval(timer);
            }

            counter.innerText = current + suffix;
          }, 25);

          observer.unobserve(counter);
        });
      },
      {
        threshold: 0.6,
      },
    );

    counters.forEach((counter) => observer.observe(counter));
  });

  /*==========================================
        SMOOTH SCROLL
==========================================*/

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));

      if (!target) return;

      e.preventDefault();

      window.scrollTo({
        top: target.offsetTop - 80,

        behavior: "smooth",
      });
    });
  });
  /*==============================
        Reveal Animation
    ==============================*/

  const reveals = document.querySelectorAll(
    ".hero-content,.hero-image,.enquiry-card,.stat-box",
  );

  function revealElements() {
    reveals.forEach((el) => {
      const top = el.getBoundingClientRect().top;

      const windowHeight = window.innerHeight;

      if (top < windowHeight - 100) {
        el.classList.add("show");
      }
    });
  }

  revealElements();

  window.addEventListener("scroll", revealElements);

  /*==============================
        Counter Animation
    ==============================*/

  const counters = document.querySelectorAll(".stat-box h4");

  counters.forEach((counter) => {
    const text = counter.innerText;

    const value = parseInt(text);

    if (isNaN(value)) return;

    let count = 0;

    const speed = value / 50;

    const update = () => {
      count += speed;

      if (count < value) {
        counter.innerText = Math.floor(count);

        requestAnimationFrame(update);
      } else {
        counter.innerText = text;
      }
    };

    update();
  });

  /*==============================
        Mouse Parallax
    ==============================*/

  const hero = document.querySelector(".hero-section");

  hero.addEventListener("mousemove", function (e) {
    const x = (window.innerWidth / 2 - e.pageX) / 50;

    const y = (window.innerHeight / 2 - e.pageY) / 50;

    document.querySelector(".hero-shape-1").style.transform =
      `translate(${x}px, ${y}px)`;

    document.querySelector(".hero-shape-2").style.transform =
      `translate(${-x}px, ${-y}px)`;
  });

  /*==============================
        Button Hover Effect
    ==============================*/

  document.querySelectorAll(".btn-primary-custom").forEach((btn) => {
    btn.addEventListener("mouseenter", function () {
      btn.style.transform = "translateY(-5px) scale(1.03)";
    });

    btn.addEventListener("mouseleave", function () {
      btn.style.transform = "translateY(0px) scale(1)";
    });
  });
});
window.addEventListener("scroll", function () {
  const header = document.querySelector(".header-area");

  header.classList.toggle("scrolled", window.scrollY > 30);
});
/*==========================================
Audience Card Reveal Animation
==========================================*/

const audienceCards = document.querySelectorAll(".audience-card");

const audienceObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },

  {
    threshold: 0.15,
  },
);

audienceCards.forEach((card) => {
  card.classList.add("hidden");

  audienceObserver.observe(card);
});
/*=====================================
WHY SECTION ANIMATION
=====================================*/

const whyItems = document.querySelectorAll(".why-item");

const whyObserver = new IntersectionObserver(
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

whyItems.forEach((item) => {
  item.classList.add("hidden");

  whyObserver.observe(item);
});
/*====================================
FEATURE CARD REVEAL
====================================*/

const featureCards = document.querySelectorAll(".feature-card");

const featureObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },

  {
    threshold: 0.15,
  },
);

featureCards.forEach((card) => {
  card.classList.add("hidden");

  featureObserver.observe(card);
});
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  {
    threshold: 0.2,
  },
);

reveals.forEach((item) => observer.observe(item));
/*=========================================
  TEMPLATE SECTION ANIMATIONS
=========================================*/

document.addEventListener("DOMContentLoaded", () => {
  /*==============================
      Scroll Reveal
    ==============================*/

  const reveals = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");

          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    },
  );

  reveals.forEach((item, index) => {
    item.style.transitionDelay = `${index * 120}ms`;

    revealObserver.observe(item);
  });

  /*==============================
      3D Mouse Tilt
    ==============================*/

  const cards = document.querySelectorAll(".template-card");

  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const rotateY = (x / rect.width - 0.5) * 12;
      const rotateX = (0.5 - y / rect.height) * 12;

      card.style.transform = `perspective(1000px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-10px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform =
        "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";
    });
  });

  /*==============================
      Button Ripple Effect
    ==============================*/

  document.querySelectorAll(".template-overlay .btn").forEach((button) => {
    button.addEventListener("click", function (e) {
      const circle = document.createElement("span");

      const diameter = Math.max(this.clientWidth, this.clientHeight);

      circle.style.width = circle.style.height = `${diameter}px`;

      circle.style.left = `${e.offsetX - diameter / 2}px`;

      circle.style.top = `${e.offsetY - diameter / 2}px`;

      circle.classList.add("ripple");

      const ripple = this.querySelector(".ripple");

      if (ripple) ripple.remove();

      this.appendChild(circle);
    });
  });
});
const formBaseUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSfLc0JCjfIQAdiAcaFsul7fApcgBU_eQd1cWRM0TFFEAwrhtg/viewform?usp=pp_url&entry.972151853=";

document.querySelectorAll(".choose-template").forEach((button) => {
  button.addEventListener("click", function (e) {
    e.preventDefault();

    const template = this.dataset.template;

    window.open(formBaseUrl + encodeURIComponent(template), "_blank");
  });
});
/*=========================================
        MYPRESENTO INTERACTIONS
=========================================*/

document.addEventListener("DOMContentLoaded", function () {
  /*=====================================
        REVEAL ANIMATION
    =====================================*/

  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    {
      threshold: 0.15,
    },
  );

  revealElements.forEach((el) => {
    revealObserver.observe(el);
  });

  /*=====================================
        COUNTER ANIMATION
    =====================================*/

  const counters = document.querySelectorAll(".stat-box h3");

  let counterStarted = false;

  function animateCounters() {
    if (counterStarted) return;

    counterStarted = true;

    counters.forEach((counter) => {
      let value = counter.innerText;

      let number = parseInt(value.replace(/\D/g, ""));

      let suffix = value.replace(/[0-9]/g, "");

      let current = 0;

      let duration = 1200;

      let increment = Math.ceil(number / (duration / 16));

      function updateCounter() {
        current += increment;

        if (current >= number) {
          counter.innerText = number + suffix;

          return;
        }

        counter.innerText = current + suffix;

        requestAnimationFrame(updateCounter);
      }

      updateCounter();
    });
  }

  const founderSection = document.querySelector(".founder-section");

  if (founderSection) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounters();
          }
        });
      },
      {
        threshold: 0.35,
      },
    );

    counterObserver.observe(founderSection);
  }

  /*=====================================
        IMAGE FLOAT EFFECT
    =====================================*/

  const founderImage = document.querySelector(".founder-image img");

  if (founderImage) {
    let angle = 0;

    function floatImage() {
      angle += 0.02;

      founderImage.style.transform = `translateY(${Math.sin(angle) * 6}px)`;

      requestAnimationFrame(floatImage);
    }

    floatImage();
  }

  /*=====================================
        CARD PARALLAX
    =====================================*/

  document.querySelectorAll(".founder-card").forEach((card) => {
    card.addEventListener("mousemove", function (e) {
      const rect = this.getBoundingClientRect();

      const x = e.clientX - rect.left;

      const y = e.clientY - rect.top;

      const rotateX = (y / rect.height - 0.5) * -3;

      const rotateY = (x / rect.width - 0.5) * 3;

      this.style.transform = `perspective(1000px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-6px)`;
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    });
  });

  /*=====================================
        BUTTON RIPPLE EFFECT
    =====================================*/

  document.querySelectorAll(".founder-btn").forEach((button) => {
    button.addEventListener("click", function (e) {
      const circle = document.createElement("span");

      const diameter = Math.max(
        this.clientWidth,

        this.clientHeight,
      );

      const radius = diameter / 2;

      circle.style.width = circle.style.height = diameter + "px";

      circle.style.left =
        e.clientX - this.getBoundingClientRect().left - radius + "px";

      circle.style.top =
        e.clientY - this.getBoundingClientRect().top - radius + "px";

      circle.classList.add("ripple");

      const ripple = this.getElementsByClassName("ripple")[0];

      if (ripple) {
        ripple.remove();
      }

      this.appendChild(circle);
    });
  });
});
/*=========================================
        FOOTER
=========================================*/

// Auto Copyright Year

const footerYear = document.querySelector("#footer-year");

if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}

// Social Icon Hover Animation

document.querySelectorAll(".footer-social a").forEach((icon) => {
  icon.addEventListener("mouseenter", () => {
    icon.style.transform = "translateY(-5px) rotate(8deg)";
  });

  icon.addEventListener("mouseleave", () => {
    icon.style.transform = "translateY(0) rotate(0deg)";
  });
});
