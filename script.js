// 1. Dark / Light Mode Toggle
const themeToggleBtn = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("theme");

function updateThemeButton() {
  const isDark = document.body.classList.contains("dark-mode");
  themeToggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
}

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
}
updateThemeButton();

themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  updateThemeButton();
});

// 2. Contact Form Validation
const contactForm = document.getElementById("contact-form");
const emailInput = document.getElementById("email-input");
const formError = document.getElementById("form-error");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const emailValue = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  formError.classList.remove("error", "success");

  if (!emailValue) {
    formError.textContent = "Please enter your email address.";
    formError.classList.add("error");
    return;
  }

  if (!emailPattern.test(emailValue)) {
    formError.textContent = "Please enter a valid email address (example: name@domain.com).";
    formError.classList.add("error");
    return;
  }

  formError.textContent = "Thank you! Your email is valid and message is ready.";
  formError.classList.add("success");
  contactForm.reset();
});

// 3. Back to Top Button
const backToTopBtn = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    backToTopBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});