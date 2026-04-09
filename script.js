const PRICE_PER_BREAD = 3;

const quantityInput = document.getElementById("quantity");
const totalDisplay = document.getElementById("total");
const payBtn = document.getElementById("payBtn");

quantityInput.addEventListener("input", () => {
  const quantity = quantityInput.value;
  totalDisplay.innerText = quantity * PRICE_PER_BREAD || 0;
});

function loadLastOrder() {
  const order = JSON.parse(localStorage.getItem("order"));
  if (order) {
    document.getElementById("lastOrder").innerHTML = `
      <div class="card">
        <b>${order.name}</b><br>
        Bread: ${order.bread}<br>
        Quantity: ${order.quantity}<br>
        Total: $${order.total}
      </div>
    `;
  }
}

payBtn.addEventListener("click", async () => {
  const name = document.getElementById("name").value;
  const bread = document.getElementById("bread").value;
  const quantity = parseInt(quantityInput.value);

  if (!name || !bread || !quantity) {
    alert("Please fill all fields");
    return;
  }

  const total = quantity * PRICE_PER_BREAD;
  localStorage.setItem("order", JSON.stringify({ name, bread, quantity, total }));

  // Call your backend API (Render) to create Stripe session
  const res = await fetch("https://YOUR_BACKEND_URL/create-checkout-session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, bread, quantity })
  });

  const session = await res.json();
  const stripe = Stripe("pk_test_51TK8BLHGP0Qq55Jg0iJFiekFGnM4zRT8rPYyNor1gI7EvO1EIJC4stFByXuvNg7sVDQKrZjQlWVZwqfxVnry1qZs00Xm8FaElc");
  stripe.redirectToCheckout({ sessionId: session.id });
});

loadLastOrder();