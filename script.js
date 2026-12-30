/**
 * College Event Registration Portal — Vanilla JavaScript (script.js)
 *
 * Handles:
 * 1. Responsive mobile navigation toggle
 * 2. Workshop quick-select buttons from the catalog grid
 * 3. Real-time & submit-time client-side form validation with ARIA support
 * 4. Registration confirmation view with safe DOM summary rendering
 * 5. Accessible Terms & Conditions guidelines dialog
 */

(function () {
  "use strict";

  // -------------------------------------------------------------------------
  // DOM Element References
  // -------------------------------------------------------------------------
  const form = document.getElementById("registrationForm");
  const formContainer = document.getElementById("formContainer");
  const confirmationSection = document.getElementById("confirmationSection");
  const confirmationHeading = document.getElementById("confirmationHeading");
  const confirmationRef = document.getElementById("confirmationRef");
  const registrationCard = document.getElementById("registrationCard");
  const formAnnouncer = document.getElementById("formAnnouncer");
  const registerAnotherBtn = document.getElementById("registerAnotherBtn");

  // Form inputs
  const fullNameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const yearSelect = document.getElementById("yearOfStudy");
  const workshopFieldset = document.getElementById("workshopFieldset");
  const workshopRadios = Array.from(document.querySelectorAll('input[name="workshop"]'));
  const termsCheckbox = document.getElementById("terms");

  // Field error containers
  const fullNameError = document.getElementById("fullNameError");
  const emailError = document.getElementById("emailError");
  const phoneError = document.getElementById("phoneError");
  const yearError = document.getElementById("yearOfStudyError");
  const workshopError = document.getElementById("workshopError");
  const termsError = document.getElementById("termsError");

  // Summary output elements
  const summaryName = document.getElementById("summaryName");
  const summaryEmail = document.getElementById("summaryEmail");
  const summaryPhone = document.getElementById("summaryPhone");
  const summaryYear = document.getElementById("summaryYear");
  const summaryWorkshop = document.getElementById("summaryWorkshop");

  // Navigation & dialog controls
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  const termsDialog = document.getElementById("termsDialog");
  const openTermsBtn = document.getElementById("openTermsBtn");
  const closeTermsBtn = document.getElementById("closeTermsBtn");
  const acceptTermsFromDialogBtn = document.getElementById("acceptTermsFromDialogBtn");

  // Workshop quick-select buttons
  const workshopSelectButtons = Array.from(document.querySelectorAll("[data-select-workshop]"));

  // Validation regular expressions
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const TEN_DIGIT_REGEX = /^\d{10}$/;

  // -------------------------------------------------------------------------
  // Helper: Create accessible inline SVG error icon (safe DOM construction)
  // -------------------------------------------------------------------------
  function createErrorIcon() {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    const circle = document.createElementNS(svgNS, "circle");
    circle.setAttribute("cx", "12");
    circle.setAttribute("cy", "12");
    circle.setAttribute("r", "10");

    const line1 = document.createElementNS(svgNS, "line");
    line1.setAttribute("x1", "12");
    line1.setAttribute("y1", "8");
    line1.setAttribute("x2", "12");
    line1.setAttribute("y2", "12");

    const line2 = document.createElementNS(svgNS, "line");
    line2.setAttribute("x1", "12");
    line2.setAttribute("y1", "16");
    line2.setAttribute("x2", "12.01");
    line2.setAttribute("y2", "16");

    svg.appendChild(circle);
    svg.appendChild(line1);
    svg.appendChild(line2);
    return svg;
  }

  // -------------------------------------------------------------------------
  // Helper: Show or clear an error message directly beneath a field
  // -------------------------------------------------------------------------
  function setFieldError(errorElement, inputElement, message) {
    if (!errorElement) return;

    // Clear previous content safely
    while (errorElement.firstChild) {
      errorElement.removeChild(errorElement.firstChild);
    }

    if (message) {
      errorElement.appendChild(createErrorIcon());
      const textSpan = document.createElement("span");
      textSpan.textContent = message;
      errorElement.appendChild(textSpan);
      errorElement.hidden = false;

      if (inputElement) {
        inputElement.classList.add("is-invalid");
        inputElement.setAttribute("aria-invalid", "true");
      }
    } else {
      errorElement.hidden = true;
      if (inputElement) {
        inputElement.classList.remove("is-invalid");
        inputElement.removeAttribute("aria-invalid");
      }
    }
  }

  // -------------------------------------------------------------------------
  // Helper: Announce polite status updates to screen readers
  // -------------------------------------------------------------------------
  function announce(message) {
    if (!formAnnouncer) return;
    formAnnouncer.textContent = "";
    window.setTimeout(function () {
      formAnnouncer.textContent = message;
    }, 30);
  }

  // -------------------------------------------------------------------------
  // Individual Field Validators (return error string or empty string)
  // -------------------------------------------------------------------------
  function validateFullName() {
    const value = fullNameInput.value.trim();
    if (!value) {
      return "Please enter your full name.";
    }
    return "";
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
      return "Please enter your email address.";
    }
    if (!EMAIL_REGEX.test(value)) {
      return "Please enter a valid email address (for example, name@college.edu).";
    }
    return "";
  }

  function validatePhone() {
    const value = phoneInput.value.trim();
    if (!value) {
      return "Please enter your 10-digit phone number.";
    }
    if (!/^\d+$/.test(value)) {
      return "Phone number must contain digits only (no spaces, dashes, or letters).";
    }
    if (!TEN_DIGIT_REGEX.test(value)) {
      return "Phone number must be exactly 10 digits. You entered " + value.length + ".";
    }
    return "";
  }

  function validateYear() {
    if (!yearSelect.value) {
      return "Please select your year of study.";
    }
    return "";
  }

  function getSelectedWorkshop() {
    const selected = workshopRadios.find(function (radio) {
      return radio.checked;
    });
    return selected ? selected.value : "";
  }

  function validateWorkshop() {
    if (!getSelectedWorkshop()) {
      return "Please select one workshop to attend.";
    }
    return "";
  }

  function validateTerms() {
    if (!termsCheckbox.checked) {
      return "You must agree to the terms and conditions before registering.";
    }
    return "";
  }

  // -------------------------------------------------------------------------
  // Validate Single Field Helper (clears immediately when valid)
  // -------------------------------------------------------------------------
  function clearErrorIfValid(validator, errorEl, inputEl) {
    const error = validator();
    if (!error) {
      setFieldError(errorEl, inputEl, "");
      if (inputEl === workshopFieldset) {
        workshopRadios.forEach(function (radio) {
          radio.removeAttribute("aria-invalid");
        });
      }
    }
  }

  // Real-time error clearing as soon as the user corrects each field
  fullNameInput.addEventListener("input", function () {
    clearErrorIfValid(validateFullName, fullNameError, fullNameInput);
  });

  emailInput.addEventListener("input", function () {
    clearErrorIfValid(validateEmail, emailError, emailInput);
  });

  phoneInput.addEventListener("input", function () {
    clearErrorIfValid(validatePhone, phoneError, phoneInput);
  });

  yearSelect.addEventListener("change", function () {
    clearErrorIfValid(validateYear, yearError, yearSelect);
  });

  workshopRadios.forEach(function (radio) {
    radio.addEventListener("change", function () {
      clearErrorIfValid(validateWorkshop, workshopError, workshopFieldset);
    });
  });

  termsCheckbox.addEventListener("change", function () {
    clearErrorIfValid(validateTerms, termsError, termsCheckbox);
  });

  // -------------------------------------------------------------------------
  // Helper: Generate a clean confirmation reference number
  // -------------------------------------------------------------------------
  function generateReferenceId() {
    const randomPart = Math.floor(1000 + Math.random() * 9000);
    return "Reference ID: NG-2026-" + randomPart;
  }

  // -------------------------------------------------------------------------
  // Form Submission Handler
  // -------------------------------------------------------------------------
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Run all validators together so empty submissions show all errors at once
    const validationResults = [
      {
        error: validateFullName(),
        errorEl: fullNameError,
        inputEl: fullNameInput,
        focusEl: fullNameInput,
      },
      {
        error: validateEmail(),
        errorEl: emailError,
        inputEl: emailInput,
        focusEl: emailInput,
      },
      {
        error: validatePhone(),
        errorEl: phoneError,
        inputEl: phoneInput,
        focusEl: phoneInput,
      },
      {
        error: validateYear(),
        errorEl: yearError,
        inputEl: yearSelect,
        focusEl: yearSelect,
      },
      {
        error: validateWorkshop(),
        errorEl: workshopError,
        inputEl: workshopFieldset,
        focusEl: workshopRadios[0],
      },
      {
        error: validateTerms(),
        errorEl: termsError,
        inputEl: termsCheckbox,
        focusEl: termsCheckbox,
      },
    ];

    let errorCount = 0;
    let firstInvalidTarget = null;

    validationResults.forEach(function (item) {
      setFieldError(item.errorEl, item.inputEl, item.error);
      if (item.inputEl === workshopFieldset) {
        workshopRadios.forEach(function (radio) {
          if (item.error) {
            radio.setAttribute("aria-invalid", "true");
          } else {
            radio.removeAttribute("aria-invalid");
          }
        });
      }

      if (item.error) {
        errorCount += 1;
        if (!firstInvalidTarget) {
          firstInvalidTarget = item.focusEl;
        }
      }
    });

    if (errorCount > 0) {
      const noun = errorCount === 1 ? "error" : "errors";
      announce(
        "Form submission stopped. Please fix " + errorCount + " " + noun + " highlighted below each field."
      );
      if (firstInvalidTarget) {
        firstInvalidTarget.focus();
      }
      return;
    }

    // All fields valid — populate summary safely using textContent
    const selectedWorkshop = getSelectedWorkshop();
    summaryName.textContent = fullNameInput.value.trim();
    summaryEmail.textContent = emailInput.value.trim();
    summaryPhone.textContent = phoneInput.value.trim();
    summaryYear.textContent = yearSelect.value;
    summaryWorkshop.textContent = selectedWorkshop;
    confirmationRef.textContent = generateReferenceId();

    // Hide registration form and reveal confirmation section
    formContainer.hidden = true;
    confirmationSection.hidden = false;

    announce(
      "Registration Successful! Thank you for registering for our college event. Selected workshop: " +
        selectedWorkshop +
        "."
    );

    // Move focus and scroll smoothly to the confirmation heading
    registrationCard.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(function () {
      confirmationHeading.focus();
    }, 150);
  });

  // -------------------------------------------------------------------------
  // Reset Form: "Register Another Student"
  // -------------------------------------------------------------------------
  function resetToForm() {
    form.reset();

    setFieldError(fullNameError, fullNameInput, "");
    setFieldError(emailError, emailInput, "");
    setFieldError(phoneError, phoneInput, "");
    setFieldError(yearError, yearSelect, "");
    setFieldError(workshopError, workshopFieldset, "");
    setFieldError(termsError, termsCheckbox, "");

    workshopRadios.forEach(function (radio) {
      radio.removeAttribute("aria-invalid");
    });

    confirmationSection.hidden = true;
    formContainer.hidden = false;
    formContainer.classList.remove("is-entering");
    // Trigger CSS entrance animation smoothly
    void formContainer.offsetWidth;
    formContainer.classList.add("is-entering");

    announce("Registration form reset and ready for a new student.");
    registrationCard.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(function () {
      fullNameInput.focus();
    }, 150);
  }

  registerAnotherBtn.addEventListener("click", resetToForm);

  // -------------------------------------------------------------------------
  // Workshop Showcase Quick-Select Buttons
  // -------------------------------------------------------------------------
  workshopSelectButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const workshopName = button.getAttribute("data-select-workshop");
      const matchingRadio = workshopRadios.find(function (radio) {
        return radio.value === workshopName;
      });

      if (!matchingRadio) return;

      // Return to the form if confirmation view is currently displayed
      if (formContainer.hidden) {
        confirmationSection.hidden = true;
        formContainer.hidden = false;
      }

      matchingRadio.checked = true;
      clearErrorIfValid(validateWorkshop, workshopError, workshopFieldset);
      announce(workshopName + " workshop selected in the registration form.");

      registrationCard.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(function () {
        matchingRadio.focus();
      }, 280);
    });
  });

  // -------------------------------------------------------------------------
  // Responsive Mobile Navigation Menu
  // -------------------------------------------------------------------------
  function closeMobileNav() {
    navToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      primaryNav.classList.toggle("is-open", !isOpen);
    });

    // Close menu when a navigation link is clicked
    primaryNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMobileNav);
    });

    // Close menu with Escape key
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        closeMobileNav();
        navToggle.focus();
      }
    });
  }

  // -------------------------------------------------------------------------
  // Accessible Terms & Guidelines Dialog
  // -------------------------------------------------------------------------
  if (termsDialog && openTermsBtn) {
    openTermsBtn.addEventListener("click", function () {
      if (typeof termsDialog.showModal === "function") {
        termsDialog.showModal();
      } else {
        termsDialog.setAttribute("open", "open");
      }
    });

    const closeDialog = function () {
      if (typeof termsDialog.close === "function") {
        termsDialog.close();
      } else {
        termsDialog.removeAttribute("open");
      }
      openTermsBtn.focus();
    };

    if (closeTermsBtn) {
      closeTermsBtn.addEventListener("click", closeDialog);
    }
    if (acceptTermsFromDialogBtn) {
      acceptTermsFromDialogBtn.addEventListener("click", closeDialog);
    }

    // Close when clicking the backdrop outside the dialog box
    termsDialog.addEventListener("click", function (event) {
      if (event.target === termsDialog) {
        closeDialog();
      }
    });
  }
})();
