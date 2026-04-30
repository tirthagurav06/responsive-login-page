// REGISTER
function register() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (!user || !pass) {
    alert("Fill all fields!");
    return;
  }

  localStorage.setItem("user", user);
  localStorage.setItem("pass", pass);

  alert("Registered!");
  window.location.href = "index.html";
}

// LOGIN
function login() {
  let user = document.getElementById("loginUser").value;
  let pass = document.getElementById("loginPass").value;

  let storedUser = localStorage.getItem("user");
  let storedPass = localStorage.getItem("pass");

  if (user === storedUser && pass === storedPass) {
    localStorage.setItem("loggedIn", "true");
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid credentials!");
  }
}

// PROTECT DASHBOARD
if (window.location.pathname.includes("dashboard.html")) {
  let isLoggedIn = localStorage.getItem("loggedIn");

  if (isLoggedIn !== "true") {
    window.location.href = "index.html";
  } else {
    let user = localStorage.getItem("user");
    document.getElementById("welcome").innerText = "Welcome, " + user + " 🎉";
  }
}

// LOGOUT
function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "index.html";
}