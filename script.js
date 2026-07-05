/* ============================================================
   IRONFORGE — Premium Fitness Website
   script.js — Complete JavaScript
   ============================================================ */

'use strict';

/* ===== LOADING SCREEN ===== */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    // Trigger scroll check after loader hides
    handleScrollReveal();
    handleNavScroll();
  }, 2000);
});

/* ===== SMOOTH SCROLLING ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      // Close mobile menu
      closeMobileMenu();
    }
  });
});

/* ===== STICKY NAVBAR ===== */
const navbar = document.getElementById('navbar');
function handleNavScroll() {
  if (window.scrollY > 80) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', handleNavScroll, { passive: true });

/* ===== ACTIVE NAV HIGHLIGHTING ===== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
function updateActiveNav() {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}
window.addEventListener('scroll', updateActiveNav, { passive: true });

/* ===== MOBILE MENU ===== */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  hamburger.classList.remove('open');
}
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

/* ===== BACK TO TOP ===== */
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('show', window.scrollY > 400);
}, { passive: true });
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ===== SCROLL REVEAL ===== */
function handleScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => observer.observe(el));
}
handleScrollReveal();

/* ===== ANIMATED COUNTERS ===== */
function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target.toLocaleString();
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start).toLocaleString();
    }
  }, 16);
}

const statsSection = document.getElementById('stats');
let countersStarted = false;
const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !countersStarted) {
    countersStarted = true;
    document.querySelectorAll('.stat-item').forEach(item => {
      const counter = item.querySelector('.counter');
      const target = parseInt(item.dataset.target, 10);
      animateCounter(counter, target);
    });
    statsObserver.disconnect();
  }
}, { threshold: 0.4 });
if (statsSection) statsObserver.observe(statsSection);

/* ===== MEMBERSHIP BILLING TOGGLE ===== */
const billingToggle = document.getElementById('billingToggle');
const monthlyLabel = document.getElementById('monthlyLabel');
const yearlyLabel  = document.getElementById('yearlyLabel');
let isYearly = false;

function updatePrices() {
  document.querySelectorAll('.amount').forEach(el => {
    const val = isYearly ? el.dataset.yearly : el.dataset.monthly;
    el.textContent = val;
  });
  monthlyLabel.classList.toggle('active', !isYearly);
  yearlyLabel.classList.toggle('active', isYearly);
}

if (billingToggle) {
  billingToggle.addEventListener('click', () => {
    isYearly = !isYearly;
    billingToggle.classList.toggle('on', isYearly);
    updatePrices();
  });
}

/* ===== CLASS SCHEDULE DATA ===== */
const scheduleData = {
  mon: [
    { time: '06:00 AM', name: 'Morning HIIT Blast',   trainer: 'Devon James',   dur: '45 min', spots: 'open' },
    { time: '08:00 AM', name: 'Yoga Flow',            trainer: 'Sofia Chen',    dur: '60 min', spots: 'open' },
    { time: '10:00 AM', name: 'Strength Foundations', trainer: 'Marcus Reid',   dur: '60 min', spots: 'open' },
    { time: '12:00 PM', name: 'Lunchtime Cardio',     trainer: 'Devon James',   dur: '30 min', spots: 'full' },
    { time: '05:30 PM', name: 'CrossFit WOD',         trainer: 'Devon James',   dur: '60 min', spots: 'open' },
    { time: '07:00 PM', name: 'PowerBuilding',        trainer: 'Marcus Reid',   dur: '75 min', spots: 'open' },
  ],
  tue: [
    { time: '06:00 AM', name: 'Spin & Burn',          trainer: 'Aisha Omar',    dur: '45 min', spots: 'open' },
    { time: '09:00 AM', name: 'Pilates Core',         trainer: 'Sofia Chen',    dur: '55 min', spots: 'full' },
    { time: '11:00 AM', name: 'Olympic Lifting',      trainer: 'Marcus Reid',   dur: '90 min', spots: 'open' },
    { time: '01:00 PM', name: 'Nutrition Workshop',   trainer: 'Aisha Omar',    dur: '60 min', spots: 'open' },
    { time: '06:00 PM', name: 'Kickboxing',           trainer: 'Devon James',   dur: '60 min', spots: 'open' },
    { time: '07:30 PM', name: 'Yin Yoga',             trainer: 'Sofia Chen',    dur: '60 min', spots: 'open' },
  ],
  wed: [
    { time: '06:00 AM', name: 'Functional Training',  trainer: 'Marcus Reid',   dur: '60 min', spots: 'open' },
    { time: '08:00 AM', name: 'Yoga & Breathwork',    trainer: 'Sofia Chen',    dur: '60 min', spots: 'open' },
    { time: '12:00 PM', name: 'Express HIIT',         trainer: 'Devon James',   dur: '30 min', spots: 'full' },
    { time: '05:00 PM', name: 'Body Composition',     trainer: 'Aisha Omar',    dur: '75 min', spots: 'open' },
    { time: '06:30 PM', name: 'CrossFit WOD',         trainer: 'Devon James',   dur: '60 min', spots: 'open' },
    { time: '08:00 PM', name: 'Meditation',           trainer: 'Sofia Chen',    dur: '30 min', spots: 'open' },
  ],
  thu: [
    { time: '07:00 AM', name: 'Strength & Power',     trainer: 'Marcus Reid',   dur: '75 min', spots: 'open' },
    { time: '09:00 AM', name: 'Barre Fusion',         trainer: 'Sofia Chen',    dur: '55 min', spots: 'open' },
    { time: '11:00 AM', name: 'HIIT & Abs',           trainer: 'Devon James',   dur: '45 min', spots: 'full' },
    { time: '05:30 PM', name: 'Powerlifting',         trainer: 'Marcus Reid',   dur: '90 min', spots: 'open' },
    { time: '07:00 PM', name: 'Cardio Dance',         trainer: 'Aisha Omar',    dur: '60 min', spots: 'open' },
  ],
  fri: [
    { time: '06:00 AM', name: 'Friday Fury HIIT',     trainer: 'Devon James',   dur: '45 min', spots: 'open' },
    { time: '08:00 AM', name: 'Restorative Yoga',     trainer: 'Sofia Chen',    dur: '60 min', spots: 'open' },
    { time: '10:00 AM', name: 'Muscle Build',         trainer: 'Marcus Reid',   dur: '75 min', spots: 'open' },
    { time: '12:30 PM', name: 'Nutrition Check-In',   trainer: 'Aisha Omar',    dur: '45 min', spots: 'open' },
    { time: '05:30 PM', name: 'CrossFit Friday',      trainer: 'Devon James',   dur: '60 min', spots: 'full' },
    { time: '07:00 PM', name: 'Kettlebell',           trainer: 'Marcus Reid',   dur: '60 min', spots: 'open' },
  ],
  sat: [
    { time: '08:00 AM', name: 'Weekend Warriors',     trainer: 'Devon James',   dur: '75 min', spots: 'open' },
    { time: '10:00 AM', name: 'Power Yoga',           trainer: 'Sofia Chen',    dur: '60 min', spots: 'open' },
    { time: '12:00 PM', name: 'Open Gym + Coaching',  trainer: 'Marcus Reid',   dur: '120 min', spots: 'open' },
    { time: '02:00 PM', name: 'Family Fitness',       trainer: 'Aisha Omar',    dur: '45 min', spots: 'full' },
    { time: '04:00 PM', name: 'Boxing Fundamentals',  trainer: 'Devon James',   dur: '60 min', spots: 'open' },
  ],
  sun: [
    { time: '09:00 AM', name: 'Sunday Stretch',       trainer: 'Sofia Chen',    dur: '60 min', spots: 'open' },
    { time: '11:00 AM', name: 'Light Cardio',         trainer: 'Devon James',   dur: '45 min', spots: 'open' },
    { time: '01:00 PM', name: 'Recovery & Mobility',  trainer: 'Sofia Chen',    dur: '60 min', spots: 'open' },
    { time: '03:00 PM', name: 'Goal Setting Session', trainer: 'Aisha Omar',    dur: '60 min', spots: 'full' },
  ],
};

function renderSchedule(day) {
  const body = document.getElementById('schedBody');
  if (!body) return;
  const rows = scheduleData[day] || [];
  body.innerHTML = rows.map(r => `
    <div class="sched-row">
      <span class="sched-time">${r.time}</span>
      <span class="sched-name">${r.name}</span>
      <span class="sched-trainer">${r.trainer}</span>
      <span class="sched-dur">${r.dur}</span>
      <span class="sched-spots ${r.spots === 'open' ? 'spots-open' : 'spots-full'}">
        ${r.spots === 'open' ? 'Available' : 'Full'}
      </span>
    </div>
  `).join('');
}

const schedTabs = document.querySelectorAll('.sched-tab');
schedTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    schedTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderSchedule(tab.dataset.day);
  });
});

// Initialize with Monday
const todayDay = ['sun','mon','tue','wed','thu','fri','sat'][new Date().getDay()];
const targetTab = document.querySelector(`.sched-tab[data-day="${todayDay}"]`) || schedTabs[0];
if (targetTab) {
  schedTabs.forEach(t => t.classList.remove('active'));
  targetTab.classList.add('active');
  renderSchedule(targetTab.dataset.day);
}

/* ===== BMI CALCULATOR ===== */
const calcBtn    = document.getElementById('calcBmi');
const bmiNumEl   = document.getElementById('bmiNum');
const bmiLabelEl = document.getElementById('bmiLabel');
const bmiTipEl   = document.getElementById('bmiTip');
const arcFill    = document.getElementById('arcFill');

// Total arc length ≈ 283 (half-circle SVG path)
const ARC_LEN = 283;

function getBmiInfo(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', tip: "You're below a healthy weight range. Let's build a strength and nutrition plan to get you there.", color: '#3b82f6' };
  if (bmi < 25)   return { label: 'Normal Weight', tip: "Great job — you're in a healthy range! Let's maintain and optimize your performance.", color: '#22c55e' };
  if (bmi < 30)   return { label: 'Overweight', tip: "Let's work on a targeted fat-loss program. Small consistent steps lead to big results.", color: '#ff6b35' };
  return { label: 'Obese', tip: "Our expert coaches are here to help. Start with your free consultation — every journey begins with a single step.", color: '#e8291c' };
}

function calcBMI() {
  const h = parseFloat(document.getElementById('bmiHeight').value);
  const w = parseFloat(document.getElementById('bmiWeight').value);
  if (!h || !w || h < 100 || h > 250 || w < 30 || w > 300) {
    bmiNumEl.textContent  = '--';
    bmiLabelEl.textContent = 'Invalid input';
    bmiTipEl.textContent  = 'Please enter valid height (100–250 cm) and weight (30–300 kg).';
    arcFill.style.strokeDasharray = `0 ${ARC_LEN}`;
    return;
  }
  const bmi = w / ((h / 100) ** 2);
  const rounded = Math.round(bmi * 10) / 10;
  const info = getBmiInfo(bmi);

  // Map BMI 16–40 to arc fill 0–283
  const clampedBmi = Math.min(Math.max(bmi, 16), 40);
  const fraction = (clampedBmi - 16) / (40 - 16);
  const dashLen  = fraction * ARC_LEN;

  arcFill.style.strokeDasharray = `${dashLen} ${ARC_LEN}`;
  arcFill.style.stroke = info.color;
  bmiNumEl.textContent  = rounded;
  bmiLabelEl.textContent = info.label;
  bmiLabelEl.style.color = info.color;
  bmiTipEl.textContent   = info.tip;
}

if (calcBtn) calcBtn.addEventListener('click', calcBMI);
document.getElementById('bmiHeight')?.addEventListener('keydown', e => e.key === 'Enter' && calcBMI());
document.getElementById('bmiWeight')?.addEventListener('keydown', e => e.key === 'Enter' && calcBMI());

// SVG gradient for arc
const svgEl = document.querySelector('.bmi-arc');
if (svgEl) {
  const defs = document.createElementNS('http://www.w3.org/2000/svg','defs');
  defs.innerHTML = `
    <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%"   stop-color="#e8291c"/>
      <stop offset="100%" stop-color="#ff6b35"/>
    </linearGradient>`;
  svgEl.prepend(defs);
}

/* ===== TESTIMONIALS SLIDER ===== */
const sliderTrack = document.getElementById('sliderTrack');
const sliderDots  = document.getElementById('sliderDots');
const sliderPrev  = document.getElementById('sliderPrev');
const sliderNext  = document.getElementById('sliderNext');

let currentSlide = 0;
let autoSlideInterval;

function initSlider() {
  if (!sliderTrack) return;
  const slides = sliderTrack.querySelectorAll('.testimonial-slide');
  const count  = slides.length;

  // Build dots
  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = `sdot${i === 0 ? ' active' : ''}`;
    dot.addEventListener('click', () => goToSlide(i));
    sliderDots.appendChild(dot);
  });

  function goToSlide(n) {
    currentSlide = (n + count) % count;
    sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    document.querySelectorAll('.sdot').forEach((d, i) => d.classList.toggle('active', i === currentSlide));
  }

  sliderPrev.addEventListener('click', () => { goToSlide(currentSlide - 1); resetAutoSlide(); });
  sliderNext.addEventListener('click', () => { goToSlide(currentSlide + 1); resetAutoSlide(); });

  function startAutoSlide() {
    autoSlideInterval = setInterval(() => goToSlide(currentSlide + 1), 5000);
  }
  function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
  }

  // Touch/swipe support
  let touchStartX = 0;
  sliderTrack.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
  sliderTrack.addEventListener('touchend',   e => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) { goToSlide(currentSlide + (diff > 0 ? 1 : -1)); resetAutoSlide(); }
  });

  startAutoSlide();
}
initSlider();

/* ===== FAQ ACCORDION ===== */
document.querySelectorAll('.faq-item').forEach(item => {
  const btn = item.querySelector('.faq-q');
  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    // Close all
    document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
    // Toggle current
    if (!isOpen) item.classList.add('open');
  });
});

/* ===== GALLERY LIGHTBOX ===== */
const lightbox = document.getElementById('lightbox');
const lbImg    = document.getElementById('lbImg');
const lbClose  = document.getElementById('lbClose');

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    lbImg.src = item.dataset.src || item.querySelector('img').src;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}
lbClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

/* ===== CONTACT FORM ===== */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
contactForm?.addEventListener('submit', e => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type="submit"]');
  btn.textContent = 'Sending…';
  btn.disabled = true;
  setTimeout(() => {
    formSuccess.classList.add('show');
    contactForm.reset();
    btn.textContent = 'Send Message';
    btn.disabled = false;
  }, 1500);
});

/* ===== NEWSLETTER FORM ===== */
const newsletterForm = document.getElementById('newsletterForm');
const nlSuccess      = document.getElementById('nlSuccess');
newsletterForm?.addEventListener('submit', e => {
  e.preventDefault();
  nlSuccess.classList.add('show');
  newsletterForm.reset();
  setTimeout(() => nlSuccess.classList.remove('show'), 4000);
});

/* ===== PARALLAX EFFECT ===== */
function handleParallax() {
  const hero = document.getElementById('hero');
  if (!hero) return;
  const scrollY = window.scrollY;
  const floats = document.querySelectorAll('.float-el');
  floats.forEach((el, i) => {
    const speed = 0.08 + i * 0.04;
    el.style.transform = `translateY(${scrollY * speed}px)`;
  });
}
window.addEventListener('scroll', handleParallax, { passive: true });

/* ===== HERO TEXT STAGGER — already done via CSS animations ===== */
// The hero animations are handled purely by CSS for performance.

/* ===== CURSOR GLOW EFFECT (subtle, desktop only) ===== */
if (window.matchMedia('(pointer: fine)').matches) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed; pointer-events: none; z-index: 9999;
    width: 300px; height: 300px; border-radius: 50%;
    background: radial-gradient(circle, rgba(232,41,28,0.06) 0%, transparent 70%);
    transform: translate(-50%,-50%);
    transition: left 0.15s ease, top 0.15s ease;
    will-change: transform;
  `;
  document.body.appendChild(glow);
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  }, { passive: true });
}

/* ===== NAVBAR HIDE ON MOBILE SCROLL UP ===== */
let lastScrollY = 0;
window.addEventListener('scroll', () => {
  const current = window.scrollY;
  if (current > 300 && current < lastScrollY && window.innerWidth < 768) {
    // scrolling up — show nav
    navbar.style.transform = 'translateY(0)';
  } else if (current > lastScrollY && current > 200 && window.innerWidth < 768) {
    // scrolling down — hide nav
    navbar.style.transform = 'translateY(-100%)';
  } else if (current < 100) {
    navbar.style.transform = 'translateY(0)';
  }
  lastScrollY = current;
}, { passive: true });

/* ===== SERVICE CARD MAGNETIC EFFECT ===== */
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 10;
    card.style.transform = `translateY(-6px) rotateX(${-y}deg) rotateY(${x}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'all 0.35s cubic-bezier(0.4,0,0.2,1)';
  });
});

/* ===== PLAN CARD TILT ===== */
document.querySelectorAll('.plan-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 8;
    card.style.transform = `translateY(-8px) rotateX(${-y}deg) rotateY(${x}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'all 0.35s cubic-bezier(0.4,0,0.2,1)';
  });
});

/* ===== INPUT LABEL ANIMATION ===== */
document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
  input.addEventListener('focus', () => {
    input.parentElement.querySelector('label')?.style.setProperty('color', 'var(--clr-red)');
  });
  input.addEventListener('blur', () => {
    input.parentElement.querySelector('label')?.style.setProperty('color', '');
  });
});

console.log('%cIRONFORGE ⚡ by premium design', 'color:#e8291c; font-family: "Bebas Neue", sans-serif; font-size: 20px; font-weight: bold;');
