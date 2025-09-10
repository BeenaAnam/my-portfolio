// Navbar toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Contact form (demo)
document.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you! Your message has been sent.");
});

// Animate skills when visible
const skills = document.querySelectorAll(".progress-bar");

function showSkills() {
  skills.forEach((skill) => {
    const skillTop = skill.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (skillTop < windowHeight - 50) {
      skill.style.width = skill.getAttribute("data-width");
    }
  });
}

window.addEventListener("scroll", showSkills);
window.addEventListener("load", showSkills);
