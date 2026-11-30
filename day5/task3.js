const heading = document.querySelector("#heading");
document.querySelector("#change-btn").addEventListener("click", () => {
  heading.textContent = "Heading Changed!";
});

let count = 0;
const countEl = document.querySelector("#count");
// DECISION: I will NOT allow counter below zero.
// Reason: Count of items cannot be negative in real UI.
document.querySelector("#plus").addEventListener("click", () => {
  count++;
  countEl.textContent = count;
});
document.querySelector("#minus").addEventListener("click", () => {
  if (count > 0) count--;
  countEl.textContent = count;
});
document.querySelector("#reset").addEventListener("click", () => {
  count = 0;
  countEl.textContent = count;
});

document.querySelector("#toggle-btn").addEventListener("click", () => {
  document.querySelector("#hide-text").classList.toggle("hidden");
});

document.querySelector("#name-input").addEventListener("input", (e) => {
  document.querySelector("#live-text").textContent = e.target.value;
});
