fetch("sidebar.html?v=5")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Could not load sidebar.html");
    }
    return response.text();
  })
  .then((html) => {
    const root = document.getElementById("sidebar-root");
    root.innerHTML = html;

    const routeName = window.location.pathname.replace(/\/+$/, "").split("/").pop().toLowerCase();
    const currentPage = routeName.includes(".") ? routeName : routeName ? `${routeName}.html` : "index.html";
    const isContractPage = currentPage === "contract.html" || currentPage === "contract-billing.html";
    const isBudgetPage = currentPage === "budget.html";
    const isActualPage = currentPage === "actual.html";
    const isVariancePage = currentPage === "variance.html";
    const isSettingsPage = currentPage === "settings.html";
    const isApprovalPage = currentPage === "approvals.html";
    const isControlPage = isBudgetPage || isActualPage || isVariancePage;
    const overviewButton = root.querySelector('.nav[data-menu="overview"]');
    const contractButton = root.querySelector('.nav[data-menu="contract"]');
    const controlButton = root.querySelector('.nav[data-menu="control"]');
    const settingsButton = root.querySelector('.nav[data-menu="settings"]');
    const approvalLink = root.querySelector('.approval-nav');

    root.querySelectorAll(".nav").forEach((item) => {
      item.classList.remove("is-current");
      item.removeAttribute("aria-current");
    });
    root.querySelectorAll(".sub a").forEach((item) => {
      item.classList.remove("selected");
      item.removeAttribute("aria-current");
    });

    if (currentPage === "index.html") {
      overviewButton.classList.add("is-current");
    } else if (isApprovalPage) {
      approvalLink.classList.add("is-current");
      approvalLink.setAttribute("aria-current", "page");
    } else if (isContractPage) {
        const contractSubmenu = root.querySelector("#sub-contract");
        const contractOverview = contractSubmenu.querySelector('a[href="contract.html"]');
        const contractBilling = contractSubmenu.querySelector('a[href="contract-billing.html"]');

        contractButton.classList.add("is-current");
        contractButton.setAttribute("aria-expanded", "true");
        contractSubmenu.classList.remove("hidden");
        const currentContractLink = currentPage === "contract-billing.html" ? contractBilling : contractOverview;
        currentContractLink.classList.add("selected");
        currentContractLink.setAttribute("aria-current", "page");
    } else if (isControlPage) {
        const controlSubmenu = root.querySelector("#sub-control");
        const controlPage = isActualPage ? "actual.html" : isVariancePage ? "variance.html" : "budget.html";
        const currentControlLink = controlSubmenu.querySelector(`a[href="${controlPage}"]`);

        controlButton.classList.add("is-current");
        controlButton.setAttribute("aria-expanded", "true");
        controlSubmenu.classList.remove("hidden");
        currentControlLink.classList.add("selected");
        currentControlLink.setAttribute("aria-current", "page");
    } else if (isSettingsPage) {
      settingsButton.classList.add("is-current");
    }

    const collapseButton = root.querySelector(".collapse-btn");
    const sidebar = root.querySelector(".sidebar");

    const logoLink = root.querySelector(".brand-link");
    logoLink.addEventListener("click", (event) => {
      event.preventDefault();
      window.location.replace("index.html");
    });

    collapseButton.addEventListener("click", () => {
      const isCollapsed = root.classList.toggle("is-collapsed");
      sidebar.classList.toggle("is-collapsed", isCollapsed);
      collapseButton.setAttribute("aria-expanded", String(!isCollapsed));
      collapseButton.setAttribute("aria-label", isCollapsed ? "Open sidebar" : "Collapse sidebar");
      collapseButton.setAttribute("title", isCollapsed ? "Open sidebar" : "Collapse sidebar");
      root.querySelectorAll(".sub").forEach((submenu) => submenu.classList.add("hidden"));
      root.querySelectorAll(".nav[data-menu]").forEach((button) => {
        if (button.dataset.menu !== "overview") {
          button.setAttribute("aria-expanded", "false");
          button.classList.remove("is-current");
        }
      });
    });

    root.querySelectorAll(".nav[data-menu]").forEach((button) => {
      button.addEventListener("click", () => {
        const menuId = button.dataset.menu;

        if (menuId === "overview") {
          if (currentPage !== "index.html") {
            window.location.href = "index.html";
            return;
          }

          button.classList.add("is-current");
          return;
        }

        if (menuId === "settings") {
          window.location.href = "settings.html";
          return;
        }

        const submenu = root.querySelector(`#sub-${menuId}`);
        if (!submenu) {
          button.classList.add("is-current");
          return;
        }

        const isOpen = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(!isOpen));
        submenu.classList.toggle("hidden", isOpen);
        button.classList.toggle("is-current", !isOpen);
      });
    });

    root.querySelectorAll(".sub button").forEach((button) => {
      button.addEventListener("click", () => {
        root.querySelectorAll(".sub button").forEach((item) => {
          item.classList.remove("selected");
        });
        button.classList.add("selected");
      });
    });
  })
  .catch((error) => {
    console.error(error);
  });
