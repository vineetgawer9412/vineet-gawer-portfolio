const menuBtn = document.querySelector("#menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
    });
});

window.addEventListener("scroll", () => {
    navbar.classList.remove("active");

    const header = document.querySelector(".header");

    if (window.scrollY > 50) {
        header.style.background = "rgba(17,24,39,0.95)";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.3)";
    } else {
        header.style.background = "rgba(15,23,42,.8)";
        header.style.boxShadow = "none";
    }
});

const text = [
    "Full Stack Developer",
    "Web Developer",
    "Frontend Developer",
    "Java Programmer"
];

let index = 0;
let charIndex = 0;
let deleting = false;

const title = document.querySelector(".home-content h2");

function typingEffect() {

    const current = text[index];

    if (!deleting) {
        title.textContent = current.substring(0, charIndex++);
    } else {
        title.textContent = current.substring(0, charIndex--);
    }

    let speed = deleting ? 60 : 120;

    if (!deleting && charIndex === current.length + 1) {
        deleting = true;
        speed = 1500;
    }

    if (deleting && charIndex === 0) {
        deleting = false;
        index++;

        if (index === text.length) {
            index = 0;
        }
    }

    setTimeout(typingEffect, speed);
}

typingEffect();

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll("section").forEach(section => {
    section.classList.add("hidden");
    observer.observe(section);
});