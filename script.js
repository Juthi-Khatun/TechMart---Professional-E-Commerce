// ১. কার্ট ডেটা ম্যানেজমেন্ট
let cart = [];

// ডায়নামিক কার্ট ড্রয়ার ও ওভারলে তৈরি
const cartDrawerOverlay = document.createElement('div');
cartDrawerOverlay.className = 'cart-drawer-overlay';

const cartDrawer = document.createElement('div');
cartDrawer.className = 'cart-drawer';
cartDrawer.innerHTML = `
    <div class="cart-drawer-header">
        <h3>Your Cart</h3>
        <button class="cart-close-btn">&times;</button>
    </div>
    <div class="cart-items-list"></div>
    <div class="cart-drawer-footer">
        <div class="cart-total-price">
            <span>Total:</span>
            <span id="cart-total-amount">$0.00</span>
        </div>
        <button class="btn-primary" style="width: 100%; text-align: center;">Checkout</button>
    </div>
`;

document.body.appendChild(cartDrawerOverlay);
document.body.appendChild(cartDrawer);

const cartCountElement = document.getElementById('cart-count');
const cartLink = document.querySelector('a[href="#cart"]');
const cartItemsContainer = cartDrawer.querySelector('.cart-items-list');
const cartTotalElement = cartDrawer.querySelector('#cart-total-amount');
const cartCloseBtn = cartDrawer.querySelector('.cart-close-btn');

// ২. কার্ট ড্রয়ার ওপেন/ক্লোজ
function toggleCart() {
    cartDrawer.classList.toggle('active');
    cartDrawerOverlay.classList.toggle('active');
}

if (cartLink) {
    cartLink.addEventListener('click', (e) => {
        e.preventDefault();
        toggleCart();
    });
}

cartCloseBtn.addEventListener('click', toggleCart);
cartDrawerOverlay.addEventListener('click', toggleCart);

// ৩. কার্ট UI আপডেট
function updateCartUI() {
    if (cartCountElement) {
        cartCountElement.innerText = `Cart (${cart.length})`;
    }

    cartItemsContainer.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align:center; color: var(--text-muted);">Your cart is empty</p>';
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.title}</h4>
                    <p>$${item.price.toFixed(2)}</p>
                </div>
                <button class="cart-item-remove" data-index="${index}">Delete</button>
            `;
            cartItemsContainer.appendChild(itemElement);
        });
    }

    cartTotalElement.innerText = `$${total.toFixed(2)}`;

    // আইটেম রিমুভ / কেটে ফেলার ইভেন্ট
    const removeButtons = cartItemsContainer.querySelectorAll('.cart-item-remove');
    removeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = e.target.getAttribute('data-index');
            cart.splice(index, 1);
            updateCartUI();
        });
    });
}

// ৪. 'Add to Cart' বাটনের কাজ
const addToCartButtons = document.querySelectorAll('.btn-add');

addToCartButtons.forEach((button) => {
    button.addEventListener('click', (e) => {
        const card = e.target.closest('.product-card');
        const title = card.querySelector('h3').innerText;
        const priceText = card.querySelector('.current-price').innerText.replace('$', '').replace(',', '');
        const price = parseFloat(priceText);

        cart.push({ title, price });
        updateCartUI();

        button.innerText = "Added! ✓";
        button.style.backgroundColor = "var(--success-color, #10b981)";

        setTimeout(() => {
            button.innerText = "Add to Cart";
            button.style.backgroundColor = "var(--primary-color, #38bdf8)";
        }, 1200);
    });
});

// ৫. ক্যাটাগরি ফিল্টারিং
const categoryLinks = document.querySelectorAll('.category-nav a');
const productCards = document.querySelectorAll('.product-card');

categoryLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        categoryLinks.forEach(l => l.classList.remove('active'));
        e.target.classList.add('active');

        let selectedCategory = e.target.innerText.trim().toLowerCase();

        productCards.forEach(card => {
            const cardCategory = card.querySelector('.category-name').innerText.trim().toLowerCase();

            if (
                selectedCategory === 'all categories' || 
                cardCategory.includes(selectedCategory) || 
                selectedCategory.includes(cardCategory)
            ) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// ৬. লাইভ সার্চ (Search Bar)
const searchInput = document.querySelector('.search-bar input');

if (searchInput) {
    searchInput.addEventListener('keyup', (e) => {
        const searchText = e.target.value.toLowerCase().trim();

        productCards.forEach(card => {
            const title = card.querySelector('h3').innerText.toLowerCase();
            const category = card.querySelector('.category-name').innerText.toLowerCase();

            if (title.includes(searchText) || category.includes(searchText)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// ৭. নিউজলেটার ফর্ম
const newsletterForm = document.querySelector('.newsletter-form');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = newsletterForm.querySelector('input');
        if (emailInput.value.trim() !== "") {
            alert(`Thank you for subscribing with: ${emailInput.value}`);
            newsletterForm.reset();
        }
    });
}

// ইনিশিয়াল কার্ট স্টেট লোড
updateCartUI();