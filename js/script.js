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
let checkoutInProgress = false;
function checkout() {
    if (checkoutInProgress) {
    return;
    }
    const orderNotice = document.getElementById("order-notice");

    orderNotice.classList.add("hidden");
    // CUSTOMER DETAILS
    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();

    const location = document.getElementById("delivery-location").value.trim();
    const building = document.getElementById("delivery-building").value.trim();
    const landmark = document.getElementById("delivery-landmark").value.trim();

    const timeOption = document.getElementById("delivery-time-option").value;

    const date = document.getElementById("delivery-date").value;
    const time = document.getElementById("delivery-time").value;

    const instructions = document.getElementById("delivery-instructions").value.trim();

    const latitude = document.getElementById("customer-latitude").value;
    const longitude = document.getElementById("customer-longitude").value;


    // CHECK EMPTY CART
    if (!cart || cart.length === 0) {
        alert("Your cart is empty. Please add items before checkout.");
        return;
    }


    // VALIDATE CUSTOMER DETAILS
    if (!name || !phone || !location) {
        alert("Please enter your name, phone number and delivery location.");
        return;
    }

    // VALIDATE KENYAN PHONE NUMBER
    const phonePattern = /^(?:\+254|254|0)(?:7\d{8}|1\d{8})$/;

    const cleanPhone = phone.replace(/[\s-]/g, "");

    if (!phonePattern.test(cleanPhone)) {
        alert("Please enter a valid Kenyan phone number.");
        return;
    }
    
    // VALIDATE SCHEDULED DELIVERY
    if (timeOption === "Schedule") {

        if (!date || !time) {
            alert("Please select your delivery date and time.");
            return;
        }

        const selectedDateTime = new Date(`${date}T${time}`);
        const currentDateTime = new Date();

        if (selectedDateTime <= currentDateTime) {
            alert("Please select a future delivery date and time.");
            return;
        }

    }



    // BUILD ORDER ITEMS
    let orderItems = "";
    let total = 0;

    cart.forEach((item, index) => {

        const subtotal = item.price * item.quantity;

        total += subtotal;

        orderItems += `${index + 1}. ${item.name}
   Quantity: ${item.quantity}
   Price: KSh ${subtotal.toLocaleString("en-KE")}

`;

    });


    // DELIVERY INFORMATION
    let deliveryDetails = `
*DELIVERY DETAILS*

Customer: ${name}
Phone: ${phone}
Location: ${location}
Building/House: ${building || "Not provided"}
Nearby Landmark: ${landmark || "Not provided"}
`;


    if (timeOption === "ASAP") {

        deliveryDetails += `
Requested Delivery: As Soon As Possible`;

    } else {

        deliveryDetails += `
Delivery Date: ${date}
Delivery Time: ${time}`;

    }


    if (latitude && longitude) {

        deliveryDetails += `
GPS Location: https://www.google.com/maps?q=${latitude},${longitude}`;

    }


    deliveryDetails += `
Special Instructions: ${instructions || "None"}`;


    // COMPLETE WHATSAPP MESSAGE
    const message = `
*NEW SAVANNA BITES ORDER*

*ORDER ITEMS*

${orderItems}

*ORDER TOTAL: KSh ${total.toLocaleString("en-KE")}*

${deliveryDetails}

Thank you for ordering from Savanna Bites!
`;


    // RESTAURANT WHATSAPP NUMBER
    const whatsappNumber = "254748483840";

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    const checkoutButton = document.getElementById("checkout-btn");

const whatsappWindow = window.open(whatsappURL, "_blank");

if (whatsappWindow) {
    document.getElementById("order-notice").classList.remove("hidden");
    checkoutInProgress = true;

    checkoutButton.disabled = true;
    checkoutButton.textContent = "WhatsApp Order Opened";

    checkoutButton.classList.add("opacity-50", "cursor-not-allowed");

    // Allow customer to retry after returning
    setTimeout(() => {

        checkoutInProgress = false;

        checkoutButton.disabled = false;
        checkoutButton.textContent = "Retry WhatsApp Order";

        checkoutButton.classList.remove("opacity-50", "cursor-not-allowed");

    }, 10000);

} else {

    alert("Please allow pop-ups to open WhatsApp.");

}

}
renderCart();




// DELIVERY SCHEDULING

const deliveryTimeOption = document.getElementById("delivery-time-option");

const scheduledDelivery = document.getElementById("scheduled-delivery");

const deliveryDate = document.getElementById("delivery-date");

const deliveryTime = document.getElementById("delivery-time");

// Show or hide scheduling fields
deliveryTimeOption.addEventListener("change", function () {

    if (this.value === "Schedule") {

        scheduledDelivery.classList.remove("hidden");

        deliveryDate.required = true;
        deliveryTime.required = true;

    } else {

        scheduledDelivery.classList.add("hidden");

        deliveryDate.required = false;
        deliveryTime.required = false;

    }

});



// CUSTOMER GPS LOCATION

const locationButton = document.getElementById("get-location-btn");

const latitudeInput = document.getElementById("customer-latitude");

const longitudeInput = document.getElementById("customer-longitude");

locationButton.addEventListener("click", function () {

    if (!navigator.geolocation) {
        alert("Your browser does not support location services.");
        return;
    }

    locationButton.disabled = true;
    locationButton.textContent = "Getting your location...";

    navigator.geolocation.getCurrentPosition(

        function (position) {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            latitudeInput.value = latitude;
            longitudeInput.value = longitude;

            locationButton.textContent = " Location Captured";

            locationButton.disabled = false;

            alert("Your location has been captured successfully!");

        },

        function (error) {

            locationButton.disabled = false;
            locationButton.textContent = "📍 Use My Current Location";

            if (error.code === 1) {
                alert("Location permission denied. Please allow location access.");
            } else if (error.code === 2) {
                alert("Your location is currently unavailable.");
            } else {
                alert("Unable to get your location. Please try again.");
            }

        },

        {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0
        }

    );

});


// PREVENT PAST DELIVERY DATES

const today = new Date();

const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

const minimumDate = `${year}-${month}-${day}`;

deliveryDate.setAttribute("min", minimumDate);