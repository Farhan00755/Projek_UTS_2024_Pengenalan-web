let prevScroll = window.pageYOffset;
const navbar = document.getElementById("navbar");
const mobileMenu = document.getElementById("mobile-menu"); // pastikan id sesuai

window.onscroll = function () {
  let currentScroll = window.pageYOffset;
  if (prevScroll > currentScroll) {
    navbar.style.top = "0";
  } else {
    navbar.style.top = "-80px";
  }
  prevScroll = currentScroll;

  // Tutup hamburger menu saat scroll
  if (!mobileMenu.classList.contains("hidden")) {
    mobileMenu.classList.add("hidden");
  }
};

document.addEventListener("mousemove", function(e) {
  if (e.clientY < 50) {
    navbar.style.top = "0";
  } 
});

document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.getElementById("hamburger");

  hamburger.addEventListener("click", function () {
    mobileMenu.classList.toggle("hidden");
  });
});