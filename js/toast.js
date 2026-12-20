/**
 * toast.js – shows the "Message Sent!" message and closes it after a few seconds.
 *
 * The toast HTML is inside <template id="toast-template">.
 * We copy it and put it inside the "live region" (#toast-region),
 * so screen readers read it aloud.
 */

const region = document.querySelector("#toast-region");
const template = document.querySelector("#toast-template");

const VISIBLE_TIME = 5000; // how long the toast stays on screen (ms)
const EXIT_TIME = 300;     // length of the exit animation (ms), the same as in the CSS

export function showToast() {
  // 1. Copy the toast from the template
  const toast = template.content.firstElementChild.cloneNode(true);

  // 2. The bar at the bottom lasts as long as the toast (the CSS reads this variable)
  toast.style.setProperty("--toast-duration", `${VISIBLE_TIME}ms`);

  // 3. Put it on the page (replaceChildren also removes an old toast, if there is one)
  region.replaceChildren(toast);

  // 4. Close it after a few seconds
  setTimeout(() => hideToast(toast), VISIBLE_TIME);
}

function hideToast(toast) {
  // First the exit animation (a CSS class), then we remove it from the page
  toast.classList.add("toast--leaving");
  setTimeout(() => toast.remove(), EXIT_TIME);
}
