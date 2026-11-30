const products = [
  { name: "Laptop", price: 850000 },
  { name: "Mouse", price: 15000 },
  { name: "Keyboard", price: 30000 },
];

const container = document.querySelector("#product-list");
const cartCountEl = document.querySelector("#cart-count");
const cartTotalEl = document.querySelector("#cart-total");
let cart = [];
let total = 0;

function renderProducts() {
  products.forEach((product) => {
    const div = document.createElement("div");
    div.innerHTML = `
      <h3>${product.name}</h3>
      <p>₦${product.price}</p>
      <button>Add to Cart</button>
    `;
    div.querySelector("button").addEventListener("click", () => {
      cart.push(product);
      total += product.price;
      cartCountEl.textContent = cart.length;
      cartTotalEl.textContent = `₦${total}`;
    });
    container.append(div);
  });
}
renderProducts();
