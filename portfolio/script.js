const menuBtn = document.querySelector(".menu");
const aside = document.querySelector("aside");
menuBtn.addEventListener("click", () => {
  aside.classList.toggle("open");
  menuBtn.classList.toggle("open");
});
aside.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    aside.classList.remove("open");
    menuBtn.classList.remove("open");
  }),
);
