document.addEventListener('DOMContentLoaded', () => {
  let currentCartCount = 0;
  const cartCountEl = document.getElementById('cartCount');
  const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
  const searchInput = document.getElementById('searchInput');
  const productCards = document.querySelectorAll('.product-card');

  // Add to Cart Interactive Logic
  addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      currentCartCount++;
      cartCountEl.textContent = currentCartCount;

      // Basic UI visual confirmation interaction
      const originalText = button.textContent;
      button.textContent = 'Added! ✓';
      button.style.backgroundColor = '#2b8a3e';
      button.disabled = true;

      setTimeout(() => {
        button.textContent = originalText;
        button.style.backgroundColor = '#007bff';
        button.disabled = false;
      }, 1000);
    });
  });

  // Client-side Product Filter Logic (Search Bar)
  searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase().trim();

    productCards.forEach(card => {
      const productName = card.querySelector('h3').textContent.toLowerCase();
      if (productName.includes(searchTerm)) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const cartCountEl = document.getElementById("cartCount");
  const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");

  addToCartButtons.forEach(button => {
    button.addEventListener("click", () => {
      // Create a product object from the button's data attributes
      const product = {
        id: button.dataset.id,
        name: button.dataset.name,
        price: Number(button.dataset.price),
        image: button.dataset.image,
        quantity: 1
      };

      // Load the current cart from localStorage, or initialize as empty
      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      // Check if this product already exists in the cart
      const existingProduct = cart.find(item => item.id === product.id);

      if (existingProduct) {
        // If product exists, increase the quantity
        existingProduct.quantity += 1;
      } else {
        // If product doesn't exist, add it to the cart
        cart.push(product);
      }

      // Save the updated cart back to localStorage
      localStorage.setItem("cart", JSON.stringify(cart));

      // Update the cart count displayed in the header
      if (cartCountEl) {
        cartCountEl.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
      }

      // Provide visual feedback on the button
      const originalText = button.textContent;
      button.textContent = 'Added! ✓';
      button.style.backgroundColor = '#2b8a3e';
      button.disabled = true;

      // Restore button after 1 second
      setTimeout(() => {
        button.textContent = originalText;
        button.style.backgroundColor = '#007bff';
        button.disabled = false;
      }, 1000);
    });
  });
});