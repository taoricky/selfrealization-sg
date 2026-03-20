import { renderHome } from './pages/home.js';
import { renderAbout } from './pages/about.js';
import { renderTraining } from './pages/training.js';
import { renderEvents } from './pages/events.js';
import { renderContact } from './pages/contact.js';

// =============================================
// Router
// =============================================
const routes = {
  '/': { render: renderHome, title: 'Self Realization Fellowship Pte. Ltd. | Events & Training' },
  '/about': { render: renderAbout, title: 'About Us — Self Realization Fellowship' },
  '/training': { render: renderTraining, title: 'Training Programs — Self Realization Fellowship' },
  '/events': { render: renderEvents, title: 'Events — Self Realization Fellowship' },
  '/contact': { render: renderContact, title: 'Contact — Self Realization Fellowship' },
};

function getRoute(pathname) {
  // Normalize: remove trailing slash except for root
  let path = pathname.replace(/\/$/, '') || '/';
  return routes[path] || routes['/'];
}

function navigateTo(url) {
  history.pushState(null, null, url);
  renderPage();
}

function renderPage() {
  const route = getRoute(window.location.pathname);
  const pageContent = document.getElementById('page-content');
  
  // Update page title
  document.title = route.title;
  
  // Render content
  pageContent.innerHTML = route.render();
  pageContent.classList.remove('page-enter');
  // Force reflow to restart animation
  void pageContent.offsetWidth;
  pageContent.classList.add('page-enter');
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'instant' });
  
  // Update active nav state
  updateActiveNav();
  
  // Initialize scroll reveal
  initScrollReveal();
  
  // Re-bind any SPA links inside page content
  bindSPALinks(pageContent);
}

// =============================================
// Navigation
// =============================================
function updateActiveNav() {
  const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
  document.querySelectorAll('.nav-link').forEach(link => {
    const page = link.getAttribute('data-page');
    if (!page) return;
    const linkPath = page === 'home' ? '/' : `/${page}`;
    link.classList.toggle('active', linkPath === currentPath);
  });
}

function bindSPALinks(container) {
  container.querySelectorAll('a[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.getAttribute('data-page');
      const path = page === 'home' ? '/' : `/${page}`;
      
      // Close mobile menu if open
      closeMobileMenu();
      
      navigateTo(path);
    });
  });
}

// =============================================
// Mobile Menu
// =============================================
function closeMobileMenu() {
  const nav = document.getElementById('main-nav');
  const btn = document.getElementById('mobile-menu-btn');
  nav.classList.remove('open');
  btn.classList.remove('open');
  document.body.style.overflow = '';
}

function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const nav = document.getElementById('main-nav');
  
  btn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    btn.classList.toggle('open');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
  
  // Handle dropdown toggles on mobile
  document.querySelectorAll('.has-dropdown > .nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        link.parentElement.classList.toggle('open');
      }
    });
  });
}

// =============================================
// Header Scroll Effect
// =============================================
function initHeaderScroll() {
  const header = document.getElementById('site-header');
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    header.classList.toggle('scrolled', scrollY > 50);
    lastScroll = scrollY;
  }, { passive: true });
}

// =============================================
// Scroll Reveal Animation
// =============================================
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px',
  });
  
  reveals.forEach(el => observer.observe(el));
}

// =============================================
// Form Handling
// =============================================
function initFormHandlers() {
  document.addEventListener('submit', (e) => {
    const form = e.target;
    if (form.id === 'contact-form' || form.id === 'training-inquiry-form') {
      e.preventDefault();
      
      // Simple UI feedback
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;
      
      setTimeout(() => {
        btn.textContent = '✓ Sent Successfully!';
        btn.style.background = 'var(--color-success)';
        btn.style.boxShadow = '0 4px 16px rgba(46,204,113,0.3)';
        
        setTimeout(() => {
          form.reset();
          btn.textContent = originalText;
          btn.disabled = false;
          btn.style.background = '';
          btn.style.boxShadow = '';
        }, 2500);
      }, 1200);
    }
  });
}

// =============================================
// Initialize Application
// =============================================
function init() {
  // Handle back/forward navigation
  window.addEventListener('popstate', renderPage);
  
  // Bind SPA links in the static header & footer
  bindSPALinks(document.getElementById('site-header'));
  bindSPALinks(document.getElementById('site-footer'));
  
  // Initialize components
  initMobileMenu();
  initHeaderScroll();
  initFormHandlers();
  
  // Render initial page
  renderPage();
}

// Start when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
