(() => {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  const bookingModal = document.getElementById('bookingModal');
  const faqModal = document.getElementById('faqModal');
  const bookingForm = document.getElementById('bookingForm');
  const bookingService = document.getElementById('bookingService');
  const bookingFeedback = document.getElementById('bookingFeedback');

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function openModal(modal) {
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    [bookingModal, faqModal].forEach((m) => {
      if (m) m.hidden = true;
    });
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-booking]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const serviceName = el.getAttribute('data-open-booking');
      if (serviceName && bookingService) {
        bookingService.value = serviceName;
      }
      if (bookingFeedback) bookingFeedback.textContent = '';
      openModal(bookingModal);
    });
  });

  document.querySelectorAll('[data-open-faq]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(faqModal);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  [bookingModal, faqModal].forEach((modal) => {
    if (!modal) return;
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const service = bookingService?.value || 'Home Massage';
      const name = document.getElementById('bookingName')?.value.trim() || '';
      const phone = document.getElementById('bookingPhone')?.value.trim() || '';
      const area = document.getElementById('bookingArea')?.value.trim() || 'Pune';
      const slot = document.getElementById('bookingSlot')?.value || '';

      const message = `Hello SnehSparsh! I would like to book a *${service}*.\nName: ${name}\nPhone: ${phone}\nLocality: ${area}\nPreferred Time: ${slot}`;
      const waUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;

      if (bookingFeedback) {
        bookingFeedback.textContent =
          'Opening WhatsApp with your booking details... You can also call +91 98765 43210.';
      }
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }
})();
