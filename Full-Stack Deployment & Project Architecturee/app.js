let cart = JSON.parse(localStorage.getItem("cart")) || [];


// ------------------------------
// Display Products
// ------------------------------

function displayProducts(list = products) {

    const productList = document.getElementById("product-list");

    productList.innerHTML = "";

    if (list.length === 0) {
        productList.innerHTML = "<p>No products found.</p>";
        return;
    }

    list.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>₹${product.price}</p>

            <button
                class="btn"
                onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        productList.appendChild(card);
    });
}


// ------------------------------
// Add Product
// ------------------------------

function addToCart(id) {

    const product = products.find(
        product => product.id === id
    );

    cart.push(product);

    saveCart();

    alert(`${product.name} added to cart`);

    updateCartCount();
}


// ------------------------------
// Remove Product
// ------------------------------

function removeFromCart(index) {

    cart.splice(index, 1);

    saveCart();

    displayCart();

    updateCartCount();
}


// ------------------------------
// Display Cart
// ------------------------------

function displayCart() {

    const cartItems =
        document.getElementById("cart-items");

    const cartTotal =
        document.getElementById("cart-total");

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p>Your cart is empty.</p>";

        cartTotal.textContent = "0";

        return;
    }

    cart.forEach((product, index) => {

        total += product.price;

        const item = document.createElement("div");

        item.className = "cart-item";

        item.innerHTML = `
            <span>
                ${product.name}
            </span>

            <span>
                ₹${product.price}
            </span>

            <button
                onclick="removeFromCart(${index})">
                Remove
            </button>
        `;

        cartItems.appendChild(item);
    });

    cartTotal.textContent = total;
}


// ------------------------------
// Local Storage
// ------------------------------

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );
}


// ------------------------------
// Cart Count
// ------------------------------

function updateCartCount() {

    document.getElementById("cart-count")
        .textContent = cart.length;
}


// ------------------------------
// Search
// ------------------------------

document
    .getElementById("search")
    .addEventListener("input", filterProducts);


// ------------------------------
// Category Filter
// ------------------------------

document
    .getElementById("category")
    .addEventListener("change", filterProducts);


function filterProducts() {

    const search =
        document.getElementById("search")
        .value
        .toLowerCase();

    const category =
        document.getElementById("category")
        .value;

    const filtered = products.filter(product => {

        const matchesSearch =
            product.name
            .toLowerCase()
            .includes(search);

        const matchesCategory =
            category === "all" ||
            product.category === category;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filtered);
}


// ------------------------------
// Checkout
// ------------------------------

document
    .getElementById("checkout")
    .addEventListener("click", () => {

        if (cart.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        alert("Order placed successfully!");

        cart = [];

        saveCart();

        updateCartCount();

        displayCart();
    });


// Initial setup
updateCartCount();

router();