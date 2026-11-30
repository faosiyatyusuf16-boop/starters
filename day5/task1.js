const heading = document.querySelector("#main-heading");
heading.textContent = "I now understand the DOM!";

const para = document.querySelector("#main-para");
para.textContent = "JavaScript changed me without reloading the page.";

const img = document.querySelector("#my-img");
img.setAttribute("src", "https://picsum.photos/200");

heading.classList.add("highlight");

const firstItem = document.querySelector("ul li");
firstItem.textContent = "Updated Item 1";
