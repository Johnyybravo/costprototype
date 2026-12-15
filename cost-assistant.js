const costQaForm = document.getElementById("costQaForm");
const costQaInput = document.getElementById("costQaInput");
const costQaAnswer = document.getElementById("costQaAnswer");

function answerCostQuestion(question) {
  const query = question.toLocaleLowerCase();
  let answer;

  if (/budget|over|overspend|lumampas|malampas|lapit|forecast/.test(query)) {
    answer = {
      text: "Mendoza Residence Build is already projected over budget at 109.5% (about ₱522K over). Among the works still under budget, Monthly Site Maintenance is closest at 95.5%.",
      links: [
        ["Open Mendoza Residence Build", "Mendoza Residence Build"],
        ["Open Monthly Site Maintenance", "Monthly Site Maintenance"]
      ]
    };
  } else if (/duplicate|doble|anomal/.test(query)) {
    answer = {
      text: "The Actual page checks the loaded sample for exact duplicate entries and unusually low or high amounts.",
      links: [["Open anomaly review", "#anomalyReviewTitle"]]
    };
  } else if (/categor|material|labor/.test(query)) {
    answer = {
      text: "Materials are the largest category in the sample at 54% of actual spend (₱3.6M); labor is 46% (₱3.1M).",
      links: [["Open Actual by work and category", "#actualRegisterTitle"]]
    };
  } else if (/spent|cost to date|gastos|nagastos|ginastos/.test(query)) {
    answer = {
      text: "The portfolio sample shows ₱22.8M in cost to date: ₱6.7M actual and ₱16.0M committed.",
      links: [
        ["Open the Budget register", "budget.html#budgetRegisterTitle"],
        ["Open Actual costs", "#actualRegisterTitle"]
      ]
    };
  } else {
    answer = {
      text: "I can answer sample questions about work closest to budget, cost to date, and spend by category. Try one of the suggested questions above.",
      links: []
    };
  }

  costQaAnswer.replaceChildren();
  const message = document.createElement("p");
  message.textContent = answer.text;
  costQaAnswer.append(message);

  if (answer.links.length) {
    const links = document.createElement("div");
    links.className = "cost-qa-answer-links";
    answer.links.forEach(([label, target]) => {
      const link = document.createElement("a");
      link.textContent = label;
      link.href = target.includes(".html")
        ? target
        : target.startsWith("#") ? target : `budget.html?work=${encodeURIComponent(target)}#budgetRegisterTitle`;
      links.append(link);
    });
    costQaAnswer.append(links);
  }

  costQaAnswer.hidden = false;
}

costQaForm.addEventListener("submit", (event) => {
  event.preventDefault();
  answerCostQuestion(costQaInput.value);
});

document.querySelectorAll("[data-cost-question]").forEach((button) => {
  button.addEventListener("click", () => {
    costQaInput.value = button.dataset.costQuestion;
    answerCostQuestion(costQaInput.value);
  });
});
