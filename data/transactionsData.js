import { supabase } from '../utils/supabaseClient.js';
import { formatCurrency } from '../utils/money.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';

export let transactions = [];

// Convert a Supabase database row (snake_case) -> frontend object (camelCase)
function mapRowToTransaction(row) {
  return {
    id: row.id,
    createdAt: row.created_at ?? row.date,
    date: row.date,
    description: row.description,
    category: row.category,
    type: row.type,
    amountCents: Number(row.amount_cents ?? 0)
  };
}

// Get current logged-in user ID from Supabase session
async function getCurrentUserId() {
  const { data: { session } } = await supabase.auth.getSession();
  return session?.user?.id ?? null;
}

// 1. LOAD transactions from Supabase
export async function loadFromStorage() {
  const userId = await getCurrentUserId();
  if (!userId) {
    transactions = [];
    return transactions;
  }

  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .eq('user_id', userId)
    .order('date', { ascending: false });

  if (error) {
    console.error('Error loading transactions:', error.message);
    return transactions;
  }

  transactions = (data || []).map(mapRowToTransaction);
  return transactions;
}

// 2. ADD a transaction to Supabase
export async function addToTransactions(transObj) {
  const userId = await getCurrentUserId();
  if (!userId) {
    alert('Please log in to add transactions.');
    return null;
  }

  const { data, error } = await supabase
    .from('transactions')
    .insert({
      user_id: userId,
      date: transObj.date,
      description: transObj.description,
      category: transObj.category,
      type: transObj.type,
      amount_cents: Number(transObj.amountCents)
    })
    .select()
    .single();

  if (error) {
    console.error('Error adding transaction:', error.message);
    alert(`Failed to save transaction: ${error.message}`);
    return null;
  }

  const newTx = mapRowToTransaction(data);
  transactions.unshift(newTx);
  return newTx;
}

// 3. DELETE a transaction from Supabase
export async function removeFromTransactions(index) {
  const target = transactions[index];
  if (!target) return false;

  const { error } = await supabase
    .from('transactions')
    .delete()
    .eq('id', target.id);

  if (error) {
    console.error('Error deleting transaction:', error.message);
    alert(`Failed to delete transaction: ${error.message}`);
    return false;
  }

  transactions.splice(index, 1);
  return true;
}

// 4. UPDATE a transaction in Supabase
export async function updateTransaction(index, transObj) {
  const target = transactions[index];
  if (!target) return null;

  const { data, error } = await supabase
    .from('transactions')
    .update({
      date: transObj.date,
      description: transObj.description,
      category: transObj.category,
      type: transObj.type,
      amount_cents: Number(transObj.amountCents)
    })
    .eq('id', target.id)
    .select()
    .single();

  if (error) {
    console.error('Error updating transaction:', error.message);
    alert(`Failed to update transaction: ${error.message}`);
    return null;
  }

  const updated = mapRowToTransaction(data);
  transactions[index] = updated;
  return updated;
}

// Helper function for calculateStats()
function calculatePercentageChange(current, previous) {
  if (previous === 0) {
    return current > 0 ? 100 : 0;
  }
  return ((current - previous) / Math.abs(previous)) * 100;
}

export function calculateStats() {
  let monthlyIncomeCents = 0;
  let monthlyExpenseCents = 0;
  let totalBalanceCents = 0;

  let prevMonthlyIncomeCents = 0;
  let prevMonthlyExpenseCents = 0;
  let prevTotalBalanceCents = 0;

  const today = dayjs();
  const lastMonth = today.subtract(1, 'month');

  transactions.forEach((transaction) => {
    const transactionDate = dayjs(transaction.date);

    if (today.month() === transactionDate.month() && today.year() === transactionDate.year()) {
      if (transaction.type === 'Income') {
        monthlyIncomeCents += transaction.amountCents;
      } else if (transaction.type === 'Expense') {
        monthlyExpenseCents += transaction.amountCents;
      }
    }

    if (lastMonth.month() === transactionDate.month() && lastMonth.year() === transactionDate.year()) {
      if (transaction.type === 'Income') {
        prevMonthlyIncomeCents += transaction.amountCents;
      } else if (transaction.type === 'Expense') {
        prevMonthlyExpenseCents += transaction.amountCents;
      }
    }

    if (transaction.type === 'Income') {
      totalBalanceCents += transaction.amountCents;
      if (transactionDate.isBefore(today, 'month')) {
        prevTotalBalanceCents += transaction.amountCents;
      }
    } else if (transaction.type === 'Expense') {
      totalBalanceCents -= transaction.amountCents;
      if (transactionDate.isBefore(today, 'month')) {
        prevTotalBalanceCents -= transaction.amountCents;
      }
    }
  });

  const monthlyBalanceCents = monthlyIncomeCents - monthlyExpenseCents;
  let savingsRate = 0;
  if (monthlyIncomeCents > 0) {
    savingsRate = (monthlyBalanceCents / monthlyIncomeCents) * 100;
  }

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

export function loadTransactionForEditing(index) {
  const addTransactionButton = document.querySelector('.js-add-transaction-button');
  const transactionForm = document.querySelector('.js-transaction-form');

  if (!transactionForm.classList.contains('show-form')) {
    transactionForm.classList.add('show-form');
  }
  addTransactionButton.innerHTML = '- Close Transaction';
  addTransactionButton.classList.add('close-transaction');

  const tObj = transactions[index];

  document.querySelector('.js-date-input').value = tObj.date;
  document.querySelector('.js-description-input').value = tObj.description;
  document.querySelector('.js-category-input').value = tObj.category;
  document.querySelector('.js-type-input').value = tObj.type;
  document.querySelector('.js-amount-input').value = formatCurrency(tObj.amountCents);

  const saveButton = document.querySelector('.js-save-transaction-button');
  saveButton.innerHTML = 'Edit And Save';
}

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
//v1.0 code:-

// export function exportTransactionsToCSV() {
//   if (transactions.length === 0) {
//     alert('No transactions available to export.');
//     return;
//   }

//   const headers = ['Date', 'Description', 'Category', 'Type', 'Amount ($)'];

//   const rows = transactions.map((t) => {
//     const amount = (t.amountCents / 100).toFixed(2);
//     const safeDescription = `"${String(t.description || '').replace(/"/g, '""')}"`;
//     const safeCategory = `"${String(t.category || '').replace(/"/g, '""')}"`;

//     return [t.date, safeDescription, safeCategory, t.type, amount].join(',');
//   });

//   const csvContent = [headers.join(','), ...rows].join('\n');

//   const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
//   const url = URL.createObjectURL(blob);

//   const link = document.createElement('a');
//   const todayStr = dayjs().format('YYYY-MM-DD');
//   link.href = url;
//   link.setAttribute('download', `dhantrax-transactions-${todayStr}.csv`);

//   document.body.appendChild(link);
//   link.click();
//   document.body.removeChild(link);
//   URL.revokeObjectURL(url);
// }

//new v2.0 code:-
export async function exportTransactionsToCSV() {
  let rowsToExport = transactions;

  // Fetch directly from Supabase if the current page hasn't loaded transactions yet
  if (!rowsToExport || rowsToExport.length === 0) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data, error } = await supabase
      .from('transactions')
      .select('date, description, category, type, amount_cents')
      .eq('user_id', user.id)
      .order('date', { ascending: false });

    if (error) {
      alert('Error exporting transactions: ' + error.message);
      return;
    }

    rowsToExport = (data || []).map((t) => ({
      date: t.date,
      description: t.description,
      category: t.category,
      type: t.type,
      amountCents: t.amount_cents
    }));
  }

  if (rowsToExport.length === 0) {
    alert('No transactions available to export.');
    return;
  }

  const headers = ['Date', 'Description', 'Category', 'Type', 'Amount ($)'];

  const rows = rowsToExport.map((t) => {
    const amount = (t.amountCents / 100).toFixed(2);
    const safeDescription = `"${String(t.description || '').replace(/"/g, '""')}"`;
    const safeCategory = `"${String(t.category || '').replace(/"/g, '""')}"`;

    return [t.date, safeDescription, safeCategory, t.type, amount].join(',');
  });

  const csvContent = [headers.join(','), ...rows].join('\n');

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