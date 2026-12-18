import { supabase } from '../utils/supabaseClient.js';

const form = document.getElementById('auth-form');
const tabs = document.querySelectorAll('.auth-tab');
const nameField = document.getElementById('name-field');
const fullNameInput = document.getElementById('full-name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const togglePasswordBtn = document.getElementById('toggle-password');
const submitBtn = document.getElementById('submit-btn');
const messageEl = document.getElementById('auth-message');
const demoSection = document.getElementById('demo-section');
const demoBtn = document.getElementById('demo-btn');

let mode = 'login'; // 'login' | 'signup'

// skip login page if already signed in
const { data: { session } } = await supabase.auth.getSession();
if (session) {
  window.location.href = 'dashboard.html';
}

function showMessage(text, isError = false) {
  messageEl.textContent = text;
  messageEl.style.color = isError ? '#dc2626' : '#16a34a';
}

// disable button while waiting on supabase so user can't double click
function setLoading(isLoading, loadingText) {
  submitBtn.disabled = isLoading;
  if (isLoading) {
    submitBtn.textContent = loadingText;
  } else {
    submitBtn.textContent = mode === 'login' ? 'Log In' : 'Create Account';
  }
}

// switch between log in and sign up tabs
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    mode = tab.dataset.mode;
    tabs.forEach((t) => t.classList.toggle('active', t === tab));

    const isSignup = mode === 'signup';
    nameField.classList.toggle('hidden', !isSignup);
    if (demoSection) demoSection.classList.toggle('hidden', isSignup);
    fullNameInput.required = isSignup;
    passwordInput.autocomplete = isSignup ? 'new-password' : 'current-password';
    submitBtn.textContent = isSignup ? 'Create Account' : 'Log In';
    showMessage('');
  });
});

// show/hide password
togglePasswordBtn.addEventListener('click', () => {
  const isHidden = passwordInput.type === 'password';
  passwordInput.type = isHidden ? 'text' : 'password';
  togglePasswordBtn.textContent = isHidden ? 'Hide' : 'Show';
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  // 1. LOG IN
  if (mode === 'login') {
    setLoading(true, 'Logging in...');
    showMessage('');

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      showMessage(error.message, true);
      setLoading(false);
    } else {
      window.location.href = 'dashboard.html';
    }
    return;
  }

  // 2. SIGN UP
  const fullName = fullNameInput.value.trim();
  if (!fullName) {
    showMessage('Please enter your full name.', true);
    return;
  }

  setLoading(true, 'Creating account...');
  showMessage('');

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName } // used for sidebar greeting
    }
  });

  if (error) {
    showMessage(error.message, true);
    setLoading(false);
  } else if (data.session) {
    showMessage('Account created! Redirecting...');
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 600);
  } else {
    // happens when email confirmation is turned on in supabase
    showMessage('Account created! Please check your email to confirm before logging in.');
    setLoading(false);
  }
});

// demo account login
if (demoBtn) {
  demoBtn.addEventListener('click', async () => {
    demoBtn.disabled = true;
    demoBtn.textContent = 'Opening demo...';
    showMessage('');

    const { error } = await supabase.auth.signInWithPassword({
      email: 'demo@gmail.com',
      password: 'dhantrax'
    });

    if (error) {
      showMessage(error.message, true);
      demoBtn.disabled = false;
      demoBtn.textContent = 'Try Demo Account';
    } else {
      window.location.href = 'dashboard.html';
    }
  });
}