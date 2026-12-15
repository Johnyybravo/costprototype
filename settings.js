const settingsForm = document.getElementById("settingsForm");
const settingsWorkFilter = document.getElementById("settingsWorkFilter");
const settingsApprovalRows = [...document.querySelectorAll("#settingsApprovalRows tr")];
const settingsCategoryList = document.getElementById("settingsCategoryList");
const newCategoryInput = document.getElementById("newCategory");
const overBudgetThreshold = document.getElementById("overBudgetThreshold");
const overBudgetReadout = document.getElementById("overBudgetReadout");
const settingsPage = document.querySelector(".settings-page");
const settingsStorageKey = "buildone-costs-settings-v1";
const defaultCategories = ["Materials", "Labor"];
let customCategories = [];
let settingsToastTimer;

function toast(message) {
  const toastElement = document.getElementById("toast");
  toastElement.textContent = message;
  toastElement.style.display = "block";
  clearTimeout(settingsToastTimer);
  settingsToastTimer = setTimeout(() => {
    toastElement.style.display = "none";
  }, 2800);
}

function updateOverBudgetReadout() {
  overBudgetReadout.value = overBudgetThreshold.value || "—";
  overBudgetReadout.textContent = overBudgetThreshold.value || "—";
}

function renderCategories() {
  settingsCategoryList.replaceChildren();

  [...defaultCategories, ...customCategories].forEach((category, index) => {
    const chip = document.createElement("span");
    chip.className = `settings-category${index < defaultCategories.length ? " settings-category-default" : ""}`;
    chip.append(document.createTextNode(category));

    if (index < defaultCategories.length) {
      const badge = document.createElement("small");
      badge.textContent = "Default";
      chip.append(badge);
    } else {
      const removeButton = document.createElement("button");
      removeButton.className = "settings-category-remove";
      removeButton.type = "button";
      removeButton.setAttribute("aria-label", `Remove ${category} category`);
      removeButton.textContent = "×";
      removeButton.addEventListener("click", () => {
        customCategories.splice(index - defaultCategories.length, 1);
        renderCategories();
      });
      chip.append(removeButton);
    }

    settingsCategoryList.append(chip);
  });
}

function applySavedSettings() {
  let savedSettings;
  try {
    const storedValue = localStorage.getItem(settingsStorageKey);
    if (!storedValue) {
      return;
    }
    savedSettings = JSON.parse(storedValue);
  } catch (error) {
    console.error("Could not load saved Costs settings.", error);
    toast("Saved settings could not be loaded. The supplied defaults are shown.");
    return;
  }

  if (!savedSettings || typeof savedSettings !== "object" || Array.isArray(savedSettings)) {
    console.error("Saved Costs settings have an unexpected format.");
    toast("Saved settings have an unexpected format. The supplied defaults are shown.");
    return;
  }

  const fields = [
    "nearBudgetThreshold",
    "overBudgetThreshold",
    "reforecastFrequency",
    "defaultDownpayment",
    "defaultRetention",
    "defaultEwt",
    "billingVatMode"
  ];

  fields.forEach((fieldName) => {
    const field = settingsForm.elements.namedItem(fieldName);
    if (field && typeof savedSettings[fieldName] === "string") {
      field.value = savedSettings[fieldName];
    }
  });

  if (typeof savedSettings.maskSensitiveFigures === "boolean") {
    document.getElementById("maskSensitiveFigures").checked = savedSettings.maskSensitiveFigures;
  }

  if (savedSettings.currency === "PHP" || savedSettings.currency === "USD") {
    settingsForm.querySelector(`input[name="currency"][value="${savedSettings.currency}"]`).checked = true;
  }

  if (Array.isArray(savedSettings.customCategories)) {
    customCategories = savedSettings.customCategories
      .filter((category) => typeof category === "string")
      .map((category) => category.trim())
      .filter((category) => category && !defaultCategories.some((defaultCategory) => defaultCategory.toLowerCase() === category.toLowerCase()))
      .filter((category, index, list) => list.findIndex((item) => item.toLowerCase() === category.toLowerCase()) === index);
  }

  updateOverBudgetReadout();
  renderCategories();
}

settingsForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!settingsForm.reportValidity()) {
    return;
  }

  const nearThreshold = Number(document.getElementById("nearBudgetThreshold").value);
  const overThreshold = Number(overBudgetThreshold.value);
  if (overThreshold <= nearThreshold) {
    overBudgetThreshold.setCustomValidity("Over Budget must be higher than the Near Budget threshold.");
    overBudgetThreshold.reportValidity();
    overBudgetThreshold.setCustomValidity("");
    return;
  }

  const formData = new FormData(settingsForm);
  const settings = {
    nearBudgetThreshold: String(formData.get("nearBudgetThreshold")),
    overBudgetThreshold: String(formData.get("overBudgetThreshold")),
    maskSensitiveFigures: formData.get("maskSensitiveFigures") === "on",
    reforecastFrequency: String(formData.get("reforecastFrequency") || ""),
    defaultDownpayment: String(formData.get("defaultDownpayment") || ""),
    defaultRetention: String(formData.get("defaultRetention") || ""),
    defaultEwt: String(formData.get("defaultEwt") || ""),
    billingVatMode: String(formData.get("billingVatMode") || ""),
    currency: String(formData.get("currency") || "PHP"),
    customCategories
  };

  try {
    localStorage.setItem(settingsStorageKey, JSON.stringify(settings));
  } catch (error) {
    console.error("Could not save Costs settings.", error);
    toast("Could not save settings in this browser. Your changes remain on screen.");
    return;
  }

  toast("Settings saved in this browser.");
});

document.getElementById("addCategory").addEventListener("click", () => {
  const category = newCategoryInput.value.trim();
  if (!category) {
    newCategoryInput.focus();
    return;
  }

  const exists = [...defaultCategories, ...customCategories]
    .some((existingCategory) => existingCategory.toLowerCase() === category.toLowerCase());
  if (exists) {
    toast("That category already exists.");
    newCategoryInput.focus();
    return;
  }

  customCategories.push(category);
  newCategoryInput.value = "";
  renderCategories();
  newCategoryInput.focus();
});

newCategoryInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    document.getElementById("addCategory").click();
  }
});

settingsWorkFilter.addEventListener("change", () => {
  const selectedWork = settingsWorkFilter.value;
  settingsApprovalRows.forEach((row) => {
    row.hidden = selectedWork !== "all" && row.dataset.work !== selectedWork;
  });
});

document.querySelectorAll("[data-settings-role]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-settings-role]").forEach((roleButton) => {
      const isActive = roleButton === button;
      roleButton.classList.toggle("active", isActive);
      roleButton.setAttribute("aria-pressed", String(isActive));
    });
    settingsPage.dataset.role = button.dataset.settingsRole;
  });
});

overBudgetThreshold.addEventListener("input", updateOverBudgetReadout);
applySavedSettings();
updateOverBudgetReadout();
renderCategories();
