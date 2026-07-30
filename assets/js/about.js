"use strict";

/*=========================================================
MyPresento - About Page
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    initScrollReveal();

    initCounters();

    initImageParallax();

    initRoadmapHover();

});


/*=========================================================
SCROLL REVEAL
=========================================================*/

function initScrollReveal() {

    const elements = document.querySelectorAll(

        ".mission-card, .feature-card, .stat-item, .growth-image, .about-image, .roadmap-step, .cta-box"

    );

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("reveal");

                requestAnimationFrame(() => {

                    entry.target.classList.add("active");

                });

                observer.unobserve(entry.target);

            }

        });

    }, {

        threshold: 0.15

    });

    elements.forEach(item => observer.observe(item));

}


/*=========================================================
COUNTER ANIMATION
=========================================================*/

function initCounters() {

    const counters = document.querySelectorAll(".counter");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                animateCounter(entry.target);

                observer.unobserve(entry.target);

            }

        });

    }, {

        threshold: 0.5

    });

    counters.forEach(counter => observer.observe(counter));

}


function animateCounter(counter) {

    const target = parseInt(counter.dataset.count);

    const duration = 1800;

    let start = 0;

    const increment = target / (duration / 16);

    function update() {

        start += increment;

        if (start < target) {

            counter.textContent = Math.floor(start);

            requestAnimationFrame(update);

        } else {

            counter.textContent = target + "+";

        }

    }

    update();

}


/*=========================================================
IMAGE PARALLAX
=========================================================*/

function initImageParallax() {

    const images = document.querySelectorAll(

        ".about-image img, .growth-image img"

    );

    images.forEach(image => {

        image.addEventListener("mousemove", e => {

            const rect = image.getBoundingClientRect();

            const x = e.clientX - rect.left;

            const y = e.clientY - rect.top;

            const rotateY = ((x / rect.width) - 0.5) * 8;

            const rotateX = ((y / rect.height) - 0.5) * -8;

            image.style.transform =

                `perspective(900px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-6px)`;

        });

        image.addEventListener("mouseleave", () => {

            image.style.transform = "";

        });

    });

}


/*=========================================================
ROADMAP EFFECT
=========================================================*/

function initRoadmapHover() {

    const items = document.querySelectorAll(".roadmap-step");

    items.forEach(item => {

        item.addEventListener("mouseenter", () => {

            item.classList.add("active");

        });

        item.addEventListener("mouseleave", () => {

            item.classList.remove("active");

        });

    });

}


/*=========================================================
WINDOW RESIZE
=========================================================*/

window.addEventListener("resize", () => {

    document.querySelectorAll(".about-image img, .growth-image img")

        .forEach(img => {

            img.style.transform = "";

        });

});