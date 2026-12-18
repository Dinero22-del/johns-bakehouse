// Feature 1: Saved theme preference using localStorage
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("preferredTheme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-theme");
  if (themeToggle) {
    themeToggle.textContent = "Light Mode";
    themeToggle.setAttribute("aria-pressed", "true");
  }
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-theme");
    localStorage.setItem("preferredTheme", isDark ? "dark" : "light");
    themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
    themeToggle.setAttribute("aria-pressed", String(isDark));
  });
}

// Feature 2: Menu category filter
const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.category;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    cards.forEach((card) => {
      const matches =
        selectedCategory === "all" || card.dataset.category === selectedCategory;
      card.classList.toggle("hidden", !matches);
    });
  });
});

// Friendly confirmation message on form submission
const inquiryForm = document.getElementById("inquiry-form");
const formStatus = document.getElementById("form-status");

if (inquiryForm && formStatus) {
  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameInput = document.getElementById("full-name");
    const name = nameInput ? nameInput.value.trim() : "there";
    formStatus.textContent = Thanks, ${name}! Your request has been noted locally for this demo.;
    inquiryForm.reset();
  });
}