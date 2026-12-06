/* ===== SCROLL PROGRESS ===== */
const progress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  progress.style.width = scrolled + '%';
});

/* ===== NAVBAR SCROLL BACKGROUND ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

/* ===== MOBILE MENU ===== */
const navToggle = document.getElementById('navToggle');
const navLinksContainer = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navLinksContainer.classList.toggle('open');
});
navLinksContainer.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navLinksContainer.classList.remove('open');
  });
});

/* ===== TYPING EFFECT ===== */
const phrases = ['Full-Stack Web Developer', 'Web Hosting', 'PHP Developer', 'Python/Django', 'React.js builder'];
const typedEl = document.getElementById('typed');
let pIndex = 0, cIndex = 0, deleting = false;
function type() {
  const current = phrases[pIndex];
  if (!deleting) {
    typedEl.textContent = current.slice(0, cIndex + 1);
    cIndex++;
    if (cIndex === current.length) { deleting = true; setTimeout(type, 1600); return; }
    setTimeout(type, 70);
  } else {
    typedEl.textContent = current.slice(0, cIndex - 1);
    cIndex--;
    if (cIndex === 0) { deleting = false; pIndex = (pIndex + 1) % phrases.length; }
    setTimeout(type, 35);
  }
}
type();

/* ===== SCROLL REVEAL ANIMATIONS ===== */
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
reveals.forEach(el => revealObserver.observe(el));

/* Staggered cards */
document.querySelectorAll('.projects-grid, .skills-grid').forEach(grid => {
  [...grid.children].forEach((card, i) => {
    card.style.transitionDelay = (i * 0.08) + 's';
  });
});

/* ===== ANIMATED COUNTERS ===== */
const counters = document.querySelectorAll('.stat-num');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = +el.dataset.count;
      let n = 0;
      const step = target / 40;
      const tick = () => {
        n += step;
        if (n < target) { el.textContent = Math.ceil(n); requestAnimationFrame(tick); }
        else { el.textContent = target + (target === 3 ? '+' : ''); }
      };
      tick();
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.6 });
counters.forEach(c => counterObserver.observe(c));

/* ===== CURSOR GLOW ===== */
const glow = document.getElementById('cursorGlow');
if (window.matchMedia('(hover: hover)').matches) {
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
}

/* ===== HERO PARALLAX ===== */
const heroBg = document.getElementById('heroBg');
if (window.matchMedia('(hover: hover)').matches) {
  document.querySelector('.hero').addEventListener('mousemove', e => {
    const x = (e.clientX / window.innerWidth - 0.5) * 14;
    const y = (e.clientY / window.innerHeight - 0.5) * 14;
    heroBg.style.transform = `scale(1.12) translate(${x}px, ${y}px)`;
  });
}

/* ===== BACK TO TOP ===== */
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('show', window.scrollY > 600);
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===== CONTACT FORM ===== */
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = form.querySelector('.form-btn');
  btn.classList.add('loading');
  formStatus.textContent = '';
  formStatus.className = 'form-status';

  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    });
    if (res.ok) {
      form.reset();
      formStatus.textContent = '✓ Message sent! I\'ll reply soon.';
      formStatus.classList.add('success');
    } else {
      throw new Error();
    }
  } catch (error) {
    formStatus.textContent = '✗ Something went wrong. Email me directly at kelvinchikerema9@gmail.com';
    formStatus.classList.add('error');
  } finally {
    btn.classList.remove('loading');
  }
});

/* ===== YEAR ===== */
document.getElementById('year').textContent = new Date().getFullYear();

/* ===== ACTIVE NAV LINK ON SCROLL (NEW) ===== */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Remove 'active' from all links
      navItems.forEach(link => link.classList.remove('active'));
      
      // Add 'active' to the one matching the section ID
      const activeLink = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (activeLink) {
        activeLink.classList.add('active');
      }
    }
  });
}, {
  rootMargin: '-20% 0px -60% 0px', // Triggers when section hits top area of screen
  threshold: 0
});

sections.forEach(section => navObserver.observe(section));

/* ===== SUPABASE LIVE VIEWERS ===== */
const SUPABASE_URL = 'https://xbbsaomkwvwpotenbahh.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhiYnNhb21rd3Z3cG90ZW5iYWhoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1Njc3MTIsImV4cCI6MjExMjE0MzcxMn0.35yU-bk2sH7Ejxw700_lM5k7oA9LVYoC0fhRTCeGc7s';

const viewerElement = document.getElementById('live-viewers');

if (viewerElement && SUPABASE_ANON_KEY !== 'PASTE_YOUR_KEY_HERE') {
  // Initialize the official Supabase client
  const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  
  // Create a unique ID for this tab
  const myVisitorId = Math.random().toString(36).substring(2, 10);
  
  let currentViewers = new Set();

  // Join the 'portfolio' room
  const channel = supabaseClient.channel('portfolio_room', {
    config: {
      presence: {
        key: myVisitorId,
      },
    },
  });

  // Listen for users joining or leaving
  channel.on('presence', { event: 'sync' }, () => {
    // Get the state of everyone in the room
    const state = channel.presenceState();
    
    // Count how many unique IDs are in the room
    let count = 0;
    for (const id in state) {
      count += state[id].length;
    }
    
    // Update the HTML number
    viewerElement.textContent = count;
  });

  // Connect to the room
  channel.subscribe(async (status) => {
    if (status === 'SUBSCRIBED') {
      // Broadcast that I am here
      await channel.track({ online_at: new Date().toISOString() });
    }
  });
}
