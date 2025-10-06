/* ===== js/script.js ===== */
document.addEventListener("DOMContentLoaded", function () {

  /* 1) MENU TOGGLE (mobile) */
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('menu-list');

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('show');
      const expanded = toggle.getAttribute('aria-expanded') === 'true' ? 'false' : 'true';
      toggle.setAttribute('aria-expanded', expanded);
    });
  }

  /* 2) SMOOTH SCROLL for nav anchors (enhanced) */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').slice(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e.preventDefault();
        const yOffset = -70; // offset for fixed header if any
        const y = targetEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
        // close mobile menu automatically
        if (menu && menu.classList.contains('show')) menu.classList.remove('show');
      }
    });
  });

  /* 3) REVEAL ON SCROLL (fade-in) */
  const fadeElements = document.querySelectorAll('.fade-in, .service-card, .team-member, .project-item, .testimonial');
  const revealOnScroll = () => {
    fadeElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) el.classList.add('visible');
    });
  };
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();

  /* 4) NEWSLETTER & CONTACT forms (simple feedback) */
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', e => {
      e.preventDefault();
      const email = newsletterForm.querySelector('input[type="email"]').value.trim();
      if (email) {
        alert(`¡Gracias por suscribirte, ${email}!`);
        newsletterForm.reset();
      } else alert('Por favor ingresa un correo válido.');
    });
  }

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      // Aquí podrías integrar un envío real (fetch / AJAX)
      alert('Gracias por tu mensaje. Te contactaremos pronto.');
      contactForm.reset();
      // scroll to top of contact section
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* 5) PROJECT GALLERY: lightbox for images & Youtube thumbs */
  const lightbox = document.getElementById('lightbox');
  const lightboxBody = lightbox ? lightbox.querySelector('.lightbox-body') : null;
  const closeBtn = lightbox ? lightbox.querySelector('.lightbox-close') : null;

  // open image or video in lightbox
  document.querySelectorAll('.project-item').forEach(item => {
    item.addEventListener('click', () => {
      const youtubeId = item.dataset.youtube;
      if (!lightbox || !lightboxBody) return;
      lightboxBody.innerHTML = ''; // clear
      if (youtubeId) {
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`;
        iframe.width = '100%';
        iframe.height = '520';
        iframe.allow = 'autoplay; fullscreen';
        iframe.setAttribute('frameborder', '0');
        lightboxBody.appendChild(iframe);
      } else {
        const img = item.querySelector('img');
        if (img) {
          const large = document.createElement('img');
          large.src = img.src;
          large.alt = img.alt || '';
          lightboxBody.appendChild(large);
        }
      }
      lightbox.style.display = 'flex';
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      lightbox.style.display = 'none';
      lightboxBody.innerHTML = '';
      lightbox.setAttribute('aria-hidden', 'true');
    });
  }
  // close on backdrop click
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.style.display = 'none';
        lightboxBody.innerHTML = '';
        lightbox.setAttribute('aria-hidden', 'true');
      }
    });
  }

  /* 6) BACK TO TOP */
  const backBtn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) backBtn.style.display = 'flex';
    else backBtn.style.display = 'none';
  });
  backBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* 7) Accessibility tweak: focus outline when using keyboard */
  document.body.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') document.body.classList.add('show-focus-outline');
  });

});