async function ShowProducts(userId) {
  try {
    const response = await axios.get(
      `http://localhost:3000/products?userId=${userId}`
    );
    const showcategory = await axios.get(
      `http://localhost:3000/category?userId=${userId}`
    );

    const products = response.data;
    const categories = showcategory.data;

    let html = "";

    for (let product of products) {
      let categoryName = "Unknown";

      for (let category of categories) {
        if (String(category.id) === String(product.categoryId)) {
          categoryName = category.categoryName;
          break;
        }
      }

      html += '<div class="wrap">';
      html += '<h3 class="shirtname">' + product.productTitle + "</h3>";
      html +=
        '<img src="' +
        product.producturl +
        '" class="image" alt="' +
        product.productTitle +
        '" />';
      html += '<p class="product-price">$' + product.price + "</p>";
      html += '<p class="category-name1">' + categoryName + "</p>";

      html += `<button onclick="addToCart('${product.id}')" class="add-to-cart-btn">Add to Cart</button>`;

      html += "</div>";
    }

    const productListDiv = document.getElementById("productList");
    if (productListDiv) {
      productListDiv.innerHTML = html;
    }
  } catch (error) {
    console.log("Error fetching products:", error);
  }
}

window.onload = async function () {
  let categorySelect = document.getElementById("categorySelect");

  let userId = localStorage.getItem("userId");

  try {
    let response = await axios.get(
      `http://localhost:3000/category?userId=${userId}`
    );
    const categories = response.data;

    let html = '<option value="">Select Category</option>';

    for (let i = 0; i < categories.length; i++) {
      let elm = categories[i];

      html += `<option value="${elm.id}">${elm.categoryName}</option>`;
    }

    categorySelect.innerHTML = html;
  } catch (e) {
    console.log(e);
  }

  if (userId) {
    ShowProducts(userId);
  }
};
