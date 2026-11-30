const form = document.querySelector("#register-form");
form.addEventListener("submit", (e) => {
  e.preventDefault(); // Prevent default submission

  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const password = document.querySelector("#password").value;
  const errorEl = document.querySelector("#error");
  const successEl = document.querySelector("#success");

  errorEl.textContent = "";
  successEl.textContent = "";

  if (!name || !email || !password) {
    errorEl.textContent = "All fields are required.";
    return;
  }
  if (!email.includes("@")) {
    errorEl.textContent = "Please enter a valid email.";
    return;
  }
  if (password.length < 6) {
    errorEl.textContent = "Password must be at least 6 characters.";
    return;
  }

  successEl.textContent = "Registration successful!";
  form.reset();
});
