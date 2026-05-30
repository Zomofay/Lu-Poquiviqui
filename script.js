/* ============================================
   LUU POQUIVIQUI LASH DESIGN — script.js
   ============================================ */

/* ---- NAV SCROLL BEHAVIOR ---- */
const nav = document.getElementById('nav');
const hamburger = document.getElementById('hamburger');
const navMobile = document.getElementById('navMobile');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMobile.classList.toggle('open');
});

function closeMobile() {
  hamburger.classList.remove('open');
  navMobile.classList.remove('open');
}

/* ---- SMOOTH SCROLL FOR NAV LINKS ---- */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ---- SCROLL REVEAL ANIMATIONS ---- */
const revealElements = document.querySelectorAll('.reveal-up, .reveal-fade');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

/* ---- HERO REVEAL ON LOAD ---- */
window.addEventListener('load', () => {
  const heroEls = document.querySelectorAll('.hero .reveal-fade, .hero .reveal-up');
  heroEls.forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 200 + i * 140);
  });
});

/* ---- TESTIMONIALS SLIDER ---- */
(function () {
  const track    = document.getElementById('sliderTrack');
  const dotsWrap = document.getElementById('sliderDots');
  const prevBtn  = document.getElementById('prevBtn');
  const nextBtn  = document.getElementById('nextBtn');

  if (!track) return;

  const slides = Array.from(track.querySelectorAll('.slide'));
  const total  = slides.length;
  let current  = 0;
  let timer;
  const INTERVAL = 4800;

  /* -- dots -- */
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Slide ' + (i + 1));
    dot.addEventListener('click', () => go(i));
    dotsWrap.appendChild(dot);
  });

  function updateDots() {
    dotsWrap.querySelectorAll('.dot').forEach((d, i) =>
      d.classList.toggle('active', i === current)
    );
  }

  function go(index) {
    current = (index + total) % total;
    track.style.transform = 'translateX(-' + (current * 100) + '%)';
    updateDots();
    clearInterval(timer);
    timer = setInterval(() => go(current + 1), INTERVAL);
  }

  prevBtn && prevBtn.addEventListener('click', () => go(current - 1));
  nextBtn && nextBtn.addEventListener('click', () => go(current + 1));

  /* -- swipe touch -- */
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend',   e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) go(diff > 0 ? current + 1 : current - 1);
  }, { passive: true });

  /* -- auto -- */
  timer = setInterval(() => go(current + 1), INTERVAL);
})();

/* ---- WHATSAPP FLOATING BUTTON ---- */
const whatsappFloat = document.getElementById('whatsappFloat');
let floatShown = false;

window.addEventListener('scroll', () => {
  if (window.scrollY > 300 && !floatShown) {
    whatsappFloat.classList.add('visible');
    floatShown = true;
  } else if (window.scrollY <= 300 && floatShown) {
    whatsappFloat.classList.remove('visible');
    floatShown = false;
  }
});

/* ---- FOOTER COPYRIGHT ---- */
const copyrightEl = document.getElementById('copyright');
if (copyrightEl) {
  const year = new Date().getFullYear();
  copyrightEl.textContent = `© ${year} Luu Poquiviqui Lash Design · Todos os direitos reservados`;
}

/* ---- HOVER PULSE ON CTA BUTTONS ---- */
document.querySelectorAll('.btn-primary, .btn-cta').forEach(btn => {
  btn.addEventListener('mouseenter', function() {
    this.style.transition = 'transform .18s ease, box-shadow .18s ease, background .3s ease';
  });
  btn.addEventListener('mouseleave', function() {
    this.style.transition = 'var(--transition)';
  });
});

/* ---- ACTIVE NAV LINK ON SCROLL ---- */
const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-links a, .nav-mobile a');

function updateActiveNavLink() {
  let current = '';
  sections.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top < 120) current = section.getAttribute('id');
  });
  navLinksAll.forEach(link => {
    link.classList.remove('active-nav');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active-nav');
    }
  });
}

window.addEventListener('scroll', updateActiveNavLink, { passive: true });