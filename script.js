/**
 * Adds a small entrance effect to the page sections when they enter the viewport.
 * The page remains fully readable if the browser does not support IntersectionObserver.
 */
function addSectionEntranceEffects() {
  const sections = document.querySelectorAll(".mystery-section");

  if (!("IntersectionObserver" in window)) {
    return;
  }

  const section_observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  sections.forEach((section) => {
    section.classList.add("will-animate");
    section_observer.observe(section);
  });
}

document.addEventListener("DOMContentLoaded", addSectionEntranceEffects);
