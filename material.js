// 1. ALL LECTURES & PARTS DATA (Each lecture has its own { ... } block!)
const LECTURES = [
  {
    subtitle: "Lecture 1: The Challenges in Corporate Reporting",
    parts: [
      {
        title: "1.1 The Expectation in Reporting",
        content: `
          <p>Paste your 1.1 content here</p>
        `
      },
      {
        title: "1.2 The Problem in Reporting",
        content: `
          <p>Paste your 1.2 content here</p>
        `
      },
      {
        title: "1.3 Historical Reporting Scandals",
        content: `
          <p>Paste your 1.3 content here</p>
        `
      },
      {
        title: "1.4 The Mitigation",
        content: `
          <p>Paste your 1.4 content here</p>
        `
      }
    ]
  },
  {
    subtitle: "Lecture 2: Accounting Regulation (Conceptual Framework)",
    parts: [
      {
        title: "2.1 Purpose of Regulation",
        content: `
          <p>Paste your 2.1 content here</p>
        `
      }
    ]
  }
];

// Lecture 1: The Challenges in Corporate Reporting.
// Lecture 2: Accounting Regulation (Conceptual Framework).
// Lecture 3: Recognition & Measurement.
// Lecture 4: Intangible Assets.
// Lecture 5: Tangible & Leased Assets.
// Lecture 6: Impairment of Assets & Provisions.
// Lecture 7: Financial Instruments.
// Lecture 8: Consolidated Financial Statements (SOFP).
// Lecture 9: Consolidated Financial Statements (IS).
// Lecture 10: Consolidated Financial Statements (COMPLEX).
// Lecture 11: Corporate Insolvency.

// 2. READ WHICH LECTURE WAS CLICKED ON THE HOME PAGE (?lecture=0, ?lecture=1, etc.)
const urlParams = new URLSearchParams(window.location.search);
let currentLectureIndex = parseInt(urlParams.get("lecture"), 10);

if (isNaN(currentLectureIndex) || currentLectureIndex < 0 || currentLectureIndex >= LECTURES.length) {
  currentLectureIndex = 0;
}

let currentPartIndex = 0;

// 3. GRAB YOUR EXISTING HTML ELEMENTS
const subtitleEl = document.querySelector(".subject-subtitle em");
const titleEl = document.getElementById("presentation-title");
const contentEl = document.getElementById("presentation-content");
const prevBtn = document.getElementById("prev-part-btn");
const nextPartBtn = document.getElementById("next-part-btn");
const nextPageBtn = document.getElementById("next-page-btn");

// 4. RENDER THE CURRENT LECTURE & PART
function renderSlide() {
  const lecture = LECTURES[currentLectureIndex];
  const part = lecture.parts[currentPartIndex];

  subtitleEl.textContent = lecture.subtitle;
  titleEl.textContent = part.title;
  contentEl.innerHTML = part.content;
  contentEl.scrollTop = 0;

  // PREVIOUS BUTTON: Hide only on Part 1 of Lecture 1
  if (currentPartIndex === 0 && currentLectureIndex === 0) {
    prevBtn.style.visibility = "hidden";
  } else if (currentPartIndex === 0 && currentLectureIndex > 0) {
    prevBtn.style.visibility = "visible";
    const prevLecLabel = LECTURES[currentLectureIndex - 1].subtitle.split(":")[0];
    prevBtn.textContent = `← ${prevLecLabel}`;
  } else {
    prevBtn.style.visibility = "visible";
    prevBtn.textContent = "Previous Part";
  }

  // NEXT BUTTONS: Swap "Next Part" for "Next Page" on the final part
  const isLastPart = currentPartIndex === lecture.parts.length - 1;
  const hasNextLecture = currentLectureIndex < LECTURES.length - 1;

  if (!isLastPart) {
    nextPartBtn.style.display = "inline-block";
    nextPageBtn.style.display = "none";
  } else if (hasNextLecture) {
    nextPartBtn.style.display = "none";
    nextPageBtn.style.display = "inline-block";
    const nextLecLabel = LECTURES[currentLectureIndex + 1].subtitle.split(":")[0];
    nextPageBtn.textContent = `${nextLecLabel} →`;
  } else {
    nextPartBtn.style.display = "none";
    nextPageBtn.style.display = "inline-block";
    nextPageBtn.textContent = "Back to Home";
  }
}

// 5. ALL THREE BUTTON CLICK LISTENERS
prevBtn.addEventListener("click", (e) => {
  e.preventDefault();
  if (currentPartIndex > 0) {
    currentPartIndex--;
    renderSlide();
  } else if (currentLectureIndex > 0) {
    currentLectureIndex--;
    currentPartIndex = LECTURES[currentLectureIndex].parts.length - 1;
    window.history.replaceState(null, "", `?lecture=${currentLectureIndex}`);
    renderSlide();
  }
});

nextPartBtn.addEventListener("click", (e) => {
  e.preventDefault();
  const lecture = LECTURES[currentLectureIndex];
  if (currentPartIndex < lecture.parts.length - 1) {
    currentPartIndex++;
    renderSlide();
  }
});

nextPageBtn.addEventListener("click", (e) => {
  e.preventDefault();
  if (currentLectureIndex < LECTURES.length - 1) {
    currentLectureIndex++;
    currentPartIndex = 0;
    window.history.replaceState(null, "", `?lecture=${currentLectureIndex}`);
    renderSlide();
  } else {
    window.location.href = "index.html";
  }
});

// 6. INITIALIZE ON PAGE LOAD
renderSlide();
