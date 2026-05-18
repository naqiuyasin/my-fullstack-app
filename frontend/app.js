const API = 'http://localhost:4000/api';
const el = sel => document.querySelector(sel);
const toast = (msg, ok=true) => {
  const t = el('#toast');
  t.textContent = msg;
  t.style.background = ok ? '#16a34a' : '#dc2626';
  t.classList.remove('hidden');
  setTimeout(()=>t.classList.add('hidden'), 3000);
};

const show = (sel)=>{ el(sel).classList.remove('hidden'); }
const hide = (sel)=>{ el(sel).classList.add('hidden'); }

el('#tab-register').addEventListener('click', ()=>{
  el('#tab-register').classList.add('active');
  el('#tab-login').classList.remove('active');
  show('#register-form'); hide('#login-form');
});
el('#tab-login').addEventListener('click', ()=>{
  el('#tab-login').classList.add('active');
  el('#tab-register').classList.remove('active');
  show('#login-form'); hide('#register-form');
});

// toggle password
document.querySelectorAll('.toggle-pw').forEach(btn=>{
  btn.addEventListener('click', e=>{
    const input = e.target.previousElementSibling || e.target.parentElement.querySelector('input[type="password"], input[type="text"]');
    if (!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
    e.target.textContent = input.type === 'password' ? 'Show' : 'Hide';
  });
});

// Register
el('#register-form').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const btn = el('#register-btn');
  btn.textContent = 'Creating...';
  btn.disabled = true;
  const form = Object.fromEntries(new FormData(e.target).entries());
  try {
    const res = await fetch(`${API}/register`, {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (!res.ok) throw data;
    toast(data.message, true);
    e.target.reset();
    setTimeout(()=>{ el('#tab-login').click(); }, 800);
  } catch (err) {
    toast(err.error || 'Registration failed', false);
  } finally { btn.textContent='Register'; btn.disabled=false; }
});

// Login
el('#login-form').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const btn = el('#login-btn');
  btn.textContent = 'Signing in...';
  btn.disabled = true;
  const form = Object.fromEntries(new FormData(e.target).entries());
  form.remember = form.remember ? true : false;
  try {
    const res = await fetch(`${API}/login`, {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (!res.ok) throw data;
    localStorage.setItem('token', data.token);
    toast(data.message, true);
    showDashboard();
  } catch (err) {
    toast(err.error || 'Login failed', false);
  } finally { btn.textContent='Login'; btn.disabled=false; }
});

async function showDashboard(){
  const token = localStorage.getItem('token');
  if (!token) return;
  try {
    const res = await fetch(`${API}/profile`, { headers: { Authorization: 'Bearer '+token }});
    if (!res.ok) throw await res.json();
    const { user } = await res.json();
    el('#profile').innerHTML = `
      <p><strong>${user.full_name}</strong></p>
      <p>Email: ${user.email}</p>
      <p>Phone: ${user.phone || '-'}</p>
      <p>Registered: ${new Date(user.created_at).toLocaleString()}</p>
    `;
    hide('#auth-card'); show('#dashboard');
  } catch (err) {
    localStorage.removeItem('token');
    toast((err.error || 'Session expired') , false);
    hide('#dashboard'); show('#auth-card');
  }
}

el('#logout-btn').addEventListener('click', ()=>{
  localStorage.removeItem('token');
  hide('#dashboard'); show('#auth-card');
  toast('Logged out', true);
});

// try to show dashboard on load
document.addEventListener('DOMContentLoaded', showDashboard);