// Ebin S portfolio — simple vanilla JavaScript interactions.
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("themeToggle");
  const backToTop = document.getElementById("backToTop");
  const sections = document.querySelectorAll("main section[id]");
  const typingText = document.getElementById("typingText");

  // Mobile navigation menu.
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  // Close the mobile menu after selecting a section.
  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Light/dark theme toggle. The choice is saved in this browser.
  const savedTheme = localStorage.getItem("ebin-portfolio-theme");
  if (savedTheme === "dark") document.body.classList.add("dark-theme");
  themeToggle.textContent = document.body.classList.contains("dark-theme") ? "☾" : "☼";

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    const isDark = document.body.classList.contains("dark-theme");
    themeToggle.textContent = isDark ? "☾" : "☼";
    localStorage.setItem("ebin-portfolio-theme", isDark ? "dark" : "light");
  });

  // Typing effect for the short hero tagline.
  const phrases = ["Future builder.", "Curious learner.", "Problem solver."];
  let phraseIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  function typePhrase() {
    const currentPhrase = phrases[phraseIndex];
    typingText.textContent = currentPhrase.substring(0, characterIndex);
    if (!deleting && characterIndex < currentPhrase.length) {
      characterIndex++;
      setTimeout(typePhrase, 95);
    } else if (deleting && characterIndex > 0) {
      characterIndex--;
      setTimeout(typePhrase, 45);
    } else {
      deleting = !deleting;
      if (!deleting) phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(typePhrase, deleting ? 1200 : 300);
    }
  }
  typePhrase();

  // Reveal content as it enters the viewport.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  // Highlight the navigation item for the section currently in view.
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navItems.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));

  // Back-to-top button appears after scrolling.
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Certificate preview modal (placeholder content, not a real certificate).
  const modal = document.getElementById("certificateModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalOrg = document.getElementById("modalOrg");
  const modalDate = document.getElementById("modalDate");
  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  };

  document.querySelectorAll(".certificate-preview").forEach((button) => {
    button.addEventListener("click", () => {
      modalTitle.textContent = button.dataset.title;
      modalOrg.textContent = `Organisation: ${button.dataset.org}`;
      modalDate.textContent = `Date: ${button.dataset.date}`;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });
  document.getElementById("modalClose").addEventListener("click", closeModal);
  modal.querySelector("[data-close-modal]").addEventListener("click", closeModal);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  // Demo project links are intentionally disabled until real URLs are added.
  document.querySelectorAll(".placeholder-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      alert("Add your real GitHub repository or live demo URL in index.html first.");
    });
  });

  // Contact form validation only. No backend is connected, so nothing is sent.
  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !subject || !message) {
      formMessage.textContent = "Please complete all four fields before continuing.";
      formMessage.className = "form-message error";
    } else if (!emailPattern.test(email)) {
      formMessage.textContent = "Please enter a valid email address.";
      formMessage.className = "form-message error";
    } else {
      formMessage.textContent = "Your details look good! This demo has no server, so the message has not been sent.";
      formMessage.className = "form-message success";
    }
  });

  // Keep the footer year current.
  document.getElementById("year").textContent = new Date().getFullYear();
});
