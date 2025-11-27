// main.js - small scripts for UI behavior

// set current year in footer placeholders
document.querySelectorAll('[id^="year"]').forEach(el => el.textContent = new Date().getFullYear());

// Scroll to top button control (works on all pages)
const scrollBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
  if(!scrollBtn) return;
  if (window.scrollY > 300) scrollBtn.style.display = 'flex';
  else scrollBtn.style.display = 'none';
});
scrollBtn?.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

// Small accessibility improvement: close mobile nav after clicking a link
document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const navbarCollapse = document.querySelector('.navbar-collapse');
    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
      // use Bootstrap collapse method if available
      const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
      if (bsCollapse) bsCollapse.hide();
    }
  });
});
