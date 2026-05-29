import SITE_DATA from '../data/site-data.js';

/* ── Navbar scroll behavior ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ── Mobile menu ── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const menuClose = document.getElementById('menu-close');

hamburger.addEventListener('click', () => mobileMenu.classList.add('open'));
menuClose.addEventListener('click', () => mobileMenu.classList.remove('open'));
mobileMenu.querySelectorAll('.menu-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

/* ── Render: Services ── */
function renderServices() {
  const grid = document.getElementById('services-grid');
  if (!grid) return;
  grid.innerHTML = SITE_DATA.services.map(s => `
    <div class="service-card fade-in">
      <div class="service-icon"><i data-lucide="${s.icon}" class="lucide-icon"></i></div>
      <h3 class="service-name">${s.name}</h3>
      <p class="service-desc">${s.desc}</p>
      <span class="service-price">${s.price}</span>
    </div>
  `).join('');
}

/* ── Render: Gallery ── */
function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;
  grid.innerHTML = SITE_DATA.gallery.map((item, i) => `
    <div class="gallery-item fade-in ${i === 0 ? 'gallery-item--wide' : ''}"
      style="background-image: url('${item.src}')">
      <div class="gallery-item-label">${item.label}</div>
    </div>
  `).join('');
}

/* ── Render: Beauty Tips ── */
function renderTips() {
  const grid = document.getElementById('tips-grid');
  if (!grid) return;
  grid.innerHTML = SITE_DATA.beautyTips.map(tip => `
    <div class="tip-card fade-in">
      <div class="tip-icon-wrap"><i data-lucide="${tip.icon}" class="lucide-icon"></i></div>
      <div>
        <div class="tip-category">${tip.category}</div>
        <h3 class="tip-title">${tip.title}</h3>
        <p class="tip-text">${tip.tip}</p>
      </div>
    </div>
  `).join('');
}

/* ── Render: Testimonials ── */
function getInitials(name) {
  return name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();
}

function renderTestimonials() {
  const grid = document.getElementById('testimonials-grid');
  if (!grid) return;
  grid.innerHTML = SITE_DATA.testimonials.map(t => `
    <div class="testimonial-card fade-in">
      <div class="testimonial-stars">
        ${'<i data-lucide="star" class="lucide-icon star-icon"></i>'.repeat(t.stars)}
      </div>
      <p class="testimonial-text">"${t.text}"</p>
      <div class="testimonial-author">
        <div class="testimonial-avatar">${getInitials(t.name)}</div>
        <span class="testimonial-name">${t.name}</span>
      </div>
    </div>
  `).join('');
}

/* ── Intersection Observer (fade-in) ── */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

/* ── Init ── */
function init() {
  renderServices();
  renderGallery();
  renderTips();
  renderTestimonials();
  requestAnimationFrame(() => {
    if (window.lucide) window.lucide.createIcons();
    initScrollAnimations();
    document.querySelectorAll('.hero .fade-in').forEach(el => {
      el.classList.add('visible');
    });
  });
}

document.addEventListener('DOMContentLoaded', init);

/* ── Gallery tabs ── */
function initGalleryTabs() {
  document.querySelectorAll('.gallery-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.gallery-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.gallery-panel').forEach(p => p.classList.add('hidden'));
      tab.classList.add('active');
      document.getElementById(`tab-${tab.dataset.tab}`).classList.remove('hidden');
    });
  });
}

/* ── Reel video play/pause toggle ── */
function initReelPlayers() {
  document.querySelectorAll('.reel-card').forEach(card => {
    const video = card.querySelector('.reel-video');
    const btn = card.querySelector('.reel-play');

    card.addEventListener('click', () => {
      const isPlaying = !video.paused;
      // Pause all other videos
      document.querySelectorAll('.reel-video').forEach(v => {
        v.pause();
        v.closest('.reel-card').classList.remove('playing');
      });
      if (!isPlaying) {
        video.muted = false;
        video.play();
        card.classList.add('playing');
      }
    });

    video.addEventListener('pause', () => card.classList.remove('playing'));
    video.addEventListener('ended', () => card.classList.remove('playing'));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initGalleryTabs();
  initReelPlayers();
});
