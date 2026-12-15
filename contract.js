const contractData = [
  {
    work: "Villa Lake Residence",
    chartLabel: ["Villa Lake", "Residence"],
    client: "Alcantara Residences",
    contract: "₱10.5M",
    base: "Base ₱10.5M",
    overDeclared: "₱1.8M",
    overDeclaredDetail: "16.7% of revised · declared ₱8.8M",
    budget: "₱8.8M",
    projected: "₱7.6M",
    billed: "₱3.6M",
    progress: "Progress 15% · Gantt 13%",
    collectibles: "₱1.2M",
    retention: "₱157.5K",
    unbilled: "₱8.9M",
    contractValue: 10.5,
    budgetValue: 8.8,
    projectedValue: 7.6,
    status: "On Budget",
    statusClass: "is-on-budget"
  },
  {
    work: "Mendoza Residence Build",
    chartLabel: ["Mendoza Residence", "Build"],
    client: "Sta. Ana Family",
    contract: "₱7.0M",
    base: "Base ₱6.8M + VO ₱185K",
    overDeclared: "₱1.6M",
    overDeclaredDetail: "23.4% of revised · declared ₱5.3M",
    budget: "₱5.5M",
    projected: "₱6.0M",
    billed: "₱4.1M",
    progress: "Progress 39% · Gantt 30%",
    collectibles: "₱913.9K",
    retention: "₱272K",
    unbilled: "₱4.3M",
    contractValue: 7,
    budgetValue: 5.5,
    projectedValue: 6,
    status: "Over Budget",
    statusClass: "is-over-budget"
  },
  {
    work: "Taytay Warehouse Fit-out",
    chartLabel: ["Taytay Warehouse", "Fit-out"],
    client: "Alta Land Logistics",
    contract: "₱6.7M",
    base: "Base ₱6.5M + VO ₱240K",
    overDeclared: "₱1.3M",
    overDeclaredDetail: "19.9% of revised · declared ₱5.4M",
    budget: "₱5.6M",
    projected: "₱2.8M",
    billed: "₱5.5M",
    progress: "Progress 77% · Gantt 100%",
    collectibles: "₱0",
    retention: "₱520K",
    unbilled: "₱1.5M",
    contractValue: 6.7,
    budgetValue: 5.6,
    projectedValue: 2.8,
    status: "On Budget",
    statusClass: "is-on-budget"
  }
];

const changeOrders = [
  {
    id: "CO-001",
    date: "2026-08-18",
    work: "Mendoza Residence Build",
    reason: "2nd-floor balcony extension & structural beam upgrade",
    type: "Billable VO",
    amount: 185000,
    estimatedCost: 140000,
    scheduleImpact: 14,
    status: "Approved",
    includedInBase: true,
    timeline: [
      { action: "Requested", actor: "J. Rivera", date: "2026-08-12" },
      { action: "Reviewed", actor: "M. Dela Cruz", date: "2026-08-15" },
      { action: "Approved", actor: "CFO", date: "2026-08-18" }
    ]
  },
  {
    id: "CO-002",
    date: "2026-06-12",
    work: "Taytay Warehouse Fit-out",
    reason: "Loading bay canopy & extra LED high-bay fixtures",
    type: "Billable VO",
    amount: 240000,
    estimatedCost: 180000,
    scheduleImpact: 10,
    status: "Approved",
    includedInBase: true,
    timeline: [
      { action: "Requested", actor: "R. Mendoza", date: "2026-06-03" },
      { action: "Reviewed", actor: "M. Dela Cruz", date: "2026-06-08" },
      { action: "Approved", actor: "CFO", date: "2026-06-12" }
    ]
  },
  {
    id: "CO-003",
    date: "2026-12-14",
    work: "Villa Lake Residence",
    reason: "Additional lake-facing deck waterproofing",
    type: "Billable VO",
    amount: 500000,
    estimatedCost: 350000,
    scheduleImpact: 12,
    status: "Requested",
    includedInBase: false,
    timeline: [{ action: "Requested", actor: "Zar Los", date: "2026-12-14" }]
  },
  {
    id: "CO-004",
    date: "2026-12-14",
    work: "Mendoza Residence Build",
    reason: "Replace concealed substandard conduit found during inspection",
    type: "Internal rework",
    amount: 0,
    estimatedCost: 180000,
    scheduleImpact: 5,
    status: "Reviewed",
    includedInBase: false,
    timeline: [
      { action: "Requested", actor: "Site team", date: "2026-12-12" },
      { action: "Reviewed", actor: "M. Dela Cruz", date: "2026-12-14" }
    ]
  },
  {
    id: "CO-005",
    date: "2026-12-14",
    work: "Taytay Warehouse Fit-out",
    reason: "Additional loading-bay lighting",
    type: "Billable VO",
    amount: 250000,
    estimatedCost: 200000,
    scheduleImpact: 7,
    status: "Approved",
    includedInBase: false,
    timeline: [
      { action: "Requested", actor: "R. Mendoza", date: "2026-12-08" },
      { action: "Reviewed", actor: "M. Dela Cruz", date: "2026-12-11" },
      { action: "Approved", actor: "CFO", date: "2026-12-14" }
    ]
  }
];

const contractFilter = document.getElementById("workFilter");
const contractRows = document.getElementById("contractRows");
const contractTotals = document.getElementById("contractTotals");
const contractCards = document.getElementById("contractCards");
const contractTableView = document.getElementById("contractTableView");
const contractChart = document.getElementById("contractChart");
const chartEmpty = document.getElementById("chartEmpty");
const selectedContractTitle = document.getElementById("selectedContractTitle");
const selectedContractStatus = document.getElementById("selectedContractStatus");
const selectedContractMetrics = document.getElementById("selectedContractMetrics");
const contractCount = document.getElementById("contractCount");
const contractChartSummary = document.getElementById("contractChartSummary");
const revealButton = document.getElementById("revealProfitability");
const revealButtonText = revealButton.querySelector("span");
const contractRevenueValue = document.getElementById("contractRevenueValue");
const totalBudgetValue = document.getElementById("totalBudgetValue");
const changeOrderRows = document.getElementById("changeOrderRows");
const changeOrderCount = document.getElementById("changeOrderCount");
const changeOrderWorkFilter = document.getElementById("changeOrderWorkFilter");
const changeOrderStatusFilter = document.getElementById("changeOrderStatusFilter");
const pendingChangeAmount = document.getElementById("pendingChangeAmount");
const pendingChangesLabel = document.getElementById("pendingChangesLabel");
const changeOrderDialog = document.getElementById("changeOrderDialog");
const changeOrderForm = document.getElementById("changeOrderForm");
const changeOrderWork = document.getElementById("changeOrderWork");
const changeOrderType = document.getElementById("changeOrderType");
const changeOrderAmount = document.getElementById("changeOrderAmount");
const changeOrderCost = document.getElementById("changeOrderCost");
const changeOrderSchedule = document.getElementById("changeOrderSchedule");
const changeOrderReason = document.getElementById("changeOrderReason");
const contractRevenueBase = 24.2;
const contractBudgetBase = 19.8;
let selectedWork = contractData[0].work;
let revealed = false;
let toastTimer;

changeOrderWorkFilter.innerHTML = `<option value="all">All works</option>${contractData.map((contract) => `<option value="${escapeHtml(contract.work)}">${escapeHtml(contract.work)}</option>`).join("")}`;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function maskedValueMarkup() {
  const hiddenValue = "₱ ••••••";
  const ariaLabel = revealed ? "" : ' aria-label="Sensitive financial value hidden"';
  const displayedValue = revealed ? "Not provided" : hiddenValue;

  return `<span class="masked-value" data-masked-value data-hidden-value="${hiddenValue}"${ariaLabel}>${displayedValue}</span>`;
}

function formatPeso(amount) {
  const roundedAmount = Math.round(amount);
  return `${String.fromCharCode(8369)}${String(roundedAmount).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

function formatMillions(amount) {
  const roundedAmount = Math.round((amount + Number.EPSILON) * 10) / 10;
  return `${String.fromCharCode(8369)}${roundedAmount.toFixed(1)}M`;
}

function getApprovedChangeImpact(work) {
  return changeOrders
    .filter((order) => order.status === "Approved" && !order.includedInBase && (!work || order.work === work))
    .reduce((impact, order) => ({
      contract: impact.contract + (order.type === "Billable VO" ? order.amount : 0),
      budget: impact.budget + order.estimatedCost
    }), { contract: 0, budget: 0 });
}

function getWorkFigures(contract) {
  const approvedImpact = getApprovedChangeImpact(contract.work);
  return {
    contractValue: contract.contractValue + approvedImpact.contract / 1000000,
    budgetValue: contract.budgetValue + approvedImpact.budget / 1000000
  };
}

function updateOfficialTotals() {
  const approvedImpact = getApprovedChangeImpact();
  contractRevenueValue.textContent = formatMillions(contractRevenueBase + approvedImpact.contract / 1000000);
  totalBudgetValue.textContent = formatMillions(contractBudgetBase + approvedImpact.budget / 1000000);
}

function getPendingBillableAmount(orders = changeOrders) {
  return orders
    .filter((order) => order.type === "Billable VO" && ["Requested", "Reviewed"].includes(order.status))
    .reduce((total, order) => total + order.amount, 0);
}

function updateChangeOrderSummary(visibleOrders) {
  const count = changeOrders.length;
  const isFiltered = changeOrderWorkFilter.value !== "all" || changeOrderStatusFilter.value !== "all";
  changeOrderCount.textContent = isFiltered
    ? `Showing ${visibleOrders.length} of ${count} change orders`
    : `${count} change ${count === 1 ? "order" : "orders"}`;
  pendingChangesLabel.textContent = isFiltered ? "Pending changes in view" : "Pending changes";
  const pendingAmount = getPendingBillableAmount(isFiltered ? visibleOrders : changeOrders);
  pendingChangeAmount.textContent = pendingAmount > 0 ? `+${formatPeso(pendingAmount)}` : formatPeso(0);
}

function filteredContracts() {
  const selectedFilter = contractFilter.value;
  return selectedFilter === "all"
    ? contractData
    : contractData.filter((contract) => contract.work === selectedFilter);
}

function getContractDetail(contract) {
  const addedBillableAmount = changeOrders
    .filter((order) => order.work === contract.work && order.status === "Approved" && !order.includedInBase && order.type === "Billable VO")
    .reduce((total, order) => total + order.amount, 0);
  return addedBillableAmount
    ? `${contract.base} + ${formatPeso(addedBillableAmount)} approved`
    : contract.base;
}

function renderContractRow(contract) {
  const figures = getWorkFigures(contract);
  return `<tr data-contract-row="${escapeHtml(contract.work)}">
    <td>
      <button class="contract-work-link" type="button" data-select-work="${escapeHtml(contract.work)}">${escapeHtml(contract.work)}</button>
      <span class="secondary">${escapeHtml(contract.client)}</span>
    </td>
    <td><strong>${formatMillions(figures.contractValue)}</strong><span class="secondary">${escapeHtml(getContractDetail(contract))}</span></td>
    <td><strong>${escapeHtml(contract.overDeclared)}</strong><span class="secondary">${escapeHtml(contract.overDeclaredDetail)}</span></td>
    <td>${maskedValueMarkup()}<span class="secondary">GP ${maskedValueMarkup()}</span></td>
    <td class="numeric">${formatMillions(figures.budgetValue)}</td>
    <td class="numeric">${escapeHtml(contract.projected)}<span class="secondary">GP ${maskedValueMarkup()}</span></td>
    <td>${escapeHtml(contract.billed)}<span class="secondary">${escapeHtml(contract.progress)}</span></td>
    <td class="numeric">${escapeHtml(contract.collectibles)}</td>
    <td class="numeric">${escapeHtml(contract.retention)}</td>
    <td class="numeric">${escapeHtml(contract.unbilled)}</td>
    <td><span class="status-tag ${contract.statusClass}">${escapeHtml(contract.status)}</span></td>
  </tr>`;
}

function renderContractCard(contract) {
  const figures = getWorkFigures(contract);
  return `<article class="contract-card" data-contract-card="${escapeHtml(contract.work)}">
    <div class="contract-card-heading">
      <div>
        <button class="contract-work-link" type="button" data-select-work="${escapeHtml(contract.work)}">${escapeHtml(contract.work)}</button>
        <span class="secondary">${escapeHtml(contract.client)}</span>
      </div>
      <span class="status-tag ${contract.statusClass}">${escapeHtml(contract.status)}</span>
    </div>
    <dl class="contract-card-values">
      <div><dt>Revised contract</dt><dd>${formatMillions(figures.contractValue)}<span class="secondary">${escapeHtml(getContractDetail(contract))}</span></dd></div>
      <div><dt>Over declared cost</dt><dd>${escapeHtml(contract.overDeclared)}<span class="secondary">${escapeHtml(contract.overDeclaredDetail)}</span></dd></div>
      <div><dt>Contract cost</dt><dd>${maskedValueMarkup()}<span class="secondary">GP ${maskedValueMarkup()}</span></dd></div>
      <div><dt>Budget</dt><dd>${formatMillions(figures.budgetValue)}</dd></div>
      <div><dt>Projected</dt><dd>${escapeHtml(contract.projected)}<span class="secondary">GP ${maskedValueMarkup()}</span></dd></div>
      <div><dt>Billed (Net)</dt><dd>${escapeHtml(contract.billed)}<span class="secondary">${escapeHtml(contract.progress)}</span></dd></div>
      <div><dt>Collectibles</dt><dd>${escapeHtml(contract.collectibles)}</dd></div>
      <div><dt>Retention</dt><dd>${escapeHtml(contract.retention)}</dd></div>
      <div><dt>Unbilled contract</dt><dd>${escapeHtml(contract.unbilled)}</dd></div>
    </dl>
  </article>`;
}

function renderTotals(showTotals) {
  contractTotals.classList.toggle("hidden", !showTotals);
  if (!showTotals) {
    contractTotals.innerHTML = "";
    return;
  }

  const approvedImpact = getApprovedChangeImpact();
  contractTotals.innerHTML = `<tr class="contract-total-row">
    <td><strong>Total</strong></td>
    <td>${formatMillions(contractRevenueBase + approvedImpact.contract / 1000000)}</td>
    <td>₱4.7M</td>
    <td>${maskedValueMarkup()}</td>
    <td>${formatMillions(contractBudgetBase + approvedImpact.budget / 1000000)}</td>
    <td>₱16.3M</td>
    <td>₱13.2M</td>
    <td>₱2.1M</td>
    <td>₱949.5K</td>
    <td>₱14.7M</td>
    <td></td>
  </tr>`;
}

function renderChart(contracts) {
  if (!contracts.length) {
    contractChart.hidden = true;
    chartEmpty.hidden = false;
    contractChart.innerHTML = "";
    contractChartSummary.innerHTML = "";
    return;
  }

  contractChart.hidden = false;
  chartEmpty.hidden = true;

  const chartAreaWidth = contractChart.parentElement.clientWidth;
  const width = Math.max(chartAreaWidth, contracts.length * 190 + 60, 620);
  const height = 340;
  const plotLeft = 58;
  const plotRight = width - 22;
  const plotTop = 34;
  const plotBottom = 250;
  const plotHeight = plotBottom - plotTop;
  const highestValue = Math.max(...contracts.map((contract) => {
    const figures = getWorkFigures(contract);
    return Math.max(figures.budgetValue, contract.projectedValue, figures.contractValue);
  }));
  const range = highestValue * 1.1;
  const yFor = (value) => plotBottom - (value / range) * plotHeight;
  const grid = [0, 1, 2, 3, 4].map((step) => {
    const tick = range * step / 4;
    const y = yFor(tick);
    return `<g class="chart-grid">
      <line x1="${plotLeft}" y1="${y}" x2="${plotRight}" y2="${y}"></line>
      <text x="${plotLeft - 12}" y="${y + 4}" text-anchor="end">${tick === 0 ? "0" : formatMillions(tick)}</text>
    </g>`;
  }).join("");

  const onBudgetCount = contracts.filter((contract) => contract.statusClass === "is-on-budget").length;
  const overBudgetCount = contracts.length - onBudgetCount;
  contractChartSummary.innerHTML = `
    <span><b>${contracts.length}</b> works</span>
    <span><b>${onBudgetCount}</b> on budget</span>
    ${overBudgetCount ? `<span class="chart-summary-risk"><b>${overBudgetCount}</b> over budget</span>` : ""}
  `;

  const groups = contracts.map((contract, index) => {
    const figures = getWorkFigures(contract);
    const groupWidth = (plotRight - plotLeft) / contracts.length;
    const center = plotLeft + groupWidth * (index + 0.5);
    const budgetY = yFor(figures.budgetValue);
    const projectedY = yFor(contract.projectedValue);
    const contractY = yFor(figures.contractValue);
    const variance = figures.budgetValue - contract.projectedValue;
    const varianceClass = variance >= 0 ? "is-under-contract" : "is-over-contract";
    const varianceText = `${variance >= 0 ? "+" : ""}₱${Math.abs(variance).toFixed(1)}M ${variance >= 0 ? "remaining" : "over"}`;
    const labelLines = contract.chartLabel.map((line, lineIndex) =>
      `<tspan x="${center}" dy="${lineIndex === 0 ? 0 : 15}">${escapeHtml(line)}</tspan>`
    ).join("");
    const selectedClass = contract.work === selectedWork ? "is-selected" : "";

    return `<g class="chart-work ${selectedClass}">
      <title>${escapeHtml(contract.work)}: budget ${formatMillions(figures.budgetValue)}, projected ${escapeHtml(contract.projected)}, contract price ${formatMillions(figures.contractValue)}</title>
      <rect class="chart-work-bg" x="${center - groupWidth * 0.47}" y="24" width="${groupWidth * 0.94}" height="306" rx="8"></rect>
      <rect class="chart-bar-budget" x="${center - 54}" y="${budgetY}" width="50" height="${plotBottom - budgetY}" rx="4"><title>Budget: ${formatMillions(figures.budgetValue)}</title></rect>
      <rect class="chart-bar-projected" x="${center + 4}" y="${projectedY}" width="50" height="${plotBottom - projectedY}" rx="4"><title>Projected cost: ${escapeHtml(contract.projected)}</title></rect>
      <line class="chart-contract-marker" x1="${center - 64}" y1="${contractY}" x2="${center + 64}" y2="${contractY}">
        <title>Contract price: ${formatMillions(figures.contractValue)}; contract cost: ${revealed ? "not provided" : "hidden"}</title>
      </line>
      <rect class="chart-contract-label-bg" x="${center - 30}" y="${contractY - 20}" width="60" height="18" rx="9"></rect>
      <text class="chart-contract-value" x="${center}" y="${contractY - 8}" text-anchor="middle">${formatMillions(figures.contractValue)}</text>
      <text class="chart-bar-value" x="${center - 29}" y="${budgetY - 7}" text-anchor="middle">${formatMillions(figures.budgetValue)}</text>
      <text class="chart-bar-value projected-value" x="${center + 29}" y="${projectedY - 7}" text-anchor="middle">${escapeHtml(contract.projected)}</text>
      <text class="chart-work-name" x="${center}" y="${plotBottom + 24}" text-anchor="middle">${labelLines}</text>
      <rect class="chart-variance-bg ${varianceClass}" x="${center - 48}" y="${plotBottom + 52}" width="96" height="20" rx="10"></rect>
      <text class="chart-work-variance ${varianceClass}" x="${center}" y="${plotBottom + 66}" text-anchor="middle">${varianceText}</text>
    </g>`;
  }).join("");

  contractChart.setAttribute("viewBox", `0 0 ${width} ${height}`);
  contractChart.style.width = `${width}px`;
  contractChart.style.height = `${height}px`;
  contractChart.innerHTML = `<title id="contractChartTitle">Contract, budget, and projected cost by work</title>
    <desc id="contractChartDesc">Budget and projected costs are shown as labeled bars on a peso scale. The dashed marker shows the revised contract price, and each work has a budget remaining or over-budget indicator. Contract cost is ${revealed ? "not provided" : "hidden"}.</desc>
    ${grid}${groups}`;
}

function renderSelectedWork() {
  const contract = contractData.find((item) => item.work === selectedWork);
  if (!contract) {
    selectedContractTitle.textContent = "No contract selected";
    selectedContractStatus.hidden = true;
    selectedContractMetrics.innerHTML = '<div class="empty-state">Choose a work with a contract record to see its summary.</div>';
    return;
  }

  selectedContractTitle.textContent = contract.work;
  selectedContractStatus.hidden = false;
  selectedContractStatus.className = `status-tag ${contract.statusClass}`;
  selectedContractStatus.textContent = contract.status;
  const figures = getWorkFigures(contract);
  const approvedChanges = changeOrders
    .filter((order) => order.work === contract.work && order.status === "Approved" && order.type === "Billable VO")
    .reduce((total, order) => total + order.amount, 0);
  const pendingChanges = changeOrders
    .filter((order) => order.work === contract.work && ["Requested", "Reviewed"].includes(order.status) && order.type === "Billable VO")
    .reduce((total, order) => total + order.amount, 0);
  selectedContractMetrics.innerHTML = `<div><dt>Contract price</dt><dd>${formatMillions(figures.contractValue)}</dd></div>
    <div><dt>Budget</dt><dd>${formatMillions(figures.budgetValue)}</dd></div>
    <div><dt>Approved changes</dt><dd>${formatPeso(approvedChanges)}</dd></div>
    <div><dt>Pending changes</dt><dd>${formatPeso(pendingChanges)}</dd></div>
    <div><dt>Projected cost</dt><dd>${escapeHtml(contract.projected)}</dd></div>`;

  document.querySelectorAll("[data-contract-row], [data-contract-card]").forEach((item) => {
    const isSelected = item.dataset.contractRow === selectedWork || item.dataset.contractCard === selectedWork;
    item.classList.toggle("is-selected", isSelected);
  });
}

function renderContracts() {
  const contracts = filteredContracts();
  const showTotals = contractFilter.value === "all";

  if (!contracts.some((contract) => contract.work === selectedWork)) {
    selectedWork = contracts.length ? contracts[0].work : null;
  }

  contractCount.textContent = contracts.length === 0
    ? "No contract records"
    : contracts.length === 1 ? "1 work" : `${contracts.length} works`;
  contractRows.innerHTML = contracts.length
    ? contracts.map(renderContractRow).join("")
    : '<tr><td class="empty-state" colspan="11">No contract records for this work.</td></tr>';
  contractCards.innerHTML = contracts.length
    ? contracts.map(renderContractCard).join("")
    : '<p class="empty-state">No contract records for this work.</p>';

  renderTotals(showTotals);
  renderChart(contracts);
  renderSelectedWork();
  updateOfficialTotals();
}

function renderChangeOrderRow(order) {
  const lastStep = order.status === "Rejected" ? "Rejected" : "Approved";
  const activeStep = order.status === "Requested" ? 0 : order.status === "Reviewed" ? 1 : 2;
  const steps = ["Requested", "Reviewed", lastStep].map((step, index) => {
    let stepClass = "is-upcoming";
    if (order.status === "Approved") {
      stepClass = "is-approved";
    } else if (order.status === "Rejected") {
      stepClass = index === 2 ? "is-rejected" : "is-pending";
    } else if (index < activeStep) {
      stepClass = "is-pending";
    } else if (index === activeStep) {
      stepClass = "is-current is-pending";
    }

    return `<li class="change-order-step ${stepClass}"${index === activeStep ? ' aria-current="step"' : ""}>${escapeHtml(step)}</li>`;
  }).join("");
  const timeline = order.timeline.map((entry) => `<li><strong>${escapeHtml(entry.action)}</strong><span>${escapeHtml(entry.actor)} · ${escapeHtml(entry.date)}</span></li>`).join("");

  let actions = "";
  if (order.status === "Requested") {
    actions = `<button class="change-order-action" type="button" data-order-action="review" data-order-id="${escapeHtml(order.id)}">Mark reviewed</button>`;
  } else if (order.status === "Reviewed") {
    actions = `<button class="change-order-action is-approve" type="button" data-order-action="approve" data-order-id="${escapeHtml(order.id)}">Approve</button>
      <button class="change-order-action is-reject" type="button" data-order-action="reject" data-order-id="${escapeHtml(order.id)}">Reject</button>`;
  } else {
    actions = `<span class="change-order-terminal">${order.status === "Approved" ? "Approved" : "Closed"}</span>`;
  }

  return `<tr id="change-${escapeHtml(order.id)}">
    <td><strong>${escapeHtml(order.id)}</strong></td>
    <td>${escapeHtml(order.work)}</td>
    <td>${escapeHtml(order.type)}</td>
    <td class="numeric">${formatPeso(order.amount)}</td>
    <td class="change-order-status-cell">
      <span class="change-order-status is-status-${order.status.toLowerCase()}">${escapeHtml(order.status)}</span>
      <ol class="change-order-stepper" aria-label="Status progress for ${escapeHtml(order.id)}">${steps}</ol>
      <div class="change-order-row-actions">${actions}</div>
      <details class="change-order-timeline"><summary>Approval timeline</summary><ol>${timeline}</ol></details>
    </td>
    <td>${escapeHtml(order.date)}</td>
  </tr>`;
}

function renderChangeOrders() {
  const visibleOrders = changeOrders.filter((order) =>
    (changeOrderWorkFilter.value === "all" || order.work === changeOrderWorkFilter.value) &&
    (changeOrderStatusFilter.value === "all" || order.status === changeOrderStatusFilter.value)
  );
  changeOrderRows.innerHTML = visibleOrders.length
    ? visibleOrders.map(renderChangeOrderRow).join("")
    : '<tr><td class="empty-state" colspan="6">No change orders match these filters.</td></tr>';
  updateChangeOrderSummary(visibleOrders);
}

function updateRequestedAmountHint() {
  const internalRework = changeOrderType.value === "Internal rework";
  changeOrderAmount.setCustomValidity("");
  changeOrderAmount.disabled = internalRework;
  changeOrderAmount.value = internalRework ? "0" : "";
  document.getElementById("changeOrderAmountHint").textContent = internalRework
    ? "Internal rework does not add contract value."
    : "Billable VO amount added to contract value if approved.";
  updateChangeOrderPreview();
}

function updateChangeOrderPreview() {
  const contract = contractData.find((item) => item.work === changeOrderWork.value);
  if (!contract) {
    return;
  }

  const figures = getWorkFigures(contract);
  const requestedAmount = changeOrderType.value === "Billable VO" ? Number(changeOrderAmount.value) || 0 : 0;
  const estimatedCost = Number(changeOrderCost.value) || 0;
  const beforeContract = figures.contractValue * 1000000;
  const beforeBudget = figures.budgetValue * 1000000;
  const afterContract = beforeContract + requestedAmount;
  const afterBudget = beforeBudget + estimatedCost;

  document.getElementById("previewBeforeContract").textContent = formatPeso(beforeContract);
  document.getElementById("previewBeforeBudget").textContent = formatPeso(beforeBudget);
  document.getElementById("previewBeforeMargin").textContent = formatPeso(beforeContract - beforeBudget);
  document.getElementById("previewAfterContract").textContent = formatPeso(afterContract);
  document.getElementById("previewAfterBudget").textContent = formatPeso(afterBudget);
  document.getElementById("previewAfterMargin").textContent = formatPeso(afterContract - afterBudget);
}

function openChangeOrderDialog() {
  changeOrderForm.reset();
  changeOrderWork.value = contractData.some((contract) => contract.work === selectedWork)
    ? selectedWork
    : contractData[0].work;
  changeOrderType.value = "Billable VO";
  changeOrderAmount.disabled = false;
  changeOrderAmount.setCustomValidity("");
  changeOrderCost.value = "";
  changeOrderSchedule.value = "0";
  updateRequestedAmountHint();
  changeOrderDialog.showModal();
  changeOrderWork.focus({ preventScroll: true });
}

function toast(message) {
  const toastElement = document.getElementById("toast");
  toastElement.textContent = message;
  toastElement.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastElement.classList.remove("show"), 2800);
}

contractFilter.addEventListener("change", renderContracts);
changeOrderWorkFilter.addEventListener("change", renderChangeOrders);
changeOrderStatusFilter.addEventListener("change", renderChangeOrders);
document.getElementById("clearChangeOrderFilters").addEventListener("click", () => {
  changeOrderWorkFilter.value = "all";
  changeOrderStatusFilter.value = "all";
  renderChangeOrders();
});

document.getElementById("contractExport").addEventListener("click", () => {
  toast("Report exported");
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

document.querySelectorAll("[data-contract-view]").forEach((button) => {
  button.addEventListener("click", () => {
    const showCards = button.dataset.contractView === "cards";
    document.querySelectorAll("[data-contract-view]").forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    contractTableView.hidden = showCards;
    contractCards.hidden = !showCards;
  });
});

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-select-work]");
  if (!target) {
    return;
  }

  selectedWork = target.dataset.selectWork;
  renderSelectedWork();
});

revealButton.addEventListener("click", () => {
  revealed = !revealed;
  document.querySelectorAll("[data-masked-value]").forEach((value) => {
    value.textContent = revealed ? "Not provided" : value.dataset.hiddenValue;
    if (revealed) {
      value.removeAttribute("aria-label");
    } else {
      value.setAttribute("aria-label", "Sensitive financial value hidden");
    }
  });
  revealButton.setAttribute("aria-pressed", String(revealed));
  const label = revealed ? "Hide sensitive margins" : "Show sensitive margins";
  revealButton.setAttribute("aria-label", label);
  revealButton.title = label;
  revealButtonText.textContent = label;
  renderChart(filteredContracts());
});

window.addEventListener("resize", () => renderChart(filteredContracts()));

document.getElementById("changeOrderJump").addEventListener("click", () => {
  openChangeOrderDialog();
});

document.getElementById("newBilling").addEventListener("click", () => {
  window.location.href = "contract-billing.html";
});

const recordChangeOrder = document.getElementById("recordChangeOrder");
recordChangeOrder.addEventListener("click", openChangeOrderDialog);
document.getElementById("closeChangeOrder").addEventListener("click", () => changeOrderDialog.close());
document.getElementById("cancelChangeOrder").addEventListener("click", () => changeOrderDialog.close());

changeOrderWork.innerHTML = contractData.map((contract) =>
  `<option value="${escapeHtml(contract.work)}">${escapeHtml(contract.work)}</option>`
).join("");

changeOrderWork.addEventListener("change", updateChangeOrderPreview);
changeOrderType.addEventListener("change", updateRequestedAmountHint);
changeOrderReason.addEventListener("input", () => changeOrderReason.setCustomValidity(""));
[changeOrderAmount, changeOrderCost, changeOrderSchedule].forEach((input) => {
  input.addEventListener("input", () => {
    input.setCustomValidity("");
    updateChangeOrderPreview();
  });
});

changeOrderDialog.addEventListener("click", (event) => {
  if (event.target === changeOrderDialog) {
    changeOrderDialog.close();
  }
});

changeOrderForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!changeOrderForm.reportValidity()) {
    return;
  }

  const type = changeOrderType.value;
  const amount = type === "Billable VO" ? Number(changeOrderAmount.value) : 0;
  const reason = changeOrderReason.value.trim();
  if (!reason) {
    changeOrderReason.setCustomValidity("Enter a reason for this change order.");
    changeOrderReason.reportValidity();
    return;
  }

  if (type === "Billable VO" && amount <= 0) {
    changeOrderAmount.setCustomValidity("Enter an amount greater than zero for a Billable VO.");
    changeOrderAmount.reportValidity();
    return;
  }

  const nextNumber = Math.max(0, ...changeOrders.map((order) => Number(order.id.split("-")[1]))) + 1;
  const order = {
    id: `CO-${String(nextNumber).padStart(3, "0")}`,
    date: new Date().toISOString().slice(0, 10),
    work: changeOrderWork.value,
    reason,
    type,
    amount,
    estimatedCost: Number(changeOrderCost.value),
    scheduleImpact: Number(changeOrderSchedule.value),
    status: "Requested",
    includedInBase: false,
    timeline: [{ action: "Requested", actor: "Zar Los", date: new Date().toISOString().slice(0, 10) }]
  };

  changeOrders.unshift(order);
  renderChangeOrders();
  renderContracts();
  changeOrderDialog.close();
  toast("Change order submitted as Requested.");
});

changeOrderRows.addEventListener("click", (event) => {
  const button = event.target.closest("[data-order-action]");
  if (!button) {
    return;
  }

  const order = changeOrders.find((item) => item.id === button.dataset.orderId);
  if (!order) {
    return;
  }

  if (button.dataset.orderAction === "review" && order.status === "Requested") {
    order.status = "Reviewed";
    order.timeline.push({ action: "Reviewed", actor: "M. Dela Cruz", date: new Date().toISOString().slice(0, 10) });
  } else if (button.dataset.orderAction === "approve" && order.status === "Reviewed") {
    order.status = "Approved";
    order.timeline.push({ action: "Approved", actor: "CFO", date: new Date().toISOString().slice(0, 10) });
  } else if (button.dataset.orderAction === "reject" && order.status === "Reviewed") {
    order.status = "Rejected";
    order.timeline.push({ action: "Rejected", actor: "CFO", date: new Date().toISOString().slice(0, 10) });
  } else {
    return;
  }

  renderChangeOrders();
  renderContracts();
  toast(`${order.id} marked ${order.status}.`);
});

renderContracts();
renderChangeOrders();
