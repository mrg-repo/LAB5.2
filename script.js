// Grab DOM elements

//Form
const form = document.getElementById("registrationForm");
// console.log(form);

//Inputs
const usernameInput = document.getElementById("username");
// console.log(usernameInput);
const emailInput = document.getElementById("email");
// console.log(emailInput);
const passwordInput = document.getElementById("password");
// console.log(passwordInput);
const confirmPasswordInput = document.getElementById("confirmPassword");
// console.log(confirmPasswordInput);

//Errors
const usernameError = document.getElementById("usernameError");
// console.log(usernameError);
const emailError = document.getElementById("emailError");
// console.log(emailError);
const passwordError = document.getElementById("passwordError");
// console.log(passwordError);
const confirmPasswordError = document.getElementById("confirmPasswordError");
// console.log(confirmPasswordError);

// Load saved username
window.addEventListener("load", function () {
  const savedUsername = localStorage.getItem("username");
  if (savedUsername) {
    usernameInput.value = savedUsername;
  }
});

// Real-time validation: Username
function validateUsername() {
  if (usernameInput.validity.valueMissing) {
    usernameInput.setCustomValidity("Please enter a username.");
  } else if (usernameInput.validity.tooShort) {
    usernameInput.setCustomValidity("Username must be at least 3 characters.");
  } else {
    usernameInput.setCustomValidity("");
  }
  usernameError.textContent = usernameInput.validationMessage;
}

usernameInput.addEventListener("input", function () {
  validateUsername();
});

// Real-time validation: Email
function validateEmail() {
  if (emailInput.validity.valueMissing) {
    emailInput.setCustomValidity("Please enter your email address.");
  } else if (emailInput.validity.typeMismatch) {
    emailInput.setCustomValidity("Please enter a valid email address, for example, name@example.com.");
  } else {
    emailInput.setCustomValidity("");
  }
  emailError.textContent = emailInput.validationMessage;
}

emailInput.addEventListener("input", function () {
  validateEmail();
});

// Real-time validation: Password
function validatePassword() {
  if (passwordInput.validity.valueMissing) {
    passwordInput.setCustomValidity("Please enter a password.");
  } else if (passwordInput.validity.tooShort) {
    passwordInput.setCustomValidity("Password must be at least 8 characters.");
  } else if (passwordInput.validity.patternMismatch) {
    passwordInput.setCustomValidity("Password must include an uppercase letter, a lowercase letter, and a number.");
  } else {
    passwordInput.setCustomValidity("");
  }
  passwordError.textContent = passwordInput.validationMessage;
}

passwordInput.addEventListener("input", function () {
  validatePassword();
});

// Real-time validation: Confirm Password
function validateConfirmPassword() {
  if (confirmPasswordInput.validity.valueMissing) {
    confirmPasswordInput.setCustomValidity("Please confirm your password.");
  } else if (confirmPasswordInput.value === passwordInput.value) {
    confirmPasswordInput.setCustomValidity("");
  } else {
    confirmPasswordInput.setCustomValidity("Passwords do not match.");
  }
  confirmPasswordError.textContent = confirmPasswordInput.validationMessage;
}

confirmPasswordInput.addEventListener("input", function () {
  validateConfirmPassword();
});

// Form submission
form.addEventListener("submit", function (event) {
  event.preventDefault();

  validateUsername();
  validateEmail();
  validatePassword();
  validateConfirmPassword();

  if (!usernameInput.validity.valid) {
    usernameInput.focus();
    return;
  }
  if (!emailInput.validity.valid) {
    emailInput.focus();
    return;
  }
  if (!passwordInput.validity.valid) {
    passwordInput.focus();
    return;
  }
  if (!confirmPasswordInput.validity.valid) {
    confirmPasswordInput.focus();
    return;
  }

  alert("Registration Complete");
  localStorage.setItem("username", usernameInput.value);
  form.reset();
});
