const approvalItems = [
  {
    id: "TXN-0001",
    title: "Admin roles",
    work: "(Internal) BuildOne Live",
    type: "cost",
    typeLabel: "Cost request",
    amount: 79000,
    displayAmount: "₱79,000",
    status: "Pending",
    href: "budget.html#task-TXN-0001"
  },
  {
    id: "BL-2603",
    title: "Progress billing",
    work: "Villa Lake Residence",
    type: "billing",
    typeLabel: "Billing",
    amount: 1200000,
    displayAmount: "₱1.2M",
    status: "Draft",
    href: "contract-billing.html#billing-BL-2603"
  },
  {
    id: "BL-2607",
    title: "Progress billing",
    work: "Mendoza Residence Build",
    type: "billing",
    typeLabel: "Billing",
    amount: 913900,
    displayAmount: "₱913.9K",
    status: "Draft",
    href: "contract-billing.html#billing-BL-2607"
  },
  {
    id: "CO-003",
    title: "Billable variation order",
    work: "Villa Lake Residence",
    type: "change",
    typeLabel: "Change order",
    amount: 500000,
    displayAmount: "₱500,000",
    status: "Requested",
    href: "contract.html#change-CO-003"
  },
  {
    id: "CO-004",
    title: "Internal rework",
    work: "Mendoza Residence Build",
    type: "change",
    typeLabel: "Change order",
    amount: 180000,
    displayAmount: "₱180,000 est. cost",
    status: "Reviewed",
    href: "contract.html#change-CO-004"
  }
];

const approvalRows = document.getElementById("approvalRows");
const approvalTypeFilter = document.getElementById("approvalTypeFilter");
const approvalWorkFilter = document.getElementById("approvalWorkFilter");

function renderApprovalItems() {
  const type = approvalTypeFilter.value;
  const work = approvalWorkFilter.value;
  const visibleItems = approvalItems.filter((item) =>
    (type === "all" || item.type === type) &&
    (work === "all" || item.work === work)
  );

  approvalRows.innerHTML = visibleItems.map((item) => `
    <tr>
      <td data-label="Record"><div class="approval-record"><strong>${item.title}</strong><span>${item.id}</span></div></td>
      <td data-label="Work">${item.work}</td>
      <td data-label="Type"><span class="approval-type type-${item.type}">${item.typeLabel}</span></td>
      <td data-label="Amount" class="amount-col">${item.displayAmount}</td>
      <td data-label="Status"><span class="approval-status status-${item.type}">${item.status}</span></td>
      <td data-label="Action"><a class="approval-open" href="${item.href}" aria-label="Open ${item.id}: ${item.title}">Open record <span aria-hidden="true">→</span></a></td>
    </tr>
  `).join("");

  document.getElementById("approvalEmpty").hidden = visibleItems.length > 0;
}

approvalTypeFilter.addEventListener("change", renderApprovalItems);
approvalWorkFilter.addEventListener("change", renderApprovalItems);
renderApprovalItems();
