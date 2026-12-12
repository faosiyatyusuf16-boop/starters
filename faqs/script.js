const question = document.querySelectorAll(".details");

question.forEach((show) => {
  show.addEventListener("click", () => {
    show.classList.toggle("show");
  });
});
