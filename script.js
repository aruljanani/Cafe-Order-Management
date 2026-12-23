
// Cafe Menu Items
emailjs.init({
    publicKey: "GfgqKNOTh0aQ0fSpd"
});
const ownerWhatsApp = "919043233142";
function sendOrderEmails(orderData) {

    const templateParams = {
        order_id: orderData.orderId,
        customer_name: orderData.customerName,
        customer_phone: orderData.customerPhone,
        customer_email: orderData.customerEmail,
        order_items: orderData.items.map(item =>
            `${item.name} x ${item.quantity}`
        ).join(", "),
        total_amount: orderData.total,
        order_date: orderData.date,
        order_status: orderData.status
    };

    // Send email to Cafe Owner
    emailjs.send(
        "service_wdsrcq7",
        "template_4xhmgah",
        templateParams
    )
    .then(() => {
        console.log("Owner email sent successfully!");
    })
    .catch(error => {
        console.error("Owner email failed:", error);
    });

    // Send email to Customer
    emailjs.send(
        "service_wdsrcq7",
        "template_sar99wy",
        templateParams
    )
    .then(() => {
        console.log("Customer email sent successfully!");
    })
    .catch(error => {
        console.error("Customer email failed:", error);
    });
}
function sendOwnerWhatsApp(orderData) {

    const message = `
Hello Cafe Owner!

New Order Received!

Order ID: ${orderData.orderId}
Customer: ${orderData.customerName}
Phone: ${orderData.customerPhone}

Ordered Items:
${orderData.items.map(item =>
    `${item.name} x ${item.quantity}`
).join("\n")}

Total Amount: ₹${orderData.total}
Order Status: ${orderData.status}

- Cafe Bliss
`;

    const whatsappURL =
        `https://wa.me/${ownerWhatsApp}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
}
function sendCustomerWhatsApp(orderData) {

    const message = `
Hello ${orderData.customerName}!

Thank you for ordering from Cafe Bliss!

Your order has been confirmed.

Order ID: ${orderData.orderId}

Ordered Items:
${orderData.items.map(item =>
    `${item.name} x ${item.quantity}`
).join("\n")}

Total Amount: ₹${orderData.total}

Order Status: ${orderData.status}

Thank you!
Cafe Bliss
`;

    const customerWhatsApp =
        "91" + orderData.customerPhone;

    const whatsappURL =
        `https://wa.me/${customerWhatsApp}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
}
const menuItems = [
    {
        id: 1,
        name: "Tea",
        price: 15,
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=500"
    },
    {
        id: 2,
        name: "Coffee",
        price: 25,
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500"
    },
    {
        id: 3,
        name: "Samosa",
        price: 15,
        category: "Snacks",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500"
    },
    {
        id: 4,
        name: "Vadai",
        price: 10,
        category: "Snacks",
        image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=500"
    },
    {
        id: 5,
        name: "Bajji",
        price: 15,
        category: "Snacks",
        image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=500"
    },
    {
        id: 6,
        name: "Veg Puff",
        price: 20,
        category: "Snacks",
        image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=500"
    },
    {
        id: 7,
        name: "Onion Pakoda",
        price: 25,
        category: "Snacks",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500"
    }
];


// Shopping Cart

let cart = [];


// Display Menu

function displayMenu() {

    const menuContainer = document.getElementById("menuContainer");

    menuContainer.innerHTML = "";

    menuItems.forEach(item => {

        menuContainer.innerHTML += `
            <div class="menu-card">

                <img src="${item.image}" alt="${item.name}">

                <h3>${item.name}</h3>

                <p>₹${item.price}</p>

                <button onclick="addToCart(${item.id})">
                    Add to Cart
                </button>

            </div>
        `;

    });

}


// Add Items to Cart

function addToCart(id) {

    const item = menuItems.find(product => product.id === id);

    const existingItem = cart.find(product => product.id === id);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...item,
            quantity: 1
        });

    }

    displayCart();

}


// Display Cart


function displayCart() {

    const cartItems = document.getElementById("cartItems");

    let total = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty.";
    }

    cart.forEach(item => {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        cartItems.innerHTML += `
            <div class="cart-item">

                <div>
                    <strong>${item.name}</strong>
                    <p>₹${item.price} × ${item.quantity}</p>
                </div>

                <div class="cart-actions">

                    <button onclick="changeQuantity(${item.id}, -1)">
                        −
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                    <button onclick="removeItem(${item.id})">
                        Remove
                    </button>

                </div>

                <strong>₹${itemTotal}</strong>

            </div>
        `;

    });

    document.getElementById("totalAmount").textContent = total;

}


// Change Quantity

function changeQuantity(id, amount) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        removeItem(id);

    } else {

        displayCart();

    }

}


// Remove Item

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    displayCart();

}



// Initial Display

displayMenu();
displayCart();

// Checkout Button

document.getElementById("checkoutBtn").addEventListener("click", function () {

    if (cart.length === 0) {
        alert("Please add items to your cart!");
        return;
    }

    document.getElementById("customerName").focus();

    document.getElementById("customer-section")?.scrollIntoView({
        behavior: "smooth"
    });

});


// Place Order and Generate Bill

document.getElementById("placeOrderBtn").addEventListener("click", function () {

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const email = document.getElementById("customerEmail").value.trim();

    if (cart.length === 0) {
        alert("Please add items to your cart!");
        return;
    }

    if (!name || !phone || !email) {
        alert("Please fill all customer details!");
        return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
        alert("Enter a valid 10-digit Indian mobile number!");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Enter a valid email address!");
        return;
    }

    let total = 0;

    let billItems = "";

    cart.forEach(item => {

        const amount = item.price * item.quantity;

        total += amount;

        billItems += `
            <tr>
                <td>${item.name}</td>
                <td>${item.quantity}</td>
                <td>₹${item.price}</td>
                <td>₹${amount}</td>
            </tr>
        `;

    });

    const orderId = "CAFE" + Date.now();

const orderData = {
    orderId: orderId,
    customerName: name,
    customerPhone: phone,
    customerEmail: email,
    items: cart.map(item => ({
        name: item.name,
        price: item.price,
        quantity: item.quantity
    })),
    total: total,
    date: new Date().toLocaleString("en-IN"),
    status: "Pending"
};

let orders = JSON.parse(
    localStorage.getItem("cafeOrders") || "[]"
);

orders.push(orderData);

localStorage.setItem(
    "cafeOrders",
    JSON.stringify(orders)
);

displayOrderHistory();
sendOrderEmails(orderData);
sendOwnerWhatsApp(orderData);
sendCustomerWhatsApp(orderData);


    const date = new Date().toLocaleString("en-IN");

    document.getElementById("billReceipt").innerHTML = `

        <div class="receipt">

            <h2>☕ Cafe Bliss</h2>

            <h3>Order Receipt</h3>

            <hr>

            <p><strong>Order ID:</strong> ${orderId}</p>
            <p><strong>Customer:</strong> ${name}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Date:</strong> ${date}</p>

            <hr>

            <table>
                <tr>
                    <th>Item</th>
                    <th>Qty</th>
                    <th>Price</th>
                    <th>Amount</th>
                </tr>

                ${billItems}

            </table>

            <hr>

            <h3>Total Amount: ₹${total}</h3>

            <p>Thank you for visiting Cafe Bliss!</p>

            <button onclick="window.print()">
                Print Bill
            </button>

        </div>

    `;

    document.getElementById("billReceipt").scrollIntoView({
        behavior: "smooth"
    });

});

// Display Order History


function displayOrderHistory() {

    const history = document.getElementById("orderHistory");

    const orders = JSON.parse(
        localStorage.getItem("cafeOrders") || "[]"
    );

    if (orders.length === 0) {
        history.innerHTML = "No orders yet.";
        return;
    }

    history.innerHTML = "";

    orders.slice().reverse().forEach(order => {

        history.innerHTML += `
            <div class="history-card">

                <h3>Order ID: ${order.orderId}</h3>

                <p>Customer: ${order.customerName}</p>

                <p>Phone: ${order.customerPhone}</p>

                <p>Date: ${order.date}</p>

                <p>Total: ₹${order.total}</p>

                <h4>Ordered Items</h4>

                ${order.items.map(item => `
                    <p>
                        ${item.name} × ${item.quantity}
                        = ₹${item.price * item.quantity}
                    </p>
                `).join("")}

                <div class="status-section">

                    <label>Order Status:</label>

                    <select
                        onchange="updateOrderStatus('${order.orderId}', this.value)"
                    >
                        <option value="Pending"
                            ${order.status === "Pending" ? "selected" : ""}>
                            Pending
                        </option>

                        <option value="Preparing"
                            ${order.status === "Preparing" ? "selected" : ""}>
                            Preparing
                        </option>

                        <option value="Completed"
                            ${order.status === "Completed" ? "selected" : ""}>
                            Completed
                        </option>

                    </select>

                </div>

            </div>
        `;

    });

}


// Update Order Status

function updateOrderStatus(orderId, newStatus) {

    let orders = JSON.parse(
        localStorage.getItem("cafeOrders") || "[]"
    );

    orders = orders.map(order => {

        if (order.orderId === orderId) {
            order.status = newStatus;
        }

        return order;

    });

    localStorage.setItem(
        "cafeOrders",
        JSON.stringify(orders)
    );

    displayOrderHistory();


}
displayMenu();
displayCart();
displayOrderHistory();