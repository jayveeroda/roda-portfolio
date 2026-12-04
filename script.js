document.addEventListener("DOMContentLoaded", () => {
  // Dynamic year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Mobile navigation
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");

  const setNavOpen = isOpen => {
    nav?.classList.toggle("open", isOpen);
    navToggle?.setAttribute("aria-expanded", String(isOpen));
    navToggle?.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  };

  navToggle?.addEventListener("click", () => setNavOpen(!nav.classList.contains("open")));

  document.querySelectorAll(".main-nav a").forEach(link => {
    link.addEventListener("click", () => setNavOpen(false));
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav?.classList.contains("open")) {
      setNavOpen(false);
      navToggle?.focus();
    }
  });

  // Reveal animation on scroll
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  // Active navigation item based on the visible section
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".main-nav a");

  if ("IntersectionObserver" in window && sections.length) {
    const sectionObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            navLinks.forEach(link => link.classList.remove("active"));
            const activeLink = document.querySelector(`.main-nav a[href="#${entry.target.id}"]`);
            activeLink?.classList.add("active");
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach(section => sectionObserver.observe(section));
  }

  // Back to top
  const backToTop = document.querySelector(".back-to-top");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  window.addEventListener("scroll", () => {
    backToTop?.classList.toggle("show", window.scrollY > 500);
  }, { passive: true });

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  // Project filters on the all-projects page
  const filterButtons = document.querySelectorAll(".filter-btn");
  const portfolioProjects = document.querySelectorAll(".portfolio-project");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(item => item.classList.remove("active"));
      button.classList.add("active");

      const filter = button.dataset.filter;
      portfolioProjects.forEach(project => {
        const categories = (project.dataset.category || "").split(" ");
        project.classList.toggle("is-hidden", filter !== "all" && !categories.includes(filter));
      });
    });
  });
});
