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
const SUPABASE_URL = 'https://xbbaomkwwpotenbahh.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_mM2W4muTdcekNEoIQFbFCw_8kCKL2pz';

const viewerElement = document.getElementById('live-viewers');

if (viewerElement && SUPABASE_ANON_KEY !== 'sb_publishable_mM2W4muTdcekNEoIQFbFCw_8kCKL2pz') {
  const myVisitorId = Math.random().toString(36).substring(2, 15);
  let currentViewers = new Set();

  // The new Supabase Realtime URL for WebSockets
  const wsUrl = `wss://xbbaomkwwpotenbahh.supabase.co/realtime/v1/websocket?apikey=${SUPABASE_ANON_KEY}&vsn=1.0.0`;
  
  const socket = new WebSocket(wsUrl);

  socket.onopen = () => {
    // 1. Join the Presence room
    socket.send(JSON.stringify({
      topic: "realtime:public:room:portfolio",
      event: "phx_join",
      payload: { config: { broadcast: { self: true }, presence: { key: myVisitorId } } },
      ref: "1"
    }));

    // 2. Announce presence
    socket.send(JSON.stringify({
      topic: "realtime:public:room:portfolio",
      event: "presence_state",
      payload: {},
      ref: "2"
    }));
  };

  socket.onmessage = (event) => {
    const data = JSON.parse(event.data);

    if (data.event === "presence_state" || data.event === "presence_diff") {
      if (data.payload.joins) {
        Object.keys(data.payload.joins).forEach(key => currentViewers.add(key));
      }
      if (data.payload.leaves) {
        Object.keys(data.payload.leaves).forEach(key => currentViewers.delete(key));
      }
      
      // Update the HTML
      viewerElement.textContent = currentViewers.size;
    }
  };

  socket.onerror = (error) => {
    console.error("Supabase WebSocket error:", error);
    viewerElement.textContent = "1"; 
  };
}
