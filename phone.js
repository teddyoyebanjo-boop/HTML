let cart = [];
let total = 0;

function addToCart(name, price) {
  cart.push({ name, price });
  total += price;
  document.getElementById("cartCount").innerText = cart.length;
}

function openCart() {
  document.getElementById("cartModal").style.display = "block";
  renderCart();
}

function closeCart() {
  document.getElementById("cartModal").style.display = "none";
}

function renderCart() {
  const items = document.getElementById("cartItems");
  items.innerHTML = "";

  cart.forEach(item => {
    items.innerHTML += `<p>${item.name} - ₦${item.price.toLocaleString()}</p>`;
  });

  document.getElementById("cartTotal").innerText = total.toLocaleString();
}

function checkout() {
  let message = "Hello, I want to order:\n";
  cart.forEach(i => message += `- ${i.name} ₦${i.price}\n`);
  message += `Total: ₦${total}`;

  window.open(
    `https://wa.me/2349150680250?text=${encodeURIComponent(message)}`,
    "_blank"
  );
}
