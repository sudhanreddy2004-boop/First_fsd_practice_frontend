function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let cartBox = document.getElementById("cart-items");
  let total = 0;

  cartBox.innerHTML = "";

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    cartBox.innerHTML += `
      <div class="product-card">
        <h3>${item.name}</h3>
        <p>Price: ₹${item.price}</p>
        <p>Quantity: ${item.quantity}</p>
        <button onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });

  document.getElementById("total").innerText = "Total: ₹" + total;
}

function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

loadCart();
