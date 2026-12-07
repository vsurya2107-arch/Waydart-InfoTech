/* Waydart Infotech Solutions — Shared PwC-Style Header + Multi-Tab Mega-Drawer & Interactions */
document.addEventListener('DOMContentLoaded', () => {
  // Determine relative path prefix ("" for root pages, "../" for /services/* or /products/*)
  const mainScript = document.querySelector('script[src*="assets/js/main.js"]');
  const scriptSrc = mainScript ? mainScript.getAttribute('src') : 'assets/js/main.js';
  const base = scriptSrc.startsWith('../') ? '../' : '';

  const path = window.location.pathname.toLowerCase();
  const isHome = path.endsWith('/index.html') || path.endsWith('/') || !path.includes('.html');
  const isServices = path.includes('/services/') || path.includes('what-we-do.html') || path.includes('products');
  const isWho = path.includes('who-we-are.html') || path.includes('industries.html') || path.includes('careers.html');
  const isAbout = path.includes('about-waydart.html');
  const isResources = path.includes('resources.html');
  const isContact = path.includes('contact-us.html');

  // Inject consistent PwC-style Multi-Tab Header & Mega-Drawer on every page
  const headerEl = document.querySelector('.site-header');
  if (headerEl) {
    const extIcon = `<svg class="nav-ext-icon" viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true"><path d="M9.5 2.5H13.5V6.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 9L13.5 2.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M13.5 9.5V12.5C13.5 13.0523 13.0523 13.5 12.5 13.5H3.5C2.94772 13.5 2.5 13.0523 2.5 12.5V3.5C2.5 2.94772 2.94772 2.5 3.5 2.5H6.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    headerEl.innerHTML = `
    <div class="container header-inner">
      <a href="${base}index.html" class="brand-logo" aria-label="Waydart Infotech Solutions Home">
        <img src="${base}assets/images/logo-light.svg" alt="Waydart - Connecting Intelligence">
      </a>

      <nav class="nav-desktop" aria-label="Main Navigation">
        <div class="nav-item">
          <a href="${base}index.html" class="nav-link${isHome ? ' active' : ''}">Home</a>
        </div>
        <div class="nav-item">
          <button type="button" data-mega-panel="panel-what-we-do" class="nav-link${isServices ? ' active' : ''}" aria-expanded="false" aria-controls="what-we-do-drawer">
            What We Do <span class="nav-chevron">&#9662;</span>
          </button>
        </div>
        <div class="nav-item">
          <button type="button" data-mega-panel="panel-who-we-are" class="nav-link${isWho ? ' active' : ''}" aria-expanded="false" aria-controls="what-we-do-drawer">
            Who We Are <span class="nav-chevron">&#9662;</span>
          </button>
        </div>
        <div class="nav-item">
          <button type="button" data-mega-panel="panel-about" class="nav-link${isAbout ? ' active' : ''}" aria-expanded="false" aria-controls="what-we-do-drawer">
            About Waydart <span class="nav-chevron">&#9662;</span>
          </button>
        </div>
        <div class="nav-item">
          <button type="button" data-mega-panel="panel-resources" class="nav-link${isResources ? ' active' : ''}" aria-expanded="false" aria-controls="what-we-do-drawer">
            Resources <span class="nav-chevron">&#9662;</span>
          </button>
        </div>
        <div class="nav-item">
          <a href="${base}contact-us.html" class="nav-link${isContact ? ' active' : ''}">Contact Us ${extIcon}</a>
        </div>
      </nav>

      <div class="header-actions">
        <a href="${base}contact-us.html" class="btn btn-blue btn-sm">Discuss Your Project</a>
        <button class="mobile-toggle" aria-label="Toggle Menu" aria-expanded="false">Menu</button>
      </div>
    </div>

    <div id="what-we-do-drawer" class="mega-drawer" role="region" aria-label="Waydart Navigation Menu">
      <div id="panel-what-we-do" class="pwc-mega-panel active">
        <div class="container">
          <div class="mega-section-head">
            <span class="mega-section-title">Services &amp; Business Verticals</span>
            <button type="button" data-close-mega class="mega-close-btn" aria-label="Close menu">&times;</button>
          </div>
          <div class="pwc-links-grid">
            <a href="${base}services/ai-engineering.html" class="pwc-menu-link">AI Engineering &amp; Digital Transformation ${extIcon}</a>
            <a href="${base}services/software-development-quality-engineering.html" class="pwc-menu-link">Software Development &amp; Quality Engineering ${extIcon}</a>
            <a href="${base}services/sap-enterprise-applications.html" class="pwc-menu-link">SAP Solutions &amp; Enterprise Applications ${extIcon}</a>
            <a href="${base}services/gcc-managed-services.html" class="pwc-menu-link">GCC &amp; Managed Services (Waydart GCC) ${extIcon}</a>
            <a href="${base}services/digital-presence-growth-management.html" class="pwc-menu-link">Digital Presence &amp; Growth Management ${extIcon}</a>
            <a href="${base}what-we-do.html" class="pwc-menu-link">View All Business Verticals ${extIcon}</a>
          </div>

          <div class="mega-section-head mega-section-head--sub">
            <span class="mega-section-title">Products</span>
          </div>
          <div class="pwc-links-grid">
            <a href="${base}products/product-1.html" class="pwc-menu-link">Product 1 (Upcoming Release) ${extIcon}</a>
            <a href="${base}products/product-2.html" class="pwc-menu-link">Product 2 (Upcoming Release) ${extIcon}</a>
            <a href="${base}products.html" class="pwc-menu-link">Explore Digital Products ${extIcon}</a>
          </div>
        </div>
      </div>

      <div id="panel-who-we-are" class="pwc-mega-panel">
        <div class="container">
          <div class="mega-section-head">
            <span class="mega-section-title">Who We Are</span>
            <button type="button" data-close-mega class="mega-close-btn" aria-label="Close menu">&times;</button>
          </div>
          <div class="pwc-links-grid">
            <a href="${base}who-we-are.html" class="pwc-menu-link">Company Profile &amp; Identity ${extIcon}</a>
            <a href="${base}industries.html" class="pwc-menu-link">Industries &amp; Use Cases ${extIcon}</a>
            <a href="${base}careers.html" class="pwc-menu-link">Careers at Waydart ${extIcon}</a>
            <a href="${base}who-we-are.html" class="pwc-menu-link">Target Audience &amp; Partners ${extIcon}</a>
            <a href="${base}who-we-are.html" class="pwc-menu-link">Global Delivery Focus (India, US, DE, FR, MEA) ${extIcon}</a>
            <a href="${base}contact-us.html" class="pwc-menu-link">Contact Our Team ${extIcon}</a>
          </div>
        </div>
      </div>

      <div id="panel-about" class="pwc-mega-panel">
        <div class="container">
          <div class="mega-section-head">
            <span class="mega-section-title">About Waydart</span>
            <button type="button" data-close-mega class="mega-close-btn" aria-label="Close menu">&times;</button>
          </div>
          <div class="pwc-links-grid">
            <a href="${base}about-waydart.html" class="pwc-menu-link">Engineering Possibilities. Enabling Progress. ${extIcon}</a>
            <a href="${base}about-waydart.html" class="pwc-menu-link">Vision, Mission &amp; Core Values ${extIcon}</a>
            <a href="${base}what-we-do.html" class="pwc-menu-link">Five Business Verticals Overview ${extIcon}</a>
            <a href="${base}products.html" class="pwc-menu-link">Digital Product Portfolio ${extIcon}</a>
            <a href="${base}services/gcc-managed-services.html" class="pwc-menu-link">Waydart Global Capability Centre ${extIcon}</a>
            <a href="${base}contact-us.html" class="pwc-menu-link">Discuss Your Project ${extIcon}</a>
          </div>
        </div>
      </div>

      <div id="panel-resources" class="pwc-mega-panel">
        <div class="container">
          <div class="mega-section-head">
            <span class="mega-section-title">Resources &amp; Insights</span>
            <button type="button" data-close-mega class="mega-close-btn" aria-label="Close menu">&times;</button>
          </div>
          <div class="pwc-links-grid">
            <a href="${base}resources.html" class="pwc-menu-link">Ideas, Insights &amp; Perspectives ${extIcon}</a>
            <a href="${base}resources.html" class="pwc-menu-link">Enterprise AI Adoption &amp; Agentic Workflows ${extIcon}</a>
            <a href="${base}resources.html" class="pwc-menu-link">Modern Test Automation &amp; Release Confidence ${extIcon}</a>
            <a href="${base}resources.html" class="pwc-menu-link">Search Visibility Across SEO, GEO &amp; AEO ${extIcon}</a>
            <a href="${base}privacy-policy.html" class="pwc-menu-link">Privacy Policy ${extIcon}</a>
            <a href="${base}terms-of-use.html" class="pwc-menu-link">Terms of Use ${extIcon}</a>
          </div>
        </div>
      </div>
    </div>`;

    const onScroll = () => headerEl.classList.toggle('scrolled', window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // PwC-Style Multi-Tab Click-Triggered Full-Width Mega-Drawer
  const megaTriggers = Array.from(document.querySelectorAll('[data-mega-panel]'));
  const megaDrawer = document.getElementById('what-we-do-drawer');
  const megaPanels = Array.from(document.querySelectorAll('.pwc-mega-panel'));

  const closeMegaDrawer = () => {
    if (!megaDrawer) return;
    megaDrawer.classList.remove('open');
    megaTriggers.forEach((btn) => {
      btn.classList.remove('menu-open');
      btn.setAttribute('aria-expanded', 'false');
    });
  };

  if (megaTriggers.length > 0 && megaDrawer) {
    megaTriggers.forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const panelId = trigger.dataset.megaPanel;
        const isAlreadyOpen = trigger.classList.contains('menu-open') && megaDrawer.classList.contains('open');

        if (isAlreadyOpen) {
          closeMegaDrawer();
          return;
        }

        megaTriggers.forEach((btn) => {
          btn.classList.remove('menu-open');
          btn.setAttribute('aria-expanded', 'false');
        });

        trigger.classList.add('menu-open');
        trigger.setAttribute('aria-expanded', 'true');

        if (megaPanels.length > 0 && panelId) {
          megaPanels.forEach((p) => p.classList.toggle('active', p.id === panelId));
        }

        megaDrawer.classList.add('open');
      });
    });

    megaDrawer.querySelectorAll('[data-close-mega]').forEach((btn) => {
      btn.addEventListener('click', closeMegaDrawer);
    });

    document.addEventListener('click', (e) => {
      const clickedTrigger = megaTriggers.some((t) => t === e.target || t.contains(e.target));
      if (megaDrawer.classList.contains('open') && !megaDrawer.contains(e.target) && !clickedTrigger) {
        closeMegaDrawer();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMegaDrawer();
    });
  }

  // Mobile navigation drawer
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }

  // Staggered Scroll Reveal for Image Cards (PwC Editorial Motion)
  const imageCards = Array.from(document.querySelectorAll('.editorial-card')).filter((c) => c.querySelector('.card-visual'));
  if (imageCards.length > 0) {
    imageCards.forEach((card, idx) => {
      card.classList.add('card-reveal');
      card.style.transitionDelay = `${(idx % 3) * 80}ms`;
    });

    if ('IntersectionObserver' in window) {
      const cardObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
              setTimeout(() => { entry.target.style.transitionDelay = '0ms'; }, 600);
              cardObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
      );
      imageCards.forEach((c) => cardObserver.observe(c));
    } else {
      imageCards.forEach((c) => c.classList.add('in-view'));
    }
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
