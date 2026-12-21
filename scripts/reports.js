import { transactions, getMonthlyIncomeExpense, loadFromStorage } from "../data/transactionsData.js";
import { categoryIcons } from "../data/categoryIcons.js";
import { categoryColors } from "../data/categoryColors.js";
import { formatCurrency } from "../utils/money.js";
import { getIncomeExpenseForMonth, getTopExpenses, getCategoryBreakdown } from "../data/reportsData.js";
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { setupExportButton } from '../utils/export.js';
import { requireAuth } from '../utils/authGuard.js'; // check login before loading page


let selectedMonth = dayjs();
const selectedMonthElement = document.querySelector('.selected-month');

function renderSelectedMonth() {
  selectedMonthElement.innerHTML = selectedMonth.format('MMMM YYYY');
}

const previousMonthButton = document.querySelector('.previous-month-button');
const nextMonthButton = document.querySelector('.next-month-button');

previousMonthButton.addEventListener('click', () => {
  selectedMonth = selectedMonth.subtract(1, 'month');

  renderSelectedMonth();
  renderReport();
  renderSpendingTrendsChart();
  renderTopExpenses();
  renderCategoryBreakdown();
});

nextMonthButton.addEventListener('click', () => {
  selectedMonth = selectedMonth.add(1, 'month');

  renderSelectedMonth();
  renderReport();
  renderSpendingTrendsChart();
  renderTopExpenses();
  renderCategoryBreakdown();
});


//code for income-expense chart:-

let incomeExpenseChartInstance;

function renderReport() {
  const reportData = getIncomeExpenseForMonth(selectedMonth);

  const incomeExpenseChart = document.querySelector('#income-expense-chart');

  if (incomeExpenseChartInstance) {
    incomeExpenseChartInstance.destroy();
  }

  //if no data for that month, then empty state message:-
  const chartContainer = incomeExpenseChart.parentElement;
  const existingEmptyState = chartContainer.querySelector('.empty-state');
  if (existingEmptyState) existingEmptyState.remove();

  if (reportData.incomeCents === 0 && reportData.expenseCents === 0) {
    incomeExpenseChart.style.display = 'none';
    chartContainer.style.display = 'flex';
    chartContainer.style.alignItems = 'center';
    chartContainer.style.justifyContent = 'center';
    chartContainer.insertAdjacentHTML(
      'beforeend',
      `
        <div class="empty-state" style="margin-top: 40px;">
          <i class="fa-solid fa-chart-pie"></i>
          <h3>No data for ${selectedMonth.format('MMMM YYYY')}</h3>
          <p>Add an income or expense transaction for this month to see the breakdown.</p>
        </div>
      `
    );
    return;
  }

  incomeExpenseChart.style.display = 'block';

  incomeExpenseChartInstance = new Chart(incomeExpenseChart, {
  type: 'pie',

  data: {
    labels: ['Income', 'Expenses'],

    datasets: [
      {
        data: [
          reportData.incomeCents,
          reportData.expenseCents
        ],

        backgroundColor: [
          '#00b4d8',
          '#ff3b5c'
        ],

        borderColor: '#ffffff',
        borderWidth: 3,
        hoverOffset: 12
      }
    ]
  },

  options: {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        position: 'top',

        labels: {
          padding: 20,
          usePointStyle: true,
          pointStyle: 'circle'
        }
      },

      tooltip: {
        callbacks: {
          label: function(context) {
            const total = context.dataset.data.reduce(
              (sum, value) => sum + value,
              0
            );

            const amount = context.raw / 100;
            const percentage = ((context.raw / total) * 100).toFixed(1);

            return ` $${amount.toFixed(2)} (${percentage}%)`;
          }
        }
      }
    }
  }
});
}

setupExportButton();

//code for second chart (spending trends chart):-

let spendingTrendsChartInstance;


function renderSpendingTrendsChart() {
  const monthlyTotals = getMonthlyIncomeExpense();

  // Generate 12 months ending at the selected month
  const endMonth = dayjs(selectedMonth, 'MMM YYYY');

  const months = [];

  for (let i = 11; i >= 0; i--) {
    months.push(endMonth.subtract(i, 'month').format('MMM YYYY'));
  }

  console.log(months);

  const incomeAmounts = months.map(month => {
    return monthlyTotals[month]?.income || 0;
  });

  const expenseAmounts = months.map(month => {
    return monthlyTotals[month]?.expense || 0;
  });

  const balanceAmounts = months.map(month => {
    return (monthlyTotals[month]?.income || 0) -
           (monthlyTotals[month]?.expense || 0);
  });

  console.log(incomeAmounts);
  console.log(expenseAmounts);
  console.log(balanceAmounts);

  const spendingTrendsChart = document.querySelector(
    '#spending-trends-chart'
  );

  // Destroy previous chart before creating a new one
  if (spendingTrendsChartInstance) {
    spendingTrendsChartInstance.destroy();
  }

  spendingTrendsChartInstance = new Chart(spendingTrendsChart, {
    type: 'line',

    data: {
      labels: months,

      datasets: [
        {
          label: 'Income',
          data: incomeAmounts,

          borderColor: '#00b4d8',
          backgroundColor: '#00b4d8',

          borderWidth: 3,
          pointRadius: 4,
          pointHoverRadius: 7,

          tension: 0.3
        },

        {
          label: 'Expenses',
          data: expenseAmounts,

          borderColor: '#ff3b5c',
          backgroundColor: '#ff3b5c',

          borderWidth: 3,
          pointRadius: 4,
          pointHoverRadius: 7,

          tension: 0.3
        },

        {
          label: 'Balance',
          data: balanceAmounts,

          borderColor: '#ff922b',
          backgroundColor: '#ff922b',

          borderWidth: 3,
          pointRadius: 4,
          pointHoverRadius: 7,

          tension: 0.3
        }
      ]
    },

    options: {
      responsive: true,
      maintainAspectRatio: false,

      plugins: {
        legend: {
          position: 'top',

          labels: {
            padding: 18,
            usePointStyle: true,
            pointStyle: 'circle'
          }
        },

        tooltip: {
          callbacks: {
            label: function(context) {
              const amount = context.raw / 100;
              return ` ${context.dataset.label}: $${amount.toFixed(2)}`;
            }
          }
        }
      },

      scales: {
        y: {
          beginAtZero: true,

          grid: {
            color: '#d8caca'
          },

          ticks: {
            callback: function(value) {
              return '$' + (value / 100).toLocaleString();
            }
          }
        },

        x: {
          grid: {
            color: '#d8caca'
          }
        }
      }
    }
  });
}


//code for top expenses table, (top 5):


function renderTopExpenses() {
  const topExpenses = getTopExpenses(selectedMonth);
  const container = document.querySelector('.top-expenses-list');

  if (topExpenses.length === 0) {
    container.innerHTML = `<p class="empty-report-message">No expenses recorded for this month.</p>`;
    return;
  }

  let html = '';
  topExpenses.forEach((expense) => {
    const icon = categoryIcons[expense.category] || 'fa-layer-group';
    const iconColor = categoryColors[expense.category] || '#681d1d';

    html += `
      <div class="report-list-item">
        <div class="report-item-left">
          <i class="fa-solid ${icon}" style="color: ${iconColor};"></i>
          <span>${expense.description}</span>
        </div>
        <div class="report-item-amount">
          $${formatCurrency(expense.amountCents)}
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

// getTopExpenses(selectedMonth);


//code for category breakdown (top 5)(top 5 category expenses with their % of total expenditure and the amount spent in total)

function renderCategoryBreakdown() {
  const breakdown = getCategoryBreakdown(selectedMonth);
  const container = document.querySelector('.category-breakdown-list');

  if (breakdown.length === 0) {
    container.innerHTML = `<p class="empty-report-message">No category data for this month.</p>`;
    return;
  }

  let html = '';
  breakdown.forEach((item) => {
    html += `
      <div class="report-list-item">
        <div class="report-item-left">
          <span>${item.category}</span>
        </div>
        <div class="report-item-stat">
          ${item.percentage.toFixed(1)}% ($${formatCurrency(item.amountCents)})
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

// verify session and fetch transactions from Supabase before rendering reports
async function initReports() {
  const user = await requireAuth();
  if (!user) return; // redirecting to login.html

  await loadFromStorage();

  renderSelectedMonth();
  renderReport();
  renderSpendingTrendsChart();
  renderTopExpenses();
  renderCategoryBreakdown();
}

initReports();