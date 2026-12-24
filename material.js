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
          "information asymmetry".</p>
          
          <p>This gap in infromation access opens up management to the "moral hazard" of acting out of self-interest as opposed 
          to the corpoeate objectives set my shareholders, such as chasing short-term bonuses, protecting their job, and building prestige.</p>
          
          <p>When management enact the moral hazard, they may prioritise concealing their misdeeds as opposed to owning up to them, and they do 
          this in two ways:</p>
          
          <ul>
            <li><strong>Expoiting Flexibility:</strong> Manipulating accounting figures by taking advantage of loopholes in rules and choice of 
            recognition, measurement, and disclosure.</li>
            <li><strong>Structuring Transactions:</strong> Designing deals specifically to produce desired accounting outcomes, rather than the 
            transactions being reported neutrally and consistently.</li>
          </ul>
          
          <p>There are five ways to manipulate accounting figures:</p>
          
          <ul>
            <li><strong>Choice of Accounting Method:</strong> Where standards allow two different treatments - i.e., historical cost vs revaluation 
            for property, or partial vs full goodwill. They pick whichever produces the best looking profit/gearing ratio.</li>
            <li><strong>Subjective Judgement & Estimates:</strong> Where no exact numbers exist - i.e., guessing useful life of assets, future 
            cash flows for goodwill impairments, or future restructuring/warranty provisions.</li>
            <li><strong>Artifical Transactions:</strong> Creating complex and unnatural deals to alter balance sheet figures or shift profits 
            between years - i.e., such as setting up a quasi subsidiary or sale and leaseback arrangements to move debt off balance.</li>
            <li><strong>Timing of Genuine Transactions:</strong> Delaying or accelerating real transactions at year-end - i.e., rushing shipments 
            on 30 December to count as this years revenue instead of next or repairs on 1 January to count as expenses next year instead of this.</li>
            <li><strong>Classification of Expenses:</strong> Misclassifying items - i.e., day-to-day expenses as long-term capital assets or debt 
            obligations as equity.</li>
          </ul>
          
          <p>These are usually done in six ways</p>
          
          <ul>
            <li><strong>Valuation of Assets, Revaluations, and Depreciation:</strong> Choosing between cost and revaluation, or stretching useful life 
            of assets to lower annual depreciation expenses.</li>
            <li><strong>Goodwill & Branding:</strong> Avoiding impairment write-downs on purchased goodwill through optimistic cash flow forecasts, 
            or improperly capitalising internal intangible costs.</li>
            <li><strong>Off-Balance Sheet Finance:</strong> Structuring leases or borrowing arrangements so liabilities stay off the Statement of 
            Financial Position.</li>
            <li><strong>Quasi Subsidiaries:</strong> Using shell entities (special purpose entities) to hide group debt and losses.</li>
            <li><strong>Provisions & Contingent Liabilities:</strong> Creating exaggerated provisions in boom years to release in bad years or hiding 
            probable lawsuits in footnotes.</li>
            <li><strong>Foreign Currency Translation:</strong> Cherry picking exchange rates and routing currency gains/losses between the income 
            statement and reserves.</li>
          </ul>
          
          <p>One of the core things used to manipulate accounting figures is "income smoothing" which involves recognising income sooner than earned 
          as to show higher levels of income and recognising expenses later than incurred as to show lower levels of expenses.</p>
          
          <p>This allows recognition to take place when its more favourable, such as to give the impression of steady profit growth over years instead 
          of specifiying where losses occurred.</p>
          
          <p>Income smoothing is done for five reasons:</p>
          
          <ul>
            <li><strong>Increase Shareholder Confidence:</strong> Stable returns keep the share price high and stable because shareholders, the market
            , and wider stakeholders see them as having growth potential, making them a company investors want to invest in, creditors wanting to extend 
            credit terms with, and lenders are willing to loan to.</li>
            <li><strong>Conceal Financial Risk:</strong> Hiding high debt, or how leveraged the company is – i.e., per £1 of debt equals -£1 in assets 
            – means the company presents itself as more trustworthy for potential investors, lenders, and keeping principles onboard.</li>
            <li><strong>Circumvent Borrowing Restrictions:</strong> When lenders have restrictive covenants, such as profit must be maintained at 
            above £10 million per financial year, agents are incentivised to show this is being maintained or risk needing to make immediate repayments.</li>
            <li><strong>Enhance Management Performance:</strong> By portraying exceptional performance, agents can receive bonuses, maintain job 
            security, and receive market/social praise. Without misconstruing their misdeeds, agents risk the opposite.</li>
            <li><strong>Avoiding Taxation:</strong> By understating profits, companies are required to pay less in tax. </li>
          </ul>
        `
      },
      {
        title: "Historical Reporting Scandals",
        content: `
          <p>Despite there being national and international rules, accounting errors and misstatements remain widespread across major 
          household names, such as Ted Baker and Aston Martin. </p>
          
          <p> More than half of finance professionals and global business leaders admit they are not completely confident they can 
          identify financial errors before results are reported. </p>
          <p>More than a quarter of professional accountant's report having been put under direct pressure to act in a way that is unethical.</p>
          
          <p>When considering the lack of business leader and accounting confidence, and the incentive agents have for misconstruing 
          their misdeeds by engaging in creative accounting, it does give rise to extreme cases. Here are four extreme cases.</p>
          
          <p><strong>Enron (2001):</strong> The US energy giant used 'off-balance-sheet' and 'quasi subsidiaries' to hide massive debts 
          and heavy losses from its main balance sheet. I.e., they opened and registered a separate legal entity, then used that entity 
          to purchase assets then lease them to Enron. This meant the debt of purchasing the assets were not on their balance sheet of 
          Enron itself.</p>
          
          <p>Note: they did not own the separate legal entity, but they did control and benefit from it economically. Furthermore, they 
          used that separate legal entity to raise capital using Enron shares as collateral, which was then used for the purchase of 
          assets. The accounting rules at the time meant Enron did not need to consolidate the debt of that separate legal entity, 
          only account for the 'lease' of the assets.</p>
          
          <p><strong>WorldCom (2002):</strong> The telecom company inflated its profits by over $11 billion through the improper 
          'capitalisation of expenses' recording routine day-to-day network operating costs as long-term capital assets instead of 
          deducting them from profit.</p>
          
          <p>Note: by adding network operating costs to the balance sheet as opposed to the income statement, WorldCom overstated 
          their assets while understating their expenses. The result is a company with more assets than it has, artificially reducing 
          their gearing ratio, and increasing their profit.</p>
          
          <p><strong>Tesco (2014):</strong> The supermarket overstated profits by £263 million due to premature recognition of supplier 
          rebates and delayed accrual costs. They recognised a discount of purchased stock before the discount was earned, reducing their 
          cost of sales, thus increasing operating profit. Furthermore, costs such as supplier invoices and marketing were not recognised 
          when they were incurred, but instead, later when recognition gave the most favourable presentation of profit.</p>
          
          <p>Note: Companies will deter recognition until such a time where they can portray a certain narrative. For example, high 
          expense years will have some expenses not recognised until the following year where high revenue can show profit across 
          both years as being not only profitable but showing steady profit growth.</p>
          
          <p><strong>Patisserie Valerie (2019):</strong> A £94 million accounting black hole was discovered due to falsified accounts and 
          bank statements, hiding losses for several years. They fabricated thousands of fake transactions, including sales invoices, cash 
          receipts, and double-counting vouchers, as well as omitting nearly £10 million of bank overdrafts and unpaid tax debt. They then 
          fabricated bank statements because they did not reflect the accounts, by adding the fake transactions and removing the omitted 
          transactions.</p>

          <p>Note: The result was fabricated accounts that showed the company as being more profitable than it was and having less debt 
          than it did. This meant that the years where they showed profit, they had in fact, suffered losses.</p>
        `
      },
      {
        title: "The Mitigation",
        content: `
          <p>There are four layers to the mitigation of creative accounting:</p>

          <ul>
            <li>Accounting Regulators & Standards.</li>
            <li>Corporate Governance (Board of Directors).</li>
            <li>Audits, Internal Controls & Ethical Codes.</li>
            <li>Empowering Shareholders.</li>
          </ul>

          <p><strong>Accounting Regulators & Standards:</strong></p>

          <p>Regulators try to close the technical loopholes that get exploited:</p>

          <ul>
            <li><strong>Reducing Choice:</strong></li>
            <li><strong>Curbing Abuse of Judgement:</strong></li>
            <li><strong>Evoking 'Substance over Form':</strong></li>
            <li><strong>Conceptual Frameworks & Recognition Principles:</strong></li>
            <li><strong>Historical Regulatory Evolution:</strong></li>
          </ul>

          <em>When the ASB was abolished in 2012, standard-setting powers were absorbed into the FRC, but UK listed companies follow IFRS instead and 
          have done since its formation in 2005.</em>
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
