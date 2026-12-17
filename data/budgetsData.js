import { supabase } from '../utils/supabaseClient.js';
import { formatCurrency } from '../utils/money.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { calculateCategorySpending } from '../utils/transactionCalculations.js';

export let budgets = [];

// Convert a Supabase database row (snake_case) -> frontend object (camelCase)
function mapRowToBudget(row) {
  return {
    id: row.id,
    category: row.category,
    budgetAmountCents: Number(row.budget_amount_cents ?? 0)
  };
}

// Get current logged-in user ID from Supabase session
async function getCurrentUserId() {
  const { data: { session } } = await supabase.auth.getSession();
  return session?.user?.id ?? null;
}

// 1. LOAD budgets from Supabase
export async function loadBudgetsFromStorage() {
  const userId = await getCurrentUserId();
  if (!userId) {
    budgets = [];
    return budgets;
  }

  const { data, error } = await supabase
    .from('budgets')
    .select('*')
    .eq('user_id', userId);

  if (error) {
    console.error('Error loading budgets:', error.message);
    return budgets;
  }

  budgets = (data || []).map(mapRowToBudget);
  return budgets;
}

// 2. ADD a budget to Supabase
export async function addToBudgets(budgObj) {
  const userId = await getCurrentUserId();
  if (!userId) {
    alert('Please log in to add budgets.');
    return null;
  }

  const { data, error } = await supabase
    .from('budgets')
    .insert({
      user_id: userId,
      category: budgObj.category,
      budget_amount_cents: Number(budgObj.budgetAmountCents)
    })
    .select()
    .single();

  if (error) {
    console.error('Error adding budget:', error.message);
    alert(`Failed to save budget: ${error.message}`);
    return null;
  }

  const newBudget = mapRowToBudget(data);
  budgets.push(newBudget);
  return newBudget;
}

// 3. DELETE a budget from Supabase
export async function removeFromBudgets(index) {
  const target = budgets[index];
  if (!target) return false;

  const { error } = await supabase
    .from('budgets')
    .delete()
    .eq('id', target.id);

  if (error) {
    console.error('Error deleting budget:', error.message);
    alert(`Failed to delete budget: ${error.message}`);
    return false;
  }

  budgets.splice(index, 1);
  return true;
}

// 4. UPDATE a budget in Supabase
export async function updateBudget(index, budgObj) {
  const target = budgets[index];
  if (!target) return null;

  const { data, error } = await supabase
    .from('budgets')
    .update({
      category: budgObj.category,
      budget_amount_cents: Number(budgObj.budgetAmountCents)
    })
    .eq('id', target.id)
    .select()
    .single();

  if (error) {
    console.error('Error updating budget:', error.message);
    alert(`Failed to update budget: ${error.message}`);
    return null;
  }

  const updated = mapRowToBudget(data);
  budgets[index] = updated;
  return updated;
}

export function calculateBudgetCardData(budget) {
  const today = dayjs();
  const month = today.month();
  const year = today.year();
  const categorySpendingCents = calculateCategorySpending(month, year);
  const budgetAmountCents = budget.budgetAmountCents;
  const amountSpentCents = categorySpendingCents[budget.category] ?? 0;
  const remainingCents = budgetAmountCents - amountSpentCents;
  const percentageSpent = budgetAmountCents > 0 ? (amountSpentCents / budgetAmountCents) * 100 : 0;

  return {
    budgetAmountCents,
    amountSpentCents,
    remainingCents,
    percentageSpent
  };
}

export function loadBudgetForEditing(index) {
  const addBudgetButton = document.querySelector('.js-add-budget-button');
  const budgetForm = document.querySelector('.js-budget-form');

  if (!budgetForm.classList.contains('show-form')) {
    budgetForm.classList.add('show-form');
  }
  addBudgetButton.innerHTML = '- Close Budget';
  addBudgetButton.classList.add('close-budget');

  const bObj = budgets[index];

  document.querySelector('.js-budget-category-input').value = bObj.category;
  document.querySelector('.js-budget-amount-input').value = formatCurrency(bObj.budgetAmountCents);

  const saveButton = document.querySelector('.js-save-budget-button');
  saveButton.innerHTML = 'Update Budget';
}