import { formatCurrency } from "../utils/money.js";
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
export let transactions;
loadFromStorage();

export function loadFromStorage(){
    transactions= JSON.parse(localStorage.getItem('transactions'));
    if(!transactions){
            transactions = [{
                id: crypto.randomUUID(),
                createdAt: dayjs().toISOString(),
                date: 'default1',
                description: 'Salary1',
                category: 'Income1',
                type: 'Income1',
                amountCents: 0
            },
            {   
                id: crypto.randomUUID(),
                createdAt: dayjs().toISOString(),
                date: 'default2',
                description: 'Pizza2',
                category: 'Food2',
                type: 'Expense2',
                amountCents: 0
            }];
    }
}



function saveToStorage(){
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

export function addToTransactions(transObj){
     transactions.push({
        id: crypto.randomUUID(),
        createdAt: dayjs().toISOString(),
        date: transObj.date,
        description: transObj.description,
        category: transObj.category,
        type: transObj.type,
        amountCents: Number(transObj.amountCents)
     });
    saveToStorage();
     
}

export function removeFromTransactions(index){
    transactions.splice(index, 1);
    saveToStorage();
}



// Helper function for calculateStats() function: calculates percentage growth or drop between two numbers safely
function calculatePercentageChange(current, previous) {
  // Guard against dividing by zero if there were no transactions last month
  if (previous === 0) {
    return current > 0 ? 100 : 0;
  }
  return ((current - previous) / Math.abs(previous)) * 100;
}

export function calculateStats(){
   
    let monthlyIncomeCents=0;
    let monthlyExpenseCents=0;
    let totalBalanceCents=0;

    // NEW: Variables to track last month's numbers
    let prevMonthlyIncomeCents = 0;
    let prevMonthlyExpenseCents = 0;
    let prevTotalBalanceCents = 0;

    const today= dayjs();

    // NEW: Getting last month safely (handles Jan -> Dec year rollover automatically)
    const lastMonth = today.subtract(1, 'month');
    
    transactions.forEach((transaction)=>{
        const transactionDate = dayjs(transaction.date);

        if(today.month()===transactionDate.month()&&today.year()===transactionDate.year()){
            if(transaction.type==='Income'){
                monthlyIncomeCents+=transaction.amountCents;
            }else if(transaction.type==='Expense'){
                monthlyExpenseCents+=transaction.amountCents;
            }
        }

        // NEW: Same exact check as above, but for LAST month
        if (lastMonth.month() === transactionDate.month() && lastMonth.year() === transactionDate.year()) {
            if (transaction.type === 'Income') {
                prevMonthlyIncomeCents += transaction.amountCents;
            } else if (transaction.type === 'Expense') {
                prevMonthlyExpenseCents += transaction.amountCents;
            }
        }


        //modified: added check for Balance before this month started
        if(transaction.type==='Income'){
            totalBalanceCents+=transaction.amountCents;

            // .isBefore(today, 'month') ignores the day and compares only year + month.
            // True for any transaction from previous months (e.g.,(let current month: Dec) Nov or earlier),
            // giving us what the total balance was right before this month started.
            if (transactionDate.isBefore(today, 'month')) {
                prevTotalBalanceCents += transaction.amountCents;
            }
        }else if(transaction.type==='Expense'){
            totalBalanceCents-=transaction.amountCents;

            // Subtract older expenses from prevTotalBalanceCents too (skips current month)
            if (transactionDate.isBefore(today, 'month')) {
                prevTotalBalanceCents -= transaction.amountCents;
            }
        }
    
    })
    const monthlyBalanceCents =monthlyIncomeCents-monthlyExpenseCents;
    let savingsRate=0;
    if(monthlyIncomeCents>0){
        savingsRate=(monthlyBalanceCents /monthlyIncomeCents)*100;
    }

    // NEW: Calculate month-over-month percentage changes
    const balanceChangePercent = calculatePercentageChange(totalBalanceCents, prevTotalBalanceCents);
    const incomeChangePercent = calculatePercentageChange(monthlyIncomeCents, prevMonthlyIncomeCents);
    const expenseChangePercent = calculatePercentageChange(monthlyExpenseCents, prevMonthlyExpenseCents);
    
    return {
        monthlyIncomeCents,
        monthlyExpenseCents,
        totalBalanceCents,
        savingsRate,
        balanceChangePercent,
        incomeChangePercent,
        expenseChangePercent

    };
}



export function loadTransactionForEditing(index){
   


    const addTransactionButton = document.querySelector('.js-add-transaction-button');
    const transactionForm = document.querySelector('.js-transaction-form');

    if (!transactionForm.classList.contains('show-form')) {
        transactionForm.classList.add('show-form');
    }
    addTransactionButton.innerHTML = '- Close Transaction';
    addTransactionButton.classList.add('close-transaction');

    const tObj=transactions[index];
    

    document.querySelector('.js-date-input').value = tObj.date;

    document.querySelector('.js-description-input').value = tObj.description;

    document.querySelector('.js-category-input').value = tObj.category;

    document.querySelector('.js-type-input').value = tObj.type;

    document.querySelector('.js-amount-input').value = formatCurrency(tObj.amountCents);

    const saveButton= document.querySelector('.js-save-transaction-button');
    saveButton.innerHTML='Edit And Save';

}
export function updateTransaction(index, transObj){
    transactions[index]={
        id: transactions[index].id,
        createdAt: transactions[index].createdAt,
        date: transObj.date,
        description: transObj.description,
        category: transObj.category,
        type: transObj.type,
        amountCents: transObj.amountCents
    };
    saveToStorage();
}

// data for spending chart

export function getSpendingByCategory() {
  const categoryTotals = {};
  const today = dayjs();

  transactions.forEach((transaction) => {
    const transactionDate = dayjs(transaction.date);

    if (
      transaction.type === 'Expense' &&
      transactionDate.month() === today.month() &&
      transactionDate.year() === today.year()
    ) {
      if (!categoryTotals[transaction.category]) {
        categoryTotals[transaction.category] = 0;
      }

      categoryTotals[transaction.category] += transaction.amountCents;
    }
  });

  return categoryTotals;
}




// data for monthly income expense chart

export function getMonthlyIncomeExpense() {
  const monthlyTotals = {};

  transactions.forEach((transaction) => {
    const month = dayjs(transaction.date).format('MMM YYYY');

    if (!monthlyTotals[month]) {
      monthlyTotals[month] = {
        income: 0,
        expense: 0
      };
    }

    if (transaction.type === 'Income') {
      monthlyTotals[month].income += transaction.amountCents;
    } else if (transaction.type === 'Expense') {
      monthlyTotals[month].expense += transaction.amountCents;
    }
  });

  return monthlyTotals;
}

// ------------------------------------------------------------
//csv export button code:-

export function exportTransactionsToCSV() {
  if (transactions.length === 0) {
    alert('No transactions available to export.');
    return;
  }

  // 1. CSV Header row
  const headers = ['Date', 'Description', 'Category', 'Type', 'Amount ($)'];

  // 2. Convert each transaction object into a safe CSV row
  const rows = transactions.map((t) => {
    const amount = (t.amountCents / 100).toFixed(2);
    // Wrap text fields in quotes & escape internal quotes so commas don't break columns
    const safeDescription = `"${String(t.description || '').replace(/"/g, '""')}"`;
    const safeCategory = `"${String(t.category || '').replace(/"/g, '""')}"`;

    return [t.date, safeDescription, safeCategory, t.type, amount].join(',');
  });

  // 3. Combine headers + rows into a single CSV string
  const csvContent = [headers.join(','), ...rows].join('\n');

  // 4. Create a Blob and trigger browser download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  const todayStr = dayjs().format('YYYY-MM-DD');
  link.href = url;
  link.setAttribute('download', `dhantrax-transactions-${todayStr}.csv`);

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
