/* ── Travelgram — Interações JS ── */

(function () {
  const hamburger  = document.getElementById('hamburger');
  const drawer     = document.getElementById('mobileDrawer');
  const overlay    = document.getElementById('overlay');
  const navbar     = document.getElementById('navbar');
  const tabs       = document.querySelectorAll('.tab');

  /* ── Hamburger Menu ─────────────────────── */
  function openMenu() {
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    hamburger.classList.contains('open') ? closeMenu() : openMenu();
  });

  overlay.addEventListener('click', closeMenu);

  /* Fechar ao clicar num link do drawer */
  drawer.querySelectorAll('a').forEach(link =>
    link.addEventListener('click', closeMenu)
  );

  /* ── Navbar scroll shadow ───────────────── */
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 16);
  }, { passive: true });

  /* ── Feed Tabs ──────────────────────────── */
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });
})();
