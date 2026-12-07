/* Waydart Infotech Solutions — Interactive Enterprise Scripts */
document.addEventListener('DOMContentLoaded', () => {
  // Sticky header elevation
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Mobile navigation drawer
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const closeMobileDrawer = () => {
    if (mobileDrawer && mobileDrawer.classList.contains('open')) {
      mobileDrawer.classList.remove('open');
      if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  };
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }

  // Smooth Anchor Scroll & Animated Sliding Nav Indicator (Scroll-Spy)
  const navDesktop = document.querySelector('.nav-desktop');
  const navLinks = Array.from(document.querySelectorAll('.nav-desktop .nav-link'));
  const spySections = Array.from(document.querySelectorAll('section[data-nav]'));

  let navIndicator = null;
  if (navDesktop && navLinks.length > 0) {
    navIndicator = document.createElement('span');
    navIndicator.className = 'nav-indicator';
    navIndicator.setAttribute('aria-hidden', 'true');
    navDesktop.appendChild(navIndicator);
  }

  const moveNavIndicator = (activeLink) => {
    if (!navIndicator || !activeLink || !navDesktop) return;
    const navRect = navDesktop.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    const x = linkRect.left - navRect.left;
    navIndicator.style.width = `${linkRect.width}px`;
    navIndicator.style.transform = `translate3d(${x}px, 0, 0)`;
    navIndicator.style.opacity = '1';
  };

  // Custom RAF Eased Smooth Scroll (works smoothly regardless of OS reduced-motion settings)
  let scrollAnimId = null;
  const smoothScrollTo = (targetY, duration = 780) => {
    if (scrollAnimId) cancelAnimationFrame(scrollAnimId);
    const startY = window.scrollY;
    const diff = targetY - startY;
    if (Math.abs(diff) < 2) return;
    const startTime = performance.now();

    const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = easeInOutCubic(progress);
      window.scrollTo(0, startY + diff * eased);
      if (progress < 1) {
        scrollAnimId = requestAnimationFrame(step);
      } else {
        scrollAnimId = null;
      }
    };
    scrollAnimId = requestAnimationFrame(step);
  };

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const targetEl = document.querySelector(id);
      if (!targetEl) return;
      e.preventDefault();
      closeMobileDrawer();

      const headerOffset = 80;
      const top = Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - headerOffset);
      smoothScrollTo(top, 780);

      // Optional: if link specifies a Kumo hub vertical, focus it
      const hubTarget = anchor.dataset.selectHub;
      if (hubTarget) {
        const matchingCard = document.querySelector(`.kumo-arc-card[data-hub="${hubTarget}"]`);
        if (matchingCard) matchingCard.dispatchEvent(new Event('mouseenter'));
      }
    });
  });

  if (spySections.length > 0 && navLinks.length > 0) {
    const updateActiveNav = () => {
      const scrollPos = window.scrollY + 140;
      let currentId = spySections[0].id;
      spySections.forEach((sec) => {
        if (sec.offsetTop <= scrollPos) {
          currentId = sec.dataset.nav || sec.id;
        }
      });
      let activeLink = navLinks[0];
      navLinks.forEach((link) => {
        const isMatch = link.getAttribute('href') === `#${currentId}`;
        link.classList.toggle('active', isMatch);
        if (isMatch) activeLink = link;
      });
      moveNavIndicator(activeLink);
    };
    window.addEventListener('scroll', updateActiveNav, { passive: true });
    window.addEventListener('resize', () => {
      const activeLink = navLinks.find((l) => l.classList.contains('active')) || navLinks[0];
      moveNavIndicator(activeLink);
    });
    updateActiveNav();
  }

  // Fluid scroll-triggered reveals
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  // Hero Interactive Vertical Stage (Kumo + Zajno motion)
  const stageTriggers = document.querySelectorAll('.stage-trigger');
  const stagePanels = document.querySelectorAll('.stage-panel');
  stageTriggers.forEach((trigger) => {
    const activateStage = () => {
      const target = trigger.dataset.stage;
      stageTriggers.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      stagePanels.forEach((p) => p.classList.remove('active'));
      trigger.classList.add('active');
      trigger.setAttribute('aria-selected', 'true');
      const panel = document.getElementById(target);
      if (panel) panel.classList.add('active');
    };
    trigger.addEventListener('click', activateStage);
    trigger.addEventListener('mouseenter', activateStage);
  });

  // Subtle mouse-driven depth on Hero stage
  const heroSection = document.querySelector('.hero');
  const stageWrap = document.querySelector('.hero-stage-wrap');
  if (heroSection && stageWrap && window.matchMedia('(pointer: fine)').matches) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      stageWrap.style.transform = `translate3d(${x * 8}px, ${y * 8}px, 0)`;
    });
    heroSection.addEventListener('mouseleave', () => {
      stageWrap.style.transform = 'translate3d(0, 0, 0)';
    });
  }

  // Kumo-Inspired Continuous Curved-Arc Sliding Animation + Center Waydart Hub (Seamless Infinite Loop)
  const arcViewport = document.querySelector('.kumo-arc-viewport');
  const arcCards = Array.from(document.querySelectorAll('.kumo-arc-card'));
  const hubPanels = document.querySelectorAll('.kumo-hub-panel');
  const hubCounter = document.querySelector('.kumo-hub-counter');

  if (arcViewport && arcCards.length > 0) {
    const total = arcCards.length; // 10 cards (2 sets of 5) so wrap happens completely off-screen
    let progress = 0;
    let targetSpeed = 0.24;
    let currentSpeed = 0.24;
    let lastTime = performance.now();
    let currentActiveHub = '';

    const activateHub = (card) => {
      const targetId = card.dataset.hub;
      if (targetId === currentActiveHub) return;
      currentActiveHub = targetId;
      const numLabel = card.dataset.num || '01';

      arcCards.forEach((c) => c.classList.toggle('active', c.dataset.hub === targetId));
      hubPanels.forEach((p) => p.classList.remove('active'));

      const panel = document.getElementById(targetId);
      if (panel) panel.classList.add('active');
      if (hubCounter) hubCounter.textContent = `${numLabel} / 05`;
    };

    const renderArc = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      // Smooth velocity easing (no abrupt stop/start)
      currentSpeed += (targetSpeed - currentSpeed) * Math.min(1, dt * 6);
      progress = (progress + dt * currentSpeed) % total;

      const vw = arcViewport.clientWidth || 1200;
      const spacingX = Math.min(vw * 0.225, 275); // balanced spacing for larger background cards

      let closestCard = arcCards[0];
      let minDist = Infinity;

      arcCards.forEach((card, i) => {
        let offset = (i - progress) % total;
        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;

        const absOff = Math.abs(offset);

        // Smoothly fade out on far left (-2.5) and fade in on far right (+2.5) as a complete cycle
        if (absOff > 2.65) {
          card.style.opacity = '0';
          card.style.pointerEvents = 'none';
          return;
        }

        const x = offset * spacingX;
        const y = absOff * absOff * 24 - 28;
        const rotate = offset * 6.5;
        const scale = Math.max(0.8, 1.02 - absOff * 0.06);
        const opacity = absOff > 2.0 ? Math.max(0, 1 - (absOff - 2.0) / 0.65) : 1;

        card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rotate.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(Math.round(10 - absOff * 2));
        card.style.pointerEvents = opacity > 0.2 ? 'auto' : 'none';

        if (absOff < minDist) {
          minDist = absOff;
          closestCard = card;
        }
      });

      if (targetSpeed > 0.05) {
        activateHub(closestCard);
      }

      requestAnimationFrame(renderArc);
    };

    arcCards.forEach((card) => {
      card.addEventListener('mouseenter', () => {
        targetSpeed = 0;
        activateHub(card);
      });
      card.addEventListener('mouseleave', () => {
        targetSpeed = 0.24;
      });
    });

    const centerHub = document.querySelector('.kumo-center-hub');
    if (centerHub) {
      centerHub.addEventListener('mouseenter', () => { targetSpeed = 0; });
      centerHub.addEventListener('mouseleave', () => { targetSpeed = 0.24; });
    }

    requestAnimationFrame(renderArc);
  }

  // Our Approach 4-Step Interactive Pipeline
  const approachSteps = document.querySelectorAll('.approach-step');
  approachSteps.forEach((step) => {
    step.addEventListener('mouseenter', () => {
      approachSteps.forEach((s) => s.classList.remove('active'));
      step.classList.add('active');
    });
  });

  // Technology Ecosystem — Smooth JS-Driven Alternating Infinite Marquee (Left-to-Right & Right-to-Left)
  const marqueeRows = Array.from(document.querySelectorAll('.marquee-row'));
  if (marqueeRows.length > 0) {
    const marqueeState = marqueeRows.map((row, index) => {
      const track = row.querySelector('.marquee-track');
      const group = track?.querySelector('.marquee-group');
      if (!track || !group) return null;

      const baseItems = group.innerHTML;
      while (group.scrollWidth < 1600) {
        group.insertAdjacentHTML('beforeend', baseItems);
      }
      const clone = group.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);

      const isReverse = row.classList.contains('reverse');
      const halfWidth = group.scrollWidth;
      const speed = 42 + (index % 3) * 8; // px per second
      const state = {
        track,
        halfWidth,
        x: isReverse ? -halfWidth : 0,
        dir: isReverse ? 1 : -1, // 1 = left-to-right, -1 = right-to-left
        speed,
        paused: false,
      };

      row.addEventListener('mouseenter', () => { state.paused = true; });
      row.addEventListener('mouseleave', () => { state.paused = false; });
      return state;
    }).filter(Boolean);

    let lastMarqueeTime = performance.now();
    const tickMarquee = (now) => {
      const dt = Math.min(0.05, (now - lastMarqueeTime) / 1000);
      lastMarqueeTime = now;

      marqueeState.forEach((s) => {
        if (s.paused) return;
        s.x += s.dir * s.speed * dt;
        if (s.dir === -1 && s.x <= -s.halfWidth) {
          s.x += s.halfWidth;
        } else if (s.dir === 1 && s.x >= 0) {
          s.x -= s.halfWidth;
        }
        s.track.style.transform = `translate3d(${s.x.toFixed(1)}px, 0, 0)`;
      });

      requestAnimationFrame(tickMarquee);
    };

    requestAnimationFrame(tickMarquee);
  }

  // FAQ Accordions
  const faqButtons = document.querySelectorAll('.faq-question');
  faqButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  // Contact Form Validation & Submission
  const contactForm = document.getElementById('waydart-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }
      const statusBox = document.getElementById('form-status');
      const fullName = contactForm.querySelector('[name="fullName"]')?.value.trim() || 'there';
      const service = contactForm.querySelector('[name="service"]')?.value || 'your enquiry';
      if (statusBox) {
        statusBox.textContent = `Thank you, ${fullName}. Your enquiry regarding "${service}" has been recorded for sales@waydarttech.com. Our team will respond shortly.`;
        statusBox.classList.add('visible');
      }
      contactForm.reset();
    });
  }
});
