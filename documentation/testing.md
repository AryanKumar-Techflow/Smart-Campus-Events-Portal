# Testing Plan & Test Cases (Task 4 / CLO7)

**Project:** Smart Campus Events Portal – Amity University Dubai

> **Team Action Required:** Execute each test case manually in your browser during final QA and fill in the `Actual Result` and `Status` columns (`Pass` / `Fail`) with your observed results.

| Test ID | Feature / Page | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-01 | Cross-Page Navigation (All Pages) | Click Home, Events, Register, and About links in the header and footer across all 4 pages. | Every link navigates to the correct page without 404 errors, and the active link is highlighted. | `[Fill in observed result]` | `[Pass/Fail]` |
| TC-02 | Mobile Menu Toggle (All Pages) | Resize browser to `< 768px` (e.g., `375px`), click the hamburger menu button, then click it again or press `Escape`. | Navigation drawer opens and closes smoothly; `aria-expanded` toggles between `true` and `false`. | `[Fill in observed result]` | `[Pass/Fail]` |
| TC-03 | Event Category Filter (`events.html`) | Click each category pill (`Tech & AI`, `Workshop`, `Competition`, `Cultural`, `Career`, `All Events`). | Only event cards matching the selected category remain visible; result counter updates accurately. | `[Fill in observed result]` | `[Pass/Fail]` |
| TC-04 | Event Keyword Search (`events.html`) | Type `"Robotics"` in the search bar, then type `"xyz123"`, then click **Show All Events**. | `"Robotics"` shows matching event(s); `"xyz123"` displays the empty state; clicking reset restores all 6 events. | `[Fill in observed result]` | `[Pass/Fail]` |
| TC-05 | Event Pre-Selection (`events.html` -> `register.html`) | Click **Register** on "AI & Future Tech Summit 2026". | Browser navigates to `register.html?event=ai-summit` and pre-selects that event in the dropdown. | `[Fill in observed result]` | `[Pass/Fail]` |
| TC-06 | Empty Form Validation (`register.html`) | Leave all fields blank and click **Submit Registration**. | Submission is blocked; inline error messages appear under required fields and focus moves to the first invalid field. | `[Fill in observed result]` | `[Pass/Fail]` |
| TC-07 | Invalid Email & ID Validation (`register.html`) | Enter Student ID `"12"`, Email `"user@gmail.com"`, and Phone `"123"`, then submit. | Submission is blocked with clear messages requiring valid ID length, university email domain, and 9–15 digit phone number. | `[Fill in observed result]` | `[Pass/Fail]` |
| TC-08 | Unchecked Terms Validation (`register.html`) | Fill all text/select fields validly, leave the Terms checkbox unchecked, and submit. | Submission is blocked and the Terms error message is displayed. | `[Fill in observed result]` | `[Pass/Fail]` |
| TC-09 | Valid Form Submission & LocalStorage (`register.html`) | Fill all fields with valid student data, check Terms, click **Submit Registration**, then refresh the page. | Green confirmation banner with reference code (`AUD-XXXX`) appears; record appears in **Saved Registrations** and remains after page refresh. | `[Fill in observed result]` | `[Pass/Fail]` |
| TC-10 | Duplicate Registration Guard (`register.html`) | Submit the same Student ID for the same event a second time. | Duplicate submission is blocked with an alert informing the user they are already registered for that event. | `[Fill in observed result]` | `[Pass/Fail]` |
| TC-11 | Form Reset & Record Removal (`register.html`) | Click **Reset Form**, and click **Remove** on a saved registration item. | Form fields and validation highlights clear on Reset; clicking Remove deletes that entry from LocalStorage and updates the count. | `[Fill in observed result]` | `[Pass/Fail]` |
| TC-12 | Responsive Layout & Console Check (All Pages) | Inspect all 4 pages at `1280px`, `768px`, and `375px` with Browser DevTools Console open. | No horizontal page overflow, all images load properly, and Console shows 0 errors. | `[Fill in observed result]` | `[Pass/Fail]` |
