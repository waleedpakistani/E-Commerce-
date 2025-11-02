const statusDropdown = document.getElementById("status-dropdown");
const statusButton = document.querySelector("#btn");

async function updateButtonText(orderId) {
  try {
    await axios.get("http://localhost:3000/orders?orderId=" + orderId);
    const selectedStatus = statusDropdown.value;
    if (selectedStatus === "pending") {
      statusButton.textContent = "Pending";
      statusButton.style.backgroundColor = "#f0ad4e";
    } else if (selectedStatus === "delivered") {
      statusButton.textContent = "Delivered";
      statusButton.style.backgroundColor = "#5cb85c";
    }
    await axios.patch("http://localhost:3000/orders?customerId=" + orderId, {
      selectedStatus,
    });
  } catch (e) {
    console.log(e);
  }
}

updateButtonText();

statusDropdown.addEventListener("change", updateButtonText);
