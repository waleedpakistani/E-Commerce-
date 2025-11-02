async function CreateCustomerAccount() {
  let email1 = document.getElementById("email1").value.trim();
  let password1 = document.getElementById("password1").value.trim();
  let emailerror = document.getElementById("emailerror");
  let passworderror = document.getElementById("passworderror");

  emailerror.style.display = "none";
  passworderror.style.display = "none";

  let isvalid = true;

  if (email1 === "") {
    emailerror.innerHTML = "Please enter your email address";
    emailerror.style.display = "block";
    isvalid = false;
  }

  if (password1 === "") {
    passworderror.innerHTML = "Please enter your password";
    passworderror.style.display = "block";
    isvalid = false;
  }

  if (!isvalid) return;

  try {
    await axios.post("http://localhost:3000/customers", {
      email: email1,
      password: password1,
    });
  } catch (e) {
    console.log("Account creation failed:", e);
  }
}

async function LoginCustomerAccount() {
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let emailerror1 = document.getElementById("emailerror1");
  let passworderror1 = document.getElementById("passworderror1");
  let invaliddata = document.getElementById("invaliddata");

  emailerror1.style.display = "none";
  passworderror1.style.display = "none";
  invaliddata.style.display = "none";

  let isvalid = true;

  if (email === "") {
    emailerror1.innerHTML = "Please enter your email address";
    emailerror1.style.display = "block";
    isvalid = false;
  }

  if (password === "") {
    passworderror1.innerHTML = "Please enter your password";
    passworderror1.style.display = "block";
    isvalid = false;
  }

  if (!isvalid) return;

  try {
    const response = await axios.get("http://localhost:3000/customers", {
      params: {
        email: email,
        password: password,
      },
    });

    const users = response.data;

    if (users.length === 0) {
      invaliddata.innerText = "Invalid email or password";
      invaliddata.style.display = "block";
    } else {
      localStorage.setItem("email", users[0].email);
      console.log(users[0].email);

      localStorage.setItem("customerId", users[0].id);
      console.log(users[0].id);

      alert("Login successfully!");
      window.location.href = "mainproducts.html";
    }
  } catch (e) {
    console.log("Login error:", e);
    invaliddata.innerText = "Server error. Please try again later.";
    invaliddata.style.display = "block";
  }
}

function logout() {
  localStorage.removeItem("customerId");
  localStorage.removeItem("email");
  window.location.href = "login.html";
}

window.onload = function () {
  const isLoggedIn = localStorage.getItem("customerId");

  const loginLink = document.getElementById("loginLink");
  const createLink = document.getElementById("createLink");
  const logoutLink = document.getElementById("logoutLink");

  if (isLoggedIn) {
    if (loginLink) loginLink.style.display = "none";
    if (createLink) createLink.style.display = "none";
    if (logoutLink) logoutLink.style.display = "inline-block";
  } else {
    if (loginLink) loginLink.style.display = "inline-block";
    if (createLink) createLink.style.display = "inline-block";
    if (logoutLink) logoutLink.style.display = "none";
  }
};
