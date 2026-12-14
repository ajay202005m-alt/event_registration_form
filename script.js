const form = document.querySelector("#registration-form");
const successPanel = document.querySelector("#success-panel");
const confirmationDetails = document.querySelector("#confirmation-details");
const registerAnotherButton = document.querySelector("#register-another");

const fields = {
  fullName: {
    input: document.querySelector("#full-name"),
    error: document.querySelector("#name-error"),
    validate(value) {
      return value.trim() ? "" : "Please enter your full name.";
    }
  },
  email: {
    input: document.querySelector("#email"),
    error: document.querySelector("#email-error"),
    validate(value) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      return emailPattern.test(value.trim()) ? "" : "Enter a valid email address, such as name@example.com.";
    }
  },
  phone: {
    input: document.querySelector("#phone"),
    error: document.querySelector("#phone-error"),
    validate(value) {
      return /^\d{10}$/.test(value.trim()) ? "" : "Enter a valid 10-digit phone number.";
    }
  },
  studyYear: {
    input: document.querySelector("#study-year"),
    error: document.querySelector("#year-error"),
    validate(value) {
      return value ? "" : "Please select your year of study.";
    }
  },
  workshop: {
    input: [...document.querySelectorAll('input[name="workshop"]')],
    error: document.querySelector("#workshop-error"),
    validate() {
      return form.querySelector('input[name="workshop"]:checked') ? "" : "Please choose one workshop.";
    }
  },
  terms: {
    input: document.querySelector("#terms"),
    error: document.querySelector("#terms-error"),
    validate(value, input) {
      return input.checked ? "" : "You must agree before submitting.";
    }
  }
};

function setFieldState(field, message) {
  field.error.textContent = message ? `Error: ${message}` : "";
  const inputs = Array.isArray(field.input) ? field.input : [field.input];
  inputs.forEach((input) => {
    if (message) {
      input.setAttribute("aria-invalid", "true");
    } else {
      input.removeAttribute("aria-invalid");
    }
  });
}

function validateField(field) {
  const value = Array.isArray(field.input) ? "" : field.input.value;
  const message = field.validate(value, field.input);
  setFieldState(field, message);
  return !message;
}

function validateForm() {
  let isValid = true;
  let firstInvalidInput = null;

  Object.values(fields).forEach((field) => {
    const valid = validateField(field);
    if (!valid) {
      isValid = false;
      if (!firstInvalidInput) {
        firstInvalidInput = Array.isArray(field.input) ? field.input[0] : field.input;
      }
    }
  });

  if (firstInvalidInput) firstInvalidInput.focus();
  return isValid;
}

// Validate a field as the user edits it so corrected errors disappear.
fields.fullName.input.addEventListener("input", () => validateField(fields.fullName));
fields.email.input.addEventListener("input", () => validateField(fields.email));
fields.phone.input.addEventListener("input", () => {
  fields.phone.input.value = fields.phone.input.value.replace(/\D/g, "").slice(0, 10);
  validateField(fields.phone);
});
fields.studyYear.input.addEventListener("change", () => validateField(fields.studyYear));
fields.terms.input.addEventListener("change", () => validateField(fields.terms));
fields.workshop.input.forEach((radio) => {
  radio.addEventListener("change", () => validateField(fields.workshop));
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!validateForm()) return;

  const data = new FormData(form);
  const summary = [
    ["Name", data.get("fullName").trim()],
    ["Email", data.get("email").trim()],
    ["Phone", data.get("phone").trim()],
    ["Year of study", data.get("studyYear")],
    ["Workshop", data.get("workshop")],
    ["Terms", "Accepted"]
  ];

  confirmationDetails.replaceChildren();
  summary.forEach(([label, value]) => {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = label;
    description.textContent = value;
    row.append(term, description);
    confirmationDetails.append(row);
  });

  form.hidden = true;
  successPanel.hidden = false;
  successPanel.focus();
});

registerAnotherButton.addEventListener("click", () => {
  form.reset();
  Object.values(fields).forEach((field) => setFieldState(field, ""));
  successPanel.hidden = true;
  form.hidden = false;
  fields.fullName.input.focus();
});
