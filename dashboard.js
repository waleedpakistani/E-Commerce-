window.onload = async function () {
  let userId = localStorage.getItem("userId");
  let customerId = localStorage.getItem("customerId");
  try {
    const response = await axios.get(
      `http://localhost:3000/products?userId=${userId}`
    );

    const response1 = await axios.get(
      `http://localhost:3000/category?userId=${userId}`
    );
    const response2 = await axios.get(
      "http://localhost:3000/orders?customerId=" + customerId
    );

    const products = response.data;
    const categories = response1.data;
    const orders = response2.data;

    document.querySelectorAll(".price")[0].textContent = products.length;
    document.querySelectorAll(".category1")[0].textContent = categories.length;
    document.querySelectorAll(".price1")[0].textContent = orders.length;
  } catch (e) {
    console.log(e);
  }
};
