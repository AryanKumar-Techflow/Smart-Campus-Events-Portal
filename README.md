# Smart Campus Events Portal

**Course:** ITEC 220 – Web Technologies and Applications  
**University:** Amity University Dubai  
**Technologies:** HTML5, External CSS3, Vanilla JavaScript, Browser LocalStorage

---

## Project Overview

The **Smart Campus Events Portal** centralises university event announcements, schedules, venues, and student registrations into one modern, responsive web application. Built strictly with semantic HTML5, external CSS3, and Vanilla JavaScript (zero external frameworks or paid services), it is designed to run offline-ready for classroom demonstrations.

---

## Project Structure

```text
Smart-Campus-Events-Portal/
├── index.html                  # Page 1: Home (Hero, Upcoming Preview, Activities, CTA)
├── events.html                 # Page 2: Events Directory (6 Events, Search & Category Filter)
├── register.html               # Page 3: Student Registration (Validation & LocalStorage)
├── about.html                  # Page 4: About Portal, Objectives, Benefits & Contact
├── css/
│   └── style.css               # Shared external stylesheet (Navy, White & Purple theme)
├── js/
│   └── script.js               # Mobile nav, filtering, form validation, LocalStorage
├── assets/
│   └── images/                 # Local event photography and campus hero visuals
├── documentation/
│   ├── analysis.md             # Q1 / CLO2: Requirement analysis & 14 HTML5 elements table
│   ├── sitemap.md              # Task 3 / CLO5: Website sitemap
│   ├── wireframes.md           # Task 3 / CLO5: Desktop & mobile wireframes for 4 pages
│   ├── collaboration-plan.md   # Task 3 / CLO5: Team roles & meeting log template
│   ├── lab-record.md           # Task 4 / CLO7: Setup, integration & screenshot placeholders
│   ├── testing.md              # Task 4 / CLO7: QA test cases & actual result placeholders
│   └── contributions.md        # Individual contribution statement template
└── README.md
```

---

## Key Features Implemented

- **Connected 4-Page Architecture:** Consistent sticky header, active-page highlighting, breadcrumb navigation, and university footer across `index.html`, `events.html`, `register.html`, and `about.html`.
- **Responsive Mobile Navigation:** Accessible hamburger toggle button (`#nav-toggle`) with `aria-expanded` state management and `Escape` key support.
- **Real-Time Event Search & Category Filtering (`events.html`):** Filter 6 realistic Amity University Dubai events by keyword (title, venue, topic) or category (`Tech & AI`, `Workshop`, `Competition`, `Cultural`, `Career`), plus URL query support (`?category=...`).
- **One-Click Event Pre-Selection (`register.html?event=...`):** Clicking **Register** on any event card opens the registration form with that event pre-selected.
- **Client-Side Validation & LocalStorage (`register.html`):** Validates Full Name, Student ID, University Email, Contact Number, Event Selection, Study Program, and Terms & Conditions; blocks invalid or duplicate submissions; saves valid records to `localStorage` (`smartCampusRegistrations`) with confirmation reference codes (`AUD-XXXX`).

---

## How to Run the Website

1. Open the `Smart-Campus-Events-Portal` folder in **Visual Studio Code**.
2. Right-click `index.html` and choose **Open with Live Server** (recommended), **or** double-click `index.html` to open it directly in Chrome or Microsoft Edge.

---

## 8–10 Minute Classroom Demo Walkthrough

1. **Home (`index.html`):** Introduce the problem (scattered campus announcements), showcase the hero, upcoming events preview, and featured activity shortcuts.
2. **Events (`events.html`):** Demonstrate live keyword search (e.g., `"Robotics"`), category pills, empty search state, and clicking **Register** on an event card.
3. **Registration (`register.html`):** Demonstrate validation blocking an empty/invalid submission, submit a valid registration, show the confirmation reference, refresh the browser to prove `localStorage` persistence, and inspect `smartCampusRegistrations` in DevTools (`Application > Local Storage`).
4. **About (`about.html`) & Mobile View:** Show portal objectives/benefits/contact info and resize to mobile (`375px`) to demonstrate responsive design and the hamburger menu.
