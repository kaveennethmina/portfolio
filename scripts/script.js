document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const toTop = document.getElementById('toTop');

  /* ---------- Mobile menu ---------- */
  const closeMenu = () => {
    navLinks.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', isOpen);
  });
  links.forEach(link => link.addEventListener('click', closeMenu));

  /* ---------- Navbar shadow, back-to-top, active link ---------- */
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    toTop.classList.toggle('show', window.scrollY > 500);

    let current = 'home';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 140) current = sec.id;
    });
    links.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Typing effect ---------- */
  const typedEl = document.getElementById('typed');
  const words = [ 'Network engineer', 'Web Developer', 'UI Designer', 'Problem Solver', 'Lifelong Learner'];
  let w = 0, c = 0, deleting = false;

  function type() {
    const word = words[w];
    typedEl.textContent = deleting ? word.slice(0, --c) : word.slice(0, ++c);

    let delay = deleting ? 50 : 100;
    if (!deleting && c === word.length) { delay = 1600; deleting = true; }
    else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 400; }
    setTimeout(type, delay);
  }
  type();

  /* ---------- Scroll reveal + skill bars + counters ---------- */
  const animateCount = el => {
    const target = +el.dataset.count;
    let n = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const timer = setInterval(() => {
      n += step;
      if (n >= target) { n = target; clearInterval(timer); }
      el.textContent = n;
    }, 40);
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add('visible');

      el.querySelectorAll('.fill').forEach(f => (f.style.width = f.dataset.width + '%'));
      el.querySelectorAll('[data-count]').forEach(animateCount);

      obs.unobserve(el);
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  /* ---------- Project filter ---------- */
  const filterBtns = document.querySelectorAll('.filter');
  const projects = document.querySelectorAll('.project');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      projects.forEach(p => {
        p.classList.toggle('hide', f !== 'all' && p.dataset.category !== f);
      });
    });
  });

  /* ---------- Contact form validation ---------- */
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');

  const validators = {
    name: v => v.trim().length >= 2 || 'Please enter your name.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Please enter a valid email.',
    message: v => v.trim().length >= 10 || 'Message must be at least 10 characters.'
  };

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    Object.keys(validators).forEach(name => {
      const input = form.elements[name];
      const field = input.closest('.field');
      const result = validators[name](input.value);
      const ok = result === true;
      field.classList.toggle('invalid', !ok);
      field.querySelector('.error').textContent = ok ? '' : result;
      if (!ok) valid = false;
    });

    if (!valid) { status.textContent = ''; return; }

    // Demo behaviour: opens the user's email client.
    // For a real backend, replace with fetch() to Formspree, EmailJS, etc.
    const { name, email, message } = form.elements;
    const subject = encodeURIComponent(`Portfolio message from ${name.value}`);
    const body = encodeURIComponent(`${message.value}\n\nFrom: ${name.value} (${email.value})`);
    window.location.href = `mailto:you@example.com?subject=${subject}&body=${body}`;

    status.textContent = 'Thank you! Your message is ready to send.';
    form.reset();
  });

  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
});
