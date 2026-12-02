
let total = 0;

function addToCart(name, price) {

    // Find the cart
    let cart = document.getElementById("cart");

    // Create a new list item
    let item = document.createElement("li");

    // Add coffee name and price
    item.textContent = name + " - Rs. " + price;

    // Put item inside cart
    cart.appendChild(item);

    // Update total
    total = total + price;

    // Display total
    document.getElementById("total").textContent = total;
}

function checkout() {

    if (total === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Your order has been placed! Total: Rs. " + total);

        // Clear cart
        document.getElementById("cart").innerHTML = "";

        // Reset total
        total = 0;
        document.getElementById("total").textContent = total;
    }
}
