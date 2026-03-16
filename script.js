/* =====================================================
   SHAGUN BEAUTY PARLOUR — JavaScript
   ===================================================== */

/* --- Loader --- */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1200);
});

/* --- Navbar scroll effect --- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* --- Hamburger Menu --- */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Close menu on link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* --- Active nav link on scroll --- */
const sections = document.querySelectorAll('section[id]');
const allNavLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
  const scrollY = window.scrollY + 120;
  sections.forEach(sec => {
    if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
      allNavLinks.forEach(l => l.style.color = '');
      const active = document.querySelector(`.nav-link[href="#${sec.id}"]`);
      if (active) active.style.color = 'var(--pink)';
    }
  });
}
window.addEventListener('scroll', updateActiveNav, { passive: true });

/* --- Scroll Reveal --- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* --- Gallery Filter --- */
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    galleryItems.forEach(item => {
      if (filter === 'all' || item.dataset.cat === filter) {
        item.style.display = 'block';
        item.style.opacity = '0';
        item.style.transform = 'scale(0.95)';
        setTimeout(() => {
          item.style.transition = 'opacity 0.4s, transform 0.4s';
          item.style.opacity = '1';
          item.style.transform = 'scale(1)';
        }, 50);
      } else {
        item.style.transition = 'opacity 0.3s';
        item.style.opacity = '0';
        setTimeout(() => { item.style.display = 'none'; }, 300);
      }
    });
  });
});

/* --- Set min date for booking to today --- */
const dateInput = document.getElementById('date');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}

/* --- Booking Form --- */
const bookingForm = document.getElementById('booking-form');
const bookingSuccess = document.getElementById('booking-success');
const bookingSubmit = document.getElementById('booking-submit');

if (bookingForm) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = document.getElementById('name').value.trim();
    const phone   = document.getElementById('phone').value.trim();
    const service = document.getElementById('service').value;
    const date    = document.getElementById('date').value;
    const time    = document.getElementById('time').value;
    const msg     = document.getElementById('msg').value.trim();

    if (!name || !phone || !service || !date || !time) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    // Simulate processing
    bookingSubmit.innerHTML = '<span>Processing...</span> <i class="fas fa-spinner fa-spin"></i>';
    bookingSubmit.disabled = true;

    setTimeout(() => {
      bookingForm.classList.add('hidden');
      bookingForm.style.display = 'none';
      bookingSuccess.classList.remove('hidden');

      // Pre-fill WhatsApp message
      const waMsg = encodeURIComponent(
        `Hi Shagun Beauty Parlour! 🌸\n\nI'd like to book an appointment:\n\n👤 Name: ${name}\n📞 Phone: ${phone}\n💄 Service: ${service}\n📅 Date: ${date}\n⏰ Time: ${time}${msg ? `\n📝 Notes: ${msg}` : ''}\n\nPlease confirm my appointment. Thank you!`
      );
      bookingSuccess.querySelector('a').href = `https://wa.me/919563521899?text=${waMsg}`;
    }, 1500);
  });
}

/* --- Contact Form --- */
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const cName  = document.getElementById('c-name').value.trim();
    const cPhone = document.getElementById('c-phone').value.trim();
    const cMsg   = document.getElementById('c-msg').value.trim();

    if (!cName || !cMsg) {
      showToast('Please enter your name and message.', 'error');
      return;
    }

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    submitBtn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.innerHTML = '<span>Message Sent!</span> <i class="fas fa-check"></i>';
      submitBtn.style.background = 'linear-gradient(135deg, #48c78e, #257953)';
      showToast('Message sent! We\'ll get back to you soon. 🌸', 'success');

      setTimeout(() => {
        contactForm.reset();
        submitBtn.innerHTML = '<span>Send Message</span> <i class="fas fa-paper-plane"></i>';
        submitBtn.style.background = '';
        submitBtn.disabled = false;
      }, 3000);
    }, 1800);
  });
}

/* --- Toast Notification --- */
function showToast(message, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
    <span>${message}</span>
  `;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// Toast styles injected dynamically
const toastStyle = document.createElement('style');
toastStyle.textContent = `
  .toast {
    position: fixed; bottom: 32px; left: 50%; transform: translateX(-50%) translateY(20px);
    background: #2c1f1f; color: white;
    padding: 14px 24px; border-radius: 50px;
    display: flex; align-items: center; gap: 10px;
    font-size: 0.9rem; font-weight: 500;
    z-index: 9999;
    opacity: 0; transition: opacity 0.4s, transform 0.4s;
    box-shadow: 0 8px 32px rgba(0,0,0,0.3);
    max-width: 90vw;
  }
  .toast-success i { color: #48c78e; }
  .toast-error i { color: #e86374; }
`;
document.head.appendChild(toastStyle);

/* --- Animated counters in About section --- */
function animateCounter(el, target, suffix = '') {
  const dur  = 1800;
  const step = 16;
  const inc  = (target / (dur / step));
  let cur = 0;

  const timer = setInterval(() => {
    cur += inc;
    if (cur >= target) { cur = target; clearInterval(timer); }
    el.textContent = Math.floor(cur) + suffix;
  }, step);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.a-num');
      nums.forEach(el => {
        const text = el.textContent;
        const num  = parseInt(text.replace(/\D/g,''));
        const suffix = text.replace(num.toString(), '').replace(/\d+/,'');
        animateCounter(el, num, suffix);
      });
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const aboutStats = document.querySelector('.about-stats');
if (aboutStats) counterObserver.observe(aboutStats);

/* --- Rate bars animation --- */
const fillBars = document.querySelectorAll('.fill');
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      fillBars.forEach(bar => {
        const w = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => { bar.style.width = w; }, 100);
      });
      barObserver.disconnect();
    }
  });
}, { threshold: 0.4 });

const rateBar = document.querySelector('.reviews-rate-bar');
if (rateBar) barObserver.observe(rateBar);

/* --- Smooth reveal stagger for cards --- */
const cardGroups = ['.services-grid', '.reviews-grid'];
cardGroups.forEach(selector => {
  const group = document.querySelector(selector);
  if (!group) return;
  const cards = group.querySelectorAll('.reveal');
  cards.forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.1}s`;
  });
});

/* --- Service card tilt effect --- */
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const x      = e.clientX - rect.left;
    const y      = e.clientY - rect.top;
    const cx     = rect.width / 2;
    const cy     = rect.height / 2;
    const rx     = ((y - cy) / cy) * 4;
    const ry     = ((x - cx) / cx) * -4;
    card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

console.log('%c✦ Shagun Beauty Parlour ✦', 'color: #e8637a; font-size: 18px; font-weight: bold;');
console.log('%cWebsite crafted with love 🌸', 'color: #c8a96e; font-size: 12px;');
