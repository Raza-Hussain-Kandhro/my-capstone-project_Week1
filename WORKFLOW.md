# Workflow Evaluation: Vague vs. Spec-Driven AI Prompting

## Overview

This document evaluates the quality, correctness, and review overhead between two AI-assisted implementation strategies for a Profile Settings Form component.

## Round 1 vs. Round 2 Comparison

### 1. Correctness & Edge Cases

- **Round 1 (`feat/vague-settings`):** The generated component provided basic HTML inputs and basic state hooks. However, it lacked proper regex validation for the email field and allowed short passwords under 8 characters. Form submission did not properly block submission when inputs were left blank.
- **Round 2 (`feat/spec-settings`):** The spec-driven approach successfully enforced email format validation, minimum character constraints, and disabled the submit button during simulated asynchronous updates.

### 2. Accessibility (a11y)

- **Round 1:** Used generic `<div>` wrappers and inputs with `placeholder` text acting as implicit labels. Missing `aria-invalid`, `aria-describedby` for error messages, and proper keyboard focus rings.
- **Round 2:** Used semantic `<label>` elements linked via `htmlFor`, attached `aria-invalid={!!error}` on invalid fields, and ensured interactive toggles were fully focusable via Keyboard `Tab`.

### 3. Review Effort & Time Efficiency

While Round 1 took under 30 seconds to generate, fixing its missing validation logic and accessibility bugs manually would take 15–20 minutes of developer effort. Round 2 took approximately 2 minutes to prompt and generate, but required zero manual code corrections upon review.

## AI Mistake Caught

During Round 1, the AI forgot to call `e.preventDefault()` on the form submit event handler. This caused the page to trigger a full browser refresh when the submit button was clicked, completely wiping out local form state.

## Specific Code Diff Highlights

- Added `e.preventDefault()` in form submission handler.
- Replaced plain text inputs with `aria-invalid` accessibility bindings.
- Added explicit state management for inline error strings (`errors.email`, `errors.password`).
