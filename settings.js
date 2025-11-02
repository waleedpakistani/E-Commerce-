async function SaveSettings() {
  let userId = localStorage.getItem("userId");
  let storeinput = document.getElementById("storeinput").value.trim();
  let storeemail = document.getElementById("storeemail").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let text = document.getElementById("text").value.trim();
  let currency = document.getElementById("currency").value.trim();
  let textrate = document.getElementById("textrate").value.trim();
  let shippingfees = document.getElementById("shippingfees").value.trim();

  if (
    storeinput === "" ||
    storeemail === "" ||
    phone === "" ||
    text === "" ||
    currency === "" ||
    textrate === "" ||
    shippingfees === ""
  ) {
    alert("Please fill out all the fields");
    return;
  }

  const data = {
    userId,
    storeinput,
    storeemail,
    phone,
    text,
    currency,
    textrate,
    shippingfees,
  };

  try {
    const response = await axios.post("http://localhost:3000/settings", data);
    alert("Settings saved successfully!");
    console.log("Saved data:", response.data);
  } catch (error) {
    console.error("Error saving settings:", error);
    alert("An error occurred while saving settings.");
  }
}
