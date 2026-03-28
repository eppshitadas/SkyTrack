// Tab switching
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab + 'Form').classList.add('active');
  });
});

// Password visibility toggle
function togglePw(id, btn) {
  const input = document.getElementById(id);
  input.type = input.type === 'password' ? 'text' : 'password';
  btn.style.color = input.type === 'text' ? 'var(--accent)' : 'var(--text-muted)';
}

// Password strength
const regPw = document.getElementById('regPw');
if (regPw) {
  regPw.addEventListener('input', () => {
    const v = regPw.value;
    let score = 0;
    if (v.length >= 8) score++;
    if (/[A-Z]/.test(v)) score++;
    if (/[0-9]/.test(v)) score++;
    if (/[^A-Za-z0-9]/.test(v)) score++;
    const bar = document.getElementById('pwStrength');
    const colors = ['#e84a4a', '#e8884a', '#e8c84a', '#4ae88a'];
    const widths = ['25%', '50%', '75%', '100%'];
    bar.style.background = 'rgba(255,255,255,0.07)';
    const after = bar.querySelector('::after');
    bar.style.setProperty('--w', widths[score-1] || '0%');
    bar.style.setProperty('--c', colors[score-1] || 'transparent');
    bar.innerHTML = `<div style="width:${widths[score-1]||'0%'};height:100%;background:${colors[score-1]||'transparent'};border-radius:2px;transition:all 0.3s"></div>`;
  });
}

// Login
function doLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const pw = document.getElementById('loginPassword').value;
  if (!email || !pw) { showToast('Please fill all fields', 'error'); return; }
  
  const btn = e.target.closest('button');
  btn.innerHTML = '<span>Authenticating...</span>';
  btn.disabled = true;
  
  // Simulate auth (in production, POST to /api/auth/login)
  setTimeout(() => {
    localStorage.setItem('skytrack_user', JSON.stringify({ email, name: 'Alex Chen', role: 'passenger' }));
    showToast('Welcome back! Redirecting...', 'success');
    setTimeout(() => { window.location.href = 'dashboard.html'; }, 1000);
  }, 1500);
}

// Register
function doRegister(e) {
  e.preventDefault();
  showToast('Account created! Redirecting...', 'success');
  setTimeout(() => { window.location.href = 'dashboard.html'; }, 1200);
}

// Toast notification
function showToast(msg, type = 'info') {
  const t = document.createElement('div');
  t.style.cssText = `
    position:fixed;bottom:30px;right:30px;z-index:9999;
    padding:14px 22px;border-radius:12px;font-family:'DM Sans',sans-serif;font-size:13px;
    background:${type==='success'?'rgba(74,232,138,0.15)':type==='error'?'rgba(232,74,74,0.15)':'rgba(74,158,255,0.15)'};
    border:1px solid ${type==='success'?'rgba(74,232,138,0.3)':type==='error'?'rgba(232,74,74,0.3)':'rgba(74,158,255,0.3)'};
    color:#f0f2ff;backdrop-filter:blur(20px);
    animation:slideInToast 0.4s cubic-bezier(0.16,1,0.3,1) both;
  `;
  t.textContent = msg;
  const style = document.createElement('style');
  style.textContent = '@keyframes slideInToast{from{opacity:0;transform:translateX(20px)}to{opacity:1;transform:translateX(0)}}';
  document.head.appendChild(style);
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3500);
}
