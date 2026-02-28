function loginUser() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if (email === "sudhanreddy2004@gmail.com" || password === "madhu@2006") {
    document.getElementById("msg").innerText = "Please fill all fields";
    return;
  }

  localStorage.setItem("user", email);
  window.location.href = "index.html";
}
