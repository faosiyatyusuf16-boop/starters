const title = document.getElementById("title");

const cards = document.querySelectorAll(".card");

const allParas = document.querySelectorAll("p");

const firstCard = document.querySelector(".card:first-child");

cards.forEach((card) => {
  console.log(card.textContent);
});

cards.forEach((card) => (card.textContent += " - Updated"));

firstCard.classList.add("active");
firstCard.classList.remove("active");
firstCard.classList.toggle("active");
