import { supabase } from './supabaseClient.js';

// Protect page: redirect to login if no active session, otherwise return the user
export async function requireAuth() {
  const { data: { session } } = await supabase.auth.getSession();

  if (!session) {
    window.location.href = 'login.html';
    return null;
  }

  // Attach click handler to the sidebar logout button once the user is verified
  setupLogoutButton();
  return session.user;
}

// Sign out from Supabase (clears local session token) and return to login page
export async function logout() {
  await supabase.auth.signOut();
  window.location.href = 'login.html';
}

// Wire up the logout button if it exists on the current page
function setupLogoutButton() {
  const logoutButton = document.querySelector('.js-logout-button');
  if (!logoutButton) return;

  logoutButton.addEventListener('click', () => {
    logout();
  });
}