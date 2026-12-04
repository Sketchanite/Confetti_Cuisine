/*
  Description: Checks the questions form and shows feedback.
  Author: James Roberts
  Date: 12/02/2026
*/

"use strict";

const questionForm = document.getElementById("questions-form");
const questionButton = document.getElementById("submit-question");
const questionStatus = document.getElementById("question-status");
const questionFields = Array.from(questionForm.querySelectorAll("input, textarea"));
const checkedFields = new Set();

// Check each value against the format required for that field.
function getQuestionError(field) {
  const value = field.value;
  if (!value.trim()) return "Required field.";

  switch (field.name) {
    case "firstName":
    case "lastName":
      return /^[A-Za-z]{2,20}$/.test(value)
        ? "" : "Your name must be 2-20 letters long without spaces, numbers, or symbols.";
    case "phone":
      return /^[0-9]{10}$/.test(value)
        ? "" : "Your phone number must be 10 digits without spaces or symbols.";
    case "email":
      return /^[^\s@]+@[A-Za-z0-9]{2,}\.[^\s@.]{3}$/.test(value)
        ? "" : "Use name@domain.com with 2+ domain letters/numbers and a 3-character ending.";
    case "state":
      return /^[A-Z]{2}$/.test(value)
        ? "" : "Your state must be 2 uppercase letters.";
    case "comments":
      return value.length <= 100 ? "" : "Comments cannot exceed 100 characters.";
    default:
      return "";
  }
}

// Mark edited fields and show what needs to be corrected below each one.
function updateQuestions() {
  let complete = true;

  for (const field of questionFields) {
    const error = getQuestionError(field);
    const checked = checkedFields.has(field);
    const wrapper = field.closest(".question-field");
    const feedback = document.getElementById(field.getAttribute("aria-describedby"));

    if (error) complete = false;
    field.setCustomValidity(error);
    field.setAttribute("aria-invalid", String(checked && Boolean(error)));
    wrapper.classList.toggle("is-invalid", checked && Boolean(error));
    wrapper.classList.toggle("is-valid", checked && !error);
    feedback.textContent = checked ? (error || "Valid.") : "";
  }

  // Make "Submit" available only when every field is valid.
  questionButton.disabled = !complete;
  questionStatus.textContent = complete
    ? "All fields are valid. You can submit your question."
    : "Complete all required fields to enable Submit.";
  return complete;
}

// Recheck the form when a field is edited or when the user leaves it.
for (const field of questionFields) {
  const checkField = () => {
    checkedFields.add(field);
    updateQuestions();
  };
  field.addEventListener("input", checkField);
  field.addEventListener("change", checkField);
  field.addEventListener("blur", checkField);
}

// Stop invalid submissions and show the required alert for a completed form.
questionForm.addEventListener("submit", (event) => {
  for (const field of questionFields) checkedFields.add(field);
  if (!updateQuestions()) {
    event.preventDefault();
    questionFields.find((field) => getQuestionError(field)).focus();
    return;
  }

  window.alert("form submitted successfully");
});

// Refresh feedback when the browser restores previously entered values.
window.addEventListener("pageshow", updateQuestions);
updateQuestions();
