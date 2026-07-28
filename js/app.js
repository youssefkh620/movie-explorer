const menuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

menuBtn.addEventListener("click", function () {
  mobileMenu.classList.toggle("hidden");
});

const nav = document.getElementById("nav");

window.addEventListener("scroll", function () {
  if (window.scrollY > 10) {
    nav.classList.add("bg-black");
  } else {
    nav.classList.remove("bg-black");
  }
});
