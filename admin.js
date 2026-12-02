
// ==========================================
// GLOSS & GLOW - ADMIN DASHBOARD
// ==========================================

const API_URL = "http://127.0.0.1:5000/api";

// Dashboard elements
const totalOrdersElement = document.getElementById("totalOrders");
const totalProductsElement = document.getElementById("totalProducts");
const pendingOrdersElement = document.getElementById("pendingOrders");
const totalSalesElement = document.getElementById("totalSales");
const ordersTable = document.getElementById("ordersTable");
const messageElement = document.getElementById("message");

// Available order statuses
const ORDER_STATUSES = [
    "Pending",
    "Processing",
    "Shipped",
    "Delivered"
];

// Currency formatter
function formatPrice(amount) {
    return "Rs. " + Number(amount || 0).toLocaleString("en-PK");
}


// ==========================================
// 1. LOAD DASHBOARD STATISTICS
// ==========================================

async function loadDashboardStats() {
    try {
        const response = await fetch(
            `${API_URL}/admin/dashboard-stats`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error || "Could not load dashboard statistics."
            );
        }

        totalOrdersElement.textContent = data.total_orders;
        totalProductsElement.textContent = data.total_products;
        pendingOrdersElement.textContent = data.pending_orders;
        totalSalesElement.textContent = formatPrice(data.total_sales);

    } catch (error) {
        console.error("Dashboard statistics error:", error);
        throw error;
    }
}


// ==========================================
// 2. LOAD RECENT ORDERS
// ==========================================

async function loadOrders() {

    ordersTable.innerHTML = `
        <tr>
            <td colspan="7">Loading orders...</td>
        </tr>
    `;

    try {
        const response = await fetch(
            `${API_URL}/admin/orders`
        );

        const orders = await response.json();

        if (!response.ok) {
            throw new Error(
                orders.error || "Could not load orders."
            );
        }

        ordersTable.innerHTML = "";

        if (!Array.isArray(orders) || orders.length === 0) {
            ordersTable.innerHTML = `
                <tr>
                    <td colspan="7">No orders found.</td>
                </tr>
            `;
            return;
        }

        orders.forEach(order => {

            const row = document.createElement("tr");

            // Order ID
            const idCell = document.createElement("td");
            idCell.textContent = "#" + order.id;

            // Customer
            const customerCell = document.createElement("td");
            customerCell.textContent = order.customer_name || "N/A";

            // Phone
            const phoneCell = document.createElement("td");
            phoneCell.textContent = order.phone || "N/A";

            // Total
            const totalCell = document.createElement("td");
            totalCell.textContent = formatPrice(order.total_amount);

            // Payment
            const paymentCell = document.createElement("td");
            paymentCell.textContent = order.payment_method || "N/A";

            // Status dropdown
            const statusCell = document.createElement("td");

            const statusSelect = document.createElement("select");
            statusSelect.id = `status-${order.id}`;
            statusSelect.className = "status-select";

            const currentStatus = ORDER_STATUSES.includes(order.status)
                ? order.status
                : "Pending";

            ORDER_STATUSES.forEach(status => {
                const option = document.createElement("option");

                option.value = status;
                option.textContent = status;

                if (status === currentStatus) {
                    option.selected = true;
                }

                statusSelect.appendChild(option);
            });

            statusCell.appendChild(statusSelect);

            // Action buttons
            const actionCell = document.createElement("td");

            // Save button
            const saveButton = document.createElement("button");
            saveButton.textContent = "Save";
            saveButton.className = "save-btn";

            saveButton.addEventListener("click", function () {
                updateOrderStatus(order.id);
            });

            // View button
            const viewButton = document.createElement("button");
            viewButton.textContent = "View";
            viewButton.className = "save-btn";

            viewButton.addEventListener("click", function () {
                viewOrderDetails(order);
            });

            actionCell.appendChild(saveButton);
            actionCell.appendChild(viewButton);

            // Add cells to row
            row.appendChild(idCell);
            row.appendChild(customerCell);
            row.appendChild(phoneCell);
            row.appendChild(totalCell);
            row.appendChild(paymentCell);
            row.appendChild(statusCell);
            row.appendChild(actionCell);

            ordersTable.appendChild(row);
        });

    } catch (error) {
        console.error("Orders loading error:", error);

        ordersTable.innerHTML = `
            <tr>
                <td colspan="7">
                    Unable to load orders. Please check your backend.
                </td>
            </tr>
        `;

        throw error;
    }
}


// ==========================================
// 3. UPDATE ORDER STATUS
// ==========================================

async function updateOrderStatus(orderId) {

    const statusSelect = document.getElementById(
        `status-${orderId}`
    );

    if (!statusSelect) {
        alert("Status dropdown not found.");
        return;
    }

    const newStatus = statusSelect.value;

    try {
        const response = await fetch(
            `${API_URL}/admin/update-order-status/${orderId}`,
            {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    status: newStatus
                })
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.error || "Status update failed."
            );
        }

        alert("Order status updated to " + newStatus + "!");

        // Refresh statistics and orders
        await loadDashboard();

    } catch (error) {
        console.error("Status Update Error:", error);

        alert(
            "Could not update order status. " +
            "Please check your backend and try again."
        );
    }
}


// ==========================================
// 4. VIEW ORDER DETAILS
// ==========================================

function viewOrderDetails(order) {

    const details = `
Order ID: ${order.id}

Customer: ${order.customer_name || "N/A"}
Email: ${order.email || "N/A"}
Phone: ${order.phone || "N/A"}

City: ${order.city || "N/A"}

Delivery Address:
${order.address || "N/A"}

Total Amount: ${formatPrice(order.total_amount)}

Payment Method: ${order.payment_method || "N/A"}

Order Status: ${order.status || "Pending"}

Order Date: ${order.created_at || "N/A"}
`;

    alert(details);
}


// ==========================================
// 5. LOAD COMPLETE DASHBOARD
// ==========================================

async function loadDashboard() {

    messageElement.textContent = "Refreshing dashboard...";

    try {
        await Promise.all([
            loadDashboardStats(),
            loadOrders()
        ]);

        messageElement.textContent =
            "Dashboard updated successfully.";

    } catch (error) {
        console.error("Dashboard loading error:", error);

        messageElement.textContent =
            "Unable to load dashboard. Check that Flask and MySQL are running.";
    }
}


// ==========================================
// 6. INITIALIZE DASHBOARD
// ==========================================

// Make functions available to HTML buttons
window.loadDashboard = loadDashboard;
window.updateOrderStatus = updateOrderStatus;
window.viewOrderDetails = viewOrderDetails;

// Load dashboard when admin.html opens
loadDashboard();

// ==========================================
// 7. PRODUCT MANAGEMENT
// ==========================================

const productsTable = document.getElementById("productsTable");
const productForm = document.getElementById("productForm");
const productMessage = document.getElementById("productMessage");


// LOAD ALL PRODUCTS
async function loadAdminProducts() {

    if (!productsTable) return;

    productsTable.innerHTML = `
        <tr><td colspan="6">Loading products...</td></tr>
    `;

    try {
        const response = await fetch(`${API_URL}/admin/products`);
        const products = await response.json();

        if (!response.ok) {
            throw new Error(products.error || "Unable to load products.");
        }

        productsTable.innerHTML = "";

        if (products.length === 0) {
            productsTable.innerHTML = `
                <tr><td colspan="6">No products found.</td></tr>
            `;
            return;
        }

        products.forEach(product => {

            const row = document.createElement("tr");

            const values = [
                product.id,
                product.name,
                product.category,
                formatPrice(product.price),
                product.stock
            ];

            values.forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "N/A";
                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.className = "save-btn";
            editButton.addEventListener("click", () => editProduct(product));

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "save-btn";
            deleteButton.addEventListener("click", () => deleteProduct(product.id));

            actionCell.appendChild(editButton);
            actionCell.appendChild(deleteButton);

            row.appendChild(actionCell);
            productsTable.appendChild(row);
        });

    } catch (error) {
        console.error("Product loading error:", error);

        productsTable.innerHTML = `
            <tr><td colspan="6">Unable to load products.</td></tr>
        `;

        if (productMessage) {
            productMessage.textContent = error.message;
        }
    }
}


// SHOW EMPTY PRODUCT FORM
function showProductForm() {

    productForm.reset();

    document.getElementById("productId").value = "";
    document.getElementById("productFormTitle").textContent =
        "Add New Product";

    document.getElementById("productStock").value = 10;

    document.getElementById("productFormContainer").style.display = "block";
}


// HIDE PRODUCT FORM
function hideProductForm() {

    document.getElementById("productFormContainer").style.display = "none";
}


// EDIT EXISTING PRODUCT
function editProduct(product) {

    document.getElementById("productId").value = product.id;
    document.getElementById("productName").value = product.name;
    document.getElementById("productDescription").value =
        product.description || "";
    document.getElementById("productPrice").value = product.price;
    document.getElementById("productImage").value = product.image || "";
    document.getElementById("productCategory").value = product.category;
    document.getElementById("productStock").value = product.stock;

    document.getElementById("productFormTitle").textContent =
        "Edit Product";

    document.getElementById("productFormContainer").style.display = "block";

    document.getElementById("productFormContainer").scrollIntoView({
        behavior: "smooth"
    });
}


// ADD OR UPDATE PRODUCT
async function saveProduct(event) {

    event.preventDefault();

    const productId = document.getElementById("productId").value;

    const productData = {
        name: document.getElementById("productName").value.trim(),
        description: document.getElementById("productDescription").value.trim(),
        price: Number(document.getElementById("productPrice").value),
        image: document.getElementById("productImage").value.trim(),
        category: document.getElementById("productCategory").value,
        stock: Number(document.getElementById("productStock").value)
    };

    const isEditing = Boolean(productId);

    const url = isEditing
        ? `${API_URL}/admin/products/${productId}`
        : `${API_URL}/admin/products`;

    try {

        const response = await fetch(url, {
            method: isEditing ? "PUT" : "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(productData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Could not save product.");
        }

        alert(result.message);

        hideProductForm();
        await loadAdminProducts();

    } catch (error) {

        console.error("Save product error:", error);
        alert(error.message);
    }
}


// DELETE PRODUCT
async function deleteProduct(productId) {

    const confirmed = confirm(
        "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    try {

        const response = await fetch(
            `${API_URL}/admin/products/${productId}`,
            {
                method: "DELETE"
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Could not delete product.");
        }

        alert(result.message);

        await loadAdminProducts();

    } catch (error) {

        console.error("Delete product error:", error);
        alert(error.message);
    }
}


// CONNECT FORM
if (productForm) {
    productForm.addEventListener("submit", saveProduct);
}


// MAKE FUNCTIONS AVAILABLE TO HTML
window.showProductForm = showProductForm;
window.hideProductForm = hideProductForm;
window.loadAdminProducts = loadAdminProducts;


// LOAD PRODUCTS WHEN ADMIN PAGE OPENS
loadAdminProducts();

// ==========================================
// 8. STOCK MANAGEMENT
// ==========================================

const stockTable = document.getElementById("stockTable");
const stockMessage = document.getElementById("stockMessage");


// LOAD STOCK DATA
async function loadStockManagement() {

    if (!stockTable) return;

    stockTable.innerHTML = `
        <tr><td colspan="6">Loading stock...</td></tr>
    `;

    try {
        const response = await fetch(`${API_URL}/admin/products`);
        const products = await response.json();

        if (!response.ok) {
            throw new Error(products.error || "Unable to load stock.");
        }

        stockTable.innerHTML = "";

        let lowStockCount = 0;
        let outOfStockCount = 0;

        products.forEach(product => {

            const stock = Number(product.stock || 0);

            if (stock === 0) {
                outOfStockCount++;
            } else if (stock <= 5) {
                lowStockCount++;
            }

            const row = document.createElement("tr");

            const idCell = document.createElement("td");
            idCell.textContent = product.id;

            const nameCell = document.createElement("td");
            nameCell.textContent = product.name;

            const categoryCell = document.createElement("td");
            categoryCell.textContent = product.category;

            const quantityCell = document.createElement("td");
            quantityCell.textContent = stock;

            const statusCell = document.createElement("td");

            if (stock === 0) {
                statusCell.textContent = "Out of Stock";
                statusCell.style.color = "red";
            } else if (stock <= 5) {
                statusCell.textContent = "Low Stock";
                statusCell.style.color = "#d97706";
            } else {
                statusCell.textContent = "In Stock";
                statusCell.style.color = "green";
            }

            // Stock input and update button
            const actionCell = document.createElement("td");

            const stockInput = document.createElement("input");
            stockInput.type = "number";
            stockInput.min = "0";
            stockInput.step = "1";
            stockInput.value = stock;
            stockInput.id = `stock-input-${product.id}`;
            stockInput.style.width = "75px";

            const updateButton = document.createElement("button");
            updateButton.textContent = "Update";
            updateButton.className = "save-btn";

            updateButton.addEventListener("click", () => {
                updateProductStock(product.id);
            });

            actionCell.appendChild(stockInput);
            actionCell.appendChild(updateButton);

            row.appendChild(idCell);
            row.appendChild(nameCell);
            row.appendChild(categoryCell);
            row.appendChild(quantityCell);
            row.appendChild(statusCell);
            row.appendChild(actionCell);

            stockTable.appendChild(row);
        });

        document.getElementById("stockTotalProducts").textContent =
            products.length;

        document.getElementById("lowStockProducts").textContent =
            lowStockCount;

        document.getElementById("outOfStockProducts").textContent =
            outOfStockCount;

    } catch (error) {

        console.error("Stock loading error:", error);

        stockTable.innerHTML = `
            <tr><td colspan="6">Unable to load stock.</td></tr>
        `;

        stockMessage.textContent = error.message;
    }
}


// UPDATE PRODUCT STOCK
async function updateProductStock(productId) {

    const stockInput = document.getElementById(
        `stock-input-${productId}`
    );

    const stock = Number(stockInput.value);

    if (!Number.isInteger(stock) || stock < 0) {
        alert("Please enter a valid non-negative whole number.");
        return;
    }

    try {

        const response = await fetch(
            `${API_URL}/admin/products/${productId}/stock`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    stock: stock
                })
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Stock update failed.");
        }

        stockMessage.textContent = result.message;

        await loadStockManagement();

        await loadAdminProducts();

    } catch (error) {

        console.error("Stock update error:", error);
        stockMessage.textContent = error.message;
    }
}


// MAKE FUNCTION AVAILABLE
window.loadStockManagement = loadStockManagement;


// LOAD STOCK WHEN ADMIN PAGE OPENS
loadStockManagement();
