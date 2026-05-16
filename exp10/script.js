const products = [
  {id:1, name:"Apple", price:100},
  {id:2, name:"Banana", price:50},
  {id:3, name:"Milk", price:60}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];


function showProducts() {
  const pDiv = document.getElementById("products");
  pDiv.innerHTML = "";

  products.forEach(p => {
    pDiv.innerHTML += `
      <div>
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add</button>
      </div>
    `;
  });
}


function addToCart(id) {
  const item = cart.find(p => p.id === id);

  if(item) item.qty++;
  else {
    const product = products.find(p => p.id === id);
    cart.push({...product, qty:1});
  }

  updateCart();
}


function updateCart() {
  localStorage.setItem("cart", JSON.stringify(cart));

  const cDiv = document.getElementById("cart");
  cDiv.innerHTML = "";

  let total = 0;

  cart.forEach(item => {
    total += item.price * item.qty;

    cDiv.innerHTML += `
      <div>
        ${item.name} - ${item.qty}
        <button onclick="removeItem(${item.id})">Remove</button>
      </div>
    `;
  });

  document.getElementById("total").innerText = total;
}


function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}


function checkout() {
  if(cart.length === 0) {
    alert("Cart is empty");
    return;
  }

  orders.push([...cart]);
  localStorage.setItem("orders", JSON.stringify(orders));

  cart = [];
  updateCart();
  showOrders();

  alert("Order placed!");
}


function showOrders() {
  const oDiv = document.getElementById("orders");
  oDiv.innerHTML = "";

  orders.forEach((order, index) => {
    oDiv.innerHTML += `<p>Order ${index+1}: ${order.map(i => i.name).join(", ")}</p>`;
  });
}


showProducts();
updateCart();
showOrders();