// Mobile menu
const navBtn = document.getElementById("navBtn");
const mobileLinks = document.getElementById("mobileLinks");

if (navBtn && mobileLinks) {
  navBtn.addEventListener("click", () => {
    mobileLinks.classList.toggle("show");
  });
}

// Simple form feedback (no backend yet)
const forms = document.querySelectorAll("#contactForm");
forms.forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const note = form.querySelector("#formNote");
    if (note) {
      note.textContent = "✅ تم استلام رسالتك (تجربة). لاحقاً سنربطها بالإيميل أو Firebase.";
    }
    form.reset();
  });
});
