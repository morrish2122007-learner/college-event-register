# College Event Registration Website

A modern, responsive, and accessible **College Event Registration Website** built using **HTML5**, **CSS3**, and **Vanilla JavaScript**. Designed for students to explore upcoming campus technical workshops and register smoothly with real-time client-side validation and instant confirmation feedback.

## Live Demo

- **GitHub Pages Live Website:** `https://<your-username>.github.io/<repository-name>/`  
  *(Replace `<your-username>` and `<repository-name>` with your public GitHub repository details after enabling GitHub Pages.)*

## Features

- **Clean White & Blue Academic Theme:** Responsive layout featuring smooth blue gradients, rounded registration card, subtle shadows, and balanced spacing across desktop, tablet, and mobile screens.
- **Event Information & Workshop Catalog:** Overview strip, day-one schedule, and five interactive workshop cards (Web Development, Artificial Intelligence, Internet of Things (IoT), Cybersecurity, and Data Science) that pre-select the matching radio option in the form.
- **Complete Client-Side Validation:**
  - Full Name cannot be empty.
  - Email Address must match a valid email format.
  - Phone Number must contain **exactly 10 digits**.
  - Year of Study must be selected (`1st Year`–`4th Year`).
  - One Workshop Choice must be selected via keyboard-accessible radio buttons.
  - Terms and Conditions checkbox must be checked.
  - Errors appear immediately beneath their corresponding field with both icons and clear text messages, show all at once on empty submission, and disappear immediately when corrected.
- **Animated Registration Confirmation:** Displays `"Registration Successful!"` with an animated checkmark icon, reference ID, full registration summary, and a `"Register Another Student"` button to reset the form without reloading the page.
- **Accessibility First:**
  - Semantic HTML5 structure with skip navigation link.
  - Connected `<label>` elements, unique IDs, `required`, `aria-required`, `aria-invalid`, and `aria-describedby` associations.
  - Polite `aria-live` screen-reader announcements for validation errors and successful registration.
  - Full keyboard navigation (`Tab`, `Shift+Tab`, arrow keys, `Space`, `Enter`, `Escape`) with visible focus outlines.
  - `prefers-reduced-motion` support and accessible `<dialog>` for event guidelines.

## Technologies Used

- **HTML5** — Semantic markup, forms, radio fieldsets, and native `<dialog>`
- **CSS3** — Custom properties, Flexbox, CSS Grid, responsive media queries, and keyframe animations
- **Vanilla JavaScript (ES6+)** — DOM manipulation, live validation, ARIA announcements, and state transitions (zero frameworks)

## Project Structure

```text
college-event-registration/
├── index.html   # Semantic HTML5 markup & accessible registration form
├── style.css    # Responsive white & blue stylesheet with animations
├── script.js    # Vanilla JavaScript validation, confirmation & interactions
└── README.md    # Project overview and GitHub Pages deployment guide
```

## How to Upload to GitHub & Publish on GitHub Pages

1. **Create a Public GitHub Repository**
   - Sign in to [GitHub](https://github.com/) and click **New repository**.
   - Name it (for example, `college-event-registration`), set visibility to **Public**, and click **Create repository**.

2. **Upload Project Files**
   - Option A (Browser Upload): Click **Add file → Upload files**, drag `index.html`, `style.css`, `script.js`, and `README.md` into the repository, enter a commit message, and click **Commit changes**.
   - Option B (Git CLI):
     ```bash
     git init
     git add index.html style.css script.js README.md
     git commit -m "Initial commit: College Event Registration Website"
     git branch -M main
     git remote add origin https://github.com/<your-username>/<repository-name>.git
     git push -u origin main
     ```

3. **Enable GitHub Pages**
   - Open your repository on GitHub and click **Settings**.
   - In the left sidebar, select **Pages**.
   - Under **Build and deployment → Source**, choose **Deploy from a branch**.
   - Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
   - Wait 1–2 minutes and refresh the **Pages** settings screen to view your live URL:  
     `https://<your-username>.github.io/<repository-name>/`

## Verification Checklist

- [x] Submit an empty form and verify all required errors appear at once
- [x] Enter an invalid email and verify the email error appears
- [x] Enter fewer or more than 10 phone digits and verify the phone error appears
- [x] Correct any invalid field and verify its error disappears immediately
- [x] Submit without selecting a workshop or accepting terms and verify errors
- [x] Submit valid details and verify the confirmation summary & reset button
- [x] Test keyboard navigation (`Tab`, `Shift+Tab`, arrow keys, `Space`, `Enter`)
- [x] Verify responsive layouts across desktop, tablet, and mobile viewports
- [x] Verify screen-reader `aria-live` announcements for errors and success
