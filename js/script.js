/* ================================================
   DEVCRAFT STUDIOS - PROFESSIONAL PORTFOLIO
   Main JavaScript File
   ================================================ */

// ===== DOM CONTENT LOADED =====
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initSmoothScroll();
    initScrollAnimations();
    initActiveNavigation();
    initBackToTop();
    initFormValidation();
    initCounter();
    initPreloader();
  });
  
  // ===== SMOOTH SCROLLING =====
  function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
      link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Skip if it's just "#"
        if (href === '#') {
          e.preventDefault();
          return;
        }
        
        const target = document.querySelector(href);
        
        if (target) {
          e.preventDefault();
          
          const headerOffset = 80;
          const elementPosition = target.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
          
          // Close mobile menu if open
          const navbarCollapse = document.querySelector('.navbar-collapse');
          if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            const bsCollapse = new bootstrap.Collapse(navbarCollapse);
            bsCollapse.hide();
          }
        }
      });
    });
  }
  
  // ===== SCROLL ANIMATIONS =====
  function initScrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);
    
    // Observe all elements with animate-on-scroll class
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));
  }
  
  // ===== ACTIVE NAVIGATION =====
  function initActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    window.addEventListener('scroll', function() {
      let current = '';
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= (sectionTop - 100)) {
          current = section.getAttribute('id');
        }
      });
      
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
      
      // Highlight current page in navigation
      const currentPage = window.location.pathname.split('/').pop() || 'index.html';
      navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
          link.classList.add('active');
        }
      });
    });
  }
  
  // ===== BACK TO TOP BUTTON =====
  function initBackToTop() {
    const backToTopBtn = document.querySelector('.back-to-top');
    
    if (backToTopBtn) {
      window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
          backToTopBtn.classList.add('visible');
        } else {
          backToTopBtn.classList.remove('visible');
        }
      });
      
      backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
    }
  }
  
  // ===== FORM VALIDATION =====
  function initFormValidation() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
      contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Clear previous errors
        clearErrors();
        
        let isValid = true;
        
        // Validate name
        if (name === '') {
          showError('name', 'Please enter your name');
          isValid = false;
        } else if (name.length < 3) {
          showError('name', 'Name must be at least 3 characters');
          isValid = false;
        }
        
        // Validate email
        if (email === '') {
          showError('email', 'Please enter your email');
          isValid = false;
        } else if (!isValidEmail(email)) {
          showError('email', 'Please enter a valid email address');
          isValid = false;
        }
        
        // Validate phone
        if (phone === '') {
          showError('phone', 'Please enter your phone number');
          isValid = false;
        } else if (!isValidPhone(phone)) {
          showError('phone', 'Please enter a valid phone number');
          isValid = false;
        }
        
        // Validate message
        if (message === '') {
          showError('message', 'Please enter your message');
          isValid = false;
        } else if (message.length < 10) {
          showError('message', 'Message must be at least 10 characters');
          isValid = false;
        }
        
        // If form is valid, show success message
        if (isValid) {
          showSuccessMessage();
          contactForm.reset();
        }
      });
    }
  }
  
  // Helper function to show error
  function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message text-danger mt-1 small';
    errorDiv.textContent = message;
    field.classList.add('is-invalid');
    field.parentElement.appendChild(errorDiv);
  }
  
  // Helper function to clear errors
  function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(error => error.remove());
    
    const invalidFields = document.querySelectorAll('.is-invalid');
    invalidFields.forEach(field => field.classList.remove('is-invalid'));
  }
  
  // Helper function to validate email
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
  
  // Helper function to validate phone
  function isValidPhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
  }
  
  // Helper function to show success message
  function showSuccessMessage() {
    const successDiv = document.createElement('div');
    successDiv.className = 'alert alert-success mt-3';
    successDiv.innerHTML = `
      <strong>Success!</strong> Your message has been sent successfully. We'll get back to you soon.
    `;
    
    const form = document.getElementById('contactForm');
    form.parentElement.insertBefore(successDiv, form);
    
    // Remove success message after 5 seconds
    setTimeout(() => {
      successDiv.remove();
    }, 5000);
    
    // Scroll to success message
    successDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  
  // ===== COUNTER ANIMATION =====
  function initCounter() {
    const counters = document.querySelectorAll('.stat-number');
    
    const animateCounter = (counter) => {
      const target = parseInt(counter.getAttribute('data-target'));
      const duration = 2000; // 2 seconds
      const increment = target / (duration / 16); // 60fps
      let current = 0;
      
      const updateCounter = () => {
        current += increment;
        if (current < target) {
          counter.textContent = Math.floor(current) + '+';
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target + '+';
        }
      };
      
      updateCounter();
    };
    
    // Intersection Observer for counters
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
          animateCounter(entry.target);
          entry.target.classList.add('counted');
        }
      });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => counterObserver.observe(counter));
  }
  
  // ===== PRELOADER =====
  function initPreloader() {
    const preloader = document.querySelector('.preloader');
    
    if (preloader) {
      window.addEventListener('load', function() {
        setTimeout(() => {
          preloader.classList.add('hidden');
        }, 500);
      });
    }
  }
  
  // ===== NAVBAR SCROLL EFFECT =====
  window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 50) {
      navbar.style.boxShadow = '0 4px 20px rgba(10, 37, 64, 0.1)';
    } else {
      navbar.style.boxShadow = '0 4px 12px rgba(10, 37, 64, 0.08)';
    }
  });
  
  // ===== PORTFOLIO FILTER (Optional Enhancement) =====
  function initPortfolioFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-card');
    
    if (filterButtons.length > 0) {
      filterButtons.forEach(button => {
        button.addEventListener('click', function() {
          // Remove active class from all buttons
          filterButtons.forEach(btn => btn.classList.remove('active'));
          
          // Add active class to clicked button
          this.classList.add('active');
          
          // Get filter value
          const filterValue = this.getAttribute('data-filter');
          
          // Filter portfolio items
          portfolioItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
              item.style.display = 'block';
              setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
              }, 10);
            } else {
              item.style.opacity = '0';
              item.style.transform = 'scale(0.8)';
              setTimeout(() => {
                item.style.display = 'none';
              }, 300);
            }
          });
        });
      });
    }
  }
  
  // ===== INPUT FOCUS EFFECTS =====
  document.querySelectorAll('.form-control').forEach(input => {
    input.addEventListener('focus', function() {
      this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
      if (this.value === '') {
        this.parentElement.classList.remove('focused');
      }
    });
  });
  
  // ===== TYPED TEXT EFFECT (Optional for Hero Section) =====
  function initTypedEffect() {
    const typedElement = document.querySelector('.typed-text');
    
    if (typedElement) {
      const words = typedElement.getAttribute('data-words').split(',');
      let wordIndex = 0;
      let charIndex = 0;
      let isDeleting = false;
      const typingSpeed = 150;
      const deletingSpeed = 100;
      const delayBetweenWords = 2000;
      
      function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
          typedElement.textContent = currentWord.substring(0, charIndex - 1);
          charIndex--;
        } else {
          typedElement.textContent = currentWord.substring(0, charIndex + 1);
          charIndex++;
        }
        
        if (!isDeleting && charIndex === currentWord.length) {
          isDeleting = true;
          setTimeout(type, delayBetweenWords);
          return;
        }
        
        if (isDeleting && charIndex === 0) {
          isDeleting = false;
          wordIndex = (wordIndex + 1) % words.length;
        }
        
        const speed = isDeleting ? deletingSpeed : typingSpeed;
        setTimeout(type, speed);
      }
      
      type();
    }
  }
  
  // Initialize typed effect if element exists
  initTypedEffect();
  
  // ===== CONSOLE MESSAGE =====
  console.log('%cDevCraft Studios', 'color: #00D9FF; font-size: 24px; font-weight: bold;');
  console.log('%cProfessional Web Development Services', 'color: #0A2540; font-size: 14px;');
  console.log('%cWebsite developed with ❤️', 'color: #64748B; font-size: 12px;');