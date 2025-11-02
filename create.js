async function CreateAccount() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let confirmpassword = document.getElementById("confirmpassword").value.trim();
  let nameerror = document.getElementById("nameerror");
  let emailerror = document.getElementById("emailerror");
  let passworderror = document.getElementById("passworderror");
  let confirmpasserror = document.getElementById("confirmpasserror");

  nameerror.style.display = "none";
  emailerror.style.display = "none";
  passworderror.style.display = "none";
  confirmpasserror.style.display = "none";

  let isvalid = true;

  if (name === "") {
    nameerror.innerHTML = "Please enter your name";
    nameerror.style.color = "red";
    nameerror.style.display = "block";
    nameerror.style.fontSize = "12px";
    isvalid = false;
  }

  if (email === "") {
    emailerror.innerHTML = "Please enter your email address";
    emailerror.style.color = "red";
    emailerror.style.fontSize = "12px";
    emailerror.style.display = "block";
    isvalid = false;
  }

  if (password === "") {
    passworderror.innerHTML = "Please enter your password";
    passworderror.style.color = "red";
    passworderror.style.fontSize = "12px";
    passworderror.style.display = "block";
    isvalid = false;
  }

  if (confirmpassword !== password) {
    confirmpasserror.innerHTML = "Please matched your password";
    confirmpasserror.style.color = "red";
    confirmpasserror.style.fontSize = "12px";
    confirmpasserror.style.display = "block";
    isvalid = false;
  }

  if (!isvalid) return;

  try {
    await axios.post("http://localhost:3000/users", {
      name: name,
      email: email,
      password: password,
    });
  } catch (error) {
    console.log(error);
  }
}
async function ShowWebsite() {
  let email = document.getElementById("email1").value.trim();
  let password = document.getElementById("password1").value.trim();
  let emailerror = document.getElementById("emailerror1");
  let passworderror = document.getElementById("passworderror1");
  let invaliduser = document.getElementById("invaliduser");

  emailerror.textContent = "";
  passworderror.textContent = "";
  invaliduser.textContent = "";

  let isvalid = true;

  if (email === "") {
    emailerror.textContent = "Please enter your email";
    emailerror.style.color = "red";
    emailerror.style.fontSize = "12px";
    isvalid = false;
  }

  if (password === "") {
    passworderror.textContent = "Please enter your password";
    passworderror.style.color = "red";
    passworderror.style.fontSize = "12px";
    isvalid = false;
  }

  if (!isvalid) return;

  try {
    const response = await axios.get("http://localhost:3000/users", {
      params: {
        email: email,
        password: password,
      },
    });

    const users = response.data;

    if (users.length === 0) {
      invaliduser.textContent = "Invalid email or password";
      invaliduser.style.color = "red";
      invaliduser.style.fontSize = "12px";
    } else {
      localStorage.setItem("email", email);
      localStorage.setItem("userId", users[0].id);
      window.location.href = "dashboard.html";
    }
  } catch (error) {
    console.log("Login error:", error);
    invaliduser.textContent = "Server error. Please try again later.";
    invaliduser.style.color = "red";
    invaliduser.style.fontSize = "12px";
  }
}

async function Reset() {
  let email2 = document.getElementById("email2").value.trim();
  let emailerror2 = document.getElementById("emailerror2");

  emailerror2.style.display = "none";

  if (email2 === "") {
    emailerror2.innerHTML = "Please enter your email";
    emailerror2.style.color = "red";
    emailerror2.style.fontSize = "12px";
    emailerror2.style.display = "block";
  }

  try {
    const response = await axios.get("http://localhost:3000/users");
    const users = response.data;

    if (users.length === 0) {
      emailerror2.textContent = "No user found in the system";
      emailerror2.style.color = "red";
      emailerror2.style.fontSize = "12px";
      return;
    }

    const userId = users[0].id;

    await axios.patch(`http://localhost:3000/users/${userId}`, {
      email: email2,
    });

    window.location.href = "signin.html";
  } catch (e) {
    console.log(e);
  }
}
