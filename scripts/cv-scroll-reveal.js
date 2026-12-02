(function () {
  const sections = document.querySelectorAll(".cv-reveal");
  if (!sections.length || !("IntersectionObserver" in window)) {
    return;
  }

  document.documentElement.classList.add("has-cv-reveal");
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: "-8% 0px -8%",
    threshold: 0.1
  });

  sections.forEach((section) => observer.observe(section));
})();
