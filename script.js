(() => {
  const root = document.documentElement;
  root.classList.add('js');

  // Mobile navigation drawer
  const siteHeader = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (siteHeader && menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const open = siteHeader.classList.toggle('menu-open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteHeader.classList.remove('menu-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Interactive System Architecture Matrix readout
  const matrix = document.getElementById('archMatrix');
  const readout = document.getElementById('matrixReadout');
  if (matrix && readout) {
    const rows = Array.from(matrix.querySelectorAll('.m-row'));
    const activateRow = (target) => {
      rows.forEach((r) => r.classList.toggle('is-active', r === target));
      const text = target.getAttribute('data-status');
      if (text) readout.textContent = text;
    };
    rows.forEach((row) => {
      row.addEventListener('mouseenter', () => activateRow(row));
      row.addEventListener('click', () => activateRow(row));
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activateRow(row);
        }
      });
    });
  }

  // Smooth scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Copy email helper
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        const orig = btn.textContent;
        btn.textContent = 'Copied';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = orig;
          btn.classList.remove('copied');
        }, 1800);
      } catch {
        window.location.href = `mailto:${value}`;
      }
    });
  });

  // Zero-backend mailto composer for the contact form
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailTarget = form.getAttribute('data-email') || 'contact@tjk-llc.com';
      const name = (form.querySelector('[name="name"]')?.value || '').trim();
      const sender = (form.querySelector('[name="email"]')?.value || '').trim();
      const message = (form.querySelector('[name="message"]')?.value || '').trim();

      const subject = encodeURIComponent(`Inquiry for TJK LLC — ${name || 'Website Contact'}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${sender}\n\n${message}`
      );
      window.location.href = `mailto:${emailTarget}?subject=${subject}&body=${body}`;
    });
  }
})();
