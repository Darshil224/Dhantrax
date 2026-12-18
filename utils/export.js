// import { exportTransactionsToCSV } from '../../data/transactionsData.js';

// export function setupExportButton() {
//   const exportBtn = document.getElementById('export-btn');
//   if (exportBtn) {
//     exportBtn.addEventListener('click', (e) => {
//       e.preventDefault(); // Prevents jumping to top of page from href="#"
//       exportTransactionsToCSV();
//     });
//   }
// }

import { exportTransactionsToCSV } from '../../data/transactionsData.js';

export function setupExportButton() {
  const exportBtn = document.getElementById('export-btn');
  if (exportBtn) {
    exportBtn.addEventListener('click', (e) => {
      e.preventDefault();
      exportTransactionsToCSV();
    });
  }
//v1.0 code:-
//   const clearBtn = document.getElementById('clear-data-btn');
//   if (clearBtn) {
//     clearBtn.addEventListener('click', () => {
//       const confirmed = confirm(
//         'Clear all transactions, budgets, and savings goals to start fresh? This cannot be undone.'
//       );
//       if (!confirmed) {
//         return;
//       }

//       localStorage.setItem('transactions', JSON.stringify([]));
//       localStorage.setItem('budgets', JSON.stringify([]));
//       localStorage.setItem('savings', JSON.stringify([]));
//       window.location.reload();
//     });
//   }
}