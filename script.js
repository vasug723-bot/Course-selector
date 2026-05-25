// ============================================
// script.js — Course Selection Portal
// Assignment 5: Fundamentals of Web Development
// ============================================

// --- Track the currently selected course code ---
let currentSelected = null;

/**
 * selectCourse()
 * Called when a student clicks "Select Course" on any card.
 *
 * @param {string} courseCode - e.g. "WD101"
 * @param {string} courseName - e.g. "Fundamentals of Web Development"
 */
function selectCourse(courseCode, courseName) {

  // 1. If clicking the already-selected course, do nothing
  if (currentSelected === courseCode) return;

  // 2. Remove the "selected" highlight and reset button on any previously selected card
  if (currentSelected !== null) {
    const prevCard = document.getElementById("card-" + currentSelected);
    if (prevCard) {
      prevCard.classList.remove("selected");
      const prevBtn = prevCard.querySelector(".btn-select");
      if (prevBtn) {
        prevBtn.classList.remove("enrolled");
        prevBtn.textContent = "Select Course";
        prevBtn.disabled = false;
      }
    }
  }

  // 3. Update the tracker variable
  currentSelected = courseCode;

  // 4. Highlight the newly selected card
  const newCard = document.getElementById("card-" + courseCode);
  if (newCard) {
    newCard.classList.add("selected");
    const newBtn = newCard.querySelector(".btn-select");
    if (newBtn) {
      newBtn.classList.add("enrolled");
      newBtn.textContent = "✓ Enrolled";
      newBtn.disabled = true;
    }
  }

  // 5. Show the selected course banner at the top
  const banner = document.getElementById("selectedBanner");
  const nameDisplay = document.getElementById("selectedCourseName");

  if (banner && nameDisplay) {
    nameDisplay.textContent = courseCode + " — " + courseName;
    banner.style.display = "block";  // Make banner visible
  }

  // 6. Scroll to the banner so the student can see the confirmation
  if (banner) {
    banner.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

/**
 * clearSelection()
 * Resets the entire selection — removes highlights and hides the banner.
 * Attached to the "Clear Selection" button.
 */
function clearSelection() {

  // Remove highlight from the currently selected card
  if (currentSelected !== null) {
    const card = document.getElementById("card-" + currentSelected);
    if (card) {
      card.classList.remove("selected");
      const btn = card.querySelector(".btn-select");
      if (btn) {
        btn.classList.remove("enrolled");
        btn.textContent = "Select Course";
        btn.disabled = false;
      }
    }
  }

  // Reset tracker
  currentSelected = null;

  // Hide the banner
  const banner = document.getElementById("selectedBanner");
  if (banner) {
    banner.style.display = "none";
  }
}

// ---- Attach the Clear button event listener ----
document.addEventListener("DOMContentLoaded", function () {

  const clearBtn = document.getElementById("clearBtn");
  if (clearBtn) {
    clearBtn.addEventListener("click", clearSelection);
  }

  // ---- Mobile hamburger menu toggle ----
  const hamburger = document.getElementById("hamburger");
  const mobileNav = document.getElementById("mobileNav");

  if (hamburger && mobileNav) {
    hamburger.addEventListener("click", function () {
      mobileNav.classList.toggle("open");
    });
  }

  // ---- Close mobile nav when a link is clicked ----
  const mobileLinks = document.querySelectorAll(".mobile-nav .nav-link");
  mobileLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      mobileNav.classList.remove("open");
    });
  });

  // ---- Highlight active nav link based on scroll position ----
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", function () {
    let scrollPos = window.scrollY + 100;

    sections.forEach(function (section) {
      if (
        scrollPos >= section.offsetTop &&
        scrollPos < section.offsetTop + section.offsetHeight
      ) {
        navLinks.forEach(function (link) {
          link.classList.remove("active");
          if (link.getAttribute("href") === "#" + section.id) {
            link.classList.add("active");
          }
        });
      }
    });
  });
const searchInput = document.getElementById("searchInput");

if (searchInput) {
  searchInput.addEventListener("keyup", function () {

    const value = searchInput.value.toLowerCase();
    const cards = document.querySelectorAll(".course-card");

    cards.forEach(card => {
      const text = card.querySelector(".course-name")
                 .innerText
                 .toLowerCase();

      if (text.includes(value)) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });

  });
}
});
