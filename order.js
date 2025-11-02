async function OrderHistory(customerId) {
  let order = document.getElementById("order");
  order.style.display = "none";

  try {
    const response = await axios.get(
      "http://localhost:3000/orders?customerId=" + customerId
    );
    const orders = response.data;
    let html = "";

    for (var i = 0; i < orders.length; i++) {
      var elm = orders[i];
      var totalPrice = 0;

      for (var j = 0; j < elm.products.length; j++) {
        var productId = elm.products[j];

        var productResponse = await axios.get(
          "http://localhost:3000/products/" + productId
        );
        var product = productResponse.data;

        totalPrice += product.price;
      }

      html += `
          <div class="wrap">
            <p class="ordername">Order #${elm.id}</p>
            <p class="date"> ${elm.formattedDate}</p>
            <p class="amount">RS.${totalPrice}</p>
            
          <a href="customerdetail.html" class="detail">Details</a>
           
          </div>
         
        `;
    }

    document.getElementById("productList").innerHTML = html;
  } catch (e) {
    console.error("Error fetching order history:", e);
    order.style.display = "block";
  }
}

window.onload = function () {
  var customerId = localStorage.getItem("customerId");
  if (customerId) {
    OrderHistory(customerId);
  } else {
    console.log("customerId not found in localStorage");
  }
};
