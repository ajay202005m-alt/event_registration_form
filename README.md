# Event Registration Form

**Live demo:** https://ajay202005m-alt.github.io/event_registration_form/

An accessible, responsive college event registration form built with semantic HTML, CSS, and vanilla JavaScript. It validates user input, explains errors next to the relevant fields, and displays a confirmation summary without reloading the page.

## Features

- Required fields for full name, email, phone number, year of study, workshop choice, and terms agreement.
- JavaScript validation for email format and exactly 10 phone digits.
- Inline error messages that clear when the user corrects a field.
- All validation errors shown together when an empty or invalid form is submitted.
- Accessible labels, field descriptions, `aria-invalid`, and live error announcements.
- Keyboard-friendly controls, visible focus indicators, and a skip link.
- Confirmation summary displayed after a valid submission; no page reload.
- Responsive layout for desktop and mobile.
- Reduced-motion preference support.

## Project structure

```text
event_registration_form/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run locally

This project uses no build tools or dependencies.

1. Clone the repository:
   ```bash
   git clone https://github.com/ajay202005m-alt/event_registration_form.git
   cd event_registration_form
   ```
2. Open `index.html` in your browser, or run a local server:
   ```bash
   python -m http.server 8000
   ```
3. Visit http://localhost:8000.

## Deploy with GitHub Pages

1. Open [Settings → Pages](https://github.com/ajay202005m-alt/event_registration_form/settings/pages).
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose branch `main` and folder `/(root)`.
4. Click **Save** and wait for GitHub Pages to publish.
5. Visit https://ajay202005m-alt.github.io/event_registration_form/.

## Validation checklist

- [ ] Submit the empty form: every required field should show an error.
- [ ] Enter an invalid email and confirm the email error appears.
- [ ] Enter fewer or more than 10 digits and confirm the phone error appears.
- [ ] Correct each invalid field and confirm its error disappears.
- [ ] Leave the workshop unselected and confirm its error appears.
- [ ] Leave terms unchecked and confirm its error appears.
- [ ] Submit valid details and confirm the summary appears without a page reload.
- [ ] Use only the keyboard to reach and operate every control.
- [ ] Confirm screen readers can identify field labels and error messages.
- [ ] Check the layout at a narrow mobile viewport.

## Important note

This is a front-end demonstration. Form submissions are validated in the browser and are not sent to a backend or stored in a database. Do not enter sensitive personal information.
