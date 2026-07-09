import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = url && key ? createClient(url, key) : null;

export function initContactForm() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (!form || !status) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!supabase) {
      status.textContent = 'Form not wired up yet — set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.';
      return;
    }

    const data = Object.fromEntries(new FormData(form));
    status.textContent = 'Sending…';

    const { error } = await supabase.from('queries').insert({
      name: data.name,
      email: data.email,
      message: data.message,
    });

    if (error) {
      console.error(error);
      status.textContent = 'Something broke. Try again?';
    } else {
      form.reset();
      status.textContent = 'Sent. Talk soon ✦';
    }
  });
}
