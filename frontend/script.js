// ===== IMPORTANT: After deploying backend to Render, replace this URL =====
const API_URL = 'https://your-backend-name.onrender.com';

// ===== TYPEWRITER EFFECT =====
const roles = [
  'Full-Stack Developer',
  'UI/UX Enthusiast',
  'Problem Solver',
  'Open Source Contributor'
];
let roleIndex = 0, charIndex = 0, isDeleting = false;
const roleEl = document.getElementById('roleText');

function typeWriter() {
  const current = roles[roleIndex];
  roleEl.textContent = isDeleting
    ? current.slice(0, charIndex - 1)
    : current.slice(0, charIndex + 1);

  isDeleting ? charIndex-- : charIndex++;

  if (!isDeleting && charIndex === current.length) {
    setTimeout(() => { isDeleting = true; }, 1800);
  }
  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
  }
  setTimeout(typeWriter, isDeleting ? 60 : 110);
}
typeWriter();

// ===== DARK/LIGHT MODE =====
const themeToggle = document.getElementById('themeToggle');
const icon = themeToggle.querySelector('i');
const savedTheme = localStorage.getItem('theme') || 'dark';
document.body.setAttribute('data-theme', savedTheme);
icon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';

themeToggle.addEventListener('click', () => {
  const next = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.body.setAttribute('data-theme', next);
  icon.className = next === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  localStorage.setItem('theme', next);
});

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      entry.target.querySelectorAll('.skill-fill').forEach(fill => {
        fill.style.width = fill.dataset.width + '%';
      });
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.skill-card, .project-card').forEach(el => observer.observe(el));

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
  document.getElementById('navbar').style.padding =
    window.scrollY > 50 ? '0.6rem 2rem' : '1rem 2rem';
});

// ===== MOBILE HAMBURGER MENU =====
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href'))
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ===== CONTACT FORM =====
document.getElementById('contactForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('button[type="submit"]');
  const btnText = btn.querySelector('.btn-text');
  const status = document.getElementById('formStatus');

  btnText.textContent = 'Sending...';
  btn.disabled = true;
  status.style.display = 'none';

  const data = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    subject: form.subject.value.trim(),
    message: form.message.value.trim()
  };

  try {
    const res = await fetch(`${API_URL}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await res.json();

    if (res.ok) {
      status.textContent = '✅ Message sent! I will reply soon.';
      status.style.background = 'rgba(29,158,117,0.1)';
      status.style.color = '#1D9E75';
      form.reset();
    } else {
      throw new Error(result.message);
    }
  } catch {
    status.textContent = '❌ Failed to send. Please email me directly.';
    status.style.background = 'rgba(226,75,74,0.1)';
    status.style.color = '#E24B4A';
  } finally {
    status.style.display = 'block';
    btnText.textContent = 'Send Message';
    btn.disabled = false;
  }
});
