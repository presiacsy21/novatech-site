const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuButton.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute(
    "aria-label",
    isOpen ? "Fermer le menu" : "Ouvrir le menu"
  );
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Ouvrir le menu");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);
  const name = formData.get("name").trim();
  const email = formData.get("email").trim();
  const subject = formData.get("subject");
  const message = formData.get("message").trim();

  const mailSubject = encodeURIComponent(`[Demande de contact] ${subject}`);
  const mailBody = encodeURIComponent(
    `Bonjour NovaTech,\\n\\n${message}\\n\\nNom : ${name}\\nE-mail : ${email}`
  );

  feedback.textContent =
    "Votre application de messagerie va s’ouvrir avec le message prérempli.";
  window.location.href = `mailto:contact@novatech.example?subject=${mailSubject}&body=${mailBody}`;
});
