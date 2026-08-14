/**
 * OmniStudio AI - HTML Data Sheet & Spreadsheet Studio Controller
 */

window.DataSheetStudio = {
  columns: ["ID", "Feature Name", "Category", "Status", "Users Impacted", "Score"],
  rows: [
    { id: "FEAT-101", name: "AI PPT Generator", cat: "Media Engine", status: "Active", users: "14,250", score: "9.8" },
    { id: "FEAT-102", name: "1-Click Deployer", cat: "DevOps", status: "Active", users: "28,900", score: "9.9" },
    { id: "FEAT-103", name: "Canva Design Board", cat: "Design", status: "Active", users: "19,400", score: "9.6" },
    { id: "FEAT-104", name: "Neural Translator", cat: "AI NLP", status: "Active", users: "32,100", score: "9.7" },
    { id: "FEAT-105", name: "Data Sheet Builder", cat: "Data Studio", status: "Active", users: "8,500", score: "9.5" }
  ],

  init() {
    this.bindEvents();
    this.render();
  },

  bindEvents() {
    const genBtn = document.getElementById('sheet-gen-btn');
    const inputField = document.getElementById('sheet-prompt-input');
    const addRowBtn = document.getElementById('sheet-add-row');
    const exportCsvBtn = document.getElementById('sheet-export-csv');

    if (genBtn) {
      genBtn.addEventListener('click', () => {
        const val = inputField ? inputField.value.trim() : '';
        this.generateDataSheet(val || "Financial Growth & User Metrics");
      });
    }

    if (inputField) {
      inputField.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          this.generateDataSheet(inputField.value.trim() || "Financial Growth & User Metrics");
        }
      });
    }

    if (addRowBtn) {
      addRowBtn.addEventListener('click', () => this.addRow());
    }

    if (exportCsvBtn) {
      exportCsvBtn.addEventListener('click', () => this.exportCSV());
    }
  },

  async generateDataSheet(prompt) {
    if (window.App) window.App.showToast("Generating AI HTML Data Sheet...", "info");
    const genBtn = document.getElementById('sheet-gen-btn');
    if (genBtn) genBtn.innerHTML = `<i class="ri-loader-4-line ri-spin"></i> Generating...`;

    await new Promise(r => setTimeout(r, 800));

    this.rows = [
      { id: "ROW-01", name: `${prompt} Alpha`, cat: "Core Module", status: "Live", users: "45,000", score: "9.9" },
      { id: "ROW-02", name: `${prompt} Beta`, cat: "Extension", status: "Verified", users: "22,400", score: "9.7" },
      { id: "ROW-03", name: `${prompt} Enterprise`, cat: "API Service", status: "Live", users: "68,100", score: "9.8" },
      { id: "ROW-04", name: `${prompt} Edge Node`, cat: "Infrastructure", status: "Active", users: "12,900", score: "9.4" }
    ];

    if (genBtn) genBtn.innerHTML = `<i class="ri-table-line"></i> Generate Data Sheet`;

    this.render();
    if (window.App) window.App.showToast("Data sheet compiled!", "success");
  },

  render() {
    const tableHeader = document.getElementById('sheet-table-header');
    const tableBody = document.getElementById('sheet-table-body');
    const totalCountEl = document.getElementById('sheet-total-count');

    if (tableHeader) {
      tableHeader.innerHTML = `<tr>${this.columns.map(col => `<th>${col}</th>`).join('')}</tr>`;
    }

    if (tableBody) {
      tableBody.innerHTML = this.rows.map((r, idx) => `
        <tr>
          <td class="cell-editable" contenteditable="true">${r.id}</td>
          <td class="cell-editable" contenteditable="true" style="font-weight:700; color:#fff;">${r.name}</td>
          <td class="cell-editable" contenteditable="true">${r.cat}</td>
          <td><span style="background:rgba(16,185,129,0.2); color:#10b981; padding:2px 8px; border-radius:12px; font-size:0.75rem; font-weight:700;">${r.status}</span></td>
          <td class="cell-editable" contenteditable="true">${r.users}</td>
          <td class="cell-editable" contenteditable="true" style="color:var(--accent-amber); font-weight:700;">${r.score}</td>
        </tr>
      `).join('');
    }

    if (totalCountEl) totalCountEl.textContent = `${this.rows.length} Total Data Records`;
  },

  addRow() {
    this.rows.push({
      id: `ROW-0${this.rows.length + 1}`,
      name: "New Data Entry",
      cat: "Custom Category",
      status: "Active",
      users: "1,000",
      score: "9.0"
    });
    this.render();
    if (window.App) window.App.showToast("Added new row to data sheet", "info");
  },

  exportCSV() {
    const csvContent = "data:text/csv;charset=utf-8," 
      + [this.columns.join(","), ...this.rows.map(r => Object.values(r).join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "omni_data_sheet.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    if (window.App) window.App.showToast("Data Sheet exported as CSV!", "success");
  }
};
