const btn = document.getElementById("btn");
const emailInput = document.getElementById("mail");
const passwordInput = document.getElementById("pass");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const success = document.getElementById("success");

function onChange() {
  let email = emailInput.value;
  let password = passwordInput.value;

  emailError.innerHTML = "";
  passwordError.innerHTML = "";
  success.innerHTML = "";

  let flag = true;

  if (!(email.length > 3 && email.includes("@") && email.includes("."))) {
    emailError.innerHTML =
      "Make sure email is more than 3 characters and has @ and a .";
    flag = false;
  }

  if (password.length <= 8) {
    passwordError.innerHTML = "Make sure password is more than 8 characters.";
    flag = false;
  }

  if (flag) {
    success.innerHTML = "All good to go";
  }
  return flag;
}

emailInput.addEventListener("input", onChange);
passwordInput.addEventListener("input", onChange);

btn.addEventListener("click", function (e) {
  e.preventDefault();

  if (onChange()) {
    const confirmation = confirm("Do you want to submit the form?");
    if (confirmation) {
      alert("Successful signup!");
    } else {
      emailInput.value = "";
      passwordInput.value = "";

      window.location.href = window.location.href;
    }
  }
});
