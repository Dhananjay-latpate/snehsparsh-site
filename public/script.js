(() => {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  const bookingModal = document.getElementById('bookingModal');
  const faqModal = document.getElementById('faqModal');
  const videoModal = document.getElementById('videoModal');
  const lightboxVideo = document.getElementById('lightboxVideo');
  const videoModalTitle = document.getElementById('videoModalTitle');
  const bookingForm = document.getElementById('bookingForm');
  const bookingService = document.getElementById('bookingService');
  const bookingFeedback = document.getElementById('bookingFeedback');

  const VIDEOS = [
    {
      title: 'Full Body Relaxation Flow',
      src: '/videos/massage-fullbody.mp4',
      poster: '/images/service-full-body.jpg',
    },
    {
      title: 'European Home Spa Therapy',
      src: '/videos/massage-therapy.mp4',
      poster: '/images/service-back-pain.jpg',
    },
    {
      title: 'Soothing Face & Head ASMR',
      src: '/videos/massage-relaxing.mp4',
      poster: '/images/service-head-shoulder.jpg',
    },
  ];

  // Mobile nav toggle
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
    [bookingModal, faqModal, videoModal].forEach((m) => {
      if (m) m.hidden = true;
    });
    if (lightboxVideo) {
      lightboxVideo.pause();
    }
    document.body.style.overflow = '';
  }

  function loadVideoByIndex(index) {
    const item = VIDEOS[index] || VIDEOS[0];
    if (!lightboxVideo) return;
    lightboxVideo.src = item.src;
    lightboxVideo.poster = item.poster;
    lightboxVideo.currentTime = 0;
    if (videoModalTitle) videoModalTitle.textContent = item.title;

    document.querySelectorAll('[data-switch-video]').forEach((tab) => {
      const idx = Number(tab.getAttribute('data-switch-video'));
      tab.classList.toggle('active', idx === index);
    });

    lightboxVideo.play().catch(() => {});
  }

  // Open Video Lightbox
  document.querySelectorAll('[data-open-video]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(el.getAttribute('data-open-video')) || 0;
      openModal(videoModal);
      loadVideoByIndex(idx);
    });
  });

  document.querySelectorAll('[data-switch-video]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.getAttribute('data-switch-video')) || 0;
      loadVideoByIndex(idx);
    });
  });

  // Service cards: hover-to-play video + interactive multi-image gallery dots
  document.querySelectorAll('.service-card').forEach((card) => {
    const hoverVideo = card.querySelector('.service-hover-video');
    const photo = card.querySelector('.service-photo');
    const dots = card.querySelectorAll('.card-dot');
    const galleryList = (photo?.getAttribute('data-gallery') || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (hoverVideo) {
      card.addEventListener('mouseenter', () => {
        card.classList.add('is-playing');
        hoverVideo.play().catch(() => {});
      });

      card.addEventListener('mouseleave', () => {
        card.classList.remove('is-playing');
        hoverVideo.pause();
      });
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        const slideIdx = Number(dot.getAttribute('data-slide')) || 0;
        if (photo && galleryList[slideIdx]) {
          photo.src = galleryList[slideIdx];
          card.classList.remove('is-playing');
          if (hoverVideo) hoverVideo.pause();
          dots.forEach((d) => d.classList.remove('active'));
          dot.classList.add('active');
        }
      });
    });

    const galleryChip = card.querySelector('.card-gallery-chip');
    if (galleryChip && photo && galleryList.length > 1) {
      let currentIdx = 0;
      galleryChip.addEventListener('click', (e) => {
        e.stopPropagation();
        currentIdx = (currentIdx + 1) % galleryList.length;
        photo.src = galleryList[currentIdx];
        dots.forEach((d, idx) => d.classList.toggle('active', idx === currentIdx));
      });
    }
  });

  // Booking modal triggers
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

  // FAQ modal triggers
  document.querySelectorAll('[data-open-faq]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(faqModal);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  [bookingModal, faqModal, videoModal].forEach((modal) => {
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

      const message = `Hello SnehSparsh! I would like to book an independent home *${service}* session.\nName: ${name}\nPhone: ${phone}\nLocality: ${area}\nPreferred Time: ${slot}`;
      const waUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;

      if (bookingFeedback) {
        bookingFeedback.textContent =
          'Opening WhatsApp with your booking details... You can also call +91 98765 43210.';
      }
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }
})();
