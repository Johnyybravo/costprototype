const varianceWorks = [
  { work: "(Internal) BuildOne Live", detail: "Internal cost centre", budget: "₱12.2M", projected: "₱11.2M", variance: 926000, varianceText: "+₱926K", percent: "+7.6%", status: "Near Budget" },
  { work: "Build One Dev", detail: "Internal cost centre", budget: "₱450K", projected: "₱387K", variance: 63000, varianceText: "+₱63K", percent: "+14.0%", status: "On Budget" },
  { work: "Villa Lake Residence", detail: "Alcantara Residences", budget: "₱8.8M", projected: "₱7.6M", variance: 1200000, varianceText: "+₱1.2M", percent: "+13.6%", status: "On Budget" },
  { work: "Mendoza Residence Build", detail: "Sta. Ana Family", budget: "₱5.5M", projected: "₱6.0M", variance: -522000, varianceText: "(₱522K)", percent: "-9.5%", status: "Over Budget" },
  { work: "Monthly Site Maintenance", detail: "Internal cost centre", budget: "₱2.7M", projected: "₱2.6M", variance: 121000, varianceText: "+₱121K", percent: "+4.5%", status: "Near Budget" },
  { work: "Client & IT Support Desk", detail: "Internal cost centre", budget: "₱350K", projected: "₱285.5K", variance: 64500, varianceText: "+₱64.5K", percent: "+18.4%", status: "On Budget" },
  { work: "Marketing – Contents & Presentations", detail: "Internal cost centre", budget: "₱200K", projected: "₱174K", variance: 26000, varianceText: "+₱26K", percent: "+13.0%", status: "On Budget" },
  { work: "Taytay Warehouse Fit-out", detail: "Alta Land Logistics", budget: "₱5.6M", projected: "₱2.8M", variance: 2800000, varianceText: "+₱2.8M", percent: "+50.7%", status: "On Budget" }
];

let selectedVarianceView = "work";

function escapeVarianceText(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[character]));
}

function varianceStatusClass(status) {
  if (status === "Over Budget") return "is-over-budget";
  if (status === "Near Budget") return "is-near-budget";
  return "is-on-budget";
}

function renderVarianceRows() {
  const selectedWork = document.getElementById("varianceWorkFilter").value;
  const rows = varianceWorks.filter((item) => selectedWork === "all" || item.work === selectedWork);
  const tbody = document.getElementById("varianceRows");

  tbody.innerHTML = rows.length ? rows.map((item) => {
    const barWidth = Math.max(4, Math.abs(item.variance) / 2800000 * 45);
    const bar = item.variance >= 0
      ? `<span class="variance-bar-saving" style="left:50%;width:${barWidth}%"></span>`
      : `<span class="variance-bar-overrun" style="right:50%;width:${barWidth}%"></span>`;
    return `
      <tr>
        <td class="variance-work-cell"><strong>${escapeVarianceText(item.work)}</strong><span>${escapeVarianceText(item.detail)}</span></td>
        <td class="numeric variance-masked">₱ ••••••</td>
        <td class="numeric">${item.budget}</td>
        <td class="numeric">${item.projected}</td>
        <td class="numeric ${item.variance >= 0 ? "variance-saving" : "variance-overrun"}">${item.varianceText}</td>
        <td class="numeric ${item.variance >= 0 ? "variance-saving" : "variance-overrun"}">${item.percent}</td>
        <td class="variance-bar-cell"><div class="variance-bar-track" role="img" aria-label="${item.variance >= 0 ? "Saving" : "Overrun"} ${escapeVarianceText(item.varianceText)}">${bar}<i></i></div></td>
        <td class="numeric variance-masked">₱ ••••••</td>
        <td><span class="variance-status ${varianceStatusClass(item.status)}">${item.status}</span></td>
      </tr>`;
  }).join("") : '<tr><td class="variance-empty" colspan="9">No works match this filter.</td></tr>';

  document.getElementById("varianceTotals").innerHTML = selectedWork === "all" ? `
    <tr>
      <th scope="row">Total</th>
      <td class="numeric variance-masked">₱ ••••••</td>
      <td class="numeric">₱35.7M</td>
      <td class="numeric">₱31.0M</td>
      <td class="numeric variance-saving">+₱4.7M</td>
      <td class="numeric variance-saving">+13.2%</td>
      <td></td>
      <td class="numeric variance-masked">₱ ••••••</td>
      <td><span class="variance-status is-on-budget">On Budget</span></td>
    </tr>` : "";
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

function exportVarianceCsv() {
  const selectedWork = document.getElementById("varianceWorkFilter").value;
  const rows = varianceWorks.filter((item) => selectedWork === "all" || item.work === selectedWork);
  const headings = ["Work", "Contract cost", "Budget", "Projected", "Variance", "Variance %", "GP variance", "Status"];
  const lines = rows.map((item) => [item.work, "Hidden", item.budget, item.projected, item.varianceText, item.percent, "Hidden", item.status]);
  const csv = [headings, ...lines].map((row) =>
    row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
  ).join("\r\n");
  const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "buildone-variance-by-work.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

document.getElementById("varianceWorkFilter").addEventListener("change", renderVarianceRows);

document.querySelectorAll("[data-variance-view]").forEach((button) => {
  button.addEventListener("click", () => {
    selectedVarianceView = button.dataset.varianceView;
    document.querySelectorAll("[data-variance-view]").forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    document.getElementById("varianceWorkView").hidden = selectedVarianceView !== "work";
    document.getElementById("varianceCategoryView").hidden = selectedVarianceView !== "category";
  });
});

document.getElementById("varianceExport").addEventListener("click", exportVarianceCsv);

renderVarianceRows();
