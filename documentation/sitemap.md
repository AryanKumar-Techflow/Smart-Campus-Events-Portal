# Website Sitemap (Task 3 / CLO5)

**Project:** Smart Campus Events Portal – Amity University Dubai  
**Total Pages:** 4 interconnected HTML5 pages (`index.html`, `events.html`, `register.html`, `about.html`)

---

## 1. Visual Sitemap Diagram

```mermaid
flowchart TD
    Home["Home (index.html)"]
    Events["Events Directory (events.html)"]
    Register["Student Registration (register.html)"]
    About["About Portal (about.html)"]

    Home -->|"Explore Events / View All"| Events
    Home -->|"Category Cards (?category=...)"| Events
    Home -->|"Register Now (?event=...)"| Register
    Home -->|"Top Nav / Footer"| About

    Events -->|"Register Button (?event=...)"| Register
    Events -->|"Top Nav / Footer"| Home
    Events -->|"Top Nav / Footer"| About

    Register -->|"Top Nav / Footer"| Home
    Register -->|"Top Nav / Footer"| Events
    Register -->|"Top Nav / Footer"| About

    About -->|"Register CTA"| Register
    About -->|"Top Nav / Footer"| Home
    About -->|"Top Nav / Footer"| Events
```

---

## 2. Hierarchical Page & Section Structure

```text
Smart Campus Events Portal
│
├── 1. Home (index.html)
│   ├── Header & Primary Navigation (Home | Events | Register | About)
│   ├── Hero Banner (Portal title, tagline, primary CTAs, campus stats, hero image)
│   ├── Upcoming Events Preview (3 featured upcoming events with Register links)
│   ├── Featured Campus Activities (4 category shortcuts -> events.html?category=...)
│   ├── Quick Registration CTA Banner (-> register.html)
│   └── Footer (Branding, Page Links, Category Links, Campus Desk Info)
│
├── 2. Events (events.html)
│   ├── Header & Primary Navigation
│   ├── Page Banner & Breadcrumb (Home / Events Directory)
│   ├── Filter Toolbar (Keyword Search + Category Filter Buttons)
│   ├── Live Result Counter ("Showing X of 6 campus events")
│   ├── Events Grid (6 Event Cards: Image, Category, Date/Time, Venue, Description, Register -> register.html?event=...)
│   ├── Empty Search State & Reset Button
│   └── Footer
│
├── 3. Register (register.html)
│   ├── Header & Primary Navigation
│   ├── Page Banner & Breadcrumb (Home / Registration)
│   ├── Student Registration Form (Full Name, Student ID, Email, Contact Number, Event, Program, Terms, Submit/Reset)
│   ├── Validation Alerts & Success Confirmation Card
│   ├── Saved Registrations Panel (LocalStorage list + Remove / Clear Demo Data)
│   └── Footer
│
└── 4. About (about.html)
    ├── Header & Primary Navigation
    ├── Page Banner & Breadcrumb (Home / About)
    ├── Portal Introduction & Purpose / Objectives
    ├── Benefits for Students (3-Card Grid)
    ├── Campus Support & Contact Information
    └── Footer
```
