async function ShowCartPage(customerId) {
  document.getElementById("continue").style.display = "block";
  try {
    const response = await axios.get(
      `http://localhost:3000/cart?customerId=${customerId}`
    );
    const cart = response.data;

    let html = "";

    if (cart.length === 0) {
      html += `<p class="text">Your cart is empty.</p>`;
      document.getElementById("productList").innerHTML = html;
      return;
    }

    let subtotal = 0;

    for (let i = 0; i < cart.length; i++) {
      const cartItem = cart[i];
      const productResponse = await axios.get(
        `http://localhost:3000/products/${cartItem.productId}`
      );
      const product = productResponse.data;
      subtotal += product.price;

      html += `
        <div id="container">
          <h3 id="productname">${product.productTitle}</h3>
          <p id="price">${product.price} x 1 = ${product.price}</p>
          <input type="number" class="textrate" min="1" step="1" value="${cartItem.quantity}" onchange="UpdateQuantity('${cartItem.id}')"/>
          <button id="btn" onclick="Remove('${cartItem.id}')">Remove</button>
        </div>
        <hr id="hr"/>
      `;
    }

    html += `
      <h4 id="total">Subtotal</h4>
      <p id="subprice">${subtotal}</p>
      <button id="btn1" onclick="ShowCustomerDetails()">Proceed to CheckOut</button>
    `;

    document.getElementById("productList").innerHTML = html;
  } catch (e) {
    console.error("Error loading cart:", e);
  }
}

window.onload = function () {
  const customerId = localStorage.getItem("customerId");
  if (customerId) {
    ShowCartPage(customerId);
  } else {
    console.log("customerId not found");
  }
};

async function Remove(id) {
  if (!id) {
    alert("Invalid cart Id");
    return;
  }

  if (!confirm("Are you sure you want to delete this cart item?")) {
    return;
  }

  try {
    await axios.delete(`http://localhost:3000/cart/${id}`);
    alert("Cart Item deleted successfully!");
    const customerId = localStorage.getItem("customerId");
    await ShowCartPage(customerId);
  } catch (e) {
    console.log(e);
  }
}
