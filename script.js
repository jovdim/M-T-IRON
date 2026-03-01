/* ===== ICON LIBRARY ===== */
const ICONS = {
  zap: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  droplet: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
  'hard-hat': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z"/><path d="M10 15V6a2 2 0 0 1 4 0v9"/><path d="M4 15v-3a6 6 0 0 1 6-6"/><path d="M14 6a6 6 0 0 1 6 6v3"/></svg>',
  paintbrush: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18.37 2.63 14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3Z"/><path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"/><path d="M14.5 17.5 4.5 15"/></svg>',
  plug: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22v-5"/><path d="M9 8V1h6v7"/><path d="M8 8h8a4 4 0 0 1 0 8H8a4 4 0 0 1 0-8z"/></svg>',
  flame: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
  tool: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
  'check-circle': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
  'bar-chart': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>',
  shield: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>',
  clock: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  facebook: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
  instagram: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>'
};

function getIcon(n) { return ICONS[n] || ICONS['tool']; }
const starSVG = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#d97706" stroke="#d97706" stroke-width="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
const chevSVG = '<svg class="chev" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>';
const pinSVG = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>';

/* ===== CONTENT LOADER ===== */
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page || 'home';
  fetch('content.json')
    .then(r => r.json())
    .then(data => {
      data.sections
        .filter(s => !s.page || s.page === page)
        .sort((a, b) => a.order - b.order)
        .forEach(s => renderSection(s));
      // Global sections (nav, footer)
      data.sections.filter(s => !s.page).forEach(s => renderSection(s));
      initNav();
      initAnimations();
      initCounters();
      initSvcAccordion();
      initTestSlider();
    })
    .catch(e => console.error('Content load error:', e));
});

function renderSection(s) {
  const el = document.getElementById(s.id);
  if (!el) return;
  const map = {
    navigation: rNav, hero: rHero, about: rAbout, stats: rStats,
    services_grid: rServices, testimonials: rTestimonials, cta_banner: rCTA,
    features: rFeatures, gallery: rGallery, contact: rContact, faq: rFAQ,
    service_area: rServiceArea, footer: rFooter
  };
  (map[s.type] || rDefault)(el, s);
}

/* ===== RENDERERS ===== */

function rNav(el, s) {
  setText(el, 'logo_text', s.fields.logo_text);
  const ul = el.querySelector('[data-field="links"]');
  if (ul && s.fields.links) ul.innerHTML = s.fields.links.map(l =>
    `<li data-section="${s.id}" data-field="links" data-item="${l.id}"><a href="${l.url}">${l.label}</a></li>`
  ).join('');
}

function rHero(el, s) {
  const f = s.fields;
  setText(el, 'headline', f.headline);
  setText(el, 'subheadline', f.subheadline);
  const img = el.querySelector('[data-field="background_image"]');
  if (img && f.background_image) img.src = f.background_image;
  const cta = el.querySelector('[data-field="cta_text"]');
  if (cta && f.cta_text) { cta.textContent = f.cta_text; if (f.cta_url) cta.href = f.cta_url; }
  const cta2 = el.querySelector('[data-field="cta_secondary_text"]');
  if (cta2 && f.cta_secondary_text) { cta2.textContent = f.cta_secondary_text; if (f.cta_secondary_url) cta2.href = f.cta_secondary_url; }
}

function rAbout(el, s) {
  const f = s.fields;
  setText(el, 'headline', f.headline);
  setText(el, 'text', f.text);
  setText(el, 'text_secondary', f.text_secondary);
  const img = el.querySelector('[data-field="image"]');
  if (img && f.image) img.src = f.image;
  const imgSec = el.querySelector('[data-field="image_secondary"]');
  if (imgSec && f.image_secondary) imgSec.src = f.image_secondary;
}

function rStats(el, s) {
  const grid = el.querySelector('[data-field="items"]');
  if (grid && s.fields.items) {
    grid.innerHTML = s.fields.items.map(item =>
      `<div class="stat-inline" data-section="${s.id}" data-field="items" data-item="${item.id}">
        <span class="si-val" data-count="${item.value}" data-suffix="${item.suffix || ''}">${item.value}${item.suffix || ''}</span>
        <span class="si-lbl">${item.label}</span>
      </div>`
    ).join('');
  }
}

function rServices(el, s) {
  const f = s.fields;
  setText(el, 'headline', f.headline);
  setText(el, 'subheadline', f.subheadline);
  const grid = el.querySelector('[data-field="items"]');
  if (!grid || !f.items) return;

  // Check if we're on services page (zigzag) or home (accordion)
  if (grid.classList.contains('zigzag-list')) {
    grid.innerHTML = f.items.map(item =>
      `<div class="zz-row" data-section="${s.id}" data-field="items" data-item="${item.id}">
        <div class="zz-img"><img src="${item.image}" alt="${item.title}" loading="lazy"></div>
        <div class="zz-text">
          <div class="zz-icon">${getIcon(item.icon)}</div>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </div>
      </div>`
    ).join('');
  } else {
    grid.innerHTML = f.items.map(item =>
      `<div class="svc-acc-item" data-section="${s.id}" data-field="items" data-item="${item.id}">
        <div class="svc-acc-head">
          <div class="svc-acc-icon">${getIcon(item.icon)}</div>
          <h3>${item.title}</h3>
          ${chevSVG}
        </div>
        <div class="svc-acc-body">
          <div class="svc-acc-inner">
            <p>${item.description}</p>
            <img src="${item.image}" alt="${item.title}" loading="lazy">
          </div>
        </div>
      </div>`
    ).join('');
  }
}

function rFeatures(el, s) {
  const f = s.fields;
  setText(el, 'headline', f.headline);
  setText(el, 'subheadline', f.subheadline);
  const img = el.querySelector('.feat-warm-img img[data-field="image"]');
  if (img && f.image) img.src = f.image;
  const list = el.querySelector('[data-field="items"]');
  if (list && f.items) {
    list.innerHTML = f.items.map(item =>
      `<div class="fw-item" data-section="${s.id}" data-field="items" data-item="${item.id}">
        <div class="fw-icon">${getIcon(item.icon)}</div>
        <div class="fw-text"><h3>${item.title}</h3><p>${item.description}</p></div>
      </div>`
    ).join('');
  }
}

function rTestimonials(el, s) {
  const f = s.fields;
  setText(el, 'headline', f.headline);
  const slider = el.querySelector('[data-field="items"]');
  if (slider && f.items) {
    slider.innerHTML = f.items.map((item, i) => {
      const stars = Array(item.rating || 5).fill(starSVG).join('');
      const initials = item.name.split(' ').map(n => n[0]).join('');
      return `<div class="test-slide ${i === 0 ? 'active' : ''}" data-section="${s.id}" data-field="items" data-item="${item.id}">
        <div class="ts-stars">${stars}</div>
        <blockquote>"${item.text}"</blockquote>
        <div class="ts-author">
          <div class="ts-avatar">${initials}</div>
          <div class="ts-info"><h4>${item.name}</h4><p>${item.role}</p></div>
        </div>
      </div>`;
    }).join('');

    // Add dots
    const dots = f.items.map((_, i) =>
      `<button class="test-dot ${i === 0 ? 'active' : ''}" data-idx="${i}"></button>`
    ).join('');
    slider.insertAdjacentHTML('afterend', `<div class="test-dots">${dots}</div>`);
  }
}

function rGallery(el, s) {
  const f = s.fields;
  const grid = el.querySelector('[data-field="items"]');
  if (grid && f.items) {
    grid.innerHTML = f.items.map(item =>
      `<div class="mas-item" data-section="${s.id}" data-field="items" data-item="${item.id}">
        <img src="${item.image}" alt="${item.caption}" loading="lazy">
        <div class="mas-cap"><span>${item.caption}</span></div>
      </div>`
    ).join('');
  }
}

function rCTA(el, s) {
  const f = s.fields;
  setText(el, 'headline', f.headline);
  setText(el, 'text', f.text);
  if (f.background_image) {
    const imgHalf = el.querySelector('.cta-img-half');
    if (imgHalf) imgHalf.style.backgroundImage = `url('${f.background_image}')`;
  }
  const cta = el.querySelector('[data-field="cta_text"]');
  if (cta && f.cta_text) { cta.textContent = f.cta_text; if (f.cta_url) cta.href = f.cta_url; }
}

function rContact(el, s) {
  setText(el, 'headline', s.fields.headline);
  setText(el, 'subheadline', s.fields.subheadline);
  setText(el, 'address', s.fields.address);
  setText(el, 'email', s.fields.email);
  setText(el, 'hours', s.fields.hours);
}

function rFAQ(el, s) {
  setText(el, 'headline', s.fields.headline);
  const grid = el.querySelector('[data-field="items"]');
  if (grid && s.fields.items) {
    grid.innerHTML = s.fields.items.map(item =>
      `<div class="faq-card" data-section="${s.id}" data-field="items" data-item="${item.id}">
        <h3>${item.question}</h3>
        <p>${item.answer}</p>
      </div>`
    ).join('');
  }
}

function rServiceArea(el, s) {
  setText(el, 'headline', s.fields.headline);
  setText(el, 'text', s.fields.text);
  const pills = el.querySelector('[data-field="areas"]');
  if (pills && s.fields.areas) {
    pills.innerHTML = s.fields.areas.map(a =>
      `<div class="area-pill" data-section="${s.id}" data-field="areas" data-item="${a.id}">${pinSVG} ${a.name}</div>`
    ).join('');
  }
}

function rFooter(el, s) {
  const f = s.fields;
  setText(el, 'logo_text', f.logo_text);
  setText(el, 'description', f.description);
  setText(el, 'copyright_text', f.copyright_text);
  const ul = el.querySelector('[data-field="links"]');
  if (ul && f.links) ul.innerHTML = f.links.map(l =>
    `<li data-section="${s.id}" data-field="links" data-item="${l.id}"><a href="${l.url}">${l.label}</a></li>`
  ).join('');
  const social = el.querySelector('[data-field="social"]');
  if (social && f.social) {
    social.innerHTML = '<h4>Sledujte nás</h4><div class="social-icons">' + f.social.map(sc =>
      `<a href="${sc.url}" class="social-link" target="_blank" rel="noopener">${getIcon(sc.platform)}</a>`
    ).join('') + '</div>';
  }
}

function rDefault(el, s) {
  Object.entries(s.fields).forEach(([k, v]) => {
    if (typeof v === 'string') {
      const t = el.querySelector(`[data-field="${k}"]`);
      if (!t) return;
      if (t.tagName === 'IMG') t.src = v;
      else t.textContent = v;
    }
  });
}

function setText(el, field, val) {
  if (!val) return;
  const t = el.querySelector(`[data-field="${field}"]`);
  if (!t) return;
  if (t.tagName === 'IMG') t.src = val;
  else t.textContent = val;
}

/* ===== NAV ===== */
function initNav() {
  const nav = document.querySelector('.main-nav');
  if (!nav.classList.contains('nav-solid')) {
    window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 50));
  }
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle) toggle.addEventListener('click', () => links.classList.toggle('active'));
  document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => links.classList.remove('active')));
}

/* ===== ANIMATIONS ===== */
function initAnimations() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.animate-on-scroll').forEach(el => obs.observe(el));
}

/* ===== COUNTERS ===== */
function initCounters() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('[data-count]').forEach(c => {
          const target = parseInt(c.dataset.count);
          const suffix = c.dataset.suffix || '';
          let current = 0;
          const step = target / 60;
          const timer = setInterval(() => {
            current += step;
            if (current >= target) { current = target; clearInterval(timer); }
            c.textContent = Math.floor(current) + suffix;
          }, 16);
        });
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.stats-inline, .stats-banner').forEach(el => { if (el) obs.observe(el); });
}

/* ===== SERVICE ACCORDION ===== */
function initSvcAccordion() {
  document.querySelectorAll('.svc-acc-head').forEach(h => {
    h.addEventListener('click', () => {
      const item = h.parentElement;
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.svc-acc-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

/* ===== TESTIMONIAL SLIDER ===== */
function initTestSlider() {
  const dots = document.querySelectorAll('.test-dot');
  const slides = document.querySelectorAll('.test-slide');
  if (!dots.length || !slides.length) return;

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.dataset.idx);
      slides.forEach(s => s.classList.remove('active'));
      dots.forEach(d => d.classList.remove('active'));
      slides[idx].classList.add('active');
      dots[idx].classList.add('active');
    });
  });

  // Auto-rotate every 5s
  let current = 0;
  setInterval(() => {
    current = (current + 1) % slides.length;
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }, 5000);
}
