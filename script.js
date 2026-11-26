
const products = [

    {
        id: 1,
        name: "Air Pulse 90",
        category: "Running",
        price: 6499,
        tag: "BESTSELLER",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85"
    },

    {
        id: 2,
        name: "Court Classic",
        category: "Lifestyle",
        price: 4299,
        tag: "NEW",
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=85"
    },

    {
        id: 3,
        name: "Street Runner",
        category: "Running",
        price: 5899,
        tag: "LIGHTWEIGHT",
        image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=800&q=85"
    },

    {
        id: 4,
        name: "Retro High",
        category: "Basketball",
        price: 7299,
        tag: "LIMITED",
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=85"
    },

    {
        id: 5,
        name: "Cloud Walk",
        category: "Lifestyle",
        price: 3799,
        tag: "EVERYDAY",
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=85"
    },

    {
        id: 6,
        name: "Track Pro",
        category: "Running",
        price: 8199,
        tag: "PERFORMANCE",
        image: "https://images.unsplash.com/photo-1469398715555-76331a6c7c9b?auto=format&fit=crop&w=800&q=85"
    },

    {
        id: 7,
        name: "Dunk Street",
        category: "Basketball",
        price: 6999,
        tag: "POPULAR",
        image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=85"
    },

    {
        id: 8,
        name: "Mono Essential",
        category: "Lifestyle",
        price: 4599,
        tag: "CLEAN LOOK",
        image: "https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&w=800&q=85"
    }

];


// HTML ELEMENTS

const grid = document.getElementById("productGrid");

const emptyState = document.getElementById("emptyState");

const searchInput = document.getElementById("searchInput");

const sortSelect = document.getElementById("sortSelect");

let activeCategory = "All";


// LOAD CART FROM LOCAL STORAGE

let cart = JSON.parse(localStorage.getItem("soleCart") || "[]");


// FORMAT PRICE

const money = value => {

    return new Intl.NumberFormat("en-IN", {

        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0

    }).format(value);

};


// DISPLAY PRODUCTS

function renderProducts() {

    let list = products.filter(product => {

        const categoryMatch =
            activeCategory === "All" ||
            product.category === activeCategory;

        const searchMatch =
            product.name.toLowerCase().includes(
                searchInput.value.toLowerCase()
            ) ||
            product.category.toLowerCase().includes(
                searchInput.value.toLowerCase()
            );

        return categoryMatch && searchMatch;

    });


    // SORT PRODUCTS

    if (sortSelect.value === "low") {

        list.sort((a, b) => a.price - b.price);

    }

    if (sortSelect.value === "high") {

        list.sort((a, b) => b.price - a.price);

    }


    // DISPLAY PRODUCTS

    grid.innerHTML = list.map(product => `

        <article class="product-card">

            <div class="product-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

                <span class="tag">
                    ${product.tag}
                </span>

                <button
                    class="quick-add"
                    data-add="${product.id}"
                    aria-label="Add ${product.name} to bag"
                >
                    +
                </button>

            </div>


            <div class="product-info">

                <div class="product-top">

                    <div>

                        <h3 class="product-name">
                            ${product.name}
                        </h3>

                        <p class="product-category">
                            ${product.category}
                        </p>

                    </div>

                    <span class="price">
                        ${money(product.price)}
                    </span>

                </div>

            </div>

        </article>

    `).join("");


    emptyState.hidden = list.length !== 0;

}


// ADD TO CART

function addToCart(id) {

    const item = cart.find(product => product.id === id);

    if (item) {

        item.qty++;

    } else {

        cart.push({
            id: id,
            qty: 1
        });

    }

    saveCart();

    showToast("Added to your bag!");

}


// SAVE CART

function saveCart() {

    localStorage.setItem(
        "soleCart",
        JSON.stringify(cart)
    );

    renderCart();

}


// CHANGE QUANTITY

function changeQty(id, delta) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.qty += delta;

    if (item.qty <= 0) {

        cart = cart.filter(product => product.id !== id);

    }

    saveCart();

}


// DISPLAY CART

function renderCart() {

    const count = cart.reduce(
        (sum, item) => sum + item.qty,
        0
    );

    document.getElementById("cartCount").textContent = count;

    document.getElementById("drawerCount").textContent =
        `(${count})`;


    // CALCULATE TOTAL

    const total = cart.reduce((sum, item) => {

        const product = products.find(
            p => p.id === item.id
        );

        return sum + product.price * item.qty;

    }, 0);


    document.getElementById("subtotal").textContent =
        money(total);


    const container = document.getElementById("cartItems");


    // EMPTY CART

    if (cart.length === 0) {

        container.innerHTML = `

            <div style="
                text-align:center;
                padding:55px 10px;
                color:#777;
                font-size:13px;
            ">

                Your bag is looking a little empty.

                <br><br>

                Find a pair you love.

            </div>

        `;

        return;

    }


    // CART ITEMS

    container.innerHTML = cart.map(item => {

        const product = products.find(
            p => p.id === item.id
        );

        return `

            <div class="cart-item">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div>

                    <h4>${product.name}</h4>

                    <p>${money(product.price)}</p>

                    <div class="qty-controls">

                        <button
                            data-qty="${product.id}"
                            data-delta="-1"
                        >
                            −
                        </button>

                        <span>${item.qty}</span>

                        <button
                            data-qty="${product.id}"
                            data-delta="1"
                        >
                            +
                        </button>

                    </div>

                </div>

                <button
                    class="remove-btn"
                    data-remove="${product.id}"
                >
                    REMOVE
                </button>

            </div>

        `;

    }).join("");

}


// OPEN AND CLOSE CART

const drawer = document.getElementById("cartDrawer");

const overlay = document.getElementById("overlay");


function openCart() {

    drawer.classList.add("open");

    overlay.classList.add("show");

}


function closeCart() {

    drawer.classList.remove("open");

    overlay.classList.remove("show");

}


document.getElementById("cartOpen").addEventListener(
    "click",
    openCart
);


document.getElementById("cartClose").addEventListener(
    "click",
    closeCart
);


overlay.addEventListener("click", closeCart);


// ADD PRODUCT EVENT

grid.addEventListener("click", event => {

    const button = event.target.closest("[data-add]");

    if (button) {

        addToCart(Number(button.dataset.add));

    }

});


// CART QUANTITY AND REMOVE EVENTS

document.getElementById("cartItems").addEventListener(
    "click",
    event => {

        const quantityButton =
            event.target.closest("[data-qty]");

        const removeButton =
            event.target.closest("[data-remove]");


        if (quantityButton) {

            changeQty(
                Number(quantityButton.dataset.qty),
                Number(quantityButton.dataset.delta)
            );

        }


        if (removeButton) {

            const id = Number(removeButton.dataset.remove);

            cart = cart.filter(item => item.id !== id);

            saveCart();

        }

    }
);


// CATEGORY FILTER

document.getElementById("filters").addEventListener(
    "click",
    event => {

        const button = event.target.closest("[data-category]");

        if (!button) return;

        activeCategory = button.dataset.category;


        document.querySelectorAll(".filter").forEach(filter => {

            filter.classList.toggle(
                "active",
                filter === button
            );

        });

        renderProducts();

    }
);


// SEARCH

searchInput.addEventListener(
    "input",
    renderProducts
);


// SORT

sortSelect.addEventListener(
    "change",
    renderProducts
);


// SEARCH ICON

document.getElementById("searchToggle").addEventListener(
    "click",
    () => {

        document.getElementById("shop").scrollIntoView();

        searchInput.focus();

    }
);


// MOBILE MENU

document.getElementById("menuToggle").addEventListener(
    "click",
    () => {

        document.getElementById("nav").classList.toggle("show");

    }
);


document.querySelectorAll(".nav a").forEach(link => {

    link.addEventListener("click", () => {

        document.getElementById("nav").classList.remove("show");

    });

});


// CHECKOUT DEMO

document.getElementById("checkoutBtn").addEventListener(
    "click",
    () => {

        if (cart.length === 0) {

            showToast("Your bag is empty!");

        } else {

            showToast(
                "Demo checkout — real payments are not enabled."
            );

        }

    }
);


// TOAST MESSAGE

let toastTimer;

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2300);

}


// INITIALIZE WEBSITE

renderProducts();

renderCart();
