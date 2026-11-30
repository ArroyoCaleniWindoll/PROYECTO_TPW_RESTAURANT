(() => {
  let rol = '';
  try {
    if (sessionStorage.getItem('demo-admin') === 'activo') rol = 'admin';
    else if (sessionStorage.getItem('demo-cliente') === 'activo') rol = 'cliente';
  } catch (_) { return; }
  if (!rol) return;
  document.querySelectorAll('.nav-login, .mobile-nav nav a[href="login-admin.html"]').forEach(el => el.remove());
  const wrap = document.querySelector('.nav-wrap');
  if (!wrap || wrap.querySelector('.nav-account')) return;
  const account = document.createElement('a');
  account.className = 'button nav-account';
  account.href = rol === 'admin' ? 'admin.html' : 'cliente.html';
  account.textContent = rol === 'admin' ? 'Administración' : 'Mi cuenta';
  wrap.append(account);
})();
