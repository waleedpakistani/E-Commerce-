async function addToCart(productId) {
  try {
    const customerId = localStorage.getItem("customerId");

    await axios.post("http://localhost:3000/cart", {
      customerId,
      productId,
      quantity: 1,
    });
  } catch (error) {
    console.error("Error adding to cart:", error);
    alert("Failed to add product to cart.");
  }
}
