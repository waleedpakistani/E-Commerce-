function openPopup() {
  document.getElementById("popup").style.display = "flex";

  document.getElementById("categoryName").value = "";
  document.getElementById("categoryDescription").value = "";
  document.getElementById("status-dropdown").value = "";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

function openEditPopup(id, categoryName, categoryDescription, status) {
  document.getElementById("editPopup").style.display = "flex";
  ShowCategoryEditPopup(id, categoryName, categoryDescription, status);
}

function closeEditPopup() {
  document.getElementById("editPopup").style.display = "none";
}

async function createCategory() {
  let userId = localStorage.getItem("userId");
  let categoryName = document.getElementById("categoryName").value.trim();
  let categoryDescription = document
    .getElementById("categoryDescription")
    .value.trim();
  let status = document.getElementById("status-dropdown");

  if (!categoryName || !categoryDescription || !status.value) {
    alert("Please fill out all fields.");
    return;
  }

  try {
    await axios.post("http://localhost:3000/category", {
      userId,
      categoryName,
      categoryDescription,
      status: status.value,
    });

    closePopup();
    ShowCategory(userId);
  } catch (e) {
    console.error("Error creating category:", e);
  }

  document.getElementById("categoryName").value = "";
  document.getElementById("categoryDescription").value = "";
}
async function ShowCategory(userId) {
  try {
    const response = await axios.get(
      `http://localhost:3000/category?userId=${userId}`
    );

    const productResponse = await axios.get(
      `http://localhost:3000/products?userId=${userId}`
    );

    const products = productResponse.data;
    const categories = response.data;

    let rows = "";

    for (let i = 0; i < categories.length; i++) {
      let category = categories[i];
      let totalProducts = 0;

      for (let j = 0; j < products.length; j++) {
        let product = products[j];

        if (product.categoryId === category.id) {
          totalProducts++;
        }
      }

      rows += `
        <tr>
          <td>${category.categoryName}</td>
          <td>${category.categoryDescription}</td>
          <td>${totalProducts}</td>
          <td>${category.status}</td>
          <td>
            <button class="action-btn edit"
              onclick="openEditPopup('${category.id}', '${category.categoryName}', '${category.categoryDescription}', '${category.status}')"
              title="Edit">
              <i class="fas fa-edit"></i>
            </button>
            <button class="action-btn delete"
              onclick="DeleteCategory('${category.id}')"
              title="Delete">
              <i class="fas fa-trash-alt"></i>
            </button>
          </td>
        </tr>`;
    }

    document.getElementById("categoryList").innerHTML = rows;
  } catch (error) {
    console.error("Error loading categories:", error);
  }
}

function ShowCategoryEditPopup(id, categoryName, categoryDescription, status) {
  document.getElementById("categoryName").value = categoryName;
  document.getElementById("categoryDescription").value = categoryDescription;
  document.getElementById("status-dropdown").value = status;

  localStorage.setItem("categoryId", id);
}

async function UpdateCategory() {
  let categoryId = localStorage.getItem("categoryId");
  if (!categoryId) {
    alert("No category selected for update.");
    return;
  }

  let categoryName = document.getElementById("editCategoryName").value.trim();
  let categoryDescription = document
    .getElementById("editCategoryDescription")
    .value.trim();
  let status = document.getElementById("status-dropdown").value.trim();

  if (!categoryName || !categoryDescription || !status) {
    alert("Please fill out all fields.");
    return;
  }

  try {
    await axios.patch(`http://localhost:3000/category/${categoryId}`, {
      categoryName,
      categoryDescription,
      status,
    });

    localStorage.removeItem("categoryId");

    const userId = localStorage.getItem("userId");
    await ShowCategory(userId);

    closeEditPopup();
    alert("Category updated successfully!");
  } catch (e) {
    console.error("Error updating category:", e);
    alert("Failed to update category. Please try again.");
  }
}

async function DeleteCategory(id) {
  if (!id) {
    alert("Invalid category ID.");
    return;
  }

  if (!confirm("Are you sure you want to delete this category?")) {
    return;
  }

  try {
    await axios.delete(`http://localhost:3000/category/${id}`);
    alert("Category deleted successfully.");

    const userId = localStorage.getItem("userId");
    await ShowCategory(userId);
  } catch (error) {
    console.error("Error deleting category:", error);
    alert("Failed to delete the category. Please try again.");
  }
}

function searchCategory() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const table = document.getElementById("categoryList");
  const rows = table.getElementsByTagName("tr");

  for (let i = 0; i < rows.length; i++) {
    const categoryName = rows[i].getElementsByTagName("td")[0];
    if (categoryName) {
      const text = categoryName.textContent || categoryName.innerText;
      rows[i].style.display = text.toLowerCase().includes(input) ? "" : "none";
    }
  }
}

window.onload = function () {
  const userId = localStorage.getItem("userId");
  if (userId) {
    ShowCategory(userId);
  }
};
