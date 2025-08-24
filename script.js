const menuBtn = document.querySelector(".menu-icon");
const menuSideBar = document.querySelector(".sidebar");

menuBtn.addEventListener("click", function () {
  menuSideBar.style.display = "flex";
});

const closeBtn = document.querySelector(".close-icon");
closeBtn.addEventListener("click", function () {
  menuSideBar.style.display = "none";
});
