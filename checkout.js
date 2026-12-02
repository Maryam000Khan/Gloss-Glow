
// ======================================
// GLOSS & GLOW - CHECKOUT JAVASCRIPT
// Connected to Python Flask and MySQL
// ======================================

// Cart from localStorage
let cart = JSON.parse(
    localStorage.getItem("glossAndGlowCart")
) || [];

// Delivery charges
const deliveryCharges = 200;

// Backend API
const API_URL = "http://127.0.0.1:5000";

// HTML Elements
const checkoutProducts = document.getElementById("checkoutProducts");
const subtotalElement = document.getElementById("subtotal");
const deliveryElement = document.getElementById("delivery");
const grandTotalElement = document.getElementById("grandTotal");
const emptyCheckout = document.getElementById("emptyCheckout");
const checkoutLayout = document.getElementById("checkoutLayout");
const checkoutForm = document.getElementById("checkoutForm");
const placeOrderBtn = document.getElementById("placeOrderBtn");

// Currency format
function formatPrice(amount) {
    return "Rs. " + Number(amount).toLocaleString("en-PK");
}


// ======================================
// 1. DISPLAY CART PRODUCTS
// ======================================

function displayCheckoutProducts() {

    checkoutProducts.innerHTML = "";

    if (cart.length === 0) {

        emptyCheckout.style.display = "block";

        document.getElementById("priceSummary").style.display = "none";

        placeOrderBtn.disabled = true;

        return;
    }

    emptyCheckout.style.display = "none";

    document.getElementById("priceSummary").style.display = "block";

    let subtotal = 0;

    cart.forEach(product => {

        const quantity = Number(product.quantity) || 1;
        const price = Number(product.price) || 0;

        const itemTotal = price * quantity;

        subtotal += itemTotal;

        const productDiv = document.createElement("div");
        productDiv.className = "checkout-product";

        const image = document.createElement("img");

        image.src = product.image || "";
        image.alt = product.name || "Product";

        image.onerror = function () {
            this.style.visibility = "hidden";
        };

        const info = document.createElement("div");
        info.className = "checkout-product-info";

        const name = document.createElement("h4");
        name.textContent = product.name || "Beauty Product";

        const details = document.createElement("p");

        details.textContent =
            "Quantity: " + quantity +
            (product.shade ? " | Shade: " + product.shade : "");

        info.appendChild(name);
        info.appendChild(details);

        const priceElement = document.createElement("div");
        priceElement.className = "checkout-product-price";

        priceElement.textContent = formatPrice(itemTotal);

        productDiv.appendChild(image);
        productDiv.appendChild(info);
        productDiv.appendChild(priceElement);

        checkoutProducts.appendChild(productDiv);

    });

    // Calculate totals for display.
    const grandTotal = subtotal + deliveryCharges;

    subtotalElement.textContent = formatPrice(subtotal);

    deliveryElement.textContent = formatPrice(deliveryCharges);

    grandTotalElement.textContent = formatPrice(grandTotal);
}


// ======================================
// 2. PLACE ORDER
// ======================================

checkoutForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    if (!checkoutForm.checkValidity()) {
        checkoutForm.reportValidity();
        return;
    }

    // Prevent duplicate clicks.
    placeOrderBtn.disabled = true;

    placeOrderBtn.innerHTML =
        'Processing Order <i class="fa-solid fa-spinner fa-spin"></i>';

    try {

        // Customer information
        const orderData = {

            fullName: document.getElementById("fullName").value.trim(),

            email: document.getElementById("email").value.trim(),

            phone: document.getElementById("phone").value.trim(),

            city: document.getElementById("city").value.trim(),

            address: document.getElementById("address").value.trim(),

            notes: document.getElementById("notes").value.trim(),

            paymentMethod:
                document.querySelector('input[name="payment"]:checked').value,

            // Send product IDs, quantities and shades.
            // The backend retrieves actual prices from MySQL.
            items: cart.map(product => ({
                id: product.id,
                quantity: Number(product.quantity),
                shade: product.shade || "Standard"
            }))
        };

        // Send order to Python backend.
        const response = await fetch(`${API_URL}/api/place-order`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(orderData)

        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.error || "Unable to place your order."
            );
        }

        // Display real MySQL order ID.
        document.getElementById("orderNumber").textContent =
            "GG" + result.order_id;

        // Update success message.
        const successMessage =
            document.getElementById("successMessage");

        const successParagraphs =
            successMessage.querySelectorAll("p");

        if (successParagraphs.length > 1) {
            successParagraphs[1].textContent =
                "Payment Method: Cash on Delivery";
        }

        successParagraphs[0].textContent =
            "Your order has been saved successfully!";

        // Hide checkout and show confirmation.
        checkoutLayout.style.display = "none";

        successMessage.style.display = "block";

        // Clear cart only after successful database save.
        localStorage.removeItem("glossAndGlowCart");

        cart = [];

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        console.log("Order saved successfully:", result);

    } catch (error) {

        console.error("Checkout error:", error);

        alert(error.message);

        // Allow customer to try again.
        placeOrderBtn.disabled = false;

        placeOrderBtn.innerHTML =
            'Place Order <i class="fa-solid fa-arrow-right"></i>';

    }

});


// ======================================
// 3. INITIALIZE CHECKOUT
// ======================================

displayCheckoutProducts();
