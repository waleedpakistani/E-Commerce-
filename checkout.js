async function ShowCustomerDetails(customerId) {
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

      html += `<p class="product">${product.productTitle}</p>
                 <p class="price">${product.price}</p>
                 `;
    }
    html += `
    <hr class="hr"/>
    <p class="totalprice">Total </p>
    <p class="price">${subtotal}</p>;
  
    <label for="FullName" class="name">Full name</label>
    <br />
    <input type="text" id="customername" />
    <br />
  
    <label for="Address" class="address">Address</label>
    <br />
    <input type="text" id="customeraddress" />
    <br />
  
    <label for="City" class="city">City</label>
    <br />
    <input type="text" id="customercity" />
    <br />
  
    <label for="Country" class="country">Country</label>
    <br />
    <input type="text" id="customercountry" />
  
    <label for="Postalcode" class="code">Postal code</label>
    <br />
    <input type="text" id="customercode" />
    <button id="btn" type="button" onclick="PlaceOrder()">Place Order</button>
  `;

    document.getElementById("productList").innerHTML = html;
  } catch (e) {
    console.log(e);
  }
}

window.onload = function () {
  const customerId = localStorage.getItem("customerId");
  if (customerId) {
    ShowCustomerDetails(customerId);
  } else {
    console.log("customerId not found");
  }
};
async function PlaceOrder() {
  let customername = document.getElementById("customername").value.trim();
  let customeraddress = document.getElementById("customeraddress").value.trim();
  let customercity = document.getElementById("customercity").value.trim();
  let customercountry = document.getElementById("customercountry").value.trim();
  let customercode = document.getElementById("customercode").value.trim();

  const customerId = localStorage.getItem("customerId");

  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
  });

  if (
    !customername ||
    !customeraddress ||
    !customercity ||
    !customercountry ||
    !customercode
  ) {
    alert("Please fill out all the fields");
    return;
  }

  try {
    const cartResponse = await axios.get(
      "http://localhost:3000/cart?customerId=" + customerId
    );
    const cartItems = cartResponse.data;

    var productIds = [];
    for (var i = 0; i < cartItems.length; i++) {
      productIds.push(cartItems[i].productId);
    }

    const orderdetail = {
      status: "pending",
      customerId: customerId,
      customername: customername,
      customeraddress: customeraddress,
      customercity: customercity,
      customercountry: customercountry,
      customercode: customercode,
      formattedDate: formattedDate,
      products: productIds,
    };

    await axios.post("http://localhost:3000/orders", orderdetail);

    // for (let item of cartItems) {
    //   await axios.delete(`http://localhost:3000/cart/${item.id}`);
    // }

    alert("Order placed successfully!");

    window.location.href = "customerdetail.html";
  } catch (e) {
    console.error(e);
    alert("Something went wrong while placing the order.");
  }
}
