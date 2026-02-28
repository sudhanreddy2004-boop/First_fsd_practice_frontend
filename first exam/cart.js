let cart = JSON.parse(localStorage.getItem("cart")) || [];

updateCartCount();

/* Add to Cart */
function addToCart(name, price) {

  let product = cart.find(item => item.name === name);

  if (product) {
    product.quantity += 1;
  } else {
    cart.push({ name: name, price: price, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  showToast(name + " added to cart!");
}

/* Update Cart Count */
function updateCartCount() {
  let count = 0;
  cart.forEach(item => count += item.quantity);
  document.querySelectorAll(".cart").forEach(el => {
    el.innerText = "🛒 " + count;
  });
}

/* Toast Message */
function showToast(message) {
  let toast = document.createElement("div");
  toast.innerText = message;
  toast.style.position = "fixed";
  toast.style.bottom = "20px";
  toast.style.right = "20px";
  toast.style.background = "green";
  toast.style.color = "white";
  toast.style.padding = "10px";
  toast.style.borderRadius = "5px";
  toast.style.zIndex = "1000";

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 2000);
}
let user = localStorage.getItem("user");

if (user) {
  document.querySelectorAll(".logo").forEach(el => {
    el.innerText = "Welcome, " + user;
  });
}

