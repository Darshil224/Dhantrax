import { formatCurrency } from "../utils/money.js";
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
export let transactions;
loadFromStorage();

// export function loadFromStorage(){
//     transactions= JSON.parse(localStorage.getItem('transactions'));
//     if(!transactions){
//             transactions = [{
//                 id: crypto.randomUUID(),
//                 createdAt: dayjs().toISOString(),
//                 date: 'default1',
//                 description: 'Salary1',
//                 category: 'Income1',
//                 type: 'Income1',
//                 amountCents: 0
//             },
//             {   
//                 id: crypto.randomUUID(),
//                 createdAt: dayjs().toISOString(),
//                 date: 'default2',
//                 description: 'Pizza2',
//                 category: 'Food2',
//                 type: 'Expense2',
//                 amountCents: 0
//             }];
//     }
// }

//new code:-
export function loadFromStorage() {
  const saved = localStorage.getItem('transactions');

  if (saved !== null) {
    transactions = JSON.parse(saved);
    return;
  }

  const today = dayjs();

  // Helper to build clean relative dates safely (never overflows short months like Feb)
  const relDate = (monthsAgo, dayOfMonth) => {
    const base = today.subtract(monthsAgo, 'month');
    const safeDay = Math.min(dayOfMonth, base.daysInMonth());
    return base.date(safeDay).format('YYYY-MM-DD');
  };

  transactions = [
    // ================= CURRENT MONTH (10 transactions) =================
    {
      id: crypto.randomUUID(),
      createdAt: relDate(0, 1),
      date: relDate(0, 1),
      description: 'Monthly Software Engineer Salary',
      category: 'Salary',
      type: 'Income',
      amountCents: 320000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(0, 2),
      date: relDate(0, 2),
      description: 'Apartment Rent',
      category: 'Housing',
      type: 'Expense',
      amountCents: 145000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(0, 4),
      date: relDate(0, 4),
      description: 'Electricity, Water & Fiber Internet',
      category: 'Bills',
      type: 'Expense',
      amountCents: 16200
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(0, 5),
      date: relDate(0, 5),
      description: 'Organic Grocery & Fresh Produce',
      category: 'Food',
      type: 'Expense',
      amountCents: 14850
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(0, 7),
      date: relDate(0, 7),
      description: 'Freelance Landing Page Build',
      category: 'Freelance',
      type: 'Income',
      amountCents: 85000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(0, 8),
      date: relDate(0, 8),
      description: 'Monthly Metro Pass & Fuel',
      category: 'Transportation',
      type: 'Expense',
      amountCents: 11200
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(0, 10),
      date: relDate(0, 10),
      description: 'Winter Jacket & Sneakers',
      category: 'Shopping',
      type: 'Expense',
      amountCents: 18500
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(0, 11),
      date: relDate(0, 11),
      description: 'Index Fund Quarterly Dividend',
      category: 'Investment',
      type: 'Income',
      amountCents: 24500
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(0, 13),
      date: relDate(0, 13),
      description: 'Team Lunch & Specialty Coffee',
      category: 'Food',
      type: 'Expense',
      amountCents: 7400
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(0, 14),
      date: relDate(0, 14),
      description: 'IMAX Movie & Dinner',
      category: 'Entertainment',
      type: 'Expense',
      amountCents: 6800
    },

    // ================= 1 MONTH AGO (7 transactions) =================
    {
      id: crypto.randomUUID(),
      createdAt: relDate(1, 1),
      date: relDate(1, 1),
      description: 'Monthly Software Engineer Salary',
      category: 'Salary',
      type: 'Income',
      amountCents: 480000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(1, 3),
      date: relDate(1, 3),
      description: 'Apartment Rent',
      category: 'Housing',
      type: 'Expense',
      amountCents: 145000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(1, 6),
      date: relDate(1, 6),
      description: 'Supermarket Grocery Haul',
      category: 'Food',
      type: 'Expense',
      amountCents: 23400
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(1, 10),
      date: relDate(1, 10),
      description: 'System Design & DSA Course',
      category: 'Education',
      type: 'Expense',
      amountCents: 14900
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(1, 15),
      date: relDate(1, 15),
      description: 'UI Component Library Sales',
      category: 'Business',
      type: 'Income',
      amountCents: 62000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(1, 19),
      date: relDate(1, 19),
      description: 'Electricity & Mobile Postpaid',
      category: 'Bills',
      type: 'Expense',
      amountCents: 15400
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(1, 24),
      date: relDate(1, 24),
      description: 'Uber Rides & Highway Toll',
      category: 'Transportation',
      type: 'Expense',
      amountCents: 8900
    },

    // ================= 2 MONTHS AGO (6 transactions) =================
    {
      id: crypto.randomUUID(),
      createdAt: relDate(2, 1),
      date: relDate(2, 1),
      description: 'Monthly Software Engineer Salary',
      category: 'Salary',
      type: 'Income',
      amountCents: 450000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(2, 3),
      date: relDate(2, 3),
      description: 'Apartment Rent',
      category: 'Housing',
      type: 'Expense',
      amountCents: 145000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(2, 9),
      date: relDate(2, 9),
      description: 'Round-Trip Flight & Boutique Hotel',
      category: 'Travel',
      type: 'Expense',
      amountCents: 68500
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(2, 14),
      date: relDate(2, 14),
      description: 'Festive Family Gift',
      category: 'Gift',
      type: 'Income',
      amountCents: 30000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(2, 18),
      date: relDate(2, 18),
      description: 'Restaurants & Groceries',
      category: 'Food',
      type: 'Expense',
      amountCents: 26800
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(2, 23),
      date: relDate(2, 23),
      description: 'Mechanical Keyboard & Desk Mat',
      category: 'Shopping',
      type: 'Expense',
      amountCents: 16400
    },

    // ================= 3 MONTHS AGO (5 transactions) =================
    {
      id: crypto.randomUUID(),
      createdAt: relDate(3, 1),
      date: relDate(3, 1),
      description: 'Monthly Software Engineer Salary',
      category: 'Salary',
      type: 'Income',
      amountCents: 450000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(3, 3),
      date: relDate(3, 3),
      description: 'Apartment Rent',
      category: 'Housing',
      type: 'Expense',
      amountCents: 145000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(3, 11),
      date: relDate(3, 11),
      description: 'Dental Checkup & Pharmacy',
      category: 'Healthcare',
      type: 'Expense',
      amountCents: 19500
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(3, 17),
      date: relDate(3, 17),
      description: 'Freelance API Integration',
      category: 'Freelance',
      type: 'Income',
      amountCents: 95000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(3, 22),
      date: relDate(3, 22),
      description: 'Monthly Groceries & Meal Prep',
      category: 'Food',
      type: 'Expense',
      amountCents: 21200
    },

    // ================= 4 MONTHS AGO (4 transactions) =================
    {
      id: crypto.randomUUID(),
      createdAt: relDate(4, 1),
      date: relDate(4, 1),
      description: 'Monthly Software Engineer Salary',
      category: 'Salary',
      type: 'Income',
      amountCents: 300000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(4, 3),
      date: relDate(4, 3),
      description: 'Apartment Rent',
      category: 'Housing',
      type: 'Expense',
      amountCents: 145000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(4, 12),
      date: relDate(4, 12),
      description: 'Cloud Hosting & Domain Renewal',
      category: 'Other',
      type: 'Expense',
      amountCents: 78500
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(4, 20),
      date: relDate(4, 20),
      description: 'Concert Tickets & Streaming',
      category: 'Entertainment',
      type: 'Expense',
      amountCents: 115000
    },

    // ================= 5 MONTHS AGO (4 transactions) =================
    {
      id: crypto.randomUUID(),
      createdAt: relDate(5, 1),
      date: relDate(5, 1),
      description: 'Monthly Software Engineer Salary',
      category: 'Salary',
      type: 'Income',
      amountCents: 450000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(5, 3),
      date: relDate(5, 3),
      description: 'Apartment Rent',
      category: 'Housing',
      type: 'Expense',
      amountCents: 145000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(5, 14),
      date: relDate(5, 14),
      description: 'Groceries & Dining Out',
      category: 'Food',
      type: 'Expense',
      amountCents: 22900
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(5, 21),
      date: relDate(5, 21),
      description: 'Electricity & Broadband Bill',
      category: 'Bills',
      type: 'Expense',
      amountCents: 14900
    },

    // ================= 6 MONTHS AGO (4 transactions — strong freelance spike) =================
    {
      id: crypto.randomUUID(),
      createdAt: relDate(6, 1),
      date: relDate(6, 1),
      description: 'Monthly Software Engineer Salary',
      category: 'Salary',
      type: 'Income',
      amountCents: 420000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(6, 3),
      date: relDate(6, 3),
      description: 'Apartment Rent',
      category: 'Housing',
      type: 'Expense',
      amountCents: 145000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(6, 12),
      date: relDate(6, 12),
      description: 'E-Commerce Redesign Contract',
      category: 'Freelance',
      type: 'Income',
      amountCents: 140000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(6, 19),
      date: relDate(6, 19),
      description: 'Groceries, Dining & Utilities',
      category: 'Food',
      type: 'Expense',
      amountCents: 34500
    },

    // ================= 7 MONTHS AGO (4 transactions — tight savings month) =================
    {
      id: crypto.randomUUID(),
      createdAt: relDate(7, 1),
      date: relDate(7, 1),
      description: 'Monthly Software Engineer Salary',
      category: 'Salary',
      type: 'Income',
      amountCents: 380000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(7, 3),
      date: relDate(7, 3),
      description: 'Apartment Rent',
      category: 'Housing',
      type: 'Expense',
      amountCents: 145000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(7, 10),
      date: relDate(7, 10),
      description: 'Monitor & Ergonomic Chair',
      category: 'Shopping',
      type: 'Expense',
      amountCents: 98000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(7, 22),
      date: relDate(7, 22),
      description: 'Bills & Groceries',
      category: 'Bills',
      type: 'Expense',
      amountCents: 42000
    },

    // ================= 8 MONTHS AGO (4 transactions — steady recovery) =================
    {
      id: crypto.randomUUID(),
      createdAt: relDate(8, 1),
      date: relDate(8, 1),
      description: 'Monthly Software Engineer Salary',
      category: 'Salary',
      type: 'Income',
      amountCents: 420000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(8, 3),
      date: relDate(8, 3),
      description: 'Apartment Rent',
      category: 'Housing',
      type: 'Expense',
      amountCents: 145000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(8, 14),
      date: relDate(8, 14),
      description: 'Dividend & Side Project Payout',
      category: 'Investment',
      type: 'Income',
      amountCents: 48000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(8, 20),
      date: relDate(8, 20),
      description: 'Monthly Groceries & Transit',
      category: 'Food',
      type: 'Expense',
      amountCents: 28500
    },

    // ================= 9 MONTHS AGO (4 transactions — heavy travel/expense dip) =================
    {
      id: crypto.randomUUID(),
      createdAt: relDate(9, 1),
      date: relDate(9, 1),
      description: 'Monthly Software Engineer Salary',
      category: 'Salary',
      type: 'Income',
      amountCents: 350000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(9, 3),
      date: relDate(9, 3),
      description: 'Apartment Rent',
      category: 'Housing',
      type: 'Expense',
      amountCents: 145000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(9, 11),
      date: relDate(9, 11),
      description: 'Spring Vacation & Flights',
      category: 'Travel',
      type: 'Expense',
      amountCents: 162000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(9, 24),
      date: relDate(9, 24),
      description: 'Medical Lab Tests & Checkup',
      category: 'Healthcare',
      type: 'Expense',
      amountCents: 54000
    },

    // ================= 10 MONTHS AGO (4 transactions — bonus bump) =================
    {
      id: crypto.randomUUID(),
      createdAt: relDate(10, 1),
      date: relDate(10, 1),
      description: 'Monthly Software Engineer Salary',
      category: 'Salary',
      type: 'Income',
      amountCents: 400000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(10, 3),
      date: relDate(10, 3),
      description: 'Apartment Rent',
      category: 'Housing',
      type: 'Expense',
      amountCents: 145000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(10, 15),
      date: relDate(10, 15),
      description: 'Q1 Performance Bonus',
      category: 'Business',
      type: 'Income',
      amountCents: 110000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(10, 21),
      date: relDate(10, 21),
      description: 'Online Certification & Books',
      category: 'Education',
      type: 'Expense',
      amountCents: 31000
    },

    // ================= 11 MONTHS AGO (4 transactions — fills first month of 12-month chart) =================
    {
      id: crypto.randomUUID(),
      createdAt: relDate(11, 1),
      date: relDate(11, 1),
      description: 'Monthly Software Engineer Salary',
      category: 'Salary',
      type: 'Income',
      amountCents: 390000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(11, 3),
      date: relDate(11, 3),
      description: 'Apartment Rent',
      category: 'Housing',
      type: 'Expense',
      amountCents: 145000
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(11, 12),
      date: relDate(11, 12),
      description: 'Groceries & Household Essentials',
      category: 'Food',
      type: 'Expense',
      amountCents: 46500
    },
    {
      id: crypto.randomUUID(),
      createdAt: relDate(11, 25),
      date: relDate(11, 25),
      description: 'Winter Electricity & Heating',
      category: 'Bills',
      type: 'Expense',
      amountCents: 38500
    }
  ];

  saveToStorage();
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
