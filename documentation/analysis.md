# Requirement Analysis & HTML5 Mapping (Q1 / CLO2)

**Course:** ITEC 220 – Web Technologies and Applications  
**University:** Amity University Dubai  
**Project:** Smart Campus Events Portal

---

## 1. Similar Website Reference Analysis

To understand industry-standard layout and element choices for a university events portal, our team examined a public higher-education events calendar structure (for example, the [Stanford Events Calendar](https://events.stanford.edu/) or [MIT Events Calendar](https://calendar.mit.edu/)). These portals share three core design patterns:
1. A persistent top `<header>` and `<nav>` bar with clear category links and a mobile menu toggle.
2. Card-based `<article>` listings displaying event thumbnails (`<img>`), structured dates (`<time>`), venues, and direct registration calls to action.
3. Accessible `<form>` controls with clear `<label>` associations and client-side input constraints.

> **Note for Report (APA Reference):** Add the exact URL and access date of the reference website you inspected in APA 7th edition format on your report's References page (e.g., *Stanford University. (2026). Stanford Events. https://events.stanford.edu/*).

---

## 2. University Requirements Overview

Per the ITEC 220 Assignment Remit, the Smart Campus Events Portal must fulfil three core university requirements:
- **Req 1 – Campus Events & Information:** Display university events and activities with descriptions, dates, venues, and images.
- **Req 2 – Student Registration Details:** Collect and validate student registration details (name, student ID, university email, contact number, selected event, study program, and terms agreement).
- **Req 3 – Portal Navigation:** Provide logical, connected navigation links across Home, Events, Registration, and About pages.

---

## 3. HTML5 Elements & Attributes Mapping Table

The table below identifies **14 HTML5 elements and attributes** used across the portal and explains how each satisfies the university's requirements.

| # | HTML Element / Attribute | Page(s) Used | Requirement Mapped | Explanation of How It Meets the Requirement |
|---|---|---|---|---|
| 1 | `<header>` and `<nav aria-label="Primary Navigation">` | All 4 pages | Req 3 (Navigation) | Groups the portal branding and primary navigation links into semantic landmarks so students and screen readers can navigate between Home, Events, Register, and About consistently. |
| 2 | `<a href="..." aria-current="page">` | All 4 pages | Req 3 (Navigation) | Connects the four HTML pages (`index.html`, `events.html`, `register.html`, `about.html`) and marks the active page for accessibility and visual orientation. |
| 3 | `<button aria-controls="primary-nav" aria-expanded="false">` | All 4 pages | Req 3 (Navigation) | Provides an accessible mobile hamburger toggle that shows or hides the navigation menu on smaller screens and updates `aria-expanded` via JavaScript. |
| 4 | `<main id="main-content">` and `<section>` | All 4 pages | Req 1 & Req 3 | Separates the main page content from repeated headers/footers and organizes sections (Hero, Upcoming Events, Filters, Registration Form, About Info) logically. |
| 5 | `<article class="event-card" data-category="..." data-title="...">` | `index.html`, `events.html` | Req 1 (Events Info) | Encapsulates each self-contained campus event card; custom `data-*` attributes allow JavaScript to filter cards cleanly by category and search text. |
| 6 | `<img src="..." alt="..." width="..." height="..." loading="lazy">` | `index.html`, `events.html` | Req 1 (Event Images) | Displays local campus event visuals in `assets/images/`, prevents layout shift with explicit dimensions, improves performance with `loading="lazy"`, and provides descriptive `alt` text. |
| 7 | `<time datetime="YYYY-MM-DD">` | `index.html`, `events.html` | Req 1 (Event Dates) | Presents human-readable event dates and times while encoding machine-readable ISO dates in the `datetime` attribute. |
| 8 | `<input type="search" id="event-search" placeholder="...">` | `events.html` | Req 1 (Events Discovery) | Enables students to search events in real time by title, topic, or venue on the Events Directory page. |
| 9 | `<form id="registration-form" novalidate>` | `register.html` | Req 2 (Registration) | Wraps the student registration inputs and lets custom JavaScript validation display uniform, accessible error messages before saving to LocalStorage. |
| 10 | `<label for="...">` paired with `id` and `required` | `register.html` | Req 2 (Registration) | Explicitly binds every label to its input field (Full Name, Student ID, Email, Contact Number, Event, Program) so clicking the label focuses the input and screen readers announce it properly. |
| 11 | `<input type="email">` and `<input type="tel">` | `register.html` | Req 2 (Registration) | Provides semantic input types that trigger appropriate mobile keyboards (email `@` layout and numeric dial pad) and support email/phone validation rules. |
| 12 | `<select id="eventSelect">` and `<option value="...">` | `register.html` | Req 2 (Registration) | Gives students a structured dropdown of all 6 campus events and study programs, preventing typos and supporting automatic pre-selection via `?event=` URL parameters. |
| 13 | `<input type="checkbox" id="termsAccepted" required>` | `register.html` | Req 2 (Registration) | Requires students to confirm accuracy and agree to campus event guidelines before the form can be submitted. |
| 14 | `aria-live="polite"` / `role="alert"` | `events.html`, `register.html` | Req 1 & Req 2 | Announces live search result counts, field validation errors, and successful registration confirmations dynamically without refreshing the page. |
