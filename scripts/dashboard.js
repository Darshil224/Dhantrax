import { calculateStats, getSpendingByCategory, getMonthlyIncomeExpense, loadFromStorage } from "../data/transactionsData.js";
import { formatCurrency } from "../utils/money.js";
import { transactions } from "../data/transactionsData.js";
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { categoryIcons } from "../data/categoryIcons.js";
import { categoryColors } from "../data/categoryColors.js";
import { setupExportButton } from '../utils/export.js';
import { requireAuth } from '../utils/authGuard.js'; // check session before loading page data



// Helper function: formats a percentage change into "↑ 12.5% from last month" or "↓ 8.0% from last month"
// also formats trend text AND picks green/red class based on direction
function formatTrendHTML(percentChange, invertColors = false) {
  const isIncrease = percentChange >= 0;
  const arrow = isIncrease ? '&uarr;' : '&darr;';

  // Normally: increase = positive (green), decrease = negative (red).
  // For Expenses (invertColors = true): increase = negative (red), decrease = positive (green).
  const isGood = invertColors ? !isIncrease : isIncrease;
  const trendClass = isGood ? 'trend-positive' : 'trend-negative';

  return `<p class="card-change ${trendClass}">${arrow} ${Math.abs(percentChange).toFixed(1)}% from last month</p>`;
}

export function renderDashboardCardHTML(){
    const stats = calculateStats();
    const dashboardCardHTML=`
    
    <div class="summary-card">
            <p class="card-title">Total Balance</p>
            <p class="card-value">$${formatCurrency(stats.totalBalanceCents)}</p>
            ${formatTrendHTML(stats.balanceChangePercent)}
          </div>
          <div class="summary-card">
            <p class="card-title">Income (This Month)</p>
            <p class="card-value">$${formatCurrency(stats.monthlyIncomeCents)}</p>
            ${formatTrendHTML(stats.incomeChangePercent)}
          </div>
          <div class="summary-card">
            <p class="card-title">Expenses (This Month)</p>
            <p class="card-value">$${formatCurrency(stats.monthlyExpenseCents)}</p>
            ${formatTrendHTML(stats.expenseChangePercent, true)}
          </div>
          <div class="summary-card">
            <p class="card-title">Savings Rate</p>
            <p class="card-value">${stats.savingsRate.toFixed(1)}%</p>
            <p class="card-change">% of income</p>
          </div>
    
    `;

    document.querySelector('.card-container')
    .innerHTML=dashboardCardHTML;


}

setupExportButton();

export function renderRecentTransactionsHTML(){

  //if no data, them empty state message:-
  const recentContainer = document.querySelector('.recent-transactions-list');

  if (transactions.length === 0) {
    recentContainer.innerHTML = `
      <div class="empty-state" style="margin: 10px 0;">
        <i class="fa-solid fa-receipt"></i>
        <h3>No recent transactions</h3>
        <p>Add your first transaction to see your recent activity here.</p>
      </div>
    `;
    return;
  }


  let recentTransactionsHTML='';
  const sortedTransactions = [...transactions];
  sortedTransactions.sort((a, b) => { //sorting based on dates, descending order of dates... and if dates are same, then for tiebreaker, sorting as descending order of created at value.
  
      const dateDifference =
          dayjs(b.date).valueOf() - dayjs(a.date).valueOf();

      if (dateDifference !== 0) {
          return dateDifference;
      }

      return dayjs(b.createdAt).valueOf() - dayjs(a.createdAt).valueOf();

  });

  const recentTransactions = sortedTransactions.slice(0, 5);
  recentTransactions.forEach((transaction)=>{
    let sign='+';
        if(transaction.type==='Income'){
            sign='+';
        }else{
            sign='-';
        }
    const icon = categoryIcons[transaction.category];
    const iconColor = categoryColors[transaction.category];
    recentTransactionsHTML+=`
            <div class="recent-transaction-card">
              <div class="transaction-left-section">
                <div class="transaction-icon-container" style="background-color:${iconColor}">
                  <i class="fa-solid ${icon}"></i>
                </div>
                <div class="transaction-info">
                  <div class="transaction-description">${transaction.description}</div>
                  <div class="transaction-meta">
                    ${transaction.category} • ${dayjs(transaction.date).format('MMM D, YYYY')}
                  </div>
                </div>
              </div>
              <div class="transaction-right-section">
                <div class="transaction-amount ${transaction.type.toLowerCase()}">${sign}$${formatCurrency(transaction.amountCents)}</div>
              </div>
            </div>


    `;
  })

  document.querySelector('.recent-transactions-list')
  .innerHTML=recentTransactionsHTML;


}

const seeMoreButton= document.querySelector('.see-more-button');
seeMoreButton.addEventListener('click', ()=>{
  window.location.href = 'transactions.html';
});

// spending chart render:- 


// console.log(getSpendingByCategory());

function renderSpendingChart() {
    const categoryTotals = getSpendingByCategory();

    const categories = Object.keys(categoryTotals);
    const amounts = Object.values(categoryTotals);

    // console.log(categories);
    // console.log(amounts);

    const spendingChart = document.querySelector('#spending-chart');

    //if no data, them empty state message:-
    const chartContainer = spendingChart.parentElement;
    const existingEmptyState = chartContainer.querySelector('.empty-state');
    if (existingEmptyState) existingEmptyState.remove();

    if (categories.length === 0) {
      spendingChart.style.display = 'none';
      chartContainer.style.display = 'flex';
      chartContainer.style.alignItems = 'center';
      chartContainer.style.justifyContent = 'center';
      chartContainer.insertAdjacentHTML(
        'beforeend',
        `
          <div class="empty-state" style="margin: 0; width: 100%;">
            <i class="fa-solid fa-chart-pie"></i>
            <h3>No spending data yet</h3>
            <p>Add an expense transaction to see your category breakdown.</p>
          </div>
        `
      );
      return;
    }

    chartContainer.style.display = 'block';
    spendingChart.style.display = 'block';

    const chartColors = categories.map(category => categoryColors[category]);

    let spendingChartInstance;
    spendingChartInstance = new Chart(spendingChart, {
      type: 'doughnut',

      data: {
        labels: categories,

        datasets: [
          {
            data: amounts,
            backgroundColor: chartColors,
            borderColor: '#ffffff',
            borderWidth: 2,
            hoverOffset: 8
          }
        ]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,

        cutout: '60%',

        plugins: {
          legend: {
            position: 'bottom',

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

                const percentage = ((context.raw / total) * 100).toFixed(1);
                const amount = context.raw / 100;

                return ` $${amount.toFixed(2)} (${percentage}%)`;
              }
            }
          }
        }
      }
    });

}


//monthly income expense chart render:-

// console.log(getMonthlyIncomeExpense());

function renderIncomeExpenseChart(){
  const monthlyTotals = getMonthlyIncomeExpense();

  const months = Object.keys(monthlyTotals).sort((a, b) => {
    return dayjs(a, 'MMM YYYY').valueOf() - dayjs(b, 'MMM YYYY').valueOf();
  });

  const recentMonths = months.slice(-6);

  // console.log(recentMonths);

  const incomeAmounts = recentMonths.map(month => {
    return monthlyTotals[month].income;
  });

  const expenseAmounts = recentMonths.map(month => {
    return monthlyTotals[month].expense;
  });

  // console.log(recentMonths);
  // console.log(incomeAmounts);
  // console.log(expenseAmounts);

  //now creating chart using the data:-

  const monthlyChart = document.querySelector('#monthly-chart');

 //if no data, them empty state message:-
  const chartContainer = monthlyChart.parentElement;
  const existingEmptyState = chartContainer.querySelector('.empty-state');
  if (existingEmptyState) existingEmptyState.remove();

  if (recentMonths.length === 0) {
    monthlyChart.style.display = 'none';
    chartContainer.style.display = 'flex';
    chartContainer.style.alignItems = 'center';
    chartContainer.style.justifyContent = 'center';
    chartContainer.insertAdjacentHTML(
      'beforeend',
      `
        <div class="empty-state" style="margin: 0; width: 100%;">
          <i class="fa-solid fa-chart-column"></i>
          <h3>No monthly data yet</h3>
          <p>Add income or expense transactions to see your monthly overview.</p>
        </div>
      `
    );
    return;
  }

  chartContainer.style.display = 'block';
  monthlyChart.style.display = 'block';

  new Chart(monthlyChart, {
  type: 'bar',

  data: {
    labels: recentMonths,

    datasets: [
  {
    label: 'Income',
    data: incomeAmounts,
    backgroundColor: '#00b4d8',
    borderRadius: 6,
    borderSkipped: false
  },
  {
    label: 'Expenses',
    data: expenseAmounts,
    backgroundColor: '#ff3b5c',
    borderRadius: 6,
    borderSkipped: false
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
        padding: 15,
        usePointStyle: true,
        pointStyle: 'circle'
      }
    },
     tooltip: {
    callbacks: {
      label: function(context) {
        const amount = context.raw / 100;
        return ` $${amount.toFixed(2)}`;
      }
    }
  }
  },

  scales: {
    y: {
      beginAtZero: true,

       ticks: {
        callback: function(value) {
          return '$' + (value / 100).toFixed(0);
        }
      },

      grid: {
        color: '#d8caca'
      }
    },

    x: {
      grid: {
        display: false
      }
    }
  }
}
});
}

// load user session and fetch transactions from Supabase before rendering UI
async function initDashboard() {
  const user = await requireAuth();
  if (!user) return; // redirecting to login.html

  await loadFromStorage();

  renderDashboardCardHTML();
  renderRecentTransactionsHTML();
  renderSpendingChart();
  renderIncomeExpenseChart();
}

initDashboard();