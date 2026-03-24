/* ============================================
   ⚙️ YOURNAME Portfolio - Main JavaScript
   📁 File: script.js
   🎯 Purpose: Interactions, Animations, UX
   ♿ Accessibility: Keyboard + Screen Reader Friendly
   🔄 Future-Ready: Modular functions for React migration
   ============================================ */

/* ============================================
   🚀 DOM Content Loaded - Safe Start
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  
  // Initialize all features
  initThemeToggle();
  initMobileMenu();
  initSmoothScroll();
  initScrollProgress();
  initTypingEffect();
  initAnimatedCounters();
  initCopyEmail();
  initBackToTop();
  initSkillsFilter();
  initFormHandling();
  initNavbarScroll();
  
  // Set current year in footer
  updateFooterYear();
  
  // Log for debugging
  console.log('✨ Portfolio loaded successfully!');
});

/* ============================================
   🌙 Theme Toggle: Dark/Light Mode
   ============================================ */
function initThemeToggle() {
  const toggleBtn = document.getElementById('themeToggle');
  const htmlEl = document.documentElement;
  
  if (!toggleBtn) return;
  
  // Check localStorage for saved preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  // Set initial theme
  if (savedTheme) {
    htmlEl.setAttribute('data-theme', savedTheme);
  } else if (systemPrefersDark) {
    htmlEl.setAttribute('data-theme', 'dark');
  }
  
  // Toggle click handler
  toggleBtn.addEventListener('click', () => {
    const currentTheme = htmlEl.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlEl.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Optional: Add subtle animation feedback
    toggleBtn.style.transform = 'scale(0.9) rotate(15deg)';
    setTimeout(() => {
      toggleBtn.style.transform = '';
    }, 150);
  });
  
  // Listen for system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      htmlEl.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    }
  });
}

/* ============================================
   📱 Mobile Menu Toggle
   ============================================ */
function initMobileMenu() {
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navLinksItems = document.querySelectorAll('.nav-link');
  
  if (!navToggle || !navLinks) return;
  
  // Toggle menu
  navToggle.addEventListener('click', () => {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', !isExpanded);
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
  });
  
  // Close menu when a link is clicked
  navLinksItems.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.classList.remove('active');
      navLinks.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
  
  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.classList.remove('active');
      navLinks.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
  
  // Close menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('active')) {
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.classList.remove('active');
      navLinks.classList.remove('active');
      document.body.style.overflow = '';
      navToggle.focus();
    }
  });
}

/* ============================================
   🧭 Smooth Scroll + Active Link Highlight
   ============================================ */
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        // Account for fixed navbar height
        const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 70;
        const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - navbarHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
        
        // Update URL hash without jumping
        history.pushState(null, null, targetId);
      }
    });
  });
  
  // Highlight active section on scroll
  const observerOptions = {
    root: null,
    rootMargin: '-50% 0px -50% 0px', // Trigger when section is in middle of viewport
    threshold: 0
  };
  
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        // Update nav links
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);
  
  sections.forEach(section => sectionObserver.observe(section));
}

/* ============================================
   📊 Scroll Progress Bar
   ============================================ */
function initScrollProgress() {
  const progressBar = document.getElementById('scrollProgress');
  if (!progressBar) return;
  
  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    progressBar.style.width = `${scrollPercent}%`;
  };
  
  // Throttle for performance
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateProgress();
        ticking = false;
      });
      ticking = true;
    }
  });
  
  // Initial call
  updateProgress();
}

/* ============================================
   ⌨️ Typing Effect on Hero Title
   ============================================ */
function initTypingEffect() {
  const typingEl = document.getElementById('typingText');
  const roleEl = document.getElementById('roleText');
  
  if (!typingEl) return;
  
  const name = typingEl.textContent.trim();
  const roles = ['Full Stack Developer', 'Freelance Web Designer'];
  let nameIndex = 0;
  let roleIndex = 0;
  let isDeleting = false;
  let isTypingName = true;
  
  const typeSpeed = 100;
  const deleteSpeed = 50;
  const pauseTime = 2000;
  
  function type() {
    if (isTypingName) {
      // Typing/deleting name
      if (isDeleting) {
        typingEl.textContent = name.substring(0, nameIndex - 1);
        nameIndex--;
      } else {
        typingEl.textContent = name.substring(0, nameIndex + 1);
        nameIndex++;
      }
      
      if (!isDeleting && nameIndex === name.length) {
        // Finished typing name, pause then start deleting
        isDeleting = true;
        setTimeout(type, pauseTime);
        return;
      } else if (isDeleting && nameIndex === 0) {
        // Finished deleting name, switch to roles
        isDeleting = false;
        isTypingName = false;
        typeRole();
        return;
      }
    }
    
    const speed = isDeleting ? deleteSpeed : typeSpeed;
    setTimeout(type, speed);
  }
  
  function typeRole() {
    if (!roleEl) return;
    
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      roleEl.textContent = currentRole.substring(0, currentRole.length - 1);
    } else {
      roleEl.textContent = currentRole.substring(0, roleEl.textContent.length + 1);
    }
    
    if (!isDeleting && roleEl.textContent === currentRole) {
      // Pause before deleting role
      setTimeout(() => {
        isDeleting = true;
        typeRole();
      }, pauseTime);
    } else if (isDeleting && roleEl.textContent === '') {
      // Move to next role
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typeRole();
    } else {
      const speed = isDeleting ? deleteSpeed / 2 : typeSpeed / 2;
      setTimeout(typeRole, speed);
    }
  }
  
  // Start typing after a small delay
  setTimeout(type, 500);
}

/* ============================================
   📈 Animated Counters for Stats
   ============================================ */
function initAnimatedCounters() {
  const counters = document.querySelectorAll('.stat-number');
  if (counters.length === 0) return;
  
  const observerOptions = {
    threshold: 0.5, // Trigger when 50% visible
    rootMargin: '0px'
  };
  
  const animateCounter = (el, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16); // ~60fps
    
    const update = () => {
      start += increment;
      if (start < target) {
        el.textContent = Math.floor(start) + '+';
        requestAnimationFrame(update);
      } else {
        el.textContent = target + '+';
      }
    };
    
    update();
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target'), 10);
        if (!isNaN(target)) {
          animateCounter(el, target);
          observer.unobserve(el); // Only animate once
        }
      }
    });
  }, observerOptions);
  
  counters.forEach(counter => observer.observe(counter));
}

/* ============================================
   📋 Copy Email to Clipboard
   ============================================ */
function initCopyEmail() {
  const copyBtn = document.getElementById('copyEmail');
  const email = 'asvrathor@gmail.com';
  
  if (!copyBtn) return;
  
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email);
      
      // Visual feedback
      const originalHTML = copyBtn.innerHTML;
      copyBtn.innerHTML = '<span class="method-icon">✅</span><div><strong>Copied!</strong><span>Email copied to clipboard</span></div>';
      copyBtn.style.borderColor = 'var(--success)';
      
      setTimeout(() => {
        copyBtn.innerHTML = originalHTML;
        copyBtn.style.borderColor = '';
      }, 2000);
      
    } catch (err) {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      
      try {
        document.execCommand('copy');
        copyBtn.innerHTML = '<span class="method-icon">✅</span><div><strong>Copied!</strong><span>Email copied to clipboard</span></div>';
        setTimeout(() => {
          copyBtn.innerHTML = originalHTML;
        }, 2000);
      } catch (err) {
        console.error('Failed to copy email:', err);
      }
      
      document.body.removeChild(textarea);
    }
  });
}

/* ============================================
   🔗 Back to Top Button
   ============================================ */
function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTop');
  if (!backToTopBtn) return;
  
  const toggleVisibility = () => {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  };
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  
  window.addEventListener('scroll', toggleVisibility);
  backToTopBtn.addEventListener('click', scrollToTop);
  
  // Initial check
  toggleVisibility();
}

/* ============================================
   🔍 Skills Filter Functionality
   ============================================ */
function initSkillsFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');
  
  if (filterBtns.length === 0 || skillCards.length === 0) return;
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filter = btn.getAttribute('data-filter');
      
      // Filter skills with animation
      skillCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          // Small animation
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}

/* ============================================
   📬 Contact Form Handling
   ============================================ */
function initFormHandling() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  
  form.addEventListener('submit', async (e) => {
    // Note: FormSubmit.co handles the actual submission
    // This is for UX enhancements only
    
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending... ✨';
    
    // Let FormSubmit handle the rest
    // After redirect back, check for success param
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('success') === '1') {
      showFormSuccess();
    }
  });
  
  // Check for success message on page load
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('success') === '1') {
    showFormSuccess();
    // Clean URL
    history.replaceState(null, null, window.location.pathname);
  }
}

function showFormSuccess() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  
  // Hide form, show success message
  form.innerHTML = `
    <div style="text-align: center; padding: 2rem;">
      <div style="font-size: 3rem; margin-bottom: 1rem;">🎉</div>
      <h3 style="margin-bottom: 0.5rem;">Message Sent!</h3>
      <p style="color: var(--text-secondary); margin-bottom: 1rem;">
        Thank you for reaching out. I'll get back to you soon!
      </p>
      <button class="btn btn-primary" onclick="location.reload()">
        Send Another Message
      </button>
    </div>
  `;
}

/* ============================================
   🧭 Navbar Scroll Effect
   ============================================ */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial check
}

/* ============================================
   📅 Update Footer Year Dynamically
   ============================================ */
function updateFooterYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* ============================================
   🎁 Bonus: Intersection Observer for Fade-In
   ============================================ */
// Optional: Add fade-in animation to sections on scroll
function initFadeInAnimations() {
  const animatedElements = document.querySelectorAll('.project-card, .skill-card, .stat-card');
  
  if (animatedElements.length === 0) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// Uncomment below to enable fade-in animations
// document.addEventListener('DOMContentLoaded', initFadeInAnimations);

/* ============================================
   🛡️ Error Handling & Fallbacks
   ============================================ */
// Global error handler for graceful degradation
window.addEventListener('error', (e) => {
  console.warn('⚠️ Portfolio script error:', e.message);
  // In production, you could send this to a logging service
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (e) => {
  console.warn('⚠️ Unhandled promise rejection:', e.reason);
});

/* ============================================
   🎯 Export Functions for Future React Migration
   ============================================ */
// These can be imported as hooks/utils in React later
if (typeof window !== 'undefined') {
  window.PortfolioUtils = {
    toggleTheme: () => {
      const html = document.documentElement;
      const current = html.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    },
    scrollToSection: (id) => {
      const el = document.getElementById(id);
      if (el) {
        const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 70;
        const pos = el.getBoundingClientRect().top + window.scrollY - navbarHeight;
        window.scrollTo({ top: pos, behavior: 'smooth' });
      }
    },
    copyToClipboard: async (text) => {
      return navigator.clipboard.writeText(text);
    }
  };
}

// ✨ End of script.js - Your portfolio is now fully interactive! 🚀
