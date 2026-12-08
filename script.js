const form = document.getElementById("examForm");

const fields = [
  "name", "studentId", "email", "phone", "gender",
  "department", "course", "examDate", "password", "confirmPassword"
];

function showError(fieldId, message) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(fieldId + "Error");

  if (error) error.textContent = message;
  if (field) field.classList.toggle("invalid", Boolean(message));
}

function clearErrors() {
  fields.forEach((fieldId) => showError(fieldId, ""));
  document.getElementById("termsError").textContent = "";
  document.getElementById("message").textContent = "";
  document.getElementById("message").className = "message";
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  clearErrors();

  const values = {};
  fields.forEach((fieldId) => {
    values[fieldId] = document.getElementById(fieldId).value.trim();
  });

  let isValid = true;

  fields.forEach((fieldId) => {
    if (!values[fieldId]) {
      showError(fieldId, "This field is required.");
      isValid = false;
    }
  });

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (values.email && !emailPattern.test(values.email)) {
    showError("email", "Enter a valid email address.");
    isValid = false;
  }

  if (values.phone && !/^\d{10}$/.test(values.phone)) {
    showError("phone", "Phone number must contain exactly 10 digits.");
    isValid = false;
  }

  if (values.password && values.password.length < 8) {
    showError("password", "Password must be at least 8 characters.");
    isValid = false;
  }

  if (values.confirmPassword && values.password !== values.confirmPassword) {
    showError("confirmPassword", "Passwords do not match.");
    isValid = false;
  }

  const termsAccepted = document.getElementById("terms").checked;
  if (!termsAccepted) {
    document.getElementById("termsError").textContent =
      "You must accept the Terms and Conditions.";
    isValid = false;
  }

  const message = document.getElementById("message");

  if (!isValid) {
    message.textContent = "Please correct the highlighted fields.";
    message.classList.add("failure");
    return;
  }

  message.textContent = "Registration successful! Your form has been validated.";
  message.classList.add("success");
  form.reset();
});

// Remove a field's error as the user edits it.
fields.forEach((fieldId) => {
  const field = document.getElementById(fieldId);
  field.addEventListener("input", () => showError(fieldId, ""));
  field.addEventListener("change", () => showError(fieldId, ""));
});

document.getElementById("terms").addEventListener("change", () => {
  document.getElementById("termsError").textContent = "";
});
