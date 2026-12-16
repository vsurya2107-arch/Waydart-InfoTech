/* Waydart Infotech Solutions — Shared PwC-Style Header + Multi-Tab Mega-Drawer & Interactions */
document.addEventListener('DOMContentLoaded', () => {
  // Determine relative path prefix ("" for root pages, "../" for /services/* or /products/*)
  const mainScript = document.querySelector('script[src*="assets/js/main.js"]');
  const scriptSrc = mainScript ? mainScript.getAttribute('src') : 'assets/js/main.js';
  const base = scriptSrc.startsWith('../') ? '../' : '';

  const path = window.location.pathname.toLowerCase();
  const isHome = path.endsWith('/index.html') || path.endsWith('/') || !path.includes('.html');
  const isServices = path.includes('/services/') || path.includes('what-we-do.html') || path.includes('products');
  const isWho = path.includes('who-we-are.html') || path.includes('industries.html') || path.includes('careers.html') || path.includes('target-audience.html') || path.includes('global-delivery.html');
  const isAbout = path.includes('about-waydart.html') || path.includes('vision-mission.html');
  const isResources = path.includes('resources.html') || path.includes('/resources/') || path.includes('privacy-policy.html') || path.includes('terms-of-use.html');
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
        <a href="${base}contact-us.html" class="btn btn-primary btn-pill btn-sm">Discuss Your Project &rarr;</a>
        <button class="mobile-toggle" aria-label="Toggle Menu" aria-expanded="false">Menu</button>
      </div>
    </div>

    <div id="what-we-do-drawer" class="mega-drawer" role="region" aria-label="Waydart Navigation Menu">
      <div id="panel-what-we-do" class="pwc-mega-panel active">
        <div class="container mint-mega-grid mint-mega-grid--3col">
          <div class="mint-mega-intro">
            <span class="mint-kicker">WHAT WE DO</span>
            <h3>End-to-End Technology Solutions for Business Growth</h3>
            <p>We build, modernize and manage technology solutions across AI, Software Engineering, SAP, GCC and Digital Growth.</p>
          </div>
          <div class="mint-mega-box">
            <span class="mint-box-label">Services</span>
            <div class="mint-cards-stack">
              <a href="${base}services/ai-engineering.html" class="mint-card">
                <div class="mint-card-text">
                  <strong>AI Engineering &amp; Digital Transformation</strong>
                  <span>Generative AI, AI agents, LLM apps &amp; RAG workflows</span>
                </div>
                <span class="mint-arrow" aria-hidden="true">&rarr;</span>
              </a>
              <a href="${base}services/software-development-quality-engineering.html" class="mint-card">
                <div class="mint-card-text">
                  <strong>Software Development &amp; Quality Engineering</strong>
                  <span>Web, mobile, SaaS platforms &amp; test automation</span>
                </div>
                <span class="mint-arrow" aria-hidden="true">&rarr;</span>
              </a>
              <a href="${base}services/sap-enterprise-applications.html" class="mint-card">
                <div class="mint-card-text">
                  <strong>SAP Solutions &amp; Enterprise Applications</strong>
                  <span>SAP S/4HANA, BTP, Ariba, Dynamics 365 &amp; Oracle</span>
                </div>
                <span class="mint-arrow" aria-hidden="true">&rarr;</span>
              </a>
              <a href="${base}services/gcc-managed-services.html" class="mint-card">
                <div class="mint-card-text">
                  <strong>GCC &amp; Managed Services</strong>
                  <span>Dedicated engineering teams &amp; Global Capability Centre</span>
                </div>
                <span class="mint-arrow" aria-hidden="true">&rarr;</span>
              </a>
              <a href="${base}services/digital-presence-growth-management.html" class="mint-card">
                <div class="mint-card-text">
                  <strong>Digital Presence &amp; Growth Management</strong>
                  <span>Corporate web, SEO, GEO, AEO &amp; growth analytics</span>
                </div>
                <span class="mint-arrow" aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>

          <div class="mint-mega-box">
            <span class="mint-box-label">Products</span>
            <div class="mint-cards-stack">
              <a href="${base}products/product-1.html" class="mint-card">
                <div class="mint-card-text">
                  <strong>CounselCore</strong>
                  <span>Private, in-house legal intelligence infrastructure that puts your firm in complete custody of its knowledge and AI.</span>
                </div>
                <span class="mint-arrow" aria-hidden="true">&rarr;</span>
              </a>
              <a href="${base}products/product-2.html" class="mint-card">
                <div class="mint-card-text">
                  <strong>CounselCore Services</strong>
                  <span>End-to-end deployment, DMS integration, custom legal workflow engineering, and ongoing assurance for legal teams.</span>
                </div>
                <span class="mint-arrow" aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div id="panel-who-we-are" class="pwc-mega-panel">
        <div class="container mint-mega-grid">
          <div class="mint-mega-intro">
            <span class="mint-kicker">WHO WE ARE</span>
            <h3>Engineering Possibilities. Enabling Progress.</h3>
            <p>Discover our company identity, industry expertise, career opportunities and global delivery across India, US, Germany, France and MEA.</p>
          </div>
          <div class="mint-mega-box">
            <div class="mint-cards-grid">
              <a href="${base}who-we-are.html" class="mint-card">
                <div class="mint-card-text">
                  <strong>Company Profile &amp; Identity</strong>
                  <span>Waydart Infotech Solutions &amp; leadership story</span>
                </div>
                <span class="mint-arrow" aria-hidden="true">&rarr;</span>
              </a>
              <a href="${base}industries.html" class="mint-card">
                <div class="mint-card-text">
                  <strong>Industries &amp; Use Cases</strong>
                  <span>Enterprise transformation across key verticals</span>
                </div>
                <span class="mint-arrow" aria-hidden="true">&rarr;</span>
              </a>
              <a href="${base}careers.html" class="mint-card">
                <div class="mint-card-text">
                  <strong>Careers at Waydart</strong>
                  <span>Join our global digital engineering teams</span>
                </div>
                <span class="mint-arrow" aria-hidden="true">&rarr;</span>
              </a>
              <a href="${base}target-audience.html" class="mint-card">
                <div class="mint-card-text">
                  <strong>Target Audience &amp; Partners</strong>
                  <span>Enterprise, mid-market &amp; growth organisations</span>
                </div>
                <span class="mint-arrow" aria-hidden="true">&rarr;</span>
              </a>
              <a href="${base}global-delivery.html" class="mint-card">
                <div class="mint-card-text">
                  <strong>Global Delivery Focus</strong>
                  <span>India, US, Germany, France &amp; MEA presence</span>
                </div>
                <span class="mint-arrow" aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div id="panel-about" class="pwc-mega-panel">
        <div class="container mint-mega-grid">
          <div class="mint-mega-intro">
            <span class="mint-kicker">WAYDART INFOTECH</span>
            <h3>Built for Precision, Quality &amp; Lasting Impact</h3>
            <p>Explore our vision, mission, four-stage delivery approach, digital products and dedicated engineering centres.</p>
          </div>
          <div class="mint-mega-box">
            <div class="mint-cards-grid">
              <a href="${base}about-waydart.html" class="mint-card">
                <div class="mint-card-text">
                  <strong>About Waydart</strong>
                  <span>Engineering possibilities &amp; enabling progress</span>
                </div>
                <span class="mint-arrow" aria-hidden="true">&rarr;</span>
              </a>
              <a href="${base}vision-mission.html" class="mint-card">
                <div class="mint-card-text">
                  <strong>Vision, Mission &amp; Core Values</strong>
                  <span>Innovation, Quality, Integration &amp; Scalability</span>
                </div>
                <span class="mint-arrow" aria-hidden="true">&rarr;</span>
              </a>
              <a href="${base}what-we-do.html" class="mint-card">
                <div class="mint-card-text">
                  <strong>Five Business Verticals</strong>
                  <span>Complete overview of enterprise capabilities</span>
                </div>
                <span class="mint-arrow" aria-hidden="true">&rarr;</span>
              </a>
              <a href="${base}products.html" class="mint-card">
                <div class="mint-card-text">
                  <strong>Digital Product Portfolio</strong>
                  <span>CounselCore &amp; CounselCore Services</span>
                </div>
                <span class="mint-arrow" aria-hidden="true">&rarr;</span>
              </a>
              <a href="${base}contact-us.html" class="mint-card">
                <div class="mint-card-text">
                  <strong>Discuss Your Project</strong>
                  <span>Connect with our engineering &amp; advisory team</span>
                </div>
                <span class="mint-arrow" aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div id="panel-resources" class="pwc-mega-panel">
        <div class="container mint-mega-grid">
          <div class="mint-mega-intro">
            <span class="mint-kicker">RESOURCES &amp; INSIGHTS</span>
            <h3>Ideas, Engineering Perspectives &amp; Guides</h3>
            <p>Read our latest insights on enterprise AI adoption, automated quality engineering and search visibility.</p>
          </div>
          <div class="mint-mega-box">
            <div class="mint-cards-grid">
              <a href="${base}resources.html" class="mint-card">
                <div class="mint-card-text">
                  <strong>Ideas, Insights &amp; Perspectives</strong>
                  <span>All technology briefings &amp; articles</span>
                </div>
                <span class="mint-arrow" aria-hidden="true">&rarr;</span>
              </a>
              <a href="${base}resources/enterprise-ai-adoption.html" class="mint-card">
                <div class="mint-card-text">
                  <strong>Enterprise AI Adoption</strong>
                  <span>Agentic workflows, RAG &amp; production AI</span>
                </div>
                <span class="mint-arrow" aria-hidden="true">&rarr;</span>
              </a>
              <a href="${base}resources/modern-test-automation.html" class="mint-card">
                <div class="mint-card-text">
                  <strong>Modern Test Automation</strong>
                  <span>Continuous quality &amp; release confidence</span>
                </div>
                <span class="mint-arrow" aria-hidden="true">&rarr;</span>
              </a>
              <a href="${base}resources/search-visibility-seo-geo-aeo.html" class="mint-card">
                <div class="mint-card-text">
                  <strong>Search Visibility (SEO, GEO, AEO)</strong>
                  <span>Organic growth across search &amp; AI engines</span>
                </div>
                <span class="mint-arrow" aria-hidden="true">&rarr;</span>
              </a>
              <a href="${base}privacy-policy.html" class="mint-card">
                <div class="mint-card-text">
                  <strong>Privacy &amp; Terms</strong>
                  <span>Data protection &amp; governance policies</span>
                </div>
                <span class="mint-arrow" aria-hidden="true">&rarr;</span>
              </a>
            </div>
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

  // Ensure consistent Mobile Navigation Drawer with interactive dropdowns on ALL 18 pages
  let mobileDrawer = document.querySelector('.mobile-drawer');
  if (!mobileDrawer) {
    mobileDrawer = document.createElement('div');
    mobileDrawer.className = 'mobile-drawer';
    mobileDrawer.setAttribute('aria-label', 'Mobile Navigation');
    document.body.appendChild(mobileDrawer);
  }
  mobileDrawer.innerHTML = `
    <div class="mobile-drawer-head">
      <a href="${base}index.html" class="brand-logo" aria-label="Waydart Infotech Solutions Home">
        <img src="${base}assets/images/logo-light.svg" alt="Waydart - Connecting Intelligence">
      </a>
      <button type="button" class="mobile-drawer-close" aria-label="Close Menu">&times;</button>
    </div>
    <div class="mobile-drawer-body">
      <a href="${base}index.html" class="mobile-nav-link">Home</a>

    <div class="mobile-acc-group">
      <button type="button" class="mobile-nav-link mobile-acc-btn" aria-expanded="false">
        <span>What We Do</span><span class="mobile-acc-chevron">&#9662;</span>
      </button>
      <div class="mobile-sub-list">
        <span class="mobile-sub-label">Services &amp; Verticals</span>
        <a href="${base}services/ai-engineering.html">AI Engineering &amp; Digital Transformation</a>
        <a href="${base}services/software-development-quality-engineering.html">Software Development &amp; Quality Engineering</a>
        <a href="${base}services/sap-enterprise-applications.html">SAP Solutions &amp; Enterprise Applications</a>
        <a href="${base}services/gcc-managed-services.html">GCC &amp; Managed Services (Waydart GCC)</a>
        <a href="${base}services/digital-presence-growth-management.html">Digital Presence &amp; Growth Management</a>
        <a href="${base}what-we-do.html">View All Business Verticals</a>
        <span class="mobile-sub-label">Products</span>
        <a href="${base}products/product-1.html">CounselCore &mdash; Sovereign Legal AI</a>
        <a href="${base}products/product-2.html">CounselCore Services &mdash; Implementation &amp; Ops</a>
        <a href="${base}products.html">Explore Digital Products</a>
      </div>
    </div>

    <div class="mobile-acc-group">
      <button type="button" class="mobile-nav-link mobile-acc-btn" aria-expanded="false">
        <span>Who We Are</span><span class="mobile-acc-chevron">&#9662;</span>
      </button>
      <div class="mobile-sub-list">
        <a href="${base}who-we-are.html">Company Profile &amp; Identity</a>
        <a href="${base}industries.html">Industries &amp; Use Cases</a>
        <a href="${base}careers.html">Careers at Waydart</a>
        <a href="${base}target-audience.html">Target Audience &amp; Partners</a>
        <a href="${base}global-delivery.html">Global Delivery Focus</a>
      </div>
    </div>

    <div class="mobile-acc-group">
      <button type="button" class="mobile-nav-link mobile-acc-btn" aria-expanded="false">
        <span>About Waydart</span><span class="mobile-acc-chevron">&#9662;</span>
      </button>
      <div class="mobile-sub-list">
        <a href="${base}about-waydart.html">Engineering Possibilities. Enabling Progress.</a>
        <a href="${base}vision-mission.html">Vision, Mission &amp; Core Values</a>
        <a href="${base}what-we-do.html">Five Business Verticals Overview</a>
        <a href="${base}products.html">Digital Product Portfolio</a>
        <a href="${base}services/gcc-managed-services.html">Waydart Global Capability Centre</a>
      </div>
    </div>

    <div class="mobile-acc-group">
      <button type="button" class="mobile-nav-link mobile-acc-btn" aria-expanded="false">
        <span>Resources</span><span class="mobile-acc-chevron">&#9662;</span>
      </button>
      <div class="mobile-sub-list">
        <a href="${base}resources.html">Ideas, Insights &amp; Perspectives</a>
        <a href="${base}resources/enterprise-ai-adoption.html">Enterprise AI Adoption &amp; Agentic Workflows</a>
        <a href="${base}resources/modern-test-automation.html">Modern Test Automation &amp; Release Confidence</a>
        <a href="${base}resources/search-visibility-seo-geo-aeo.html">Search Visibility Across SEO, GEO &amp; AEO</a>
        <a href="${base}privacy-policy.html">Privacy Policy</a>
        <a href="${base}terms-of-use.html">Terms of Use</a>
      </div>
    </div>

    <a href="${base}contact-us.html" class="mobile-nav-link">Contact Us</a>
    <div style="padding-top: 20px;">
      <a href="${base}contact-us.html" class="btn btn-primary" style="width: 100%; justify-content: center;">Discuss Your Project &rarr;</a>
    </div>
    </div>
  `;

  const mobileToggle = document.querySelector('.mobile-toggle');
  if (mobileToggle && mobileDrawer) {
    const closeMobileDrawer = () => {
      mobileDrawer.classList.remove('open');
      mobileToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    const closeBtn = mobileDrawer.querySelector('.mobile-drawer-close');
    if (closeBtn) closeBtn.addEventListener('click', closeMobileDrawer);

    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Interactive accordion dropdowns inside mobile drawer
    mobileDrawer.querySelectorAll('.mobile-acc-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const group = btn.closest('.mobile-acc-group');
        const wasOpen = group.classList.contains('open');
        mobileDrawer.querySelectorAll('.mobile-acc-group').forEach((g) => {
          g.classList.remove('open');
          const b = g.querySelector('.mobile-acc-btn');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          group.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileDrawer);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860 && mobileDrawer.classList.contains('open')) {
        closeMobileDrawer();
      }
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

  // Smooth Slow-Running Technology Marquee (supports left & right directions across all browsers)
  document.querySelectorAll('.tech-marquee-wrap').forEach((wrap) => {
    const track = wrap.querySelector('.tech-marquee-track');
    if (!track) return;
    const isRight = wrap.dataset.marqueeDir === 'right';
    let offset = null;
    let paused = false;
    const speed = 0.48; // Slow, calm px per frame

    wrap.addEventListener('mouseenter', () => { paused = true; });
    wrap.addEventListener('mouseleave', () => { paused = false; });
    wrap.addEventListener('touchstart', () => { paused = true; }, { passive: true });
    wrap.addEventListener('touchend', () => { paused = false; });

    const step = () => {
      const half = track.scrollWidth / 2;
      if (half > 0) {
        if (offset === null) offset = isRight ? half : 0;
        if (!paused) {
          if (isRight) {
            offset -= speed;
            if (offset <= 0) offset += half;
          } else {
            offset += speed;
            if (offset >= half) offset -= half;
          }
          track.style.transform = `translate3d(-${offset}px, 0, 0)`;
        }
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });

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

  // Mobile Horizontal Carousel Progress & Dots for 5 Services Strip
  const vStrip = document.querySelector('.verticals-strip-5');
  const vFill = document.getElementById('v-carousel-fill');
  const vDots = document.querySelectorAll('.v-carousel-dot');
  if (vStrip && vDots.length) {
    const vCards = vStrip.querySelectorAll('.v-strip-card');
    const syncCarouselUI = () => {
      const maxScroll = Math.max(1, vStrip.scrollWidth - vStrip.clientWidth);
      const ratio = Math.min(1, Math.max(0, vStrip.scrollLeft / maxScroll));
      const idx = Math.min(vDots.length - 1, Math.round(ratio * (vDots.length - 1)));
      if (vFill) vFill.style.width = `${((idx + 1) / vDots.length) * 100}%`;
      vDots.forEach((d, i) => d.classList.toggle('active', i === idx));
    };
    vStrip.addEventListener('scroll', syncCarouselUI, { passive: true });
    vDots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        if (vCards[idx]) {
          vStrip.scrollTo({ left: vCards[idx].offsetLeft - vStrip.offsetLeft, behavior: 'smooth' });
        }
      });
    });
  }
});
