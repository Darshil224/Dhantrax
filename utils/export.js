import { exportTransactionsToCSV } from '../../data/transactionsData.js';

export function setupExportButton() {
  const exportBtn = document.getElementById('export-btn');
  if (exportBtn) {
    exportBtn.addEventListener('click', (e) => {
      e.preventDefault(); // Prevents jumping to top of page from href="#"
      exportTransactionsToCSV();
    });
  }
}