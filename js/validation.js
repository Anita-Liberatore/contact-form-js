/**
 * validation.js – checks the fields and shows or hides the error messages.
 *
 * Two words we use in this file:
 * - "field"     → the input with the "required" attribute
 * - "container" → the <div class="field"> (or <fieldset>) around it,
 *                 with its label and its <p class="field__error">
 */

/**
 * Checks one field and updates the page.
 * Returns true if the field is valid, false if it has an error.
 */
export function validateField(field) {
  const message = getErrorMessage(field);

  if (message) {
    showError(field, message);
  } else {
    clearError(field);
  }

  return message === "";
}

/** Returns true if the field is showing an error. */
export function hasError(field) {
  return field.getAttribute("aria-invalid") === "true";
}

/* ---------------------------------------------------------------- */
/* Helper functions (used only in this file, so no "export")        */
/* ---------------------------------------------------------------- */

/**
 * Chooses the right message. The texts are written in the HTML,
 * in the data-error-required and data-error-invalid attributes.
 * Returns "" if the field is valid.
 */
function getErrorMessage(field) {
  if (isEmpty(field)) {
    return field.dataset.errorRequired;
  }

  // typeMismatch: the browser says it is not an email (for example, no @)
  // patternMismatch: it does not match the pattern in the HTML (for example, no ".com")
  if (field.validity.typeMismatch || field.validity.patternMismatch) {
    return field.dataset.errorInvalid;
  }

  return "";
}

function isEmpty(field) {
  // Checkbox and radio: the browser already knows if nothing is selected
  if (field.type === "checkbox" || field.type === "radio") {
    return field.validity.valueMissing;
  }

  // Text fields: if there are only spaces, we treat the field as empty
  return field.value.trim() === "";
}

function showError(field, message) {
  const container = field.closest(".field");

  container.querySelector(".field__error").textContent = message;

  // Add aria-invalid to every input in the container (the radios are two):
  // the CSS makes the border red, and screen readers say "invalid"
  container.querySelectorAll("input, textarea").forEach((input) => {
    input.setAttribute("aria-invalid", "true");
  });
}

function clearError(field) {
  const container = field.closest(".field");

  // Empty text → the CSS (.field__error:empty) hides the paragraph
  container.querySelector(".field__error").textContent = "";

  container.querySelectorAll("input, textarea").forEach((input) => {
    input.removeAttribute("aria-invalid");
  });
}
