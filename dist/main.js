document.documentElement.classList.add("js");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const reveals = document.querySelectorAll(".reveal");
const sections = document.querySelectorAll(".section");
const storyLine = document.querySelector(".story-line");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("is-visible");
        const section = entry.target.closest(".section");
        if (section) section.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    },
    { threshold: prefersReducedMotion ? 0 : 0.18 }
  );

  reveals.forEach((element) => observer.observe(element));
} else {
  reveals.forEach((element) => element.classList.add("is-visible"));
  sections.forEach((section) => section.classList.add("is-visible"));
}

function updateStoryLine() {
  if (!storyLine || prefersReducedMotion || window.innerWidth <= 780) return;

  const rect = storyLine.getBoundingClientRect();
  const traversed = Math.min(Math.max(window.innerHeight * 0.58 - rect.top, 0), rect.height);
  storyLine.style.setProperty("--line-progress", `${(traversed / rect.height) * 100}%`);
}

let ticking = false;
function requestStoryLineUpdate() {
  if (ticking) return;
  ticking = true;
  window.requestAnimationFrame(() => {
    updateStoryLine();
    ticking = false;
  });
}

window.addEventListener("scroll", requestStoryLineUpdate, { passive: true });
window.addEventListener("resize", requestStoryLineUpdate);
updateStoryLine();
