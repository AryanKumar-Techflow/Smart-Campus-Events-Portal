/* Smart Campus Events Portal - Main JavaScript
   Amity University Dubai | ITEC 220 */

var STORAGE_KEY = "smartCampusRegistrations";

var EVENT_NAMES = {
  "ai-summit": "AI & Future Tech Summit 2026",
  "robotics-cup": "Autonomous Robotics & Engineering Cup",
  "career-expo": "Dubai Tech & Graduate Career Expo",
  "cultural-fest": "Global Cultural Night & Arts Festival",
  "sustainability-forum": "Green Campus & Sustainability Workshop",
  "esports-cup": "Inter-University Esports & Game Dev Cup"
};

/* 1. Mobile Navigation Menu */
function setupMobileMenu() {
  var toggleBtn = document.getElementById("nav-toggle");
  var navMenu = document.getElementById("primary-nav");

  if (!toggleBtn || !navMenu) {
    return;
  }

  toggleBtn.addEventListener("click", function () {
    navMenu.classList.toggle("is-open");
  });

  var links = navMenu.querySelectorAll("a");
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function () {
      navMenu.classList.remove("is-open");
    });
  }
}

/* 2. Events Page Search and Category Filter */
function setupEventsFilter() {
  var grid = document.getElementById("events-grid");
  if (!grid) {
    return;
  }

  var searchInput = document.getElementById("event-search");
  var filterButtons = document.querySelectorAll(".filter-btn");
  var cards = grid.querySelectorAll(".event-card");
  var countText = document.getElementById("events-count");
  var emptyBox = document.getElementById("events-empty");
  var resetBtn = document.getElementById("reset-filters-btn");

  var activeCategory = "all";

  // Check if URL has ?category=... from Home or Footer links
  var params = new URLSearchParams(window.location.search);
  var urlCategory = params.get("category");
  if (urlCategory) {
    for (var i = 0; i < filterButtons.length; i++) {
      if (filterButtons[i].value === urlCategory) {
        activeCategory = urlCategory;
      }
    }
  }

  function updateButtonHighlight() {
    for (var i = 0; i < filterButtons.length; i++) {
      if (filterButtons[i].value === activeCategory) {
        filterButtons[i].classList.add("is-active");
      } else {
        filterButtons[i].classList.remove("is-active");
      }
    }
  }

  function filterCards() {
    var keyword = "";
    if (searchInput) {
      keyword = searchInput.value.trim().toLowerCase();
    }

    var visibleCount = 0;

    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var badge = card.querySelector(".event-badge");
      var cardCategory = badge ? badge.textContent.trim() : "";
      var cardText = card.textContent.toLowerCase();

      var categoryMatches = activeCategory === "all" || cardCategory === activeCategory;
      var keywordMatches = keyword === "" || cardText.indexOf(keyword) !== -1;

      if (categoryMatches && keywordMatches) {
        card.classList.remove("hidden");
        visibleCount++;
      } else {
        card.classList.add("hidden");
      }
    }

    if (countText) {
      countText.textContent = "Showing " + visibleCount + " of " + cards.length + " campus events";
    }

    if (emptyBox) {
      if (visibleCount === 0) {
        emptyBox.classList.remove("hidden");
      } else {
        emptyBox.classList.add("hidden");
      }
    }
  }

  for (var j = 0; j < filterButtons.length; j++) {
    filterButtons[j].addEventListener("click", function () {
      activeCategory = this.value;
      updateButtonHighlight();
      filterCards();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      filterCards();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      activeCategory = "all";
      if (searchInput) {
        searchInput.value = "";
      }
      updateButtonHighlight();
      filterCards();
    });
  }

  updateButtonHighlight();
  filterCards();
}

/* 3. Registration Form Validation and LocalStorage */
function loadSavedRegistrations() {
  var savedText = localStorage.getItem(STORAGE_KEY);
  if (!savedText) {
    return [];
  }
  try {
    var list = JSON.parse(savedText);
    if (Array.isArray(list)) {
      return list;
    }
    return [];
  } catch (error) {
    return [];
  }
}

function saveRegistrations(records) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

function showError(inputEl, errorId, message) {
  var errorSpan = document.getElementById(errorId);
  if (message !== "") {
    inputEl.classList.add("is-invalid");
    inputEl.classList.remove("is-valid");
    if (errorSpan) {
      errorSpan.textContent = message;
    }
    return false;
  }

  inputEl.classList.remove("is-invalid");
  inputEl.classList.add("is-valid");
  if (errorSpan) {
    errorSpan.textContent = "";
  }
  return true;
}

function validateRegistrationField(inputEl) {
  var value = inputEl.value.trim();

  if (inputEl.id === "fullName") {
    if (value === "") {
      return showError(inputEl, "fullName-error", "Please enter your full name.");
    }
    if (!/^[A-Za-z][A-Za-z\s.'-]{2,}$/.test(value)) {
      return showError(inputEl, "fullName-error", "Enter a valid full name (at least 3 letters, no numbers).");
    }
    return showError(inputEl, "fullName-error", "");
  }

  if (inputEl.id === "studentId") {
    if (value === "") {
      return showError(inputEl, "studentId-error", "Please enter your Student ID.");
    }
    if (!/^[A-Za-z0-9-]{6,14}$/.test(value)) {
      return showError(inputEl, "studentId-error", "Student ID must be 6-14 letters or numbers (e.g., AUID2024015).");
    }
    return showError(inputEl, "studentId-error", "");
  }

  if (inputEl.id === "universityEmail") {
    if (value === "") {
      return showError(inputEl, "universityEmail-error", "Please enter your university email address.");
    }
    if (!/^[^\s@]+@(amitydubai\.ae|student\.amitydubai\.ae|[^\s@]+\.edu(\.[a-z]{2,})?)$/i.test(value)) {
      return showError(inputEl, "universityEmail-error", "Use a valid university email (e.g., name@amitydubai.ae).");
    }
    return showError(inputEl, "universityEmail-error", "");
  }

  if (inputEl.id === "contactNumber") {
    var digitsOnly = value.replace(/[\s()-]/g, "");
    if (value === "") {
      return showError(inputEl, "contactNumber-error", "Please enter your contact number.");
    }
    if (!/^\+?[0-9]{9,15}$/.test(digitsOnly)) {
      return showError(inputEl, "contactNumber-error", "Enter a valid 9-15 digit phone number (e.g., +971 50 123 4567).");
    }
    return showError(inputEl, "contactNumber-error", "");
  }

  if (inputEl.id === "eventSelect") {
    if (value === "") {
      return showError(inputEl, "eventSelect-error", "Please select a campus event.");
    }
    return showError(inputEl, "eventSelect-error", "");
  }

  if (inputEl.id === "studyProgram") {
    if (value === "") {
      return showError(inputEl, "studyProgram-error", "Please choose your study program.");
    }
    return showError(inputEl, "studyProgram-error", "");
  }

  if (inputEl.id === "termsAccepted") {
    if (!inputEl.checked) {
      return showError(inputEl, "termsAccepted-error", "You must accept the campus event guidelines to register.");
    }
    return showError(inputEl, "termsAccepted-error", "");
  }

  return true;
}

function setupRegistrationForm() {
  var form = document.getElementById("registration-form");
  if (!form) {
    return;
  }

  // Use JavaScript validation so all error messages display consistently below each field
  form.noValidate = true;

  var fullNameInput = document.getElementById("fullName");
  var studentIdInput = document.getElementById("studentId");
  var emailInput = document.getElementById("universityEmail");
  var phoneInput = document.getElementById("contactNumber");
  var eventSelect = document.getElementById("eventSelect");
  var programSelect = document.getElementById("studyProgram");
  var termsCheckbox = document.getElementById("termsAccepted");

  var successAlert = document.getElementById("registration-success");
  var errorAlert = document.getElementById("registration-error");
  var successMessageText = document.getElementById("success-message-text");
  var errorMessageText = document.getElementById("error-message-text");

  var savedList = document.getElementById("saved-registrations-list");
  var savedEmpty = document.getElementById("saved-registrations-empty");
  var savedCount = document.getElementById("saved-count");
  var clearAllBtn = document.getElementById("clear-registrations-btn");

  // Pre-select event if ?event=... is in the URL
  var params = new URLSearchParams(window.location.search);
  var preselectedEvent = params.get("event");
  if (preselectedEvent && EVENT_NAMES[preselectedEvent]) {
    eventSelect.value = preselectedEvent;
  }

  function renderSavedList() {
    var records = loadSavedRegistrations();
    savedCount.textContent = records.length;
    savedList.innerHTML = "";

    if (records.length === 0) {
      savedEmpty.classList.remove("hidden");
      clearAllBtn.classList.add("hidden");
      return;
    }

    savedEmpty.classList.add("hidden");
    clearAllBtn.classList.remove("hidden");

    for (var i = 0; i < records.length; i++) {
      (function (record) {
        var li = document.createElement("li");
        li.className = "saved-item";

        var topRow = document.createElement("div");
        topRow.className = "saved-item-top";

        var titleDiv = document.createElement("div");
        titleDiv.className = "saved-item-event";
        titleDiv.textContent = record.eventTitle;

        var removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "btn btn-danger";
        removeBtn.textContent = "Remove";
        removeBtn.addEventListener("click", function () {
          var current = loadSavedRegistrations();
          var remaining = [];
          for (var k = 0; k < current.length; k++) {
            if (current[k].id !== record.id) {
              remaining.push(current[k]);
            }
          }
          saveRegistrations(remaining);
          renderSavedList();
        });

        topRow.appendChild(titleDiv);
        topRow.appendChild(removeBtn);

        var metaDiv = document.createElement("div");
        metaDiv.className = "saved-item-meta";
        metaDiv.textContent =
          record.fullName +
          " (" +
          record.studentId +
          ") | " +
          record.studyProgram +
          " | Ref: " +
          record.referenceCode;

        li.appendChild(topRow);
        li.appendChild(metaDiv);
        savedList.appendChild(li);
      })(records[i]);
    }
  }

  var fields = [
    fullNameInput,
    studentIdInput,
    emailInput,
    phoneInput,
    eventSelect,
    programSelect,
    termsCheckbox
  ];

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    successAlert.classList.add("hidden");
    errorAlert.classList.add("hidden");

    var firstInvalidField = null;
    var allValid = true;

    for (var i = 0; i < fields.length; i++) {
      var isValid = validateRegistrationField(fields[i]);
      if (!isValid) {
        allValid = false;
        if (!firstInvalidField) {
          firstInvalidField = fields[i];
        }
      }
    }

    if (!allValid) {
      errorMessageText.textContent = "Please fix the highlighted fields before submitting your registration.";
      errorAlert.classList.remove("hidden");
      if (firstInvalidField) {
        firstInvalidField.focus();
      }
      return;
    }

    var records = loadSavedRegistrations();
    var studentIdUpper = studentIdInput.value.trim().toUpperCase();
    var selectedEvent = eventSelect.value;

    for (var j = 0; j < records.length; j++) {
      if (records[j].studentId.toUpperCase() === studentIdUpper && records[j].eventId === selectedEvent) {
        errorMessageText.textContent =
          "This Student ID is already registered for " + (EVENT_NAMES[selectedEvent] || "the selected event") + ".";
        errorAlert.classList.remove("hidden");
        eventSelect.focus();
        return;
      }
    }

    var randomCode = Math.floor(1000 + Math.random() * 9000);
    var newRecord = {
      id: String(Date.now()),
      referenceCode: "AUD-" + randomCode,
      fullName: fullNameInput.value.trim(),
      studentId: studentIdUpper,
      universityEmail: emailInput.value.trim(),
      contactNumber: phoneInput.value.trim(),
      eventId: selectedEvent,
      eventTitle: EVENT_NAMES[selectedEvent] || selectedEvent,
      studyProgram: programSelect.value
    };

    records.unshift(newRecord);
    saveRegistrations(records);
    renderSavedList();
    form.reset();

    for (var k = 0; k < fields.length; k++) {
      fields[k].classList.remove("is-valid");
    }

    successMessageText.textContent =
      newRecord.fullName +
      " (" +
      newRecord.studentId +
      ") has been registered for " +
      newRecord.eventTitle +
      ". Confirmation Ref: " +
      newRecord.referenceCode +
      ".";
    successAlert.classList.remove("hidden");
  });

  form.addEventListener("reset", function () {
    successAlert.classList.add("hidden");
    errorAlert.classList.add("hidden");

    for (var i = 0; i < fields.length; i++) {
      fields[i].classList.remove("is-valid");
      fields[i].classList.remove("is-invalid");
      var errSpan = document.getElementById(fields[i].id + "-error");
      if (errSpan) {
        errSpan.textContent = "";
      }
    }
  });

  clearAllBtn.addEventListener("click", function () {
    saveRegistrations([]);
    renderSavedList();
  });

  renderSavedList();
}

document.addEventListener("DOMContentLoaded", function () {
  setupMobileMenu();
  setupEventsFilter();
  setupRegistrationForm();
});
