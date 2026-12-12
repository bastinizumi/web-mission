// Web Mission — Multi-Page Services Interactive Script
(function () {
  // 1. Navbar scroll state
  const nav = document.querySelector('.wm-nav');
  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 2. Mobile menu drawer + Services accordion toggle
  const hamburger = document.getElementById('wm-hamburger');
  const mobileMenu = document.getElementById('wm-mobile-menu');
  const mobSvcToggle = document.getElementById('wm-mob-svc-toggle');
  const mobSvcList = document.getElementById('wm-mob-svc-list');
  if (mobSvcToggle && mobSvcList) {
    mobSvcToggle.addEventListener('click', () => {
      const open = mobSvcList.classList.toggle('open');
      mobSvcToggle.classList.toggle('open', open);
    });
  }
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // 3. Desktop dropdown click support for touch/mobile tablets
  const dropdownBtn = document.querySelector('.wm-dropdown-btn');
  const dropdown = document.querySelector('.wm-dropdown');
  if (dropdownBtn && dropdown) {
    dropdownBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('open');
    });
    document.addEventListener('click', () => dropdown.classList.remove('open'));
  }

  // 4. Scroll Reveal Animation
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  // 5. Live Chennai IST Clock
  const clockEl = document.getElementById('ist-time');
  if (clockEl) {
    const updateClock = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
      clockEl.innerHTML = `${timeStr.replace(/am|pm/i, '')} <span>IST</span>`;
    };
    updateClock();
    setInterval(updateClock, 15000);
  }

  // 6. Lightweight 2D Fallback Canvas (only if 3D WebGL engine is unavailable)
  const canvas = document.getElementById('gold-particles');
  if (canvas && typeof THREE === 'undefined') {
    const ctx = canvas.getContext('2d');
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 32 : 65;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      a: Math.random() * 0.55 + 0.18,
    }));

    window.addEventListener(
      'resize',
      () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
      },
      { passive: true }
    );

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 183, 85, ${p.a})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }
})();
