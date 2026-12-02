
// ==========================================
// GLOSS & GLOW - MAIN JAVASCRIPT
// Products are loaded from the Python Flask / MySQL backend
// ==========================================


// ==========================================
// 1. GLOBAL STATE
// ==========================================

let activeCategory = "All";
let currentFilteredProducts = [];
let isShowingAll = false;
const itemsToShowInitially = 12;
let currentProductToAdd = null;

// Products received from the backend
let storeProducts = [];
let uniqueCategories = ["All"];

// Page elements
const collectionsGrid = document.getElementById("collectionsGrid");
const sidebarCategoryList = document.getElementById("sidebarCategoryList");
const productGrid = document.getElementById("productGrid");


// ==========================================
// 2. LOAD PRODUCTS FROM PYTHON BACKEND
// ==========================================

async function loadProductsFromBackend() {
    try {
        const response = await fetch("http://127.0.0.1:5000/api/products");

        if (!response.ok) {
            throw new Error(`Backend request failed: ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("The backend did not return a product list.");
        }

        storeProducts = data.map(product => {
            const stock = Number(product.stock ?? 0);

            return {
                ...product,
                id: Number(product.id),
                price: Number(product.price),
                stock: stock,
                inStock: stock > 0
            };
        });

        console.log("Products loaded from MySQL:", storeProducts.length);

    } catch (error) {
        console.error("Could not load products from MySQL:", error);
        console.log("Using the local product.js list as a fallback.");

        // Fallback keeps the website usable if Flask is temporarily unavailable.
        // product.js must be loaded before script.js in the HTML files.
        if (typeof products !== "undefined" && Array.isArray(products)) {
            storeProducts = products.map(product => {
                const stock = Number(product.stock ?? 10);

                return {
                    ...product,
                    id: Number(product.id),
                    price: Number(product.price),
                    stock: stock,
                    inStock: stock > 0
                };
            });
        } else {
            storeProducts = [];
        }
    }

    // Build categories after products have loaded.
    uniqueCategories = [
        "All",
        ...new Set(storeProducts.map(product => product.category))
    ];
}


// ==========================================
// 3. HOMEPAGE - COLLECTIONS GRID
// ==========================================

function renderCollections() {
    if (!collectionsGrid) return;

    collectionsGrid.innerHTML = "";

    const allProductsImage =
        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=500&auto=format&fit=crop";

    createCollectionCard(
        "All Products",
        storeProducts.length,
        allProductsImage,
        "All"
    );

    uniqueCategories.forEach(category => {
        if (category === "All") return;

        const categoryProducts = storeProducts.filter(
            product => product.category === category
        );

        const firstProduct = categoryProducts[0];
        const coverImage = firstProduct
            ? firstProduct.image
            : allProductsImage;

        createCollectionCard(
            category,
            categoryProducts.length,
            coverImage,
            category
        );
    });
}


function createCollectionCard(title, count, image, categoryValue) {
    if (!collectionsGrid) return;

    const card = document.createElement("div");
    card.className = "collection-card";

    card.innerHTML = `
        <div class="collection-img-wrapper">
            <img
                src="${image}"
                alt="${title}"
                onerror="this.src='https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=500&auto=format&fit=crop'"
            >
        </div>
        <h3>${title}</h3>
        <span class="count-badge">${count}</span>
    `;

    card.addEventListener("click", () => {
        window.location.href =
            `shop.html?category=${encodeURIComponent(categoryValue)}`;
    });

    collectionsGrid.appendChild(card);
}


// ==========================================
// 4. HOMEPAGE SEARCH
// ==========================================

function handleHomeSearch(event) {
    if (event.key !== "Enter") return;

    const searchInput = document.getElementById("homeSearchInput");

    if (!searchInput) return;

    const searchQuery = searchInput.value.trim();

    if (searchQuery === "") {
        alert("Please enter a product or category name.");
        return;
    }

    window.location.href =
        `shop.html?search=${encodeURIComponent(searchQuery)}`;
}


// ==========================================
// 5. SHOP PAGE - SIDEBAR CATEGORIES
// ==========================================

function renderSidebar() {
    if (!sidebarCategoryList) return;

    sidebarCategoryList.innerHTML = "";

    uniqueCategories.forEach(category => {
        const count = category === "All"
            ? storeProducts.length
            : storeProducts.filter(
                product => product.category === category
            ).length;

        const li = document.createElement("li");
        li.className = category === activeCategory ? "active" : "";

        li.innerHTML = `
            <span>${category}</span>
            <span class="badge">${count}</span>
        `;

        li.addEventListener("click", () => {
            window.location.href =
                `shop.html?category=${encodeURIComponent(category)}`;
        });

        sidebarCategoryList.appendChild(li);
    });
}


// ==========================================
// 6. DYNAMIC CATEGORY BANNER
// ==========================================

function updateBanner() {
    const bannerTitle = document.getElementById("bannerTitle");
    const bannerCategoryName = document.getElementById("bannerCategoryName");
    const bannerProductCount = document.getElementById("bannerProductCount");
    const bannerContainer = document.querySelector(".category-banner");

    const img1 = document.getElementById("bannerImg1");
    const img2 = document.getElementById("bannerImg2");
    const img3 = document.getElementById("bannerImg3");

    if (!bannerTitle) return;

    let displayCategory =
        activeCategory === "All" ? "All Products" : activeCategory;

    if (activeCategory === "Search") {
        displayCategory = "Search Results";
    }

    bannerTitle.innerText = displayCategory;

    if (bannerCategoryName) {
        bannerCategoryName.innerText = displayCategory;
    }

    let categoryProducts =
        activeCategory === "All" || activeCategory === "Search"
            ? storeProducts
            : storeProducts.filter(
                product => product.category === activeCategory
            );

    if (bannerProductCount) {
        bannerProductCount.innerText =
            `${categoryProducts.length} products`;
    }

    const fallback =
        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=500&auto=format&fit=crop";

    if (img1 && img2 && img3) {
        img1.src = categoryProducts[0]
            ? categoryProducts[0].image
            : fallback;

        img2.src = categoryProducts[1]
            ? categoryProducts[1].image
            : fallback;

        img3.src = categoryProducts[2]
            ? categoryProducts[2].image
            : fallback;
    }

    const categoryBackgrounds = {
        "All": "images/bghome9.jpg",
        "Lip Gloss": "images/bglipgloss1.jpg",
        "Highlighter": "images/bghighlighter1.jpg",
        "Face Serum": "images/bgfaceserum5.jpg",
        "Primer": "images/bgfaceprimer5.jpg",
        "Blush": "images/bgblush5.jpg",
        "Setting Spray": "images/bgsettingspray5.jpg",
        "Face Oil": "images/bgfaceoil6.jpg",
        "Eyeshadows": "images/bgeyeshadow1.jpg",
        "Lipsticks": "images/bglipsticks5.jpg",
        "Foundations": "images/bgfoundation5.jpg",
        "Concealer": "images/bgconcealer6.jpg"
    };

    const bgImage =
        categoryBackgrounds[activeCategory] || categoryBackgrounds["All"];

    if (bannerContainer) {
        bannerContainer.style.backgroundImage = `url('${bgImage}')`;
    }
}


// ==========================================
// 7. SHOP PAGE - FILTERS
// ==========================================

function applyFilters(searchQuery = null) {
    if (!productGrid) return;

    let filtered = [...storeProducts];

    // Category filter
    if (activeCategory !== "All" && activeCategory !== "Search") {
        filtered = filtered.filter(
            product => product.category === activeCategory
        );
    }

    // Search filter
    if (searchQuery) {
        const query = searchQuery.toLowerCase();

        filtered = filtered.filter(product =>
            product.name.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
        );
    }

    // Stock filter
    const inStockFilter = document.getElementById("inStockFilter");
    const outOfStockFilter = document.getElementById("outOfStockFilter");

    const inStock = inStockFilter ? inStockFilter.checked : true;
    const outOfStock = outOfStockFilter ? outOfStockFilter.checked : true;

    if (inStock && !outOfStock) {
        filtered = filtered.filter(product => product.inStock);
    } else if (!inStock && outOfStock) {
        filtered = filtered.filter(product => !product.inStock);
    } else if (!inStock && !outOfStock) {
        filtered = [];
    }

    // Price filter
    const minPriceInput = document.getElementById("minPriceInput");
    const maxPriceInput = document.getElementById("maxPriceInput");

    const minPrice = minPriceInput
        ? (parseFloat(minPriceInput.value) || 0)
        : 0;

    const maxPrice = maxPriceInput && maxPriceInput.value !== ""
        ? parseFloat(maxPriceInput.value)
        : Infinity;

    filtered = filtered.filter(
        product => product.price >= minPrice && product.price <= maxPrice
    );

    currentFilteredProducts = filtered;
    isShowingAll = false;

    displayProducts(filtered);
}


// ==========================================
// 8. DISPLAY PRODUCTS
// ==========================================

function displayProducts(items) {
    if (!productGrid) return;

    productGrid.innerHTML = "";

    if (items.length === 0) {
        productGrid.innerHTML = `
            <p style="grid-column: 1/-1; text-align:center; color:#555; font-weight:bold; font-size:20px; padding:50px;">
                No products match your filters.
            </p>
        `;

        const discoverMoreBtn =
            document.getElementById("discoverMoreBtn");

        const resultsCount =
            document.getElementById("resultsCount");

        if (discoverMoreBtn) {
            discoverMoreBtn.style.display = "none";
        }

        if (resultsCount) {
            resultsCount.innerText = "Showing 0 products";
        }

        return;
    }

    const productsToDisplay = isShowingAll
        ? items
        : items.slice(0, itemsToShowInitially);

    productsToDisplay.forEach(product => {
        const card = document.createElement("div");
        card.classList.add("product-card");

        const stockLabel = !product.inStock
            ? `
                <span style="position:absolute; top:10px; right:10px; background:red; color:white; padding:3px 8px; border-radius:10px; font-size:10px; font-weight:bold; z-index:10;">
                    OUT OF STOCK
                </span>
            `
            : "";

        card.innerHTML = `
            ${stockLabel}

            <a href="product.html?id=${product.id}">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                    style="${!product.inStock ? "opacity:0.5;" : ""}"
                >
            </a>

            <span class="product-category">${product.category}</span>

            <a
                href="product.html?id=${product.id}"
                style="text-decoration:none; color:inherit;"
            >
                <h3 class="product-name">${product.name}</h3>
            </a>

            <p class="product-price">
                Rs. ${product.price.toLocaleString()}
            </p>

            <button
                class="add-to-cart"
                onclick="openProductModal(${product.id})"
                ${!product.inStock ? "disabled" : ""}
            >
                ${!product.inStock ? "Out of Stock" : "Add to Cart"}
            </button>
        `;

        productGrid.appendChild(card);
    });

    const resultsCount = document.getElementById("resultsCount");
    const discoverMoreBtn =
        document.getElementById("discoverMoreBtn");

    if (resultsCount) {
        resultsCount.innerText =
            `Showing ${productsToDisplay.length} of ${items.length} products`;
    }

    if (discoverMoreBtn) {
        discoverMoreBtn.style.display =
            items.length > itemsToShowInitially && !isShowingAll
                ? "inline-block"
                : "none";
    }
}


// ==========================================
// 9. DISCOVER MORE BUTTON
// ==========================================

const discoverMoreBtn = document.getElementById("discoverMoreBtn");

if (discoverMoreBtn) {
    discoverMoreBtn.addEventListener("click", () => {
        isShowingAll = true;
        displayProducts(currentFilteredProducts);
    });
}


// ==========================================
// 10. PRODUCT MODAL (QUICK VIEW)
// ==========================================

function openProductModal(id) {
    currentProductToAdd = storeProducts.find(
        product => product.id === Number(id)
    );

    if (!currentProductToAdd || !currentProductToAdd.inStock) {
        return;
    }

    const modalImg = document.getElementById("modalImg");
    const modalTitle = document.getElementById("modalTitle");
    const modalShade = document.getElementById("modalShade");
    const modalQuantity = document.getElementById("modalQuantity");
    const productModal = document.getElementById("productModal");

    if (!modalImg || !modalTitle || !modalShade ||
        !modalQuantity || !productModal) {
        return;
    }

    modalImg.src = currentProductToAdd.image;
    modalTitle.innerText = currentProductToAdd.name;
    modalQuantity.value = 1;
    modalQuantity.max = currentProductToAdd.stock;

    modalShade.innerHTML =
        '<option value="">Select an option</option>';

    let shades = [];

    if (
        currentProductToAdd.category.includes("Foundation") ||
        currentProductToAdd.category.includes("Concealer")
    ) {
        shades = ["Fair", "Light", "Medium", "Tan", "Deep"];
    } else if (currentProductToAdd.category.includes("Lip")) {
        shades = ["Nude", "Rose", "Berry", "Ruby Red"];
    } else {
        shades = ["Standard Size", "Travel Size"];
    }

    shades.forEach(shade => {
        const option = document.createElement("option");
        option.value = shade;
        option.innerText = shade;
        modalShade.appendChild(option);
    });

    productModal.style.display = "flex";
}


function closeModal() {
    const modal = document.getElementById("productModal");

    if (modal) {
        modal.style.display = "none";
    }

    currentProductToAdd = null;
}


// ==========================================
// 11. ADD PRODUCT TO CART
// ==========================================

function confirmAddToCart() {
    if (!currentProductToAdd) return;

    const selectedShade =
        document.getElementById("modalShade").value;

    const quantity =
        parseInt(document.getElementById("modalQuantity").value, 10);

    if (!selectedShade) {
        alert("Please select a shade / size first!");
        return;
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
        alert("Quantity must be at least 1.");
        return;
    }

    if (quantity > currentProductToAdd.stock) {
        alert(`Only ${currentProductToAdd.stock} items are available.`);
        return;
    }

    let cart =
        JSON.parse(localStorage.getItem("glossAndGlowCart")) || [];

    const existingItem = cart.find(item =>
        item.id === currentProductToAdd.id &&
        item.shade === selectedShade
    );

    if (existingItem) {
        if (existingItem.quantity + quantity > currentProductToAdd.stock) {
            alert(
                `Only ${currentProductToAdd.stock} items are available in total.`
            );
            return;
        }

        existingItem.quantity += quantity;

    } else {
        cart.push({
            ...currentProductToAdd,
            quantity: quantity,
            shade: selectedShade
        });
    }

    localStorage.setItem(
        "glossAndGlowCart",
        JSON.stringify(cart)
    );

    // Save the name before closeModal clears currentProductToAdd.
    const productName = currentProductToAdd.name;

    closeModal();

    alert(
        `${quantity}x ${productName} (${selectedShade}) added to cart!`
    );
}


// Close modal when clicking outside its content
const modalOverlay = document.getElementById("productModal");

if (modalOverlay) {
    modalOverlay.addEventListener("click", event => {
        if (event.target.id === "productModal") {
            closeModal();
        }
    });
}


// ==========================================
// 12. INITIALIZE WEBSITE AFTER PRODUCTS LOAD
// ==========================================

async function initializeStore() {
    await loadProductsFromBackend();

    // Homepage collections
    if (collectionsGrid) {
        renderCollections();
    }

    // Shop page
    if (sidebarCategoryList && productGrid) {
        const urlParams = new URLSearchParams(window.location.search);
        const categoryParam = urlParams.get("category");
        const searchParam = urlParams.get("search");

        if (categoryParam) {
            activeCategory = categoryParam;
        } else if (searchParam) {
            activeCategory = "Search";
        }

        renderSidebar();
        updateBanner();
        applyFilters(searchParam);
    }
}

initializeStore();
