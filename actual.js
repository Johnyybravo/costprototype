const actualWorks = [
  { work: "(Internal) BuildOne Live", materials: 1800000, labor: 1500000 },
  { work: "Build One Dev", materials: 9500, labor: 4000 },
  { work: "Villa Lake Residence", materials: 130600, labor: 69900 },
  { work: "Mendoza Residence Build", materials: 582200, labor: 541300 },
  { work: "Monthly Site Maintenance", materials: 171000, labor: 132500 },
  { work: "Client & IT Support Desk", materials: 66000, labor: 84000 },
  { work: "Marketing – Contents & Presentations", materials: 26000, labor: 35000 },
  { work: "Taytay Warehouse Fit-out", materials: 838500, labor: 744500 }
];

const actualEntries = [
  { id: "TXN-0057", date: "Sep 27", day: 27, description: "Review shop drawings", task: "Task · Phase 2 - MasterBuild", work: "(Internal) BuildOne Live", category: "Materials", amount: 107500 },
  { id: "TXN-0057", date: "Sep 27", day: 27, description: "Review shop drawings", task: "Task · Phase 2 - MasterBuild", work: "(Internal) BuildOne Live", category: "Labor", amount: 81500 },
  { id: "TXN-0050", date: "Sep 26", day: 26, description: "Prepare scope breakdown", task: "Task · Phase 2 - MasterBuild", work: "(Internal) BuildOne Live", category: "Materials", amount: 57500 },
  { id: "TXN-0050", date: "Sep 26", day: 26, description: "Prepare scope breakdown", task: "Task · Phase 2 - MasterBuild", work: "(Internal) BuildOne Live", category: "Labor", amount: 55000 },
  { id: "TXN-0200", simulated: true, date: "Sep 21", day: 21, description: "Prepare scope breakdown", task: "Task · Website – Revamp 2", work: "Marketing – Contents & Presentations", category: "Materials", amount: 1000 },
  { id: "TXN-0200", simulated: true, date: "Sep 21", day: 21, description: "Prepare scope breakdown", task: "Task · Website – Revamp 2", work: "Marketing – Contents & Presentations", category: "Labor", amount: 2500 },
  { id: "TXN-0119", date: "Sep 20", day: 20, description: "Update progress photos", task: "Task · 2nd Floor Extension", work: "Mendoza Residence Build", category: "Materials", amount: 130500 },
  { id: "TXN-0119", date: "Sep 20", day: 20, description: "Update progress photos", task: "Task · 2nd Floor Extension", work: "Mendoza Residence Build", category: "Labor", amount: 65000 },
  { id: "TXN-0120", date: "Sep 18", day: 18, description: "Review shop drawings", task: "Task · 2nd Floor Extension", work: "Mendoza Residence Build", category: "Materials", amount: 101000 },
  { id: "TXN-0120", date: "Sep 18", day: 18, description: "Review shop drawings", task: "Task · 2nd Floor Extension", work: "Mendoza Residence Build", category: "Labor", amount: 101000 }
];

let selectedWork = "all";
let selectedCategory = "all";
let selectedPeriod = "this-month";
let selectedLimit = 10;

function escapeActualText(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[character]));
}

function formatActualAmount(amount) {
  if (amount >= 1000000) {
    const millions = amount / 1000000;
    return `₱${millions.toFixed(Number.isInteger(millions) ? 0 : 1)}M`;
  }
  if (amount >= 1000) {
    const thousands = amount / 1000;
    return `₱${thousands.toFixed(Number.isInteger(thousands) ? 0 : 1)}K`;
  }
  return `₱${amount}`;
}

function renderActualWorkRows() {
  const rows = actualWorks.filter((item) => selectedWork === "all" || item.work === selectedWork);
  const materials = rows.reduce((sum, item) => sum + item.materials, 0);
  const labor = rows.reduce((sum, item) => sum + item.labor, 0);
  const total = materials + labor;

  document.getElementById("actualWorkRows").innerHTML = rows.length ? rows.map((item) => `
    <tr>
      <td class="actual-work-name"><strong>${escapeActualText(item.work)}</strong><span>New work</span></td>
      <td class="numeric">${formatActualAmount(item.materials)}</td>
      <td class="numeric">${formatActualAmount(item.labor)}</td>
      <td class="numeric actual-work-total">${formatActualAmount(item.materials + item.labor)}</td>
      <td class="numeric">—</td>
    </tr>
  `).join("") : '<tr><td class="actual-empty" colspan="5">No actuals are available for this work.</td></tr>';

  document.getElementById("actualWorkTotals").innerHTML = rows.length ? `
    <tr><th scope="row">Total</th><td class="numeric">${formatActualAmount(materials)}</td><td class="numeric">${formatActualAmount(labor)}</td><td class="numeric">${formatActualAmount(total)}</td><td class="numeric">₱0</td></tr>` : "";
}

function periodIncludesSample(period) {
  return period === "this-month" || period === "all-time" || period === "last-90-days" || period === "this-year";
}

function getVisibleActualEntries() {
  const matching = actualEntries.filter((item) =>
    (selectedWork === "all" || item.work === selectedWork) &&
    (selectedCategory === "all" || item.category === selectedCategory) &&
    periodIncludesSample(selectedPeriod)
  );
  return matching.slice(0, selectedLimit);
}

function getActualAnomalies() {
  const medians = Object.fromEntries([...new Set(actualEntries.map((item) => item.category))].map((category) => {
    const amounts = actualEntries.filter((item) => item.category === category).map((item) => item.amount).sort((a, b) => a - b);
    const middle = Math.floor(amounts.length / 2);
    const median = amounts.length % 2 ? amounts[middle] : (amounts[middle - 1] + amounts[middle]) / 2;
    return [category, median];
  }));
  const amountFlags = actualEntries.filter((item) => {
    const median = medians[item.category];
    return item.amount < median * 0.1 || item.amount > median * 3;
  });
  const seen = new Set();
  const duplicateFlags = [];
  actualEntries.forEach((item) => {
    const signature = JSON.stringify([item.id, item.date, item.description, item.task, item.work, item.category, item.amount]);
    if (seen.has(signature)) duplicateFlags.push(item);
    seen.add(signature);
  });
  return { amountFlags, duplicateFlags, medians };
}

function renderActualAnomalies() {
  const { amountFlags, duplicateFlags, medians } = getActualAnomalies();
  const result = document.getElementById("actualAnomalyResults");
  document.querySelector(".actual-anomaly-tag").textContent = `${amountFlags.length} amount flags · ${duplicateFlags.length} exact duplicates`;
  const amountCards = amountFlags.map((item) => {
    const id = `actual-entry-${item.id}-${item.category}`;
    const low = item.amount < medians[item.category] * 0.1;
    return `<article class="actual-anomaly-item is-amount">
      <span class="actual-anomaly-label">${low ? "UNUSUALLY LOW" : "UNUSUALLY HIGH"}${item.simulated ? " · SIMULATED ROW" : ""}</span>
      <strong>${formatActualAmount(item.amount)} ${low ? "is below" : "is above"} the usual ${escapeActualText(item.category)} amount</strong>
      <span>${escapeActualText(item.id)} · ${escapeActualText(item.date)} · ${escapeActualText(item.work)}</span>
      <a href="#${encodeURIComponent(id)}" data-review-entry="${escapeActualText(id)}">Review transaction</a>
    </article>`;
  });
  const duplicateCards = duplicateFlags.map((item) => {
    const id = `actual-entry-${item.id}-${item.category}`;
    return `<article class="actual-anomaly-item is-duplicate">
      <span class="actual-anomaly-label">POSSIBLE DUPLICATE</span>
      <strong>${escapeActualText(item.id)} matches another loaded transaction</strong>
      <span>${escapeActualText(item.date)} · ${escapeActualText(item.work)} · ${formatActualAmount(item.amount)}</span>
      <a href="#${encodeURIComponent(id)}" data-review-entry="${escapeActualText(id)}">Review transaction</a>
    </article>`;
  });
  const duplicateSummary = duplicateFlags.length
    ? ""
    : '<p class="actual-anomaly-clear">No exact duplicate transactions found in the loaded sample.</p>';
  result.innerHTML = [...amountCards, ...duplicateCards].join("") + duplicateSummary;
}

function renderActualEntries() {
  const rows = getVisibleActualEntries();
  const total = rows.reduce((sum, item) => sum + item.amount, 0);
  const periodName = selectedPeriod === "all-time" ? "All available dates · Sep 1–30, 2026" :
    selectedPeriod === "last-90-days" ? "Last 90 days · includes Sep 1–30 sample" :
      selectedPeriod === "this-year" ? "This year · Sep 1–30 sample" :
        selectedPeriod === "this-month" ? "Sep 1–30, 2026" : "No matching sample dates";

  document.getElementById("actualEntryCount").textContent =
    `Showing ${rows.length} sample ${rows.length === 1 ? "entry" : "entries"} of 34 total · ${periodName}`;
  document.getElementById("actualEntryRows").innerHTML = rows.length ? rows.map((item) => `
    <tr id="actual-entry-${item.id}-${item.category}">
      <td class="actual-txn-id"><strong>${item.id}</strong>${item.simulated ? "<span>Simulated</span>" : ""}</td>
      <td class="actual-date">${item.date}</td>
      <td class="actual-description"><strong>${escapeActualText(item.description)}</strong><span>${escapeActualText(item.task)}</span></td>
      <td class="actual-entry-work">${escapeActualText(item.work)}</td>
      <td><span class="actual-category-tag ${item.category === "Labor" ? "is-labor" : ""}">${item.category}</span></td>
      <td class="numeric actual-entry-amount">${formatActualAmount(item.amount)}</td>
    </tr>
  `).join("") : '<tr><td class="actual-empty" colspan="6">No sample entries match this work, category, and time range.</td></tr>';

  document.getElementById("actualEntryTotals").innerHTML = rows.length ? `
    <tr><th scope="row" colspan="5">Grand total · ${rows.length} ${rows.length === 1 ? "entry" : "entries"} shown</th><td class="numeric">${formatActualAmount(total)}</td></tr>` : "";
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

function exportActualEntries() {
  const entries = getVisibleActualEntries();
  if (!entries.length) {
    toast("No sample entries are available for this filter");
    return;
  }
  const headings = ["TXN ID", "Date", "Description", "Task", "Work", "Category", "Amount"];
  const lines = entries.map((item) => [item.id, `${item.date}, 2026`, item.description, item.task, item.work, item.category, item.amount]);
  const csv = [headings, ...lines].map((row) =>
    row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
  ).join("\r\n");
  const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "buildone-actual-entries.csv";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

document.getElementById("actualWorkFilter").addEventListener("change", (event) => {
  selectedWork = event.currentTarget.value;
  renderActualWorkRows();
  renderActualEntries();
});

document.getElementById("actualPeriodFilter").addEventListener("change", (event) => {
  selectedPeriod = event.currentTarget.value;
  renderActualEntries();
});

document.querySelectorAll("[data-actual-category]").forEach((button) => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.actualCategory;
    document.querySelectorAll("[data-actual-category]").forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderActualEntries();
  });
});

document.querySelectorAll("[data-actual-limit]").forEach((button) => {
  button.addEventListener("click", () => {
    selectedLimit = button.dataset.actualLimit === "all" ? Number.POSITIVE_INFINITY : Number(button.dataset.actualLimit);
    document.querySelectorAll("[data-actual-limit]").forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderActualEntries();
  });
});

document.getElementById("actualExport").addEventListener("click", exportActualEntries);

document.getElementById("actualAnomalyResults").addEventListener("click", (event) => {
  const link = event.target.closest("[data-review-entry]");
  if (!link) return;
  event.preventDefault();
  selectedWork = "all";
  selectedCategory = "all";
  selectedPeriod = "this-month";
  selectedLimit = Number.POSITIVE_INFINITY;
  document.getElementById("actualWorkFilter").value = "all";
  document.getElementById("actualPeriodFilter").value = "this-month";
  document.querySelectorAll("[data-actual-category]").forEach((button) => {
    const active = button.dataset.actualCategory === "all";
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll("[data-actual-limit]").forEach((button) => {
    const active = button.dataset.actualLimit === "all";
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  renderActualEntries();
  window.requestAnimationFrame(() => {
    const row = document.getElementById(link.dataset.reviewEntry);
    if (!row) return;
    row.tabIndex = -1;
    row.scrollIntoView({ behavior: "smooth", block: "center" });
    row.focus({ preventScroll: true });
  });
});

renderActualWorkRows();
renderActualEntries();
renderActualAnomalies();
