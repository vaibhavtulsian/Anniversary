/**
 * 25 Years of Us — 25th Wedding Anniversary Invitation Website
 * Couple: Manish Tulsian & Suman Tulsian
 * Interactive Controller
 */

(function () {
  'use strict';

  let currentLang = 'en'; // default 'en'
  let audioContext = null;
  let currentLightboxIndex = 0;

  // Pre-seed wishes if empty or if old placeholder names exist
  const savedWishesRaw = localStorage.getItem('anniversary_wishes');
  if (!savedWishesRaw || savedWishesRaw.includes('Rajesh')) {
    localStorage.setItem('anniversary_wishes', JSON.stringify(INVITATION_DATA.languages.en.wishes.preloaded));
  }

  // DOM Elements
  const envelopeScreen = document.getElementById('envelopeScreen');
  const waxSealBtn = document.getElementById('waxSealBtn');
  const openInviteBtn = document.getElementById('openInviteBtn');
  const skipToDetailsBtn = document.getElementById('skipToDetailsBtn');
  const resealBtn = document.getElementById('resealBtn');
  const toastNotice = document.getElementById('toastNotice');

  // Comparison Slider Elements
  const comparisonSliderInput = document.getElementById('comparisonSlider');
  const comparisonImageAfter = document.getElementById('comparisonImageAfter');
  const comparisonDivider = document.getElementById('comparisonDivider');

  // Wishes Elements
  const wishesForm = document.getElementById('wishesForm');
  const wishesGrid = document.getElementById('wishesGrid');

  // Gallery Elements
  const galleryGrid = document.getElementById('galleryGrid');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
  const lightboxPrevBtn = document.getElementById('lightboxPrevBtn');
  const lightboxNextBtn = document.getElementById('lightboxNextBtn');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxMeta = document.getElementById('lightboxMeta');

  // Share buttons
  const whatsappShareBtn = document.getElementById('whatsappShareBtn');
  const copyLinkBtn = document.getElementById('copyLinkBtn');

  /* ==========================================================================
     1. Sealed Invitation Logic
     ========================================================================== */
  function openEnvelope() {
    if (envelopeScreen) {
      envelopeScreen.classList.add('opening');
      setTimeout(() => {
        envelopeScreen.classList.add('opened');
        document.body.classList.add('invitation-unlocked');
        const heroTitle = document.getElementById('heroTitle');
        if (heroTitle) {
          heroTitle.setAttribute('tabindex', '-1');
          heroTitle.focus();
        }
      }, 750);
    }
  }

  function resealEnvelope() {
    document.body.classList.remove('invitation-unlocked');
    if (envelopeScreen) {
      envelopeScreen.classList.remove('opened');
      envelopeScreen.classList.remove('opening');
    }
    sessionStorage.removeItem('invitation_opened');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (waxSealBtn) {
      waxSealBtn.focus();
    }
  }

  function checkSessionEnvelope() {
    // Always start sealed on every page load/refresh
    sessionStorage.removeItem('invitation_opened');
    document.body.classList.remove('invitation-unlocked');
    if (envelopeScreen) {
      envelopeScreen.classList.remove('opened', 'opening');
    }
  }

  if (waxSealBtn) {
    waxSealBtn.addEventListener('click', () => openEnvelope(true));
    waxSealBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openEnvelope(true);
      }
    });
  }

  if (openInviteBtn) {
    openInviteBtn.addEventListener('click', () => openEnvelope(true));
  }

  if (skipToDetailsBtn) {
    skipToDetailsBtn.addEventListener('click', () => {
      openEnvelope(false);
      const celebrationSec = document.getElementById('celebrationSection');
      if (celebrationSec) {
        celebrationSec.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  if (resealBtn) {
    resealBtn.addEventListener('click', resealEnvelope);
  }

  /* ==========================================================================
     2. Web Audio Celebratory Chime
     ========================================================================== */
  function initAudioContext() {
    if (!audioContext) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        audioContext = new AudioCtx();
      }
    }
    if (audioContext && audioContext.state === 'suspended') {
      audioContext.resume();
    }
  }

  function playCelebratoryChime() {
    try {
      initAudioContext();
      if (!audioContext) return;

      const now = audioContext.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 (harmonious chord)

      notes.forEach((freq, idx) => {
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);

        gain.gain.setValueAtTime(0, now + idx * 0.08);
        gain.gain.linearRampToValueAtTime(0.12, now + idx * 0.08 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 1.2);

        osc.connect(gain);
        gain.connect(audioContext.destination);

        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 1.3);
      });
    } catch (e) {
      console.warn("Audio chime prevented or unsupported", e);
    }
  }

  /* ==========================================================================
     3. Countdown Timer
     ========================================================================== */
  function updateCountdown() {
    const targetDate = new Date(INVITATION_DATA.meta.day1Start).getTime();
    const now = new Date().getTime();
    const difference = targetDate - now;

    const daysEl = document.getElementById('countDays');
    const hoursEl = document.getElementById('countHours');
    const minutesEl = document.getElementById('countMinutes');
    const secondsEl = document.getElementById('countSeconds');
    const countdownTitle = document.getElementById('countdownTitle');

    if (difference <= 0) {
      if (countdownTitle) countdownTitle.textContent = "The Celebration is Live!";
      if (daysEl) daysEl.textContent = "00";
      if (hoursEl) hoursEl.textContent = "00";
      if (minutesEl) minutesEl.textContent = "00";
      if (secondsEl) secondsEl.textContent = "00";
      return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  setInterval(updateCountdown, 1000);
  updateCountdown();

  /* ==========================================================================
     4. Render Timeline Chapters & Progress Rail
     ========================================================================== */
  function renderChapters() {
    const langData = INVITATION_DATA.languages[currentLang];
    const chaptersContainer = document.getElementById('timelineChapters');
    if (!chaptersContainer) return;

    chaptersContainer.innerHTML = '';

    langData.chapters.forEach((chap, idx) => {
      const card = document.createElement('article');
      card.className = 'chapter-card';
      card.id = `chapter-${chap.id}`;
      card.setAttribute('data-year', chap.year);
      card.setAttribute('data-index', idx + 1);

      let photosHtml = '';
      if (chap.photos && chap.photos.length > 0) {
        photosHtml = `<div class="chapter-photos-grid ${chap.layout}">`;
        chap.photos.forEach(photo => {
          let ratioClass = 'ratio-16-9';
          if (chap.layout === 'split-portrait') ratioClass = 'ratio-4-5';
          else if (chap.layout === 'three-grid') ratioClass = 'ratio-1-1';
          else if (chap.layout === 'hero-landscape') ratioClass = 'ratio-3-2';

          photosHtml += `
            <div class="photo-slot ${ratioClass}">
              <svg class="photo-slot-icon" viewBox="0 0 24 24" stroke="currentColor">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
              </svg>
              <div class="photo-slot-placeholder-text">Photo will be inserted here</div>
              <div class="photo-slot-label">${photo.label}</div>
              <div class="photo-slot-dimensions">${photo.shape}</div>
            </div>
          `;
        });
        photosHtml += `</div>`;
      }

      card.innerHTML = `
        <div class="chapter-meta">
          <span class="chapter-year-badge">${chap.year}</span>
          <span class="chapter-number">Chapter ${idx + 1} of 10</span>
        </div>
        <h3 class="chapter-title">${chap.title}</h3>
        <p class="chapter-caption">${chap.caption}</p>
        <div class="chapter-quote-box">
          ${chap.quote}
          <span class="chapter-quote-author">— ${chap.quoter}</span>
        </div>
        ${photosHtml}
      `;

      chaptersContainer.appendChild(card);
    });

    initScrollObserver();
  }

  function initScrollObserver() {
    const chapters = document.querySelectorAll('.chapter-card');
    const progressFill = document.getElementById('progressFill');
    const progressYear = document.getElementById('progressYear');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
          const year = entry.target.getAttribute('data-year');
          const index = parseInt(entry.target.getAttribute('data-index'), 10);

          if (progressYear) {
            progressYear.textContent = year;
          }
          if (progressFill) {
            const percent = (index / 10) * 100;
            progressFill.style.width = `${percent}%`;
          }
        }
      });
    }, {
      rootMargin: '-20% 0px -40% 0px',
      threshold: 0.1
    });

    chapters.forEach(card => observer.observe(card));
  }

  /* ==========================================================================
     5. Then and Now Interactive Slider
     ========================================================================== */
  function initComparisonSlider() {
    if (!comparisonSliderInput || !comparisonImageAfter || !comparisonDivider) return;

    function updateSlider(val) {
      comparisonImageAfter.style.clipPath = `polygon(${val}% 0, 100% 0, 100% 100%, ${val}% 100%)`;
      comparisonDivider.style.left = `${val}%`;
    }

    comparisonSliderInput.addEventListener('input', (e) => {
      updateSlider(e.target.value);
    });

    const container = document.getElementById('comparisonContainer');
    if (container) {
      let isDragging = false;

      const handleMove = (clientX) => {
        const rect = container.getBoundingClientRect();
        let posX = clientX - rect.left;
        posX = Math.max(0, Math.min(posX, rect.width));
        const percentage = (posX / rect.width) * 100;
        comparisonSliderInput.value = percentage;
        updateSlider(percentage);
      };

      container.addEventListener('mousedown', (e) => {
        isDragging = true;
        handleMove(e.clientX);
      });

      window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        handleMove(e.clientX);
      });

      window.addEventListener('mouseup', () => {
        isDragging = false;
      });

      container.addEventListener('touchstart', (e) => {
        isDragging = true;
        handleMove(e.touches[0].clientX);
      }, { passive: true });

      window.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        handleMove(e.touches[0].clientX);
      }, { passive: true });

      window.addEventListener('touchend', () => {
        isDragging = false;
      });
    }
  }

  /* ==========================================================================
     6. Render Celebration Events & Add to Calendar (Without .ICS download)
     ========================================================================== */
  function renderCelebrationEvents() {
    const langData = INVITATION_DATA.languages[currentLang];
    const eventsContainer = document.getElementById('eventsContainer');
    if (!eventsContainer) return;

    eventsContainer.innerHTML = '';

    langData.celebration.events.forEach((ev, idx) => {
      const card = document.createElement('div');
      card.className = 'event-card';

      const gCalUrl = generateGoogleCalendarUrl(ev);
      const eventImg = idx === 0
        ? 'images/day1-musical-night.webp'
        : 'images/day2-mangal-path.jpg';
      const imgPosClass = idx === 1 ? ' event-card-image-day2' : '';

      card.innerHTML = `
        <div class="event-card-top">
          <span class="event-day-pill">${ev.dayNumber}</span>
          ${idx === 1 ? `<span class="event-muhurat-tag">Auspicious Muhurat</span>` : ''}
        </div>
        <div class="event-card-image-wrap">
          <img src="${eventImg}" alt="${escapeHtml(ev.title)}" class="event-card-image${imgPosClass}" loading="lazy">
        </div>
        <div class="event-date-str">${ev.dateFormatted}</div>
        <h3 class="event-title">${ev.title}</h3>
        <div class="event-info-list">
          <div class="event-info-item">
            <div class="event-info-content">
              <strong>Time</strong>
              <span>${ev.time}</span>
            </div>
          </div>
          <div class="event-info-item">
            <div class="event-info-content">
              <strong>Venue</strong>
              <span>${ev.venueName}</span>
            </div>
          </div>
        </div>
        <div class="event-actions">
          <a href="${ev.mapLink}" target="_blank" rel="noopener noreferrer" class="btn-sm btn-map">
            <span>Get Directions</span>
          </a>
          <a href="${gCalUrl}" target="_blank" rel="noopener noreferrer" class="btn-sm btn-cal">
            <span>Save Date</span>
          </a>
        </div>
      `;

      eventsContainer.appendChild(card);
    });
  }

  function generateGoogleCalendarUrl(ev) {
    const title = encodeURIComponent(ev.calTitle);
    const details = encodeURIComponent(ev.calDesc);
    const location = encodeURIComponent(ev.venueName);
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${ev.calStart}/${ev.calEnd}&details=${details}&location=${location}`;
  }

  /* ==========================================================================
     7. Wishes Wall
     ========================================================================== */
  function renderWishes() {
    if (!wishesGrid) return;
    const wishes = JSON.parse(localStorage.getItem('anniversary_wishes') || '[]');

    wishesGrid.innerHTML = '';
    wishes.forEach(w => {
      const card = document.createElement('div');
      card.className = 'wish-card';
      card.innerHTML = `
        <div class="wish-header">
          <span class="wish-author">${escapeHtml(w.name)}</span>
          <span class="wish-relation">${escapeHtml(w.relation || 'Family')}</span>
        </div>
        <p class="wish-message">“${escapeHtml(w.message)}”</p>
        <div class="wish-footer">
          <span>${escapeHtml(w.date || 'Recent')}</span>
          <span>❤️ Blessing</span>
        </div>
      `;
      wishesGrid.appendChild(card);
    });
  }

  function initWishes() {
    if (!wishesForm) return;

    wishesForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('wishName').value.trim();
      const relation = document.getElementById('wishRelation').value.trim();
      const message = document.getElementById('wishMessage').value.trim();

      if (!name || !message) {
        alert('Please fill in your name and blessing message.');
        return;
      }

      const newWish = {
        name,
        relation,
        message,
        date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
      };

      const wishes = JSON.parse(localStorage.getItem('anniversary_wishes') || '[]');
      wishes.unshift(newWish);
      localStorage.setItem('anniversary_wishes', JSON.stringify(wishes));

      renderWishes();
      wishesForm.reset();
      showToast('Thank you for your warm blessing!');
    });
  }

  /* ==========================================================================
     8. Photo Keepsake Gallery & Lightbox
     ========================================================================== */
  const galleryItems = [
    { label: "College days & first memories", year: "2001", caption: "Where destiny quietly began" },
    { label: "The Sacred Seven Vows", year: "2002", caption: "Original wedding day sacred mandap" },
    { label: "First road trip in Maruti 800", year: "2003", caption: "Sweet memories and retro cassettes" },
    { label: "Early family celebrations", year: "2005", caption: "Joy and smiles in our first home" },
    { label: "Growing family laughter", year: "2008", caption: "Little footsteps and boundless happiness" },
    { label: "Diwali courtyard illuminated", year: "2011", caption: "Earthen diyas and family traditions" },
    { label: "Summer holiday smiles", year: "2014", caption: "Cherished travel adventures" },
    { label: "Golden family milestone", year: "2016", caption: "Gathered with loved ones and elders" },
    { label: "Kids graduation pride", year: "2022", caption: "Watching our children accomplish milestones" },
    { label: "Silver countdown holiday", year: "2024", caption: "Reflecting on two decades of love" },
    { label: "Family celebration evening", year: "2025", caption: "Togetherness and hearty laughter" },
    { label: "25th Silver Jubilee couple portrait", year: "2027", caption: "Manish & Suman — 25 Years of Us" }
  ];

  function renderGallery() {
    if (!galleryGrid) return;
    galleryGrid.innerHTML = '';

    galleryItems.forEach((item, index) => {
      const slot = document.createElement('div');
      slot.className = 'gallery-slot';
      slot.setAttribute('tabindex', '0');
      slot.setAttribute('role', 'button');
      slot.setAttribute('aria-label', `${item.label} (${item.year})`);

      slot.innerHTML = `
        <svg class="photo-slot-icon" viewBox="0 0 24 24" stroke="currentColor">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <circle cx="8.5" cy="8.5" r="1.5"></circle>
          <polyline points="21 15 16 10 5 21"></polyline>
        </svg>
        <div class="photo-slot-placeholder-text">Photo will be inserted here</div>
        <div class="photo-slot-label">${item.label}</div>
        <div class="photo-slot-dimensions">${item.year}</div>
      `;

      slot.addEventListener('click', () => openLightbox(index));
      slot.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(index);
        }
      });

      galleryGrid.appendChild(slot);
    });
  }

  function openLightbox(index) {
    currentLightboxIndex = index;
    const item = galleryItems[index];

    lightboxTitle.textContent = item.label;
    lightboxMeta.textContent = `${item.year} — ${item.caption}`;
    lightboxModal.classList.add('active');
    lightboxCloseBtn.focus();
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
  if (lightboxPrevBtn) {
    lightboxPrevBtn.addEventListener('click', () => {
      currentLightboxIndex = (currentLightboxIndex - 1 + galleryItems.length) % galleryItems.length;
      openLightbox(currentLightboxIndex);
    });
  }
  if (lightboxNextBtn) {
    lightboxNextBtn.addEventListener('click', () => {
      currentLightboxIndex = (currentLightboxIndex + 1) % galleryItems.length;
      openLightbox(currentLightboxIndex);
    });
  }

  window.addEventListener('keydown', (e) => {
    if (lightboxModal && lightboxModal.classList.contains('active')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft' && lightboxPrevBtn) lightboxPrevBtn.click();
      if (e.key === 'ArrowRight' && lightboxNextBtn) lightboxNextBtn.click();
    }
  });

  /* ==========================================================================
     9. Social Sharing & Copy Link
     ========================================================================== */
  function initSharing() {
    const currentUrl = window.location.href.split('?')[0];
    const shareText = encodeURIComponent(`You are cordially invited to celebrate the 25th Silver Wedding Anniversary of Manish & Suman Tulsian on 21 & 22 Feb 2027 in Mandawa & Jhunjhunu, Rajasthan (#sumanish). View our story and celebration details here: `);

    if (whatsappShareBtn) {
      whatsappShareBtn.href = `https://api.whatsapp.com/send?text=${shareText}${encodeURIComponent(currentUrl)}`;
    }

    if (copyLinkBtn) {
      copyLinkBtn.addEventListener('click', () => {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(currentUrl).then(() => {
            showToast('Invitation link copied!');
          });
        } else {
          showToast(currentUrl);
        }
      });
    }
  }

  function showToast(msg) {
    if (!toastNotice) return;
    toastNotice.textContent = msg;
    toastNotice.classList.add('visible');
    setTimeout(() => {
      toastNotice.classList.remove('visible');
    }, 3200);
  }

  function escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  /* ==========================================================================
     10. Flower Petals Engine (Falling freely from top flowers & surging on scroll)
     ========================================================================== */
  function initPetalsEngine() {
    const canvas = document.getElementById('petalsCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const petalColors = [
      { fill: '#E87A86', shadow: '#B53040' }, // Rose Pink
      { fill: '#D94A56', shadow: '#961725' }, // Velvet Rose
      { fill: '#F8B739', shadow: '#D35400' }, // Saffron Marigold
      { fill: '#F39C12', shadow: '#B85510' }, // Bright Marigold
      { fill: '#FAF6ED', shadow: '#D8CCA8' }, // Champagne Oat
      { fill: '#FCEBD9', shadow: '#E29050' }  // Peach Blossom
    ];

    const BASELINE_COUNT = 12; // Gentle, continuous ambient petals
    const MAX_SCROLL_COUNT = 22; // Subtle extra petals when scroll is in use
    let activePetals = [];
    let isScrolling = false;
    let scrollTimer = null;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let lastScrollSpawnTime = 0;

    // Scroll listener: Detects scroll and gently releases a few more petals seamlessly
    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;
      const delta = Math.abs(currentScrollY - lastScrollY);
      lastScrollY = currentScrollY;
      scrollVelocity = Math.min(delta, 30);
      isScrolling = true;

      const now = performance.now();
      // Rate-limit: spawn 1 petal every 120ms during scroll up to MAX_SCROLL_COUNT
      if (now - lastScrollSpawnTime > 120 && activePetals.length < MAX_SCROLL_COUNT) {
        lastScrollSpawnTime = now;
        activePetals.push(createPetal(true));
      }

      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        isScrolling = false;
        scrollVelocity = 0;
      }, 180);
    }, { passive: true });

    function createPetal(atTopOnly = false, initialIndex = -1) {
      const colorScheme = petalColors[Math.floor(Math.random() * petalColors.length)];
      let startY;
      if (atTopOnly) {
        // Spawn right at the top garland so there is zero delay/gap entering the screen
        startY = -(Math.random() * 26 + 4);
      } else if (initialIndex >= 0) {
        // Distribute initial ambient petals evenly from top to bottom for continuous flow
        const slice = height / BASELINE_COUNT;
        startY = initialIndex * slice + (Math.random() * slice * 0.8);
      } else {
        startY = Math.random() * height;
      }

      return {
        x: Math.random() * width,
        y: startY,
        size: 7 + Math.random() * 7.5,
        vx: (Math.random() - 0.5) * 1.1,
        // Varied fall speeds so petals scatter naturally and never form a horizontal line
        vy: 1.15 + Math.random() * 1.95,
        swayAngle: Math.random() * Math.PI * 2,
        swaySpeed: 0.016 + Math.random() * 0.028,
        swayRadius: 0.65 + Math.random() * 1.3,
        rotX: Math.random() * Math.PI,
        rotY: Math.random() * Math.PI,
        rotZ: Math.random() * Math.PI,
        rotXSpeed: (Math.random() - 0.5) * 0.036,
        rotYSpeed: (Math.random() - 0.5) * 0.026,
        rotZSpeed: (Math.random() - 0.5) * 0.022,
        color: colorScheme.fill,
        shadowColor: colorScheme.shadow,
        opacity: 0.78 + Math.random() * 0.22
      };
    }

    // Populate evenly distributed ambient baseline petals
    for (let i = 0; i < BASELINE_COUNT; i++) {
      activePetals.push(createPetal(false, i));
    }

    function renderPetal(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotZ);
      ctx.scale(Math.cos(p.rotX), Math.sin(p.rotY));
      ctx.globalAlpha = p.opacity;

      // Curved natural petal shape
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.85, -p.size * 0.45, p.size * 0.8, p.size * 0.65, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.65, -p.size * 0.85, -p.size * 0.45, 0, -p.size);
      ctx.fillStyle = p.color;
      ctx.fill();

      // Subtle center vein
      ctx.beginPath();
      ctx.moveTo(0, -p.size * 0.6);
      ctx.lineTo(0, p.size * 0.6);
      ctx.strokeStyle = p.shadowColor;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      ctx.restore();
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      for (let i = activePetals.length - 1; i >= 0; i--) {
        const p = activePetals[i];

        p.swayAngle += p.swaySpeed;
        const currentVx = p.vx + Math.sin(p.swayAngle) * p.swayRadius;
        // Subtle breeze on scroll without clearing the screen into a post-scroll gap
        const currentVy = p.vy + (isScrolling ? (scrollVelocity * 0.012) : 0);

        p.x += currentVx;
        p.y += currentVy;

        p.rotX += p.rotXSpeed;
        p.rotY += p.rotYSpeed;
        p.rotZ += p.rotZSpeed;

        renderPetal(p);

        // Recycle seamlessly at the top garland so falling is 100% continuous
        if (p.y > height + 20) {
          if (activePetals.length > BASELINE_COUNT && !isScrolling) {
            activePetals.splice(i, 1);
          } else {
            p.y = -(Math.random() * 24 + 4);
            p.x = Math.random() * width;
            p.vy = 1.15 + Math.random() * 1.95;
            p.vx = (Math.random() - 0.5) * 1.1;
            p.swayAngle = Math.random() * Math.PI * 2;
          }
        }

        if (p.x < -30) p.x = width + 20;
        else if (p.x > width + 30) p.x = -20;
      }

      requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }

  /* ==========================================================================
     11. 3D Live Velvet-Silk Background Texture Engine
     ========================================================================== */
  function init3DBackgroundTexture() {
    const canvas = document.getElementById('bg3dCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    let targetCamX = 0;
    let targetCamY = 0;
    let camX = 0;
    let camY = 0;

    window.addEventListener('mousemove', (e) => {
      targetCamX = ((e.clientX / width) - 0.5) * 60;
      targetCamY = ((e.clientY / height) - 0.5) * 40;
    }, { passive: true });

    const motes = Array.from({ length: 45 }, () => ({
      x: (Math.random() - 0.5) * 1800,
      y: (Math.random() - 0.5) * 1100,
      z: Math.random() * 600 + 80,
      vz: 0.2 + Math.random() * 0.4,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.15 - Math.random() * 0.25,
      size: 1.2 + Math.random() * 2.4,
      phase: Math.random() * Math.PI * 2
    }));

    const cols = 22;
    const rows = 14;
    const fov = 680;
    let time = 0;

    function project3D(x, y, z) {
      const depth = fov + z;
      if (depth <= 10) return null;
      const scale = fov / depth;
      return {
        x: width * 0.5 + (x - camX) * scale,
        y: height * 0.5 + (y - camY) * scale,
        scale: scale
      };
    }

    function render3DTexture() {
      ctx.clearRect(0, 0, width, height);
      time += 0.014;

      camX += (targetCamX - camX) * 0.03;
      camY += (targetCamY - camY) * 0.03;

      const spanW = Math.max(width * 1.45, 1600);
      const spanH = Math.max(height * 1.45, 1000);
      const stepX = spanW / cols;
      const stepY = spanH / rows;

      const grid = [];
      for (let r = 0; r <= rows; r++) {
        const rowPts = [];
        const wy = (r - rows * 0.5) * stepY;
        for (let c = 0; c <= cols; c++) {
          const wx = (c - cols * 0.5) * stepX;
          const wave1 = Math.sin(c * 0.42 + time) * Math.cos(r * 0.38 - time * 0.75) * 75;
          const wave2 = Math.sin((c + r) * 0.28 - time * 1.15) * 42;
          const wz = 240 + wave1 + wave2;
          const p = project3D(wx, wy, wz);
          rowPts.push({ x: wx, y: wy, z: wz, p: p });
        }
        grid.push(rowPts);
      }

      const lx = Math.sin(time * 0.5) * 0.6;
      const ly = Math.cos(time * 0.4) * 0.4 - 0.3;
      const lz = -0.75;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const v00 = grid[r][c];
          const v10 = grid[r][c + 1];
          const v11 = grid[r + 1][c + 1];
          const v01 = grid[r + 1][c];
          if (!v00.p || !v10.p || !v11.p || !v01.p) continue;

          const ux = v10.x - v00.x;
          const uy = v10.y - v00.y;
          const uz = v10.z - v00.z;
          const vx = v01.x - v00.x;
          const vy = v01.y - v00.y;
          const vz = v01.z - v00.z;

          let nx = uy * vz - uz * vy;
          let ny = uz * vx - ux * vz;
          let nz = ux * vy - uy * vx;
          const len = Math.hypot(nx, ny, nz) || 1;
          nx /= len; ny /= len; nz /= len;

          const dot = nx * lx + ny * ly + nz * lz;
          const light = Math.max(0, Math.min(1, 0.5 + dot * 0.85));

          ctx.beginPath();
          ctx.moveTo(v00.p.x, v00.p.y);
          ctx.lineTo(v10.p.x, v10.p.y);
          ctx.lineTo(v11.p.x, v11.p.y);
          ctx.lineTo(v01.p.x, v01.p.y);
          ctx.closePath();

          if (light > 0.56) {
            const alpha = (light - 0.56) * 0.42;
            ctx.fillStyle = `rgba(232, 136, 82, ${alpha.toFixed(3)})`;
          } else {
            const alpha = (0.56 - light) * 0.48;
            ctx.fillStyle = `rgba(48, 4, 11, ${alpha.toFixed(3)})`;
          }
          ctx.fill();

          // Crisp 3D silk grid outline
          ctx.strokeStyle = `rgba(255, 224, 180, ${(0.07 + light * 0.11).toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();

          // Visible 3D diamond lattice diagonals & center jewel node
          const midTopX = (v00.p.x + v10.p.x) * 0.5;
          const midTopY = (v00.p.y + v10.p.y) * 0.5;
          const midRightX = (v10.p.x + v11.p.x) * 0.5;
          const midRightY = (v10.p.y + v11.p.y) * 0.5;
          const midBotX = (v01.p.x + v11.p.x) * 0.5;
          const midBotY = (v01.p.y + v11.p.y) * 0.5;
          const midLeftX = (v00.p.x + v01.p.x) * 0.5;
          const midLeftY = (v00.p.y + v01.p.y) * 0.5;

          ctx.beginPath();
          ctx.moveTo(midTopX, midTopY);
          ctx.lineTo(midRightX, midRightY);
          ctx.lineTo(midBotX, midBotY);
          ctx.lineTo(midLeftX, midLeftY);
          ctx.closePath();
          ctx.strokeStyle = `rgba(255, 228, 185, ${(0.09 + light * 0.14).toFixed(3)})`;
          ctx.lineWidth = 0.95;
          ctx.stroke();

          const cx = (v00.p.x + v11.p.x) * 0.5;
          const cy = (v00.p.y + v11.p.y) * 0.5;
          ctx.beginPath();
          ctx.arc(cx, cy, 1.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 228, 185, ${(0.12 + light * 0.16).toFixed(3)})`;
          ctx.fill();
        }
      }

      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.x += m.vx + Math.sin(time + m.phase) * 0.25;
        m.y += m.vy;
        m.z -= m.vz;

        if (m.z < 40) m.z = 660;
        if (m.y < -600) m.y = 600;
        if (m.x < -950) m.x = 950;
        if (m.x > 950) m.x = -950;

        const p = project3D(m.x, m.y, m.z);
        if (!p) continue;

        const r = Math.max(0.6, m.size * p.scale);
        const twinkle = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(time * 2.2 + m.phase));
        const depthFade = Math.min(1, (660 - m.z) / 300);

        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 224, 168, ${(twinkle * depthFade * 0.65).toFixed(3)})`;
        ctx.fill();
      }

      requestAnimationFrame(render3DTexture);
    }

    requestAnimationFrame(render3DTexture);
  }

  /* ==========================================================================
     12. Scroll Reveal Observer (Reveal sections & cards as user scrolls down)
     ========================================================================== */
  function initPageScrollReveal() {
    const targets = document.querySelectorAll(
      '.hero-photo-container, .countdown-box, .hero-actions, ' +
      '.section-header, .then-now-card, .event-card, ' +
      '.wishes-form-container, .wish-card, .footer-section .container'
    );

    if (!targets.length) return;

    targets.forEach((el, idx) => {
      el.classList.add('scroll-reveal');
      if (el.classList.contains('event-card') || el.classList.contains('wish-card')) {
        el.style.transitionDelay = `${(idx % 3) * 110}ms`;
      }
    });

    if (!('IntersectionObserver' in window)) {
      targets.forEach(el => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    targets.forEach(el => observer.observe(el));
  }

  /* ==========================================================================
     13. Bootstrap
     ========================================================================== */
  function init() {
    checkSessionEnvelope();
    initComparisonSlider();
    renderCelebrationEvents();
    renderWishes();
    initWishes();
    initSharing();
    init3DBackgroundTexture();
    initPetalsEngine();
    initPageScrollReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
