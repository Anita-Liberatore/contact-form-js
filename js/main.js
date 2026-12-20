/**
 * main.js – connects the form to the other files.
 *
 * - validation.js → checks the fields and shows the errors
 * - toast.js      → shows the "Message Sent!" message
 */

import { validateField, hasError } from "./validation.js";
import { showToast } from "./toast.js";

/* ---------- Page elements ---------- */

const form = document.querySelector("#contact-form");
const button = form.querySelector(".button");
const buttonLabel = form.querySelector(".button__label");

// All required fields (for the radios we only need the first one: it is the only one with "required")
const requiredFields = form.querySelectorAll("[required]");

let isSending = false;

/* ---------- Events ---------- */

form.addEventListener("submit", handleSubmit);
form.addEventListener("input", handleInput);

/* ---------- What happens on submit ---------- */

async function handleSubmit(event) {
  // Stop the normal browser submit (it would reload the page)
  event.preventDefault();

  // If we are already sending, ignore extra clicks
  if (isSending) return;

  // 1. Check ALL the fields, so the user sees all the errors at the same time
  const invalidFields = [];
  requiredFields.forEach((field) => {
    const isValid = validateField(field);
    if (!isValid) invalidFields.push(field);
  });

  // 2. If there is at least one error: move the focus to the first one and stop
  if (invalidFields.length > 0) {
    invalidFields[0].focus();
    return;
  }

  // 3. Everything is OK: collect the data and "send" it
  const data = Object.fromEntries(new FormData(form));

  setLoading(true);
  try {
    await fakeSend(data);

    // 4. Empty the form and show the confirmation
    form.reset();
    showToast();
  } finally {
    // "finally" always runs, even if sending fails: the button never stays stuck
    setLoading(false);
  }
}

/* ---------- While the user types ---------- */

// If a field has an error, check it again on every change:
// the message disappears as soon as the user fixes it.
function handleInput(event) {
  const container = event.target.closest(".field");
  if (!container) return;

  const field = container.querySelector("[required]");
  if (hasError(field)) {
    validateField(field);
  }
}

/* ---------- Helper functions ---------- */

function setLoading(loading) {
  isSending = loading;
  button.setAttribute("aria-busy", loading); // the CSS shows the spinner
  buttonLabel.textContent = loading ? "Sending…" : "Submit";
}

// Fake send: it waits one second and writes the data in the console.
// On a real website, you would use fetch() here to send the data to a server.
function fakeSend(data) {
  console.log("Data sent:", data);
  return new Promise((resolve) => setTimeout(resolve, 1000));
}
