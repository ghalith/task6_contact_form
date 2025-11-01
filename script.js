const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const successMsg = document.getElementById("success");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // stop form from submitting

  // clear old messages
  document.querySelectorAll(".error").forEach(el => el.textContent = "");
  successMsg.textContent = "";

  let valid = true;

  // Name validation
  if (nameInput.value.trim() === "") {
    showError(nameInput, "Name is required");
    valid = false;
  }

  // Email validation
  if (emailInput.value.trim() === "") {
    showError(emailInput, "Email is required");
    valid = false;
  } else if (!validateEmail(emailInput.value.trim())) {
    showError(emailInput, "Invalid email format");
    valid = false;
  }

  // Message validation
  if (messageInput.value.trim() === "") {
    showError(messageInput, "Message cannot be empty");
    valid = false;
  }

  // If all valid
  if (valid) {
    successMsg.textContent = "Form submitted successfully ✅";
    form.reset();
  }
});

// helper functions
function showError(input, message) {
  const errorElement = input.parentElement.querySelector(".error");
  errorElement.textContent = message;
}

function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}
