/**
 * KAUSHLENDRA SAXENA — BUSINESS ANALYST PORTFOLIO
 * Dynamic Vanilla JavaScript Interactions:
 * 1. Mobile Menu Toggle
 * 2. Sticky Header Styling & Scroll Progress
 * 3. Active Nav Link Tracking
 * 4. 11-Step Case Study Accordions (Expand / Collapse with Smooth Scroll)
 * 5. Accessible One-time Scroll Reveal (IntersectionObserver)
 * 6. Animated KPI Numbers Counting Up
 * 7. Mouse Cursor Spotlight & Card Radial Glow
 * 8. Interactive 3D Card Tilt Effects
 * 9. Copy SQL Query to Clipboard with Visual Feedback
 * 10. Cross-Highlighting Tool Chips & Orbital Badges
 * 11. Interactive Dashboard Gallery Tabs (Sheet 1 / Sheet 2 / Dual View)
 * 12. Full-Resolution Lightbox Modal Viewer
 * 13. Smooth Scrolling Internal Links
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initHeaderScroll();
  initActiveNav();
  initCaseStudyAccordions();
  initScrollReveal();
  initAnimatedCounters();
  initCardSpotlight();
  init3DTilt();
  initCopyQueryButtons();
  initToolChipCrossHighlight();
  initDashboardGalleryTabs();
  initLightbox();
  initSmoothScroll();
});

/**
 * 1. Mobile Navigation Toggle
 */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navDrawer = document.getElementById('mobile-nav-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!menuBtn || !navDrawer) return;

  function toggleMenu(forceClose = false) {
    const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
    const nextState = forceClose ? false : !isExpanded;

    menuBtn.setAttribute('aria-expanded', String(nextState));
    menuBtn.classList.toggle('active', nextState);
    navDrawer.classList.toggle('open', nextState);
    navDrawer.setAttribute('aria-hidden', String(!nextState));
  }

  menuBtn.addEventListener('click', () => toggleMenu());

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => toggleMenu(true));
  });

  document.addEventListener('click', (e) => {
    if (
      navDrawer.classList.contains('open') &&
      !navDrawer.contains(e.target) &&
      !menuBtn.contains(e.target)
    ) {
      toggleMenu(true);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navDrawer.classList.contains('open')) {
      toggleMenu(true);
      menuBtn.focus();
    }
  });
}

/**
 * 2. Sticky Header Scroll Tint
 */
function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;

  function onScroll() {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/**
 * 3. Active Nav Link Tracking on Scroll
 */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link, .mobile-nav-link');

  if (!sections.length || !navLinks.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          const href = link.getAttribute('href');
          if (href === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach((section) => observer.observe(section));
}

/**
 * 4. 11-Step Case Study Accordions (Expand / Collapse)
 */
function initCaseStudyAccordions() {
  const accordionButtons = document.querySelectorAll('.accordion-btn');
  const closeButtons = document.querySelectorAll('.accordion-close-btn');

  accordionButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const drawer = document.getElementById(targetId);
      if (!drawer) return;

      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      const nextState = !isExpanded;

      btn.setAttribute('aria-expanded', String(nextState));
      
      const btnText = btn.querySelector('.btn-text');
      if (btnText) {
        btnText.textContent = nextState
          ? 'Hide 11-Step Business Analyst Case Study'
          : 'View Full 11-Step Business Analyst Case Study';
      }

      if (nextState) {
        drawer.removeAttribute('hidden');
        setTimeout(() => {
          const drawerTop = drawer.getBoundingClientRect().top + window.scrollY - 90;
          window.scrollTo({
            top: drawerTop,
            behavior: 'smooth'
          });
        }, 80);
      } else {
        drawer.setAttribute('hidden', '');
      }
    });
  });

  closeButtons.forEach((closeBtn) => {
    closeBtn.addEventListener('click', () => {
      const targetId = closeBtn.getAttribute('data-target');
      const drawer = document.getElementById(targetId);
      const mainBtn = document.querySelector(`.accordion-btn[data-target="${targetId}"]`);
      
      if (drawer && mainBtn) {
        drawer.setAttribute('hidden', '');
        mainBtn.setAttribute('aria-expanded', 'false');
        
        const btnText = mainBtn.querySelector('.btn-text');
        if (btnText) {
          btnText.textContent = 'View Full 11-Step Business Analyst Case Study';
        }

        const projectCard = mainBtn.closest('.project-card');
        if (projectCard) {
          const cardTop = projectCard.getBoundingClientRect().top + window.scrollY - 90;
          window.scrollTo({
            top: cardTop,
            behavior: 'smooth'
          });
        }
      }
    });
  });
}

/**
 * 5. Accessible One-time Scroll Reveal
 */
function initScrollReveal() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealElements = document.querySelectorAll('.scroll-reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('revealed'));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
}

/**
 * 6. Animated KPI Numbers (Counting up on viewport entry)
 */
function initAnimatedCounters() {
  const counterElements = document.querySelectorAll('.counter-num');
  if (!counterElements.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) return;

  let hasAnimated = false;
  const kpiContainer = document.querySelector('.kpi-strip');
  if (!kpiContainer) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !hasAnimated) {
        hasAnimated = true;
        counterElements.forEach((el) => {
          const targetVal = parseFloat(el.getAttribute('data-val'));
          const isDecimal = el.getAttribute('data-decimal') === '1';
          const duration = 1600;
          const startTime = performance.now();

          function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const currentVal = targetVal * easeProgress;

            if (isDecimal) {
              el.textContent = currentVal.toFixed(1);
            } else if (targetVal >= 1000) {
              el.textContent = Math.floor(currentVal).toLocaleString();
            } else {
              el.textContent = Math.floor(currentVal);
            }

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              if (isDecimal) {
                el.textContent = targetVal.toFixed(1);
              } else if (targetVal >= 1000) {
                el.textContent = targetVal.toLocaleString();
              } else {
                el.textContent = targetVal;
              }
            }
          }

          requestAnimationFrame(updateCounter);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  observer.observe(kpiContainer);
}

/**
 * 7. Mouse Spotlight & Card Radial Glow
 */
function initCardSpotlight() {
  const spotlight = document.getElementById('cursor-spotlight');
  const interactiveCards = document.querySelectorAll('.card-interactive');

  window.addEventListener('mousemove', (e) => {
    if (spotlight) {
      spotlight.style.left = `${e.clientX}px`;
      spotlight.style.top = `${e.clientY}px`;
    }

    interactiveCards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  }, { passive: true });
}

/**
 * 8. Interactive 3D Card Tilt
 */
function init3DTilt() {
  const tiltElements = document.querySelectorAll('.hover-tilt');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  tiltElements.forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      const rotateX = (-y / (rect.height / 2)) * 6;
      const rotateY = (x / (rect.width / 2)) * 6;

      el.style.transform = `perspective(800px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

/**
 * 9. Copy SQL Query Button with Visual Feedback
 */
function initCopyQueryButtons() {
  const copyButtons = document.querySelectorAll('.copy-query-btn');

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const code = btn.getAttribute('data-code');
      if (!code) return;

      try {
        await navigator.clipboard.writeText(code);
        const originalHtml = btn.innerHTML;
        btn.innerHTML = `<svg class="copy-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg><span>Copied!</span>`;
        btn.style.backgroundColor = 'var(--accent-green)';
        btn.style.borderColor = 'var(--accent-green)';
        btn.style.color = '#FFFFFF';

        setTimeout(() => {
          btn.innerHTML = originalHtml;
          btn.style.backgroundColor = '';
          btn.style.borderColor = '';
          btn.style.color = '';
        }, 2000);
      } catch (err) {
        console.warn('Clipboard write error', err);
      }
    });
  });
}

/**
 * 10. Cross-Highlighting Tool Chips & Orbital Badges
 */
function initToolChipCrossHighlight() {
  const toolChips = document.querySelectorAll('.tool-chip[data-skill]');
  
  toolChips.forEach((chip) => {
    const skill = chip.getAttribute('data-skill');
    const orbitalBadge = document.querySelector(`.badge-${skill}`);

    if (orbitalBadge) {
      chip.addEventListener('mouseenter', () => {
        orbitalBadge.style.transform = 'scale(1.2) translateY(-6px)';
        orbitalBadge.style.borderColor = 'var(--accent-primary)';
        orbitalBadge.style.boxShadow = '0 0 25px var(--accent-glow)';
      });

      chip.addEventListener('mouseleave', () => {
        orbitalBadge.style.transform = '';
        orbitalBadge.style.borderColor = '';
        orbitalBadge.style.boxShadow = '';
      });
    }
  });
}

/**
 * 11. Interactive Dashboard Gallery Tabs (Scoped per project gallery)
 */
function initDashboardGalleryTabs() {
  const galleries = document.querySelectorAll('.project-dashboard-gallery');

  galleries.forEach((gallery) => {
    const tabButtons = gallery.querySelectorAll('.gallery-tab-btn');
    const panes = gallery.querySelectorAll('.sheet-display-pane');

    if (!tabButtons.length || !panes.length) return;

    tabButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetSheet = btn.getAttribute('data-sheet');

        tabButtons.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        panes.forEach((pane) => {
          pane.classList.remove('active');
        });

        const targetPane = gallery.querySelector(`#pane-${targetSheet}`);
        if (targetPane) {
          targetPane.classList.add('active');
        }
      });
    });
  });
}

/**
 * 12. Full-Resolution Lightbox Modal Viewer
 */
function initLightbox() {
  const lightboxTriggers = document.querySelectorAll('[data-lightbox]');
  if (!lightboxTriggers.length) return;

  // Create single modal container if not exists
  let modal = document.querySelector('.lightbox-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.className = 'lightbox-modal';
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
      <div class="lightbox-content-box">
        <button class="lightbox-close-btn" aria-label="Close image preview">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
        <img src="" alt="Full Resolution Dashboard Screenshot" class="lightbox-img" />
        <div class="lightbox-footer-caption">
          <span class="lightbox-caption-text text-mono">Power BI Report — Full Resolution View</span>
          <span class="text-muted" style="font-size: 0.75rem;">Press ESC or click anywhere to close</span>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  const modalImg = modal.querySelector('.lightbox-img');
  const closeBtn = modal.querySelector('.lightbox-close-btn');

  modalImg.onerror = function() {
    if (!this.dataset.tried) {
      this.dataset.tried = 'true';
      const rawSrc = this.getAttribute('src');
      if (rawSrc && !rawSrc.startsWith('IMAGES/')) {
        this.src = 'IMAGES/' + rawSrc;
      }
    }
  };

  function openLightbox(src, altText = '') {
    modalImg.dataset.tried = '';
    modalImg.src = src;
    if (altText) {
      const captionText = modal.querySelector('.lightbox-caption-text');
      if (captionText) captionText.textContent = altText;
    }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  lightboxTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const src = trigger.getAttribute('data-lightbox');
      const img = trigger.querySelector('img');
      const altText = img ? img.getAttribute('alt') : 'Power BI Dashboard';
      if (src) openLightbox(src, altText);
    });
  });

  closeBtn.addEventListener('click', closeLightbox);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeLightbox();
    }
  });
}

/**
 * 13. Smooth Scrolling for Internal Links
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || href === '#!') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerHeight = document.getElementById('site-header')?.offsetHeight || 76;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight + 5;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });

        if (history.pushState) {
          history.pushState(null, null, href);
        }
      }
    });
  });
}
