# Frontend Mentor - Contact form solution

This is a solution to the [Contact form challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/contact-form--G-hYlqKJj). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Project structure](#project-structure)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [How to run it](#how-to-run-it)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Complete the form and see a success toast message upon successful submission
- Receive form validation messages if:
  - A required field has been missed
  - The email address is not formatted correctly
- Complete the form only using their keyboard
- Have inputs, error messages, and the success message announced on their screen reader
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![Screenshot of the contact form on desktop](./screenshot.png)

### Links

- Solution URL: [github.com/Anita-Liberatore/contact-form-js](https://github.com/Anita-Liberatore/contact-form-js)
- Live Site URL: [contact-form-js-kappa.vercel.app](https://contact-form-js-kappa.vercel.app/)

## My process

### Built with

- Semantic HTML5 markup (`main`, `section`, `header`, `fieldset` + `legend`)
- CSS custom properties (design tokens in their own file)
- CSS Grid and Flexbox
- Mobile-first workflow, with the media queries in a separate file
- BEM naming for CSS classes
- Vanilla JavaScript with ES modules
- Constraint Validation API
- ARIA: `aria-invalid`, `aria-describedby`, live region with `role="status"`

No frameworks and no build tools: just HTML, CSS and JavaScript.

### Project structure

```
contact-form-main/
├── index.html
├── assets/            fonts and icons from Frontend Mentor
├── css/
│   ├── variables.css  colors, fonts, spaces, sizes (design tokens)
│   ├── style.css      small reset + all the components (mobile first)
│   └── responsive.css media queries for bigger screens (min-width only)
└── js/
    ├── main.js        connects the form: submit, live checks, fake send
    ├── validation.js  checks a field and shows or hides its error
    └── toast.js       shows the "Message Sent!" toast and closes it
```

Each file has **one job**. The CSS files load in this order: variables → components → media queries.

### What I learned

**1. Why `event.preventDefault()` is needed**

The default action of a form is to send the data to the `action` URL. With no `action`, that is the same page, so the page reloads and the JavaScript work is lost. `preventDefault()` stops this, so my code can handle the form.

```js
async function handleSubmit(event) {
  event.preventDefault(); // stop the normal submit (page reload)
  // ...
}
```

**2. The rules live in the HTML, the JS only reads them**

I kept `required`, `type="email"` and `pattern` in the HTML, and I added `novalidate` to the form to hide the browser's own bubbles. The error messages are in `data-error-*` attributes, so the JS does not contain any text.

```html
<input id="email" type="email" required
  pattern="[^@\s]+@[^@\s]+\.[^@\s]{2,}"
  aria-describedby="email-error"
  data-error-required="This field is required"
  data-error-invalid="Please enter a valid email address">
<p class="field__error" id="email-error"></p>
```

```js
if (isEmpty(field)) return field.dataset.errorRequired;
if (field.validity.typeMismatch || field.validity.patternMismatch) {
  return field.dataset.errorInvalid;
}
```

**3. One attribute for style and accessibility**

When a field has an error, the JS adds `aria-invalid="true"`. The CSS uses the same attribute for the red border, so what you see and what a screen reader says always match. An empty error paragraph is hidden with `:empty`.

```css
.field__control[aria-invalid="true"] {
  border-color: var(--color-error);
}

.field__error:empty {
  display: none;
}
```

**4. Accessible custom radios and checkbox**

I did not hide the real inputs. I changed how they look with `appearance: none`, so they still work with the keyboard and screen readers. With `:has()`, the whole radio box changes color when its radio is checked, without JavaScript.

```css
.choice--radio:has(.choice__input:checked) {
  background-color: var(--color-accent-soft);
  border-color: var(--color-accent);
}
```

**5. Live regions**

The toast container (`role="status"`) is on the page from the start. The JS copies the toast from a `<template>` and puts it inside, so screen readers read "Message Sent!" aloud.

**6. Small UX details**

- All errors show at the same time, and the focus moves to the first invalid field
- An error disappears while the user is fixing the field
- A field with only spaces counts as empty
- While "sending", the button shows a spinner (`aria-busy`) and ignores extra clicks

**7. Cleaner CSS after the Frontend Mentor report**

The automatic report found some CSS warnings, so I fixed them:

- **Motion without `!important`:** instead of turning animations off for users who want less motion, I add them only for users who don't mind motion:

  ```css
  @media (prefers-reduced-motion: no-preference) {
    .toast {
      animation: toast-in 450ms var(--ease-out) both;
    }
  }
  ```

- **Selector order:** inside each component, the rules go from the least specific selector to the most specific, so the cascade is easy to follow
- **No magic numbers:** the checkbox is centered on the first line of text with `calc((1lh - var(--checkbox-size)) / 2)` instead of a fixed `3px`
- **More variables:** sizes, letter spacing and colors (like the red focus ring) now live in `variables.css`
- **Only `min-width` media queries:** the base styles are for the smallest screen (320px), and the media queries only add space on bigger screens

I kept `position: fixed` for the toast: it is the usual pattern for a small message that closes by itself after a few seconds and does not block clicks.

### Continued development

- Test with a real screen reader (NVDA) during the work, not only at the end
- Learn more about error summaries for long forms
- Check colour contrast: the design's red error text (about 4:1) and grey input border (about 2.6:1) are a bit below WCAG AA
- Replace the fake send with a real `fetch()` and handle network errors

### Useful resources

- [MDN – Client-side form validation](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation) - how the Constraint Validation API works
- [MDN – ARIA live regions](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions) - why the live region must exist before the content is added
- [MDN – Event.preventDefault()](https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault) - what default actions are
- [BEM – Introduction](https://getbem.com/introduction/) - the naming method for the CSS classes

### AI Collaboration

I used **Claude** (Anthropic) as a coding assistant and mentor:

- It wrote a first version of the project from my requirements (semantic HTML, CSS variables in a separate file, a separate responsive file, a nice success message)
- I asked it to explain the parts I didn't understand: where the submit starts, what `preventDefault()` does and why the page reloads, how the error messages are chosen, what BEM is
- I asked for a simpler JavaScript, so it split the code into three small modules with clear names
- At the end, it reviewed the code for best practices and translated the comments into simple English

**What worked well:** asking "why" questions step by step, and testing each change in the browser.
**What didn't:** the first version of the JS was too clever for me to read, so I asked for a simpler one.

## How to run it

The JavaScript uses ES modules (`type="module"`), so the page must run on a local server. Opening `index.html` with a double click does not work.

Use the Live Server extension in VS Code, or run this in the project folder:

```
python -m http.server 5500
```

Then open `http://localhost:5500`.

## Author

- Website - [Anita Liberatore](https://anitaliberatore.dev)
- GitHub - [@Anita-Liberatore](https://github.com/Anita-Liberatore)
