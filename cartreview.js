const cartItemsContainer = document.getElementById("cartItems");
const totalPriceElement = document.getElementById("totalPrice");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
    totalPriceElement.textContent = "0";
    return;
  }

  let totalPrice = 0;

  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    totalPrice += itemTotal;

    cartItemsContainer.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">

        <div class="item-info">
          <h3>${item.name}</h3>
          <p>Price: ${item.price.toLocaleString()} $</p>

          <p>
            Quantity:
            <button class="qty-btn" onclick="decreaseQty('${item.id}')">-</button>
            ${item.quantity}
            <button class="qty-btn" onclick="increaseQty('${item.id}')">+</button>
          </p>

          <p>Subtotal: ${itemTotal.toLocaleString()} $</p>
        </div>

        <button class="remove-btn" onclick="removeItem('${item.id}')">
          Remove
        </button>
      </div>
    `;
  });

  totalPriceElement.textContent = totalPrice.toLocaleString();
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function increaseQty(id) {
  const item = cart.find(product => product.id === id);
  item.quantity++;
  saveCart();
  renderCart();
}

function decreaseQty(id) {
  const item = cart.find(product => product.id === id);

  if (item.quantity > 1) {
    item.quantity--;
  } else {
    removeItem(id);
    return;
  }

  saveCart();
  renderCart();
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCart();
}

function clearCart() {
  cart = [];
  localStorage.removeItem("cart");
  renderCart();
}

renderCart();