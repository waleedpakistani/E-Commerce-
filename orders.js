function SearchOrders() {
  let searchInput = document.getElementById("searchInput").value.trim();
  let tablebody = document.getElementById("tablebody");
  let rows = tablebody.getElementsByTagName("tr");

  for (let i = 0; i < rows.length; i++) {
    const orderName = rows[i].getElementsByTagName("td")[0];
    if (orderName) {
      const text = orderName.textContent || orderName.innerText;
      rows[i].style.display = text.toLowerCase().includes(searchInput)
        ? ""
        : "none";
    }
  }
}
