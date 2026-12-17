import { supabase } from './supabaseClient.js';

export async function requireAuth() {
  const { data: { session } } = await supabase.auth.getSession();

  if (!session) {
    window.location.href = 'login.html';
    return null;
  }

  return session.user;
}

export async function logout() {
  await supabase.auth.signOut();
  window.location.href = 'login.html';
}