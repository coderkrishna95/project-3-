function login() {
  let user = document.querySelectorAll("input")[0].value;
  let pass = document.querySelectorAll("input")[1].value;

  if(user === "admin" && pass === "1234") {
    document.getElementById("msg").innerText = "Login Successful ✅";
  } else {
    document.getElementById("msg").innerText = "Wrong Details ❌";
  }
} 
