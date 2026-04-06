// ── Mobile Menu Toggle ──
function toggleMenu() {
  const menu = document.getElementById('mobile-menu');
  menu.classList.toggle('open');
}

// ── Scroll Fade-In Animation ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ── Contact Form Submit ──
function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const msg = document.getElementById('success-msg');
  form.classList.add('hidden');
  msg.classList.remove('hidden');
}