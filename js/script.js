// SELECT ELEMENTS

const menuBtn = document.getElementById("menu-btn");

const mobileMenu = document.getElementById("mobile-menu");

const menuLinks = mobileMenu.querySelectorAll("a");


// OPEN AND CLOSE MENU

menuBtn.addEventListener("click", () => {

    mobileMenu.classList.toggle("hidden");

});


// CLOSE MENU AFTER CLICKING A LINK

menuLinks.forEach(link => {

    link.addEventListener("click", () => {

        mobileMenu.classList.add("hidden");

    });

});

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {

    console.log("Button clicked!");
    console.log("Product:", name);
    console.log("Price:", price);

    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    saveCart();
    renderCart();
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function renderCart() {

    const cartItems = document.getElementById("cart-items");

    const cartTotal = document.getElementById("cart-total");

    const cartCount = document.getElementById("cart-count");

    const cartCountMobile = document.getElementById("cart-count-mobile");

    cartCount.textContent = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    cartCountMobile.textContent = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        cartItems.innerHTML += `
        
        <div class="bg-white p-5 rounded-lg shadow flex justify-between items-center">

            <div>
                <h3 class="font-bold">${item.name}</h3>

                <p class="text-gray-500">
                    KSh ${item.price} × ${item.quantity}
                </p>
            </div>

            <div class="flex gap-3 items-center">

                <button onclick="changeQuantity(${index}, -1)"
                    class="bg-gray-200 px-3 py-1 rounded">
                    -
                </button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${index}, 1)"
                    class="bg-orange-500 text-white px-3 py-1 rounded">
                    +
                </button>

            </div>

        </div>

        `;
    });

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <p class="text-gray-500 text-center">
                Your cart is currently empty.
            </p>
        `;
    }

    cartTotal.textContent = total;
}

function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    renderCart();
}

function checkout() {

    const customerName = document.getElementById("customer-name").value;

    const customerPhone = document.getElementById("customer-phone").value;

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    if (!customerName || !customerPhone) {
        alert("Please enter your name and phone number.");
        return;
    }

    let orderMessage = `Hello Savanna Bites!

    Customer: ${customerName}
    Phone: ${customerPhone}

    My Order:
    `;

    let total = 0;

    cart.forEach(item => {

        orderMessage += `\n${item.name} x ${item.quantity} = KSh ${item.price * item.quantity}`;

        total += item.price * item.quantity;

    });

    orderMessage += `\n\nTotal: KSh ${total}`;

    const businessNumber = "254748483840";

    const whatsappURL = `https://wa.me/${businessNumber}?text=${encodeURIComponent(orderMessage)}`;

    window.open(whatsappURL, "_blank");

}
renderCart();