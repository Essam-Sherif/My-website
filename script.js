
// Small interactive behaviors: nav toggle and theme toggle, form client-side validation.
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
navToggle && navToggle.addEventListener('click', () => {
  if(nav.style.display === 'flex') nav.style.display = '';
  else nav.style.display = 'flex';
  nav.style.flexDirection = 'column';
});

const themeToggle = document.getElementById('themeToggle');
themeToggle && (() => {
  const prefer = localStorage.getItem('site-theme') || 'light';
  if(prefer === 'dark') document.documentElement.setAttribute('data-theme','dark');
  themeToggle.textContent = document.documentElement.getAttribute('data-theme') === 'dark' ? 'Light' : 'Dark';
  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if(isDark){ document.documentElement.removeAttribute('data-theme'); localStorage.setItem('site-theme','light'); themeToggle.textContent='Dark'; }
    else { document.documentElement.setAttribute('data-theme','dark'); localStorage.setItem('site-theme','dark'); themeToggle.textContent='Light'; }
  });
})();

// Basic client-side form feedback
const form = document.getElementById('contactForm');
form && form.addEventListener('submit', (e) => {
  // Allow form submit to external service; show tiny confirm for UX.
  alert('Thank you! Your message will be sent (via form submit service).');
});
