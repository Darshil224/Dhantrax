import { supabase } from '../utils/supabaseClient.js';
import { formatCurrency } from '../utils/money.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';

export let savings = [];

// Convert a Supabase database row (snake_case) -> frontend object (camelCase)
function mapRowToSaving(row) {
  return {
    id: row.id,
    description: row.description,
    date: row.date,
    targetAmountCents: Number(row.target_amount_cents ?? 0),
    savedAmountCents: Number(row.saved_amount_cents ?? 0)
  };
}

// Get current logged-in user ID from Supabase session
async function getCurrentUserId() {
  const { data: { session } } = await supabase.auth.getSession();
  return session?.user?.id ?? null;
}

// 1. LOAD savings goals from Supabase
export async function loadsavingsFromStorage() {
  const userId = await getCurrentUserId();
  if (!userId) {
    savings = [];
    return savings;
  }

  const { data, error } = await supabase
    .from('savings_goals')
    .select('*')
    .eq('user_id', userId)
    .order('date', { ascending: true });

  if (error) {
    console.error('Error loading savings goals:', error.message);
    return savings;
  }

  savings = (data || []).map(mapRowToSaving);
  return savings;
}

// 2. ADD a savings goal to Supabase
export async function addToSavings(savObj) {
  const userId = await getCurrentUserId();
  if (!userId) {
    alert('Please log in to add savings goals.');
    return null;
  }

  const { data, error } = await supabase
    .from('savings_goals')
    .insert({
      user_id: userId,
      description: savObj.description,
      date: savObj.date,
      target_amount_cents: Number(savObj.targetAmountCents),
      saved_amount_cents: Number(savObj.savedAmountCents)
    })
    .select()
    .single();

  if (error) {
    console.error('Error adding savings goal:', error.message);
    alert(`Failed to save goal: ${error.message}`);
    return null;
  }

  const newSaving = mapRowToSaving(data);
  savings.push(newSaving);
  return newSaving;
}

// 3. DELETE a savings goal from Supabase
export async function removeFromSavings(index) {
  const target = savings[index];
  if (!target) return false;

  const { error } = await supabase
    .from('savings_goals')
    .delete()
    .eq('id', target.id);

  if (error) {
    console.error('Error deleting savings goal:', error.message);
    alert(`Failed to delete goal: ${error.message}`);
    return false;
  }

  savings.splice(index, 1);
  return true;
}

// 4. UPDATE a savings goal in Supabase
export async function updateGoal(index, savObj) {
  const target = savings[index];
  if (!target) return null;

  const { data, error } = await supabase
    .from('savings_goals')
    .update({
      description: savObj.description,
      date: savObj.date,
      target_amount_cents: Number(savObj.targetAmountCents),
      saved_amount_cents: Number(savObj.savedAmountCents)
    })
    .eq('id', target.id)
    .select()
    .single();

  if (error) {
    console.error('Error updating savings goal:', error.message);
    alert(`Failed to update goal: ${error.message}`);
    return null;
  }

  const updated = mapRowToSaving(data);
  savings[index] = updated;
  return updated;
}

// 5. ADD money to an existing savings goal in Supabase
export async function addMoneyToGoal(saving, addedAmountCents) {
  const newSavedAmount = Number(saving.savedAmountCents) + Number(addedAmountCents);

  const { data, error } = await supabase
    .from('savings_goals')
    .update({ saved_amount_cents: newSavedAmount })
    .eq('id', saving.id)
    .select()
    .single();

  if (error) {
    console.error('Error adding money to goal:', error.message);
    alert(`Failed to update goal amount: ${error.message}`);
    return null;
  }

  saving.savedAmountCents = Number(data.saved_amount_cents);
  return saving;
}

export function calculateSavingsCardData(saving) {
  const savingsDescription = saving.description;
  const today = dayjs().startOf('day');
  const targetDate = dayjs(saving.date).startOf('day');

  const daysLeft = targetDate.diff(today, 'day');

  const savedAmountCents = saving.savedAmountCents;
  const targetAmountCents = saving.targetAmountCents;
  const savedAmountPercentage =
    targetAmountCents > 0 ? (savedAmountCents / targetAmountCents) * 100 : 0;

  return {
    savingsDescription,
    daysLeft,
    savedAmountCents,
    savedAmountPercentage,
    targetAmountCents,
    targetDate
  };
}

export function loadGoalForEditing(index) {
  const addGoalButton = document.querySelector('.js-add-goal-button');
  const savingsForm = document.querySelector('.js-savings-form');

  if (!savingsForm.classList.contains('show-form')) {
    savingsForm.classList.add('show-form');
  }
  addGoalButton.innerHTML = '- Close Goal';
  addGoalButton.classList.add('close-goal');

  const savObj = savings[index];

  document.querySelector('.js-savings-goal-description').value = savObj.description;
  document.querySelector('.js-target-date-input').value = savObj.date;
  document.querySelector('.js-savings-target-amount-input').value = formatCurrency(savObj.targetAmountCents);
  document.querySelector('.js-savings-saved-amount-input').value = formatCurrency(savObj.savedAmountCents);

  const saveButton = document.querySelector('.js-save-goal-button');
  saveButton.innerHTML = 'Update Goal';
}

export function getGoalStatusClass(savedPercent, daysLeft) {
  if (savedPercent >= 100) {
    return 'goal-achieved';
  }
  if (daysLeft < 0) {
    return 'goal-overdue';
  }
  if (savedPercent >= 90) {
    return 'final-stretch';
  }
  if (savedPercent >= 75) {
    return 'almost-there';
  }
  if (savedPercent >= 50) {
    return 'halfway-there';
  }
  if (daysLeft <= 7 && savedPercent < 50) {
    return 'behind-schedule';
  }
  return '';
}