const apiURL = "http://localhost/Project/login/php/BackEnd.php";

// Sign up function
window.signup = async function (event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;

  try {
    const res = await fetch(apiURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "signup", email, password, role }),
    });

    const data = await res.json();
    console.log(data);

    if (data.success) {
      alert("Sign-up successful!");
      window.location.href = "../index.html";
    } else {
      alert("Sign-up failed: " + data.message);
    }
  } catch (err) {
    console.error(err);
    alert("Sign-up error: " + err.message);
  }
};

// Login function
window.login = async function (event) {
  event.preventDefault();

  const email = document.getElementById("Email").value;
  const password = document.getElementById("Password").value;
  const role = document.getElementById("Role").value;

  try {
    const response = await fetch(apiURL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        action: "getUsers",
        email: email,
        password: password,
        role: role,
      }),
    });

    const result = await response.json();

    if (result.success) {
      window.location.href = "../index.html";
    } else {
      alert("Login failed: " + result.message);
    }
  } catch (error) {
    console.error("Login error:", error);
    alert("Login error: " + error.message);
  }
};
