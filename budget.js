const budgetWorks = [
  { work: "(Internal) BuildOne Live", detail: "Internal cost centre · Zar Los", budget: "₱12.2M", committed: "₱5.2M", po: "Sep · 24 open POs", actual: "₱3.3M", costToDate: "₱8.5M", remaining: "₱3.6M", used: 70, gantt: 41, forecast: "₱2.7M", cadence: "Weekly · next Oct 5", surplus: "₱926K", fullForecast: "₱11.2M", fpf: "92.4%", status: "Near Budget" },
  { work: "Build One Dev", detail: "Internal cost centre · Zar Los", budget: "₱450K", committed: "₱203.5K", po: "—", actual: "₱13.5K", costToDate: "₱217K", remaining: "₱233K", used: 48, gantt: 9, forecast: "₱170K", cadence: "Monthly · next Oct 5", surplus: "₱63K", fullForecast: "₱387K", fpf: "86.0%", status: "On Budget" },
  { work: "Villa Lake Residence", detail: "Alcantara Residences · Jozar Rios", budget: "₱8.8M", committed: "₱5.3M", po: "Sep · 22 open POs", actual: "₱200.5K", costToDate: "₱5.5M", remaining: "₱3.3M", used: 63, gantt: 13, forecast: "₱2.1M", cadence: "Monthly · next Oct 1", surplus: "₱1.2M", fullForecast: "₱7.6M", fpf: "86.4%", status: "On Budget" },
  { work: "Mendoza Residence Build", detail: "Sta. Ana Family · J. Rivera", budget: "₱5.5M", committed: "₱2.9M", po: "Sep · 23 open POs", actual: "₱1.1M", costToDate: "₱4.0M", remaining: "₱1.5M", used: 74, gantt: 30, forecast: "₱2.0M", cadence: "Weekly · next Oct 7", surplus: "(₱522K)", fullForecast: "₱6.0M", fpf: "109.5%", status: "Over Budget" },
  { work: "Monthly Site Maintenance", detail: "Internal cost centre · M. Dela Cruz", budget: "₱2.7M", committed: "₱1.0M", po: "Sep · 19 open POs", actual: "₱303.5K", costToDate: "₱1.3M", remaining: "₱1.4M", used: 50, gantt: 13, forecast: "₱1.2M", cadence: "Monthly · next Oct 2", surplus: "₱121K", fullForecast: "₱2.6M", fpf: "95.5%", status: "Near Budget" },
  { work: "Client & IT Support Desk", detail: "Internal cost centre · Gerold Falcutela", budget: "₱350K", committed: "₱129.5K", po: "—", actual: "₱150K", costToDate: "₱279.5K", remaining: "₱70.5K", used: 80, gantt: 53, forecast: "₱6K", cadence: "Monthly · next Oct 5", surplus: "₱64.5K", fullForecast: "₱285.5K", fpf: "81.6%", status: "On Budget" },
  { work: "Marketing – Contents & Presentations", detail: "Internal cost centre · Rina Bautista", budget: "₱200K", committed: "₱101.5K", po: "—", actual: "₱61K", costToDate: "₱162.5K", remaining: "₱37.5K", used: 81, gantt: 51, forecast: "₱11.5K", cadence: "Monthly · next Oct 5", surplus: "₱26K", fullForecast: "₱174K", fpf: "87.0%", status: "On Budget" },
  { work: "Taytay Warehouse Fit-out", detail: "Alta Land Logistics · R. Mendoza", budget: "₱5.6M", committed: "₱1.2M", po: "Aug · 5 open POs", actual: "₱1.6M", costToDate: "₱2.8M", remaining: "₱2.8M", used: 49, gantt: 100, forecast: "₱0", cadence: "Weekly · next Oct 6", surplus: "₱2.8M", fullForecast: "₱2.8M", fpf: "49.3%", status: "On Budget" }
];

// Illustrative forecast data; no model or service is called.
const forecastSamples = {
  "(Internal) BuildOne Live": { budget: 12200000, low: 10800000, high: 11600000, confidence: "Medium", delayCostPerDay: 18000, factors: [["Remaining commitments", "₱1.2M", 1], ["Spending pace", "8% above plan", 1], ["Schedule complete", "65% done", -1]], summary: "Current commitments and the recent spending pace point to a final cost below budget. The schedule still has room to shift, so the range is wider than usual." },
  "Build One Dev": { budget: 450000, low: 360000, high: 420000, confidence: "High", delayCostPerDay: 1800, factors: [["Remaining commitments", "₱86,000", 1], ["Spending pace", "4% below plan", -1], ["Schedule complete", "82% done", -1]], summary: "Most planned work is complete and spending is tracking close to plan. The current sample points to a final cost within budget." },
  "Villa Lake Residence": { budget: 8800000, low: 7600000, high: 8400000, confidence: "Medium", delayCostPerDay: 14500, factors: [["Remaining commitments", "₱1.4M", 1], ["Spending pace", "2% below plan", -1], ["Schedule complete", "63% done", 1]], summary: "The projected range remains under the approved budget, with outstanding commitments driving most of the remaining cost. Progress is still early, which adds uncertainty." },
  "Mendoza Residence Build": { budget: 5500000, low: 5700000, high: 6500000, confidence: "Low", delayCostPerDay: 22000, factors: [["Remaining commitments", "₱1.5M", 1], ["Spending pace", "12% above plan", 1], ["Schedule complete", "74% done", -1], ["Open change items", "₱420,000", 1]], summary: "The current cost pace and open commitments place the likely finish above budget. The range is less certain while change items and remaining work are unresolved." },
  "Monthly Site Maintenance": { budget: 2700000, low: 2450000, high: 2750000, confidence: "Medium", delayCostPerDay: 6500, factors: [["Remaining commitments", "₱640,000", 1], ["Spending pace", "3% below plan", -1], ["Schedule complete", "50% done", 1]], summary: "Spending is slightly below plan, though half of the scheduled period remains. The high end approaches the budget if remaining work takes longer." },
  "Client & IT Support Desk": { budget: 350000, low: 270000, high: 320000, confidence: "High", delayCostPerDay: 1200, factors: [["Remaining commitments", "₱70,500", 1], ["Spending pace", "6% below plan", -1], ["Schedule complete", "80% done", -1]], summary: "The remaining work is limited and the current spend is below plan. The sample forecast stays comfortably within the budget." },
  "Marketing â€“ Contents & Presentations": { budget: 200000, low: 165000, high: 195000, confidence: "Medium", delayCostPerDay: 900, factors: [["Remaining commitments", "₱37,500", 1], ["Spending pace", "5% above plan", 1], ["Schedule complete", "81% done", -1]], summary: "Most work is complete, but a slightly faster spending pace narrows the remaining headroom. The likely finish is close to but below budget." },
  "Taytay Warehouse Fit-out": { budget: 5600000, low: 3000000, high: 4100000, confidence: "Low", delayCostPerDay: 26000, factors: [["Remaining commitments", "₱1.2M", 1], ["Spending pace", "6% below plan", -1], ["Schedule complete", "49% done", 1], ["Open procurement", "5 purchase orders", 1]], summary: "The current range is below budget, but progress and open procurement make the finish less predictable. Timing changes could materially affect the final cost." }
};

// Illustrative closed-work snapshots; values are sample data, not live history.
const forecastAccuracySamples = {
  "(Internal) BuildOne Live": { snapshots: [12400000, 11900000, 11600000, 11200000], actual: 11350000 },
  "Build One Dev": { snapshots: [465000, 425000, 402000, 387000], actual: 390000 },
  "Villa Lake Residence": { snapshots: [8600000, 8300000, 8000000, 7600000], actual: 7850000 },
  "Mendoza Residence Build": { snapshots: [5800000, 6000000, 6300000, 6000000], actual: 6180000 },
  "Monthly Site Maintenance": { snapshots: [2400000, 2480000, 2550000, 2600000], actual: 2580000 },
  "Client & IT Support Desk": { snapshots: [310000, 300000, 290000, 285500], actual: 282000 },
  "Marketing \u2013 Contents & Presentations": { snapshots: [185000, 181000, 176000, 174000], actual: 178000 },
  "Taytay Warehouse Fit-out": { snapshots: [3900000, 3500000, 3000000, 2800000], actual: 3200000 }
};

// Sample portfolio risks for the overview summary; no model is called.
const costRiskSamples = [
  {
    work: "Mendoza Residence Build", budget: 5500000, projected: 6022000,
    status: "Over Budget", drivers: ["Remaining commitments ₱1.5M", "Spending pace 12% above plan", "Open change items ₱420K"],
    summary: "The sample forecast is 109.5% of budget, with a projected ₱522K shortfall. Review remaining commitments and open change items."
  },
  {
    work: "Monthly Site Maintenance", budget: 2700000, projected: 2579000,
    status: "Near Budget", drivers: ["Remaining commitments ₱640K", "Schedule 50% complete", "Spending pace 3% below plan"],
    summary: "The sample forecast is 95.5% of budget, leaving about ₱121K headroom. Delays could use up the remaining buffer."
  },
  {
    work: "(Internal) BuildOne Live", budget: 12200000, projected: 11274000,
    status: "Near Budget", drivers: ["Remaining commitments ₱1.2M", "Spending pace 8% above plan", "Schedule 65% complete"],
    summary: "The sample forecast is 92.4% of budget, leaving about ₱926K headroom. The faster spending pace is the main watch item."
  }
];

const taskCosts = [
  { id: "TXN-0001", title: "Admin roles", space: "Phase 1 - MasterBuild", material: 49000, labor: 30000, route: "Next: CFO · Jozar Rios · 1/2 signed", status: "Pending", actions: ["Commit", "Return"] },
  { id: "TXN-0002", title: "Audit log", space: "Phase 1 - MasterBuild", material: 98500, labor: 117500, route: "Approved · Jozar Rios · CFO", status: "Paid (Actual)", proof: "View proof" },
  { id: "TXN-0003", title: "Subscription seats", space: "Phase 1 - MasterBuild", material: 115000, labor: 47000, route: "Approved · Jozar Rios · CFO", status: "Paid (Actual)", proof: "View proof" },
  { id: "TXN-0004", title: "Admin roles (2)", space: "Phase 1 - MasterBuild", material: 112500, labor: 133500, route: "Approved · Jozar Rios · CFO", status: "Approved (Committed)", actions: ["+ PO", "For pay"] },
  { id: "TXN-0005", title: "Builders Tool", space: "Phase 1 - MasterBuild", material: 108000, labor: 84500, route: "Approved · Jozar Rios · CFO", status: "Paid (Actual)", proof: "View proof" },
  { id: "TXN-0006", title: "Builder profile", space: "Phase 1 - MasterBuild", material: 28500, labor: 43500, route: "Approved · Jozar Rios · CFO", status: "Paid (Actual)", proof: "View proof" },
  { id: "TXN-0007", title: "Builder directory filters", space: "Phase 1 - MasterBuild", material: 111000, labor: 93500, route: "Approved · Jozar Rios · CFO", status: "For Payment", actions: ["+ PO", "Pay"] },
  { id: "TXN-0008", title: "Builders Tool (2)", space: "Phase 1 - MasterBuild", material: 65000, labor: 34000, route: "Approved · Jozar Rios · CFO", status: "For Payment", actions: ["+ PO", "Pay"] },
  { id: "TXN-0009", title: "Builder profile (2)", space: "Phase 1 - MasterBuild", material: 44500, labor: 63000, route: "Approved · Jozar Rios · CFO", status: "Paid (Actual)", proof: "View proof" },
  { id: "TXN-0010", title: "Builder directory filters (2)", space: "Phase 1 - MasterBuild", material: 135000, labor: 55000, route: "Approved · Jozar Rios · CFO", status: "For Payment", actions: ["+ PO", "Pay"] }
].map((item) => ({ ...item, work: "(Internal) BuildOne Live", total: item.material + item.labor }));

let selectedBudgetStatus = "all";
let selectedBudgetView = "table";
let selectedTaskStatus = "all";
const forecastPanel = document.getElementById("budgetForecastPanel");
const forecastContent = document.getElementById("forecastPanelContent");
let forecastTimer;
let activeForecastWork = null;
const linkedBudgetWork = new URLSearchParams(window.location.search).get("work");
if (budgetWorks.some((item) => item.work === linkedBudgetWork)) {
  document.getElementById("budgetWorkFilter").value = linkedBudgetWork;
}

function forecastPeso(value) {
  return `₱${Math.round(value).toLocaleString("en-PH")}`;
}

function getOfficialForecast(work) {
  const label = budgetWorks.find((item) => item.work === work)?.fullForecast || "0";
  const amount = Number(label.replace(/[^\d.]/g, ""));
  return label.includes("M") ? amount * 1000000 : label.includes("K") ? amount * 1000 : amount;
}

function renderCostRiskSummary() {
  const formatRiskAmount = (amount) => {
    const peso = String.fromCharCode(8369);
    if (amount >= 1000000) return `${peso}${(amount / 1000000).toFixed(1)}M`;
    return `${peso}${Math.round(amount / 1000).toLocaleString("en-PH")}K`;
  };
  document.getElementById("budgetRiskCards").innerHTML = costRiskSamples.map((item) => {
    const difference = Math.abs(item.budget - item.projected);
    const over = item.projected > item.budget;
    const label = over ? `${String.fromCharCode(8369)}${Math.round(difference / 1000).toLocaleString("en-PH")}K over budget` : `${formatRiskAmount(difference)} headroom`;
    return `<article class="budget-risk-card">
      <div class="budget-risk-card-head"><h3>${escapeBudgetText(item.work)}</h3><span class="budget-status ${statusClass(item.status)}">${escapeBudgetText(item.status)}</span></div>
      <div class="budget-risk-figures"><strong>${formatRiskAmount(item.projected)}</strong><span>projected vs ${formatRiskAmount(item.budget)} budget</span></div>
      <strong class="budget-risk-difference ${over ? "is-over" : ""}">${label}</strong>
      <p>${escapeBudgetText(item.summary)}</p>
      <ul>${item.drivers.map((driver) => `<li>${escapeBudgetText(driver)}</li>`).join("")}</ul>
    </article>`;
  }).join("");
}

function renderForecastScenario() {
  const sample = forecastSamples[activeForecastWork];
  if (!sample || !forecastContent.querySelector("[data-forecast-low]")) return;
  const remainingChange = Number(forecastContent.querySelector("[name=remainingChange]").value);
  const delayDays = Number(forecastContent.querySelector("[name=delayDays]").value);
  const official = getOfficialForecast(activeForecastWork);
  const sampleMidpoint = (sample.low + sample.high) / 2;
  const shift = official * remainingChange / 100 + sample.delayCostPerDay * delayDays;
  const low = Math.max(0, official + sample.low - sampleMidpoint + shift);
  const high = Math.max(low, official + sample.high - sampleMidpoint + shift);
  const projected = official + shift;
  const scaleMax = Math.max(sample.budget, high) * 1.15;
  const lowPos = Math.min(100, low / scaleMax * 100);
  const highPos = Math.min(100, high / scaleMax * 100);
  const budgetPos = Math.min(100, sample.budget / scaleMax * 100);
  forecastContent.querySelector("[data-forecast-value]").textContent = forecastPeso(projected);
  forecastContent.querySelector("[data-forecast-low]").textContent = forecastPeso(low);
  forecastContent.querySelector("[data-forecast-high]").textContent = forecastPeso(high);
  forecastContent.querySelector("[data-forecast-budget]").textContent = forecastPeso(sample.budget);
  forecastContent.querySelector("[data-official-forecast]").textContent = forecastPeso(official);
  forecastContent.querySelector("[data-scenario-forecast]").textContent = forecastPeso(projected);
  const delta = Math.round(projected - official);
  forecastContent.querySelector("[data-scenario-delta]").textContent = delta === 0 ? "No change from official forecast" : `${delta > 0 ? "+" : "−"}${forecastPeso(Math.abs(delta))} vs official`;
  forecastContent.querySelector("[data-forecast-range]").style.left = `${lowPos}%`;
  forecastContent.querySelector("[data-forecast-range]").style.width = `${Math.max(1, highPos - lowPos)}%`;
  forecastContent.querySelector("[data-forecast-budget-marker]").style.left = `${budgetPos}%`;
  forecastContent.querySelector("[data-remaining-value]").textContent = `${remainingChange > 0 ? "+" : ""}${remainingChange}%`;
  forecastContent.querySelector("[data-delay-value]").textContent = `${delayDays} days`;
}

function showForecast(work) {
  const sample = forecastSamples[work];
  if (!sample) return;
  activeForecastWork = work;
  forecastPanel.hidden = false;
  document.body.classList.add("budget-ai-open");
  document.getElementById("forecastPanelTitle").textContent = work;
  forecastContent.innerHTML = `<div class="budget-ai-loading" role="status"><span class="budget-ai-spinner" aria-hidden="true"></span>Analyzing forecast…</div>`;
  window.clearTimeout(forecastTimer);
  forecastTimer = window.setTimeout(() => {
    const factors = sample.factors.map(([name, value, direction]) => `<article class="budget-factor-card ${direction > 0 ? "pushes-up" : "pushes-down"}"><span class="budget-factor-arrow" aria-hidden="true">${direction > 0 ? "↑" : "↓"}</span><div><strong>${escapeBudgetText(name)}</strong><span>${escapeBudgetText(value)}</span></div><small>${direction > 0 ? "Pushes cost higher" : "Pushes cost lower"}</small></article>`).join("");
    forecastContent.innerHTML = `<div class="budget-ai-disclaimer">AI-generated, please review</div>
      <section class="budget-forecast-result"><div class="budget-forecast-result-head"><div><span>Projected final cost</span><strong data-forecast-value></strong></div><span class="budget-confidence is-${sample.confidence.toLowerCase()}">${sample.confidence} confidence</span></div>
      <div class="budget-forecast-range-labels"><strong data-forecast-low></strong><strong data-forecast-high></strong></div>
      <div class="budget-forecast-track" aria-label="Projected cost range compared with budget"><i data-forecast-range></i><b data-forecast-budget-marker></b></div><div class="budget-forecast-budget-label">Budget <strong data-forecast-budget></strong></div>
      <div class="budget-forecast-compare" aria-label="Official forecast compared with what-if scenario"><div><span>Official forecast</span><strong data-official-forecast></strong></div><div><span>What-if scenario</span><strong data-scenario-forecast></strong><small data-scenario-delta></small></div></div></section>
      <section class="budget-factor-section"><h3>What is driving it</h3><div class="budget-factor-grid">${factors}</div></section>
      <p class="budget-forecast-summary">${escapeBudgetText(sample.summary)}</p>
      <section class="budget-assumptions"><div class="budget-assumptions-head"><h3>Adjust assumptions</h3><span>Scenario only, not the official forecast</span></div>
      <label class="budget-slider-label" for="remainingChange">Remaining cost change <output data-remaining-value>0%</output></label><input type="range" name="remainingChange" id="remainingChange" min="-20" max="30" value="0" step="1">
      <label class="budget-slider-label" for="delayDays">Expected delay <output data-delay-value>0 days</output></label><input type="range" name="delayDays" id="delayDays" min="0" max="60" value="0" step="1">
      </section>`;
    renderForecastScenario();
  }, 1500);
}

function closeForecast() {
  window.clearTimeout(forecastTimer);
  forecastPanel.hidden = true;
  document.body.classList.remove("budget-ai-open");
}

function escapeBudgetText(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[character]));
}

function formatPeso(value) {
  if (value >= 1000000) {
    return `₱${(value / 1000000).toFixed(value % 1000000 === 0 ? 0 : 1)}M`;
  }
  if (value >= 1000) {
    return `₱${(value / 1000).toFixed(value % 1000 === 0 ? 0 : 1)}K`;
  }
  return `₱${value}`;
}

function statusClass(status) {
  return status === "Over Budget" ? "is-over-budget" : status === "Near Budget" ? "is-near-budget" : "is-on-budget";
}

function renderForecastAccuracyChart() {
  const selectedWork = document.getElementById("budgetWorkFilter").value;
  const works = selectedWork === "all" ? budgetWorks : budgetWorks.filter((item) => item.work === selectedWork);
  const samples = works.map((item) => forecastAccuracySamples[item.work]).filter(Boolean);
  if (!samples.length) return;

  const snapshots = [0, 1, 2, 3].map((index) => samples.reduce((total, sample) => total + sample.snapshots[index], 0));
  const actual = samples.reduce((total, sample) => total + sample.actual, 0);
  const latest = snapshots[snapshots.length - 1];
  const error = latest - actual;
  const errorPercent = actual ? Math.abs(error) / actual * 100 : 0;
  const errorText = error === 0 ? "On target" : `${formatPeso(Math.abs(error))} ${error > 0 ? "above" : "below"} actual`;
  const label = selectedWork === "all" ? "All works" : selectedWork;
  document.getElementById("budgetAccuracySummary").innerHTML = `
    <div><span>Work scope</span><strong>${escapeBudgetText(label)}</strong></div>
    <div><span>Latest forecast</span><strong>${formatPeso(latest)}</strong></div>
    <div><span>Final actual</span><strong>${formatPeso(actual)}</strong></div>
    <div><span>Latest forecast error</span><strong>${errorText}${error === 0 ? "" : ` (${errorPercent.toFixed(1)}%)`}</strong></div>`;

  const width = 760;
  const height = 270;
  const left = 92;
  const right = 710;
  const top = 25;
  const bottom = 208;
  const max = Math.max(...snapshots, actual) * 1.12;
  const yFor = (value) => bottom - value / max * (bottom - top);
  const x = [130, 270, 410, 550, 680];
  const ticks = [0, 1, 2, 3, 4].map((step) => {
    const value = max * step / 4;
    const y = yFor(value);
    return `<g class="budget-accuracy-grid"><line x1="${left}" y1="${y}" x2="${right}" y2="${y}"></line><text x="${left - 10}" y="${y + 4}" text-anchor="end">${step === 0 ? "0" : escapeBudgetText(formatPeso(value))}</text></g>`;
  }).join("");
  const forecastPoints = snapshots.map((value, index) => `${x[index]},${yFor(value)}`).join(" ");
  const forecastDots = snapshots.map((value, index) => `<circle class="accuracy-forecast-dot" cx="${x[index]}" cy="${yFor(value)}" r="4"><title>${["90 days", "60 days", "30 days", "At close"][index]} before close: ${escapeBudgetText(formatPeso(value))}</title></circle>`).join("");
  const labels = ["90 days", "60 days", "30 days", "At close", "Final actual"].map((text, index) => `<text class="budget-accuracy-x-label" x="${x[index]}" y="236" text-anchor="middle">${text}</text>`).join("");
  const chart = document.getElementById("budgetAccuracyChart");
  chart.setAttribute("viewBox", `0 0 ${width} ${height}`);
  chart.innerHTML = `<title>Forecast snapshots and final actual cost for ${escapeBudgetText(label)}</title>
    <desc>Forecasts from 90, 60, 30, and 0 days before close are compared with the final actual cost. Latest forecast error is ${escapeBudgetText(errorText)}.</desc>
    ${ticks}<line class="budget-accuracy-actual-line" x1="${x[0]}" y1="${yFor(actual)}" x2="${x[4]}" y2="${yFor(actual)}"></line>
    <polyline class="budget-accuracy-forecast-line" pathLength="1" points="${forecastPoints}"></polyline>${forecastDots}
    <circle class="accuracy-actual-dot" cx="${x[4]}" cy="${yFor(actual)}" r="5"><title>Final actual: ${escapeBudgetText(formatPeso(actual))}</title></circle>${labels}`;
}

function renderBudgetRows() {
  const selectedWork = document.getElementById("budgetWorkFilter").value;
  const rows = budgetWorks.filter((item) =>
    (selectedBudgetStatus === "all" || item.status === selectedBudgetStatus) &&
    (selectedWork === "all" || item.work === selectedWork)
  );
  const tbody = document.getElementById("budgetRows");
  const cards = document.getElementById("budgetCards");
  document.getElementById("budgetWorkCount").textContent = `${rows.length} ${rows.length === 1 ? "work" : "works"}`;

  tbody.innerHTML = rows.length ? rows.map((item) => `
    <tr>
      <td class="budget-work-cell"><strong>${escapeBudgetText(item.work)}</strong><span>${escapeBudgetText(item.detail)}</span><button type="button" class="budget-explain-button" data-explain-forecast="${escapeBudgetText(item.work)}">Explain forecast</button></td>
      <td class="numeric">${item.budget}</td>
      <td class="numeric budget-committed-cell">
        <button type="button" class="budget-committed-link" data-committed-work="${escapeBudgetText(item.work)}" aria-label="View task cost sample for ${escapeBudgetText(item.work)}">${item.committed}</button>
        <span>${escapeBudgetText(item.po)}</span>
      </td>
      <td class="numeric">${item.actual}</td>
      <td class="numeric budget-strong">${item.costToDate}</td>
      <td class="numeric">${item.remaining}</td>
      <td class="budget-gantt-cell">
        <div class="budget-gantt-values"><strong>${item.used}%</strong><span>Gantt ${item.gantt}%</span>${item.used - item.gantt > 15 ? '<span class="budget-warning" aria-label="Spend is more than 15 points ahead of progress">!</span>' : ""}</div>
        <div class="budget-gantt-track" aria-hidden="true"><i style="width:${item.used}%"></i><b style="left:${item.gantt}%"></b></div>
      </td>
      <td class="numeric">${item.forecast}<span class="budget-cell-note">${escapeBudgetText(item.cadence)}</span></td>
      <td class="numeric ${item.surplus.startsWith("(") ? "budget-negative" : ""}">${item.surplus}</td>
      <td class="numeric">${item.fullForecast}</td>
      <td class="numeric">${item.fpf}</td>
      <td><span class="budget-status ${statusClass(item.status)}">${item.status}</span></td>
    </tr>
  `).join("") : '<tr><td class="budget-empty" colspan="12">No works match these filters.</td></tr>';

  cards.innerHTML = rows.map((item) => `
    <article class="budget-work-card">
      <div class="budget-work-card-head">
        <div><h3>${escapeBudgetText(item.work)}</h3><span>${escapeBudgetText(item.detail)}</span><button type="button" class="budget-explain-button" data-explain-forecast="${escapeBudgetText(item.work)}">Explain forecast</button></div>
        <span class="budget-status ${statusClass(item.status)}">${item.status}</span>
      </div>
      <dl>
        <div><dt>Budgeted cost</dt><dd>${item.budget}</dd></div>
        <div><dt>Committed</dt><dd><button type="button" class="budget-committed-link" data-committed-work="${escapeBudgetText(item.work)}">${item.committed}</button><small>${escapeBudgetText(item.po)}</small></dd></div>
        <div><dt>Actual paid</dt><dd>${item.actual}</dd></div>
        <div><dt>Cost to date</dt><dd>${item.costToDate}</dd></div>
        <div><dt>Remaining</dt><dd>${item.remaining}</dd></div>
        <div><dt>Forecast cost</dt><dd>${item.forecast}</dd></div>
        <div><dt>Surplus / (shortage)</dt><dd class="${item.surplus.startsWith("(") ? "budget-negative" : ""}">${item.surplus}</dd></div>
        <div><dt>Full work forecast</dt><dd>${item.fullForecast}</dd></div>
        <div><dt>FPF</dt><dd>${item.fpf}</dd></div>
        <div class="budget-card-gantt"><dt>Used vs Gantt</dt><dd>${item.used}% used <span>· Gantt ${item.gantt}%</span>${item.used - item.gantt > 15 ? '<span class="budget-warning">Spend leads progress</span>' : ""}</dd></div>
      </dl>
    </article>
  `).join("");

  document.getElementById("budgetTotals").innerHTML = selectedBudgetStatus === "all" && selectedWork === "all" ? `
    <tr class="budget-total-row">
      <th scope="row">Grand total</th><td class="numeric">₱35.7M</td><td class="numeric">₱16.0M</td><td class="numeric">₱6.7M</td><td class="numeric">₱22.8M</td><td class="numeric">₱12.9M</td><td class="numeric">63.9%</td><td class="numeric">₱8.2M</td><td class="numeric">₱4.7M</td><td class="numeric">₱31.0M</td><td class="numeric">86.8%</td><td><span class="budget-status is-on-budget">On Budget</span></td>
    </tr>` : "";
}

function taskStatusMatches(item) {
  if (selectedTaskStatus === "all") return true;
  if (selectedTaskStatus === "Committed") return item.status === "Approved (Committed)" || item.status === "For Payment";
  if (selectedTaskStatus === "Paid") return item.status === "Paid (Actual)";
  return item.status === selectedTaskStatus;
}

function renderTaskRows() {
  const selectedWork = document.getElementById("taskWorkFilter").value;
  const rows = taskCosts.filter((item) =>
    taskStatusMatches(item) && (selectedWork === "all" || item.work === selectedWork)
  );
  const material = rows.reduce((total, item) => total + item.material, 0);
  const labor = rows.reduce((total, item) => total + item.labor, 0);
  const total = rows.reduce((sum, item) => sum + item.total, 0);

  document.getElementById("taskCount").textContent = `Showing ${rows.length} sample ${rows.length === 1 ? "line" : "lines"} of ${selectedTaskStatus === "Pending" ? "68" : selectedTaskStatus === "Returned" ? "0" : selectedTaskStatus === "Committed" ? "90" : selectedTaskStatus === "Paid" ? "56" : "214"} total`;
  document.getElementById("taskRows").innerHTML = rows.length ? rows.map((item) => `
    <tr id="task-${item.id}">
      <td class="task-id-cell"><strong>${item.id}</strong><span>${escapeBudgetText(item.title)}</span></td>
      <td class="task-work-cell"><strong>${escapeBudgetText(item.work)}</strong><span>${escapeBudgetText(item.space)}</span></td>
      <td class="numeric">${formatPeso(item.material)}</td>
      <td class="numeric">${formatPeso(item.labor)}</td>
      <td class="numeric task-total">${formatPeso(item.total)}</td>
      <td class="task-route">${escapeBudgetText(item.route)}</td>
      <td><span class="task-status ${item.status === "Paid (Actual)" ? "is-paid" : item.status === "Pending" ? "is-pending" : "is-committed"}">${escapeBudgetText(item.status)}</span></td>
      <td class="task-actions">${item.actions ? item.actions.map((action) => `<button type="button" class="task-action${action === "Commit" ? " is-primary" : ""}" data-task-action="${escapeBudgetText(action)}" data-task-id="${item.id}">${escapeBudgetText(action)}</button>`).join("") : `<button type="button" class="task-proof" data-task-action="proof" data-task-id="${item.id}">${escapeBudgetText(item.proof)}</button>`}</td>
    </tr>
  `).join("") : '<tr><td class="task-empty" colspan="8">No sample lines match this work and status. The remaining source transactions are not loaded in this prototype.</td></tr>';

  document.getElementById("taskTotals").innerHTML = rows.length ? `
    <tr><th scope="row" colspan="2">${rows.length} sample ${rows.length === 1 ? "line" : "lines"}</th><td class="numeric">${formatPeso(material)}</td><td class="numeric">${formatPeso(labor)}</td><td class="numeric">${formatPeso(total)}</td><td colspan="3"></td></tr>` : "";
}

function toast(message) {
  const element = document.getElementById("toast");
  element.textContent = message;
  element.style.display = "block";
  window.clearTimeout(toast.timeout);
  toast.timeout = window.setTimeout(() => {
    element.style.display = "none";
  }, 3000);
}

function downloadBudgetCsv() {
  const headings = ["Work / space", "Budgeted cost", "Committed", "Actual paid", "Cost to date", "Remaining budget", "Used", "Gantt", "Forecast cost", "Surplus / shortage", "Full work forecast", "FPF", "Status"];
  const lines = budgetWorks.map((item) => [item.work, item.budget, item.committed, item.actual, item.costToDate, item.remaining, `${item.used}%`, `${item.gantt}%`, item.forecast, item.surplus, item.fullForecast, item.fpf, item.status]);
  const csv = [headings, ...lines].map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "buildone-budget-register.csv";
  link.click();
  URL.revokeObjectURL(url);
}

document.querySelectorAll("[data-budget-status]").forEach((button) => {
  button.addEventListener("click", () => {
    selectedBudgetStatus = button.dataset.budgetStatus;
    document.querySelectorAll("[data-budget-status]").forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderBudgetRows();
  });
});

document.getElementById("budgetWorkFilter").addEventListener("change", () => {
  renderBudgetRows();
  renderForecastAccuracyChart();
});

document.querySelectorAll("[data-budget-view]").forEach((button) => {
  button.addEventListener("click", () => {
    selectedBudgetView = button.dataset.budgetView;
    document.querySelectorAll("[data-budget-view]").forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    document.getElementById("budgetTableView").hidden = selectedBudgetView !== "table";
    document.getElementById("budgetCards").hidden = selectedBudgetView !== "cards";
    document.getElementById("budgetTotals").hidden = selectedBudgetView !== "table";
  });
});

document.querySelectorAll("[data-task-status]").forEach((button) => {
  button.addEventListener("click", () => {
    selectedTaskStatus = button.dataset.taskStatus;
    document.querySelectorAll("[data-task-status]").forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderTaskRows();
  });
});

document.getElementById("taskWorkFilter").addEventListener("change", renderTaskRows);
document.getElementById("budgetExport").addEventListener("click", downloadBudgetCsv);

document.addEventListener("click", (event) => {
  const explainButton = event.target.closest("[data-explain-forecast]");
  if (explainButton) {
    showForecast(explainButton.dataset.explainForecast);
    return;
  }

  const committedButton = event.target.closest("[data-committed-work]");
  if (committedButton) {
    const work = committedButton.dataset.committedWork;
    document.getElementById("taskWorkFilter").value = work;
    selectedTaskStatus = "all";
    document.querySelectorAll("[data-task-status]").forEach((item) => {
      const active = item.dataset.taskStatus === "all";
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderTaskRows();
    document.getElementById("taskCosts").scrollIntoView({ behavior: "smooth", block: "start" });
    document.getElementById("taskCostsTitle").focus({ preventScroll: true });
    return;
  }

  const actionButton = event.target.closest("[data-task-action]");
  if (actionButton) {
    const action = actionButton.dataset.taskAction;
    toast(action === "proof"
      ? `Proof for ${actionButton.dataset.taskId} is a sample reference`
      : `${action} is a prototype action for ${actionButton.dataset.taskId}`);
  }
});

forecastContent.addEventListener("input", renderForecastScenario);
forecastPanel.addEventListener("click", (event) => {
  if (event.target === forecastPanel || event.target.closest("[data-forecast-close]")) {
    closeForecast();
    return;
  }
  if (event.target.closest("[data-forecast-reset]")) {
    const remaining = forecastContent.querySelector("[name=remainingChange]");
    const delay = forecastContent.querySelector("[name=delayDays]");
    if (remaining && delay) {
      remaining.value = "0";
      delay.value = "0";
      renderForecastScenario();
    }
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !forecastPanel.hidden) closeForecast();
});

renderBudgetRows();
renderForecastAccuracyChart();
renderTaskRows();
renderCostRiskSummary();
