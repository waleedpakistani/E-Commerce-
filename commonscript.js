if (!localStorage.getItem("email") || !localStorage.getItem("userId")) {
  window.location.href = "signin.html";
}

function LogOut() {
  localStorage.removeItem("email");
  localStorage.removeItem("userId");
  localStorage.clear();
  window.location.href = "signin.html";
}

function AddProducts() {
  window.location.href = "productsadd.html";
}
