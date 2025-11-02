async function DisplayOrders(customerId) {
  try {
    const response = await axios.get(
      `http://localhost:3000/orders?customerId=${customerId}`
    );

    const productResponse = await axios.get(
      `http://localhost:3000/products?customerId=${customerId}`
    );

    const orders = response.data;
    const products = productResponse.data;

    let rows = "";

    for (let order of orders) {
      rows += `
          <tr>
            <td>${order.id}</td>
            <td>${order.customername}</td>
            <td>${order.formattedDate}</td>
               
            <td>0</td>
            <td>${products[0]?.price || "N/A"}</td>
       
            <td><button class="btn status-pending">Pending</button></td>
            <td>
              <button class="action-btn edit">
                <a href="orderord001.html">
                  <i class="fas fa-eye" style="color: black"></i>
                </a>
              </button>
            </td>
          </tr>
        `;
    }

    document.getElementById("categoryList").innerHTML = rows;
  } catch (e) {
    console.error("Error fetching orders:", e);
  }
}

window.onload = function () {
  const customerId = localStorage.getItem("customerId");
  if (customerId) {
    DisplayOrders(customerId);
  } else {
    console.log("No customerId found in localStorage");
  }
};
