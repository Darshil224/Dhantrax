import { supabase } from '../utils/supabaseClient.js';

const form = document.getElementById('auth-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const signupBtn = document.getElementById('signup-btn');
const messageEl = document.getElementById('auth-message');

function showMessage(text, isError = false) {
  messageEl.textContent = text;
  messageEl.style.color = isError ? '#dc2626' : '#16a34a';
}

// 1. LOG IN
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  showMessage('Logging in...');

  const { error } = await supabase.auth.signInWithPassword({
    email: emailInput.value.trim(),
    password: passwordInput.value
  });

  if (error) {
    showMessage(error.message, true);
  } else {
    window.location.href = 'dashboard.html';
  }
});

// 2. SIGN UP
signupBtn.addEventListener('click', async () => {
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email || password.length < 6) {
    showMessage('Enter a valid email and a 6+ character password.', true);
    return;
  }

  showMessage('Creating account...');

  const { error } = await supabase.auth.signUp({
    email,
    password
  });

  if (error) {
    showMessage(error.message, true);
  } else {
    showMessage('Account created! Redirecting...');
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 800);
  }
});