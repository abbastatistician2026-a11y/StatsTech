// ============ StatsTech site script ============
// Change this to the mailbox you create for statstech.in (see README).
const CONTACT_EMAIL = "statstech2023@gmail.com";

document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector(".nav");
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");

  // Sticky nav background on scroll
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );

  // Stagger the hero chart points
  document.querySelectorAll(".chart__pts circle").forEach((c, i) => c.style.setProperty("--i", i));

  // Reveal on scroll
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 80}ms`;
    io.observe(el);
  });

  // Email links
  document.querySelectorAll(".js-email").forEach((a) => {
    a.href = `mailto:${CONTACT_EMAIL}`;
    if (!a.hasAttribute("data-icon")) a.textContent = CONTACT_EMAIL;
  });

  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();

  // Contact form → opens the visitor's email app with the enquiry pre-filled
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    let ok = true;
    ["name", "email"].forEach((n) => {
      const field = form.elements[n];
      const valid = field.value.trim() && field.checkValidity();
      field.classList.toggle("is-invalid", !valid);
      if (!valid) ok = false;
    });
    if (!ok) {
      note.textContent = "Please enter your name and a valid email.";
      note.classList.add("is-error");
      return;
    }
    note.classList.remove("is-error");
    const subject = `StatsTech enquiry — ${data.get("interest")}`;
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `I am a: ${data.get("role")}`,
      `Interested in: ${data.get("interest")}`,
      "",
      data.get("message") || "",
    ].join("\n");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    note.textContent = "Opening your email app… Thank you! We'll be in touch shortly.";
  });
});
