const billingDocuments = [
  {
    id: "BL-2603",
    date: "Dec 15",
    work: "Villa Lake Residence",
    type: "Progress billing",
    breakdown: "Gross ₱1.6M (15%) · DP −₱315K · Ret −₱157.5K · EWT ₱31.5K",
    net: "₱1.2M",
    settled: "—",
    status: "Draft"
  },
  {
    id: "BL-2607",
    date: "Nov 1",
    work: "Mendoza Residence Build",
    type: "Progress billing",
    breakdown: "Gross ₱1.4M (19.5%) · DP −₱408K · Ret −₱136K · EWT ₱27.2K",
    net: "₱913.9K",
    settled: "—",
    status: "Draft"
  },
  {
    id: "BL-2602",
    date: "Oct 15",
    work: "Villa Lake Residence",
    type: "Progress billing",
    breakdown: "Gross ₱1.6M (15%) · DP −₱315K · Ret −₱157.5K · EWT ₱31.5K",
    net: "₱1.2M",
    settled: "₱0",
    status: "Issued"
  },
  {
    id: "BL-2606",
    date: "Sep 18",
    work: "Mendoza Residence Build",
    type: "Progress billing",
    breakdown: "Gross ₱1.4M (19.5%) · DP −₱408K · Ret −₱136K · EWT ₱27.2K",
    net: "₱913.9K",
    settled: "₱0",
    status: "Issued"
  },
  {
    id: "BL-2610",
    date: "Sep 1",
    work: "Taytay Warehouse Fit-out",
    type: "Progress billing",
    breakdown: "Gross ₱2.5M (36.9%) · DP −₱496.8K · Ret −₱248.4K · EWT ₱49.7K",
    net: "₱1.9M",
    settled: "₱1.9M",
    settledDetail: "2307: ₱49.7K",
    status: "Paid"
  },
  {
    id: "BL-2601",
    date: "Aug 15",
    work: "Villa Lake Residence",
    type: "Downpayment",
    breakdown: "20% of contract",
    net: "₱2.4M",
    settled: "₱2.4M",
    status: "Paid"
  },
  {
    id: "BL-2605",
    date: "Jul 10",
    work: "Mendoza Residence Build",
    type: "Progress billing",
    breakdown: "Gross ₱1.4M (19.5%) · DP −₱408K · Ret −₱136K · EWT ₱27.2K",
    net: "₱913.9K",
    settled: "₱913.9K",
    settledDetail: "2307: ₱27.2K",
    status: "Paid"
  },
  {
    id: "BL-2609",
    date: "May 15",
    work: "Taytay Warehouse Fit-out",
    type: "Progress billing",
    breakdown: "Gross ₱2.7M (40.3%) · DP −₱543.2K · Ret −₱271.6K · EWT ₱54.3K",
    net: "₱2.1M",
    settled: "₱2.1M",
    settledDetail: "2307: ₱54.3K",
    status: "Paid"
  },
  {
    id: "BL-2604",
    date: "May 10",
    work: "Mendoza Residence Build",
    type: "Downpayment",
    breakdown: "29.2% of contract",
    net: "₱2.3M",
    settled: "₱2.3M",
    status: "Paid"
  },
  {
    id: "BL-2608",
    date: "Feb 10",
    work: "Taytay Warehouse Fit-out",
    type: "Downpayment",
    breakdown: "19.3% of contract",
    net: "₱1.5M",
    settled: "₱1.5M",
    status: "Paid"
  }
];

// Sample-only readiness results for the two draft billings.
const billingReadinessSamples = {
  "BL-2603": {
    checks: [
      [true, "Retention matches the contract rate.", "Contract 10% vs Billing 10%"],
      [true, "VAT matches the 12% calculation.", "Expected ₱192,000 vs Billing ₱192,000"],
      [false, "Withholding tax amount looks low.", "Expected ₱32,000 vs Billing ₱25,600"],
      [true, "Downpayment deduction is applied.", "Expected ₱315,000 vs Billing ₱315,000"],
      [false, "Progress is below the previous billing.", "Previous 16% vs Billing 15%"]
    ]
  },
  "BL-2607": {
    checks: [
      [false, "Retention differs from the contract rate.", "Contract 10% vs Billing 8%"],
      [false, "VAT amount needs a second look.", "Expected ₱168,000 vs Billing ₱160,000"],
      [true, "Withholding tax is applied correctly.", "Expected ₱27,200 vs Billing ₱27,200"],
      [false, "Downpayment deduction may be incomplete.", "Expected ₱408,000 vs Billing ₱350,000"],
      [true, "Progress is not lower than the previous billing.", "Previous 18% vs Billing 19.5%"]
    ]
  }
};

const billingRows = document.getElementById("billingRows");
const billingCount = document.getElementById("billingCount");
const billingWorkFilter = document.getElementById("billingWorkFilter");
const billingStatusTabs = [...document.querySelectorAll("[data-billing-status]")];
let selectedBillingStatus = "all";
let toastTimer;

function escapeBillingHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function statusClass(status) {
  return `is-${status.toLowerCase().replace(/\s+/g, "-")}`;
}

function billingActions(document) {
  if (document.status === "Draft") {
    return `<button class="billing-row-action" type="button" data-billing-action="readiness" data-billing-id="${document.id}">Check with AI</button>
      <button class="billing-row-action is-primary" type="button" data-billing-action="issue" data-billing-id="${document.id}">Approve &amp; Issue</button>
      <button class="billing-row-action" type="button" data-billing-action="void" data-billing-id="${document.id}">Void</button>`;
  }

  if (document.status === "Issued" || document.status === "Partially paid") {
    return `<button class="billing-row-action" type="button" data-billing-action="collect" data-billing-id="${document.id}">Collect&hellip;</button>`;
  }

  return "—";
}

const readinessPanel = document.getElementById("billingReadinessPanel");
const readinessContent = document.getElementById("billingReadinessContent");
let readinessTimer;

function closeReadinessPanel() {
  window.clearTimeout(readinessTimer);
  readinessPanel.hidden = true;
  document.body.classList.remove("billing-panel-open");
}

function openReadinessPanel(billing) {
  const sample = billingReadinessSamples[billing.id];
  if (!sample) return;
  readinessPanel.hidden = false;
  document.body.classList.add("billing-panel-open");
  readinessContent.innerHTML = `<div class="billing-ai-loading" role="status"><span class="billing-ai-spinner" aria-hidden="true"></span>Analyzing ${escapeBillingHtml(billing.id)}…</div>`;
  readinessPanel.querySelector("[data-readiness-title]").textContent = `${billing.id} readiness`;
  readinessPanel.querySelector("[data-readiness-proceed]").dataset.billingId = billing.id;
  window.clearTimeout(readinessTimer);
  readinessTimer = window.setTimeout(() => {
    const passed = sample.checks.filter(([ok]) => ok).length;
    const review = sample.checks.length - passed;
    const badge = passed === sample.checks.length ? "Ready" : passed >= 3 ? "Review suggested" : "Not ready";
    const rows = sample.checks.map(([ok, explanation, figures]) => `<li class="billing-ai-check ${ok ? "is-pass" : "is-review"}">
      <span class="billing-ai-icon" aria-hidden="true">${ok ? "✓" : "!"}</span>
      <div><strong>${escapeBillingHtml(explanation.split(".")[0])}</strong><span>${escapeBillingHtml(explanation)}</span><small>${escapeBillingHtml(figures)}</small></div>
    </li>`).join("");
    readinessContent.innerHTML = `<div class="billing-ai-summary"><div><strong>${passed} passed, ${review} need review</strong><span class="billing-ai-badge ${badge === "Ready" ? "is-ready" : badge === "Not ready" ? "is-not-ready" : "is-suggested"}">${badge}</span></div><small>AI-generated, please review</small></div><ul class="billing-ai-checks">${rows}</ul>`;
  }, 1500);
}

function renderBillingRow(document) {
  const settledDetail = document.settledDetail
    ? `<span class="secondary">${escapeBillingHtml(document.settledDetail)}</span>`
    : "";
  return `<tr id="billing-${escapeBillingHtml(document.id)}">
    <td><span class="billing-document-id">${escapeBillingHtml(document.id)}</span><span class="secondary">${escapeBillingHtml(document.date)}</span></td>
    <td class="billing-document-work">${escapeBillingHtml(document.work)}</td>
    <td><strong>${escapeBillingHtml(document.type)}</strong><span class="billing-breakdown">${escapeBillingHtml(document.breakdown)}</span></td>
    <td class="billing-amount">${escapeBillingHtml(document.net)}</td>
    <td class="billing-settled">${escapeBillingHtml(document.settled)}${settledDetail}</td>
    <td><span class="billing-status-tag ${statusClass(document.status)}">${escapeBillingHtml(document.status)}</span></td>
    <td class="billing-action-cell">${billingActions(document)}</td>
  </tr>`;
}

function renderBillings() {
  const work = billingWorkFilter.value;
  const documentsForWork = billingDocuments.filter((document) => work === "all" || document.work === work);
  const filteredDocuments = documentsForWork.filter((document) => {
    const matchesStatus = selectedBillingStatus === "all" || document.status === selectedBillingStatus;
    return matchesStatus;
  });

  billingCount.textContent = filteredDocuments.length === 1
    ? "1 document"
    : `${filteredDocuments.length} documents`;
  billingRows.innerHTML = filteredDocuments.length
    ? filteredDocuments.map(renderBillingRow).join("")
    : '<tr><td class="billing-empty" colspan="7">No billing documents match these filters.</td></tr>';

  billingStatusTabs.forEach((tab) => {
    const status = tab.dataset.billingStatus;
    const isActive = status === selectedBillingStatus;
    const count = status === "all"
      ? documentsForWork.length
      : documentsForWork.filter((document) => document.status === status).length;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-pressed", String(isActive));
    tab.querySelector("span").textContent = String(count);
  });
}

function toast(message) {
  const toastElement = document.getElementById("toast");
  toastElement.textContent = message;
  toastElement.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastElement.classList.remove("show"), 2800);
}

billingWorkFilter.addEventListener("change", renderBillings);

billingStatusTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    selectedBillingStatus = tab.dataset.billingStatus;
    renderBillings();
  });
});

billingRows.addEventListener("click", (event) => {
  const action = event.target.closest("[data-billing-action]");
  if (!action) {
    return;
  }

  const document = billingDocuments.find((item) => item.id === action.dataset.billingId);
  if (!document) {
    return;
  }

  if (action.dataset.billingAction === "issue") {
    document.status = "Issued";
    toast(`${document.id} approved and issued`);
    renderBillings();
    return;
  }

  if (action.dataset.billingAction === "readiness") {
    openReadinessPanel(document);
    return;
  }

  if (action.dataset.billingAction === "void") {
    document.status = "Void";
    toast(`${document.id} marked as void`);
    renderBillings();
    return;
  }

  toast("Collection entry is not connected in this prototype; no payment was recorded.");
});

readinessPanel.addEventListener("click", (event) => {
  if (event.target.closest("[data-readiness-close]") || event.target === readinessPanel) {
    closeReadinessPanel();
    return;
  }
  const proceed = event.target.closest("[data-readiness-proceed]");
  if (proceed) {
    const billing = billingDocuments.find((item) => item.id === proceed.dataset.billingId);
    if (billing?.status === "Draft") {
      billing.status = "Issued";
      closeReadinessPanel();
      toast(`${billing.id} approved and issued`);
      renderBillings();
    }
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !readinessPanel.hidden) closeReadinessPanel();
});

document.getElementById("newBilling").addEventListener("click", () => {
  toast("Billing entry is not connected in this prototype; nothing was saved.");
});

document.querySelectorAll(".roles button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".roles button").forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
  });
});

renderBillings();
