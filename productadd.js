function CancelProduct() {
  window.location.href = "products.html";
}

async function CreateProduct() {
  let userId = localStorage.getItem("userId");

  let productTitle = document.getElementById("producttitle").value.trim();
  let productDescription = document
    .getElementById("productdescription")
    .value.trim();
  let priceValue = document.getElementById("price").value.trim();
  let discountValue = document.getElementById("discount").value.trim();
  let producturl = document.getElementById("producturl").value.trim();
  let categorySelect = document.getElementById("categorySelect");
  let categoryId = categorySelect.value;

  if (
    !productTitle ||
    !productDescription ||
    !priceValue ||
    !producturl ||
    !categoryId
  ) {
    alert("Please fill out all required fields");
    return;
  }

  const price = Number(priceValue);
  const discount = discountValue ? Number(discountValue) : 0;

  if (isNaN(price) || price <= 0) {
    alert("Please enter a valid price greater than 0");
    return;
  }

  if (discount < 0) {
    alert("Discount cannot be negative");
    return;
  }

  const productData = {
    userId,
    categoryId,
    productTitle,
    productDescription,
    price,
    discount,
    producturl,
  };

  try {
    await axios.post("http://localhost:3000/products", productData);
    alert("Product created successfully!");
    window.location.href = "products.html";
  } catch (e) {
    console.error("Error creating product:", e);
    alert("Failed to create product.");
  }
}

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

    let rows = "";

    for (let product of products) {
      let categoryName = null;
      let matchedCategory = null;

      for (let i = 0; i < categories.length; i++) {
        if (String(categories[i].id) === String(product.categoryId)) {
          categoryName = categories[i].categoryName;
          matchedCategory = categories[i];
          break;
        }
      }

      if (matchedCategory) {
        console.log(matchedCategory);
      } else {
        console.log(
          `Category not found for product ID: ${product.id} with CategoryId: ${product.categoryId}`
        );
      }

      rows += `
        <tr>
          <td><img src="${product.producturl}" alt="${
        product.productTitle
      }" style="width: 50px; height: 20px;" /></td>
          <td>${product.productTitle}</td>
          <td>${product.productDescription}</td>
          <td>${
            categoryName || product.categoryId
          }</td>  <!-- Category name ya id -->
          <td>${product.price}</td>
          <td>${product.discount}</td>
          <td>
            <button class="action-btn edit" onclick="openEditPopup(
              '${product.id}',
              \`${product.productTitle}\`,
              \`${product.productDescription}\`,
              '${product.categoryId}',
              '${product.price}',
              '${product.discount}',
              \`${product.producturl}\`
            )" title="Edit">
              <i class="fas fa-edit"></i>
            </button>
            <button class="action-btn delete" onclick="DeleteProduct('${
              product.id
            }')" title="Delete">
              <i class="fas fa-trash-alt"></i>
            </button>
          </td>
        </tr>
      `;
    }

    const tableBody = document.getElementById("productsTableBody");
    if (tableBody) {
      tableBody.innerHTML = rows;
    }
  } catch (error) {
    console.error("Error loading products:", error);
  }
}

function AddProducts() {
  window.location.href = "productsadd.html";
}

async function DeleteProduct(id) {
  if (!id) {
    alert("Invalid product id");
    return;
  }

  if (!confirm("Are you sure you want to delete this product?")) {
    return;
  }

  try {
    await axios.delete(`http://localhost:3000/products/${id}`);
    alert("Product deleted successfully");
    const userId = localStorage.getItem("userId");
    await ShowProducts(userId);
  } catch (e) {
    console.log(e);
  }
}

function searchProducts() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const table = document.getElementById("productsTableBody");
  const rows = table.getElementsByTagName("tr");

  for (let i = 0; i < rows.length; i++) {
    const productName = rows[i].getElementsByTagName("td")[1];
    if (productName) {
      const text = productName.textContent || productName.innerText;
      rows[i].style.display = text.toLowerCase().includes(input) ? "" : "none";
    }
  }
}

function openEditPopup(id, producttitle, productdescription) {
  document.getElementById("editPopup").style.display = "flex";

  document.getElementById("editProductName").value = producttitle;
  document.getElementById("editProductDescription").value = productdescription;

  localStorage.setItem("editProductId", id);
}

function closeEditPopup() {
  document.getElementById("editPopup").style.display = "none";
}

async function UpdateProduct() {
  const id = localStorage.getItem("editProductId");
  const userId = localStorage.getItem("userId");

  const productTitle = document.getElementById("editProductName").value.trim();
  const productDescription = document
    .getElementById("editProductDescription")
    .value.trim();

  if (!productTitle || !productDescription) {
    alert("Please fill out all fields.");
    return;
  }

  try {
    await axios.patch(`http://localhost:3000/products/${id}`, {
      productTitle,
      productDescription,
    });

    alert("Product updated successfully.");
    closeEditPopup();
    ShowProducts(userId);
  } catch (e) {
    console.error("Error updating product:", e);
    alert("Failed to update product.");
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
