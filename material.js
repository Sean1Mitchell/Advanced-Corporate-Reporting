// 1. ALL LECTURES & PARTS DATA (Each lecture has its own { ... } block!)
const LECTURES = [
  {
    subtitle: "Lecture 1: The Challenges in Corporate Reporting",
    parts: [
      {
        title: "The Expectation in Reporting",
        content: `
          <p><strong>Introduction</strong></p>
          <p>Companies are legally required to provide accounts depicting a "true and fair view" of their financial position and performance, 
          per financial year, as to allow external users to make informed economic decisions.</p>
          <p>Reporting is important for: Showing shareholders how management utilise the resources entrusted to them. Helping stock markets 
          price share prices accurately and efficiently. Give management a benchmark for evaluating performance and planning ahead. And they 
          are utilised by banks and other lenders to assess creditworthiness and risk.</p>
          <p>The report is made in such a manner than benefits the intended users the most and acts as accountability:</p>
          <ul>
            <li><strong>Shareholders & Other Investors:</strong> Is our investment safe? Is the company growing? Can they pay dividends?</li>
            <li><strong>Banks & Suppliers:</strong> Is the company generating sufficient cash flow to meet its obligations with us?</li>
            <li><strong>Employees</strong> Can they ensure my job security? Pay my wages? Fund my pension? Train me further?</li>
            <li><strong>Government (Tax & Regulation):</strong> Are they adhering to regulations? Are their corporation tax figures right?</li>
            <li><strong>Customers & Public:</strong> Are they providing accurate information about their environmental and social impact?</li>
          </ul>
          <p>Company Law itself has established a four-step annual cycle of accountability:</p>
          <ul>
            <li><strong>Information Production:</strong> The directors are legally responsible for preparing the accounts.</li>
            <li><strong>External Auditor:</strong> An independent external auditor verifies the accounts for material misstatements.</li>
            <li><strong>Publication:</strong> The accounts are filed with Companies House, sent to shareholders, and published publicly.</li>
            <li><strong>Sanctions:</strong> If unhappy, shareholders can, at the AGM, exercise sanctions on executive remunerations and re-election.</li>
          </ul>
        `
      },
      {
        title: "The Problem in Reporting",
        content: `
          <p><strong>Introduction</strong></p>
          <p>The separation of ownership between shareholders and management means shareholders are unware of the day-to-day operations - known as 
          "information asymmetry". This gap in infromation access opens up management to the "moral hazard" of acting out of self-interest as opposed 
          to the corpoeate objectives set my shareholders, such as chasing short-term bonuses, protecting their job, and building prestige.</p>
          <p>When management enact the moral hazard, they may prioritise concealing their misdeeds as opposed to owning up to them, and they do 
          this in two ways:</p>
          <ul>
            <li><strong>Expoiting Flexibility:</strong> Manipulating accounting figures by taking advantage of loopholes in rules and choice of 
            recognition, measurement, and disclosure.</li>
            <li><strong>Structuring Transactions:</strong> .</li>
          </ul>
        `
      },
      {
        title: "Historical Reporting Scandals",
        content: `
          <p></p>
        `
      },
      {
        title: "The Mitigation",
        content: `
          <p></p>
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
