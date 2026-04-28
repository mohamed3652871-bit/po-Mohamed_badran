const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const navToggle = document.querySelector(".nav-toggle");
const navLinksContainer = document.querySelector(".nav-links");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section, footer");

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light") {
  body.classList.add("light-theme");
}
themeToggle.textContent = body.classList.contains("light-theme") ? "☀️" : "🌙";

themeToggle.addEventListener("click", () => {
  body.classList.toggle("light-theme");
  const isLight = body.classList.contains("light-theme");
  localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
  themeToggle.textContent = isLight ? "☀️" : "🌙";
});

if (navToggle) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navLinksContainer.classList.toggle("open");
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinksContainer.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

const typedText = document.getElementById("typedText");
const phrases = [
  "I build scalable mobile apps",
  "Clean Architecture Enthusiast",
  "Flutter & Dart Specialist",
];
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function runTyping() {
  const current = phrases[phraseIndex];
  typedText.textContent = current.slice(0, charIndex);
  if (!deleting) {
    if (charIndex < current.length) {
      charIndex += 1;
      setTimeout(runTyping, 70);
    } else {
      deleting = true;
      setTimeout(runTyping, 1200);
    }
  } else if (charIndex > 0) {
    charIndex -= 1;
    setTimeout(runTyping, 35);
  } else {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(runTyping, 250);
  }
}
runTyping();

const reveals = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 }
);

reveals.forEach((el) => revealObserver.observe(el));

const spyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  },
  { threshold: 0.55 }
);

sections.forEach((section) => spyObserver.observe(section));

const rippleButtons = document.querySelectorAll(".ripple");
rippleButtons.forEach((btn) => {
  btn.addEventListener("click", (event) => {
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.className = "ripple-effect";
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 550);
  });
});

const parallaxItems = document.querySelectorAll("[data-parallax]");
window.addEventListener("mousemove", (event) => {
  const x = (event.clientX / window.innerWidth - 0.5) * 2;
  const y = (event.clientY / window.innerHeight - 0.5) * 2;
  parallaxItems.forEach((item) => {
    const speed = Number(item.dataset.parallax) || 0.02;
    item.style.transform = `translate3d(${x * 10 * speed}px, ${y * 10 * speed}px, 0)`;
  });
});

const tiltCards = document.querySelectorAll(".tilt-card");
tiltCards.forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const posX = event.clientX - rect.left;
    const posY = event.clientY - rect.top;
    const rotateY = ((posX / rect.width) - 0.5) * 8;
    const rotateX = -((posY / rect.height) - 0.5) * 8;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";
  });
});
