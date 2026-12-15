(() => {
  const sortableTables = document.querySelectorAll(
    '.overview-work-table, .budget-table, .task-table, .actual-work-table, .actual-entry-table, .variance-table, .contract-table, .change-order-table, .billing-table'
  );

  const sortableValue = (text, forceNumeric = false) => {
    const value = text.trim().replace(/\s+/g, ' ');
    const date = Date.parse(value);
    if (/\b(?:19|20)\d{2}\b/.test(value) && !Number.isNaN(date)) return { type: 'number', value: date };

    const negative = /^\(.*\)$/.test(value);
    const normalized = value
      .replace(/[\u20b1$\u20ac,]/g, '')
      .replace(/^\((.*)\)$/, '$1')
      .trim();
    const pattern = forceNumeric
      ? /^([+-]?(?:\d+\.?\d*|\.\d+))\s*([KMB%]?)/i
      : /^([+-]?(?:\d+\.?\d*|\.\d+))([KMB%]?)$/i;
    const match = normalized.match(pattern);
    if (!match && forceNumeric) return { type: 'number', value: null };
    if (!match) return { type: 'text', value: value.toLocaleLowerCase() };
    const multiplier = { K: 1e3, M: 1e6, B: 1e9, '%': 1 }[match[2].toUpperCase()] || 1;
    return { type: 'number', value: Number(match[1]) * multiplier * (negative ? -1 : 1) };
  };

  sortableTables.forEach((table) => {
    const headerCells = [...table.querySelectorAll('thead th')];
    headerCells.forEach((header, columnIndex) => {
      const label = header.textContent.trim();
      if (!label || header.querySelector('button')) return;

      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'table-sort-button';
      button.setAttribute('aria-label', `Sort by ${label}`);
      button.setAttribute('aria-pressed', 'false');

      const text = document.createElement('span');
      text.textContent = label;
      const indicator = document.createElement('span');
      indicator.className = 'table-sort-indicator';
      indicator.setAttribute('aria-hidden', 'true');
      indicator.textContent = '\u2195';
      button.append(text, indicator);
      header.replaceChildren(button);

      button.addEventListener('click', () => {
        const body = table.tBodies[0];
        if (!body) return;
        const descending = header.getAttribute('aria-sort') === 'ascending';
        const rows = [...body.rows];
        const forceNumeric = header.classList.contains('numeric');
        const values = rows.map((row) => sortableValue(row.cells[columnIndex]?.innerText || '', forceNumeric));
        const numeric = forceNumeric || (values.length > 0 && values.every((entry) => entry.type === 'number'));
        rows.sort((a, b) => {
          const av = sortableValue(a.cells[columnIndex]?.innerText || '', forceNumeric);
          const bv = sortableValue(b.cells[columnIndex]?.innerText || '', forceNumeric);
          if (numeric && av.value === null) return 1;
          if (numeric && bv.value === null) return -1;
          const result = numeric ? av.value - bv.value : String(av.value).localeCompare(String(bv.value));
          return (descending ? -1 : 1) * result;
        });
        rows.forEach((row) => body.append(row));
        headerCells.forEach((cell) => {
          cell.removeAttribute('aria-sort');
          cell.querySelector('.table-sort-button')?.setAttribute('aria-pressed', 'false');
          const icon = cell.querySelector('.table-sort-indicator');
          if (icon) icon.textContent = '\u2195';
        });
        header.setAttribute('aria-sort', descending ? 'descending' : 'ascending');
        button.setAttribute('aria-pressed', 'true');
        indicator.textContent = descending ? '\u2193' : '\u2191';
      });
    });
  });
})();
