document.getElementById("year").textContent = new Date().getFullYear();
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));
document.querySelectorAll(".demo-form").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const subject = encodeURIComponent("Talent enquiry — " + data.name);
    const body = encodeURIComponent(
      "Name: " + data.name + "\nEmail: " + data.email +
      "\nRole: " + data.role + "\nWork authorization: " + (data.authorization || "Not specified") +
      "\nMessage: " + (data.message || "Not provided") +
      "\n\nPlease review this enquiry and contact me."
    );
    const status = form.querySelector(".form-status");
    status.textContent = "Your email draft is ready. Add your real email address in the site settings before using this form.";
    // Demo safety: does not transmit or store form data. Replace the placeholder below before launch.
    const destination = "Saikumaryadav124@gmail.com";
    if (destination !== "YOUR.EMAIL@example.com") {
      window.location.href = `mailto:${destination}?subject=${subject}&body=${body}`;
    }
  });
});
