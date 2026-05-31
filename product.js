document.addEventListener('DOMContentLoaded', () => {
    let cartItemCount = 0;
    const cartCountElement = document.getElementById('cartCount');

    // Modal DOM Elements
    const modal = document.getElementById('productModal');
    const closeModalBtn = document.querySelector('.close-modal');
    const modalImg = document.getElementById('modalImg');
    const modalTitle = document.getElementById('modalTitle');
    const modalPrice = document.getElementById('modalPrice');

    // Tab DOM Elements
    const tabLinks = document.querySelectorAll('.tab-link');
    const tabContents = document.querySelectorAll('.tab-content');

    // 1. Interactive Shopping Cart Increment Logic
    document.body.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart-btn')) {
            e.stopPropagation(); // Avoid triggering open modal if click happens inside a product card
            
            cartItemCount++;
            cartCountElement.textContent = cartItemCount;

            const nativeBtn = e.target;
            const originalTxt = nativeBtn.textContent;
            nativeBtn.textContent = 'Added! ✓';
            nativeBtn.style.backgroundColor = '#2b8a3e';
            nativeBtn.disabled = true;

            setTimeout(() => {
                nativeBtn.textContent = originalTxt;
                nativeBtn.style.backgroundColor = '#007bff';
                nativeBtn.disabled = false;
            }, 900);
        }
    });

    // 2. Open Product Details Pop-Up (Trigger Modal Windows)
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.getAttribute('data-title');
            const price = card.getAttribute('data-price');
            const imgUrl = card.getAttribute('data-img');

            // Inject current active data inside the Modal Layout Elements
            modalTitle.textContent = title;
            modalPrice.textContent = price;
            modalImg.src = imgUrl;

            // Reset tab configurations to active default view upon opening
            switchTab('specs');

            modal.classList.add('open');
        });
    });

    // Close Modal Event Logic
    closeModalBtn.addEventListener('click', () => modal.classList.remove('open'));
    window.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });

    // 3. Tab Navigation Interaction Controls inside Product View
    tabLinks.forEach(link => {
        link.addEventListener('click', () => {
            const chosenTab = link.getAttribute('data-tab');
            switchTab(chosenTab);
        });
    });

    function switchTab(tabId) {
        tabLinks.forEach(btn => {
            if (btn.getAttribute('data-tab') === tabId) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        tabContents.forEach(content => {
            if (content.id === tabId) {
                content.classList.add('active');
            } else {
                content.classList.remove('active');
            }
        });
    }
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