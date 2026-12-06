# Website Wireframes (Task 3 / CLO5)

Simple low-fidelity structural wireframes for all four pages of the **Smart Campus Events Portal** (Desktop and Mobile responsive layouts).

---

## 1. Home Page (`index.html`)

### Desktop Layout
```text
+-----------------------------------------------------------------------+
| [Logo] Smart Campus Events       [Home*] [Events] [Register] [About]  |
+-----------------------------------------------------------------------+
| HERO SECTION                                                          |
|  [Badge: Fall/Winter 2026-27]          +---------------------------+  |
|  Discover & Join Every                 |                           |  |
|  Smart Campus Experience               |   Hero Campus Image       |  |
|  [Explore Events] [Quick Register]     |   + Next Event Card       |  |
|  [6+ Events | 5 Categories | Instant]  +---------------------------+  |
+-----------------------------------------------------------------------+
| UPCOMING CAMPUS EVENTS                               [View All 6 ->]  |
|  +-----------------+   +-----------------+   +-----------------+      |
|  | [Event Image]   |   | [Event Image]   |   | [Event Image]   |      |
|  | Date & Time     |   | Date & Time     |   | Date & Time     |      |
|  | Title + Desc    |   | Title + Desc    |   | Title + Desc    |      |
|  | Venue           |   | Venue           |   | Venue           |      |
|  | Seats | [Reg]   |   | Seats | [Reg]   |   | Seats | [Reg]   |      |
|  +-----------------+   +-----------------+   +-----------------+      |
+-----------------------------------------------------------------------+
| FEATURED CAMPUS ACTIVITIES                                            |
|  [Tech & AI]       [Workshops]       [Competitions]   [Cultural]      |
+-----------------------------------------------------------------------+
| CTA BANNER: Ready to reserve your seat?         [Register for Event]  |
+-----------------------------------------------------------------------+
| FOOTER: Brand Info | Portal Pages | Categories | Campus Desk          |
+-----------------------------------------------------------------------+
```

### Mobile Layout (`< 768px`)
```text
+-------------------------------+
| [Logo] Smart Campus      [=]  |
+-------------------------------+
| Hero Title & Description      |
| [Explore] [Register]          |
| [Hero Campus Image]           |
+-------------------------------+
| Upcoming Events (1-col stack) |
| +---------------------------+ |
| | Event Card 1              | |
| +---------------------------+ |
| | Event Card 2              | |
| +---------------------------+ |
+-------------------------------+
| Featured Activities (1-col)   |
+-------------------------------+
| CTA Banner + Footer (1-col)   |
+-------------------------------+
```

---

## 2. Events Page (`events.html`)

### Desktop Layout
```text
+-----------------------------------------------------------------------+
| [Logo] Smart Campus Events       [Home] [Events*] [Register] [About]  |
+-----------------------------------------------------------------------+
| PAGE BANNER: Home / Events Directory                                  |
| Campus Events Directory                                               |
+-----------------------------------------------------------------------+
| TOOLBAR:                                                              |
| [Search by title, venue, topic...]  [All][Tech][Workshop][Comp][...]  |
| Showing 6 of 6 campus events                                          |
+-----------------------------------------------------------------------+
| EVENTS GRID (3 columns)                                               |
|  +-----------------+   +-----------------+   +-----------------+      |
|  | Event 1         |   | Event 2         |   | Event 3         |      |
|  | [Register]      |   | [Register]      |   | [Register]      |      |
|  +-----------------+   +-----------------+   +-----------------+      |
|  +-----------------+   +-----------------+   +-----------------+      |
|  | Event 4         |   | Event 5         |   | Event 6         |      |
|  | [Register]      |   | [Register]      |   | [Register]      |      |
|  +-----------------+   +-----------------+   +-----------------+      |
+-----------------------------------------------------------------------+
| FOOTER                                                                |
+-----------------------------------------------------------------------+
```

---

## 3. Registration Page (`register.html`)

### Desktop Layout
```text
+-----------------------------------------------------------------------+
| [Logo] Smart Campus Events       [Home] [Events] [Register*] [About]  |
+-----------------------------------------------------------------------+
| PAGE BANNER: Home / Registration                                      |
| Student Event Registration                                            |
+-----------------------------------------------------------------------+
| TWO-COLUMN LAYOUT                                                     |
| +-----------------------------------+ +-----------------------------+ |
| | PARTICIPANT DETAILS FORM          | | SAVED REGISTRATIONS     [N] | |
| | [Alert: Success / Error Banner]   | | (LocalStorage List)         | |
| | [Full Name *]     [Student ID *]  | |                             | |
| | [Uni Email *]     [Phone *]       | | +-------------------------+ | |
| | [Event Selection Dropdown *]      | | | Event Title   [Remove]  | | |
| | [Study Program Dropdown *]        | | | Name (ID) | Ref: AUD-XX | | |
| | [x] Accept Terms & Guidelines *   | | +-------------------------+ | |
| | [Submit Registration] [Reset]     | | [Clear All Demo Records]    | |
| +-----------------------------------+ +-----------------------------+ |
+-----------------------------------------------------------------------+
| FOOTER                                                                |
+-----------------------------------------------------------------------+
```

---

## 4. About Page (`about.html`)

### Desktop Layout
```text
+-----------------------------------------------------------------------+
| [Logo] Smart Campus Events       [Home] [Events] [Register] [About*]  |
+-----------------------------------------------------------------------+
| PAGE BANNER: Home / About                                             |
| About the Smart Campus Events Portal                                  |
+-----------------------------------------------------------------------+
| TWO-COLUMN INTRODUCTION                                               |
| +---------------------------------+ +-------------------------------+ |
| | Portal Introduction             | | Purpose & Objectives          | |
| | Centralising campus events      | | - Centralised Discovery       | |
| | at Amity University Dubai       | | - Fast Filtering & Search     | |
| +---------------------------------+ +-------------------------------+ |
+-----------------------------------------------------------------------+
| BENEFITS FOR STUDENTS (3 columns)                                     |
| [Never Miss Opportunities] [One-Click Pre-Select] [Local Confirm]     |
+-----------------------------------------------------------------------+
| CONTACT INFORMATION (3 columns)                                       |
| [Campus Location]         [Email & Phone]         [Support Hours]     |
+-----------------------------------------------------------------------+
| FOOTER                                                                |
+-----------------------------------------------------------------------+
```
