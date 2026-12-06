# Lab Record: Installation, Integration, Testing & Administration (Task 4 / CLO7)

**Course:** ITEC 220 – Web Technologies and Applications  
**University:** Amity University Dubai  
**Project:** Smart Campus Events Portal

> **Team Action Required:** Capture your own screenshots on your computer while running the website and insert them at each `[INSERT SCREENSHOT: ...]` marker before exporting the final team report.

---

## 1. Environment Installation & Setup

### Technologies Installed
- **Code Editor:** Visual Studio Code (v1.x)
- **Local Development Server:** VS Code Live Server extension (or Python/Edge local file preview)
- **Web Browser & DevTools:** Google Chrome / Microsoft Edge (Developer Tools for Console, Elements, Responsive Viewport, and Application > LocalStorage inspection)
- **Core Web Standards Used:** HTML5, External CSS3 (`css/style.css`), Vanilla JavaScript (`js/script.js`), Browser `localStorage` API

### Setup Steps
1. Created the root project directory `Smart-Campus-Events-Portal/` with subfolders `css/`, `js/`, `assets/images/`, and `documentation/`.
2. Opened the project folder in Visual Studio Code.
3. Verified relative paths between the four HTML pages and shared external resources (`css/style.css`, `js/script.js`, and `assets/images/*`).

`[INSERT SCREENSHOT: VS Code Explorer showing the Smart-Campus-Events-Portal folder structure]`

---

## 2. Technology Integration Steps

1. **HTML5 + External CSS3 Integration:** Linked `<link rel="stylesheet" href="css/style.css">` in the `<head>` of `index.html`, `events.html`, `register.html`, and `about.html` so all four pages share unified navy, white, and purple styling, CSS Grid/Flexbox layouts, and mobile breakpoints.
2. **HTML5 + Vanilla JavaScript Integration:** Linked `<script src="js/script.js" defer></script>` across all pages so DOM elements are parsed before event listeners attach.
3. **Cross-Page Query Parameter Integration:**
   - Category cards on `index.html` pass `?category=...` to `events.html`, automatically activating the matching filter pill.
   - "Register" buttons on `index.html` and `events.html` pass `?event=<event-id>` to `register.html`, automatically pre-selecting that event in the `<select id="eventSelect">` dropdown.
4. **LocalStorage Persistence Integration:** Valid student registrations submitted on `register.html` are serialized as JSON under the `smartCampusRegistrations` key in `window.localStorage` and rendered immediately in the "Saved Registrations" sidebar.

`[INSERT SCREENSHOT: index.html running in browser via Live Server]`

---

## 3. Implementation Evidence (Page Screenshots)

Capture screenshots of each live page to include in Section 4 & Section 5 of your report:
- `[INSERT SCREENSHOT: Home page (index.html) showing Hero, Upcoming Events, and Footer]`
- `[INSERT SCREENSHOT: Events page (events.html) showing search bar, category filters, and 6 event cards]`
- `[INSERT SCREENSHOT: Registration page (register.html) showing validation errors when invalid data is submitted]`
- `[INSERT SCREENSHOT: Registration page (register.html) showing successful confirmation and Saved Registrations list]`
- `[INSERT SCREENSHOT: About page (about.html) showing Objectives, Student Benefits, and Contact Details]`

---

## 4. Testing & Administration Steps

1. **Browser Console Check:** Opened Browser DevTools (`F12` -> **Console** tab) on all four pages and verified zero JavaScript errors or failed asset requests.
2. **LocalStorage Administration:** Opened DevTools -> **Application** tab -> **Local Storage** -> selected the local origin and inspected the `smartCampusRegistrations` JSON array after submitting and removing test registrations.
3. **Responsive Layout Check:** Opened DevTools **Toggle Device Toolbar** (`Ctrl+Shift+M`) and inspected layouts at Desktop (`1280px`), Tablet (`768px`), and Mobile (`375px`), confirming the mobile hamburger navigation toggle opens and closes cleanly.

`[INSERT SCREENSHOT: Browser DevTools showing Application > Local Storage with smartCampusRegistrations data and clean Console]`

`[INSERT SCREENSHOT: Mobile responsive view (375px width) showing toggled navigation menu]`
