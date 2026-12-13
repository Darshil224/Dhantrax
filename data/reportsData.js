import { transactions } from "./transactionsData.js";
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';

export function getIncomeExpenseForMonth(selectedMonth) {
  let incomeCents = 0;
  let expenseCents = 0;

  transactions.forEach((transaction) => {
    const transactionDate = dayjs(transaction.date);

    if (
      transactionDate.month() === selectedMonth.month() &&
      transactionDate.year() === selectedMonth.year()
    ) {
      if (transaction.type === 'Income') {
        incomeCents += transaction.amountCents;
      } else if (transaction.type === 'Expense') {
        expenseCents += transaction.amountCents;
      }
    }
  });

  return {
    incomeCents,
    expenseCents
  };
}

export function getTopExpenses(selectedMonth) {
  const expenses = transactions.filter(transaction => {
    return transaction.type === 'Expense' &&
      dayjs(transaction.date).format('MMM YYYY') ===
      dayjs(selectedMonth).format('MMM YYYY');
  });


  // Sorting from highest amountCents to lowest (b - a = descending)
  const sortedExpenses = [...expenses].sort(
    (a, b) => b.amountCents - a.amountCents
  );


  // console.log(sortedExpenses);

  // Return at most the top 5 items
  return sortedExpenses.slice(0, 5);

  
}

//getCategoryBreakdown function:-

export function getCategoryBreakdown(selectedMonth) {

  //expenses array contains all the expenses in that month:
  const expenses = transactions.filter(transaction => {
    return (
      transaction.type === 'Expense' &&
      dayjs(transaction.date).format('MMM YYYY') ===
        dayjs(selectedMonth).format('MMM YYYY')
    );
  });

  //making all the expense total categorywise:

  let totalExpenseCents = 0;
  const categoryTotals = {};

  expenses.forEach(transaction => {
    totalExpenseCents += transaction.amountCents;
    categoryTotals[transaction.category] =
      (categoryTotals[transaction.category] || 0) + transaction.amountCents;
  });

  // Convert object into a sorted array: [{ category, amountCents, percentage }, ...]:

  return Object.entries(categoryTotals)
    .map(([category, amountCents]) => ({
      category,
      amountCents,
      percentage: totalExpenseCents > 0 ? (amountCents / totalExpenseCents) * 100 : 0
    }))
    .sort((a, b) => b.amountCents - a.amountCents);
}