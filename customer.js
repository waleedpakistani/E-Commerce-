async function ShowOrderDetails(customerId) {
  try {
    const response = await axios.get(
      `http://localhost:3000/cart?customerId=${customerId}`
    );
    const cart = response.data;
    let html = "";
    let subtotal = 0;

    for (let i = 0; i < cart.length; i++) {
      let elm = cart[i];

      const productResponse = await axios.get(
        `http://localhost:3000/products/${elm.productId}`
      );
      const product = productResponse.data;
      subtotal += product.price;

      html += `
      
        <div class="product-item">
          <p class="product">${product.productTitle}</p>
          <p class="price">Rs. ${product.price}</p>
        </div>
      `;
    }

    html += `
      <hr class="hr"/>
      <p class="totalprice">Total</p>
      <p class="price">Rs. ${subtotal}</p>
    `;

    document.getElementById("productList").innerHTML = html;

    ShowCustomerOrderDetails(customerId);
  } catch (e) {
    console.log("Error loading order details:", e);
  }
}

async function ShowCustomerOrderDetails(customerId) {
  try {
    const response = await axios.get(
      `http://localhost:3000/orders?customerId=${customerId}`
    );
    const orders = response.data;

    let html = "";

    html += `<h3 class="items">Shipping</h3>`;

    for (let i = 0; i < orders.length; i++) {
      let elm = orders[i];

      html += `
        
        <p class="name"><b>Name:</b> ${elm.customername}</p>
        <p class="address"><b>Address:</b> ${elm.customeraddress}</p>
        <p class="city"><b>City:</b> ${elm.customercity}</p>
        <p class="country"><b>Country:</b> ${elm.customercountry}</p>
        <p class="code"><b>Postal Code:</b> ${elm.customercode}</p>
        <p class="date"><b>Order Date:</b> ${elm.formattedDate}</p>
      `;
    }

    document.getElementById("productList").innerHTML += html;
  } catch (e) {
    console.log("Error loading customer order details:", e);
  }
}

window.onload = function () {
  const customerId = localStorage.getItem("customerId");
  if (customerId) {
    ShowOrderDetails(customerId);
  } else {
    console.log("customerId not found in localStorage");
  }
};
