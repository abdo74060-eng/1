/**
 * SnapFolio - Bootstrap Only Version
 */

(function() {
  "use strict";

  /**
   * Smooth scrolling for navigation links
   */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  /**
   * Update active navigation link on scroll
   */
  window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.pageYOffset >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });

  /**
   * Contact form handling
   */
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const formData = new FormData(this);
      const name = formData.get('name');
      const email = formData.get('email');
      const subject = formData.get('subject');
      const message = formData.get('message');
      
      const successMessage = document.querySelector('#success-message');
      const errorMessage = document.querySelector('#error-message');
      
      
      successMessage.classList.add('d-none');
      errorMessage.classList.add('d-none');
      
      
      if (!name || !email || !subject || !message) {
        errorMessage.textContent = 'Please fill in all fields.';
        errorMessage.classList.remove('d-none');
        return;
      }
      
      if (!isValidEmail(email)) {
        errorMessage.textContent = 'Please enter a valid email address.';
        errorMessage.classList.remove('d-none');
        return;
      }
      
      
      successMessage.classList.remove('d-none');
      
      
      this.reset();
      
      
      console.log('Contact form submitted:', {
        name: name,
        email: email,
        subject: subject,
        message: message
      });
    });
  }
  
  /**
   * Email validation helper
   */
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Animate progress bars when they come into view
   */
  const observerOptions = {
    threshold: 0.5
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const progressBars = entry.target.querySelectorAll('.progress-bar');
        progressBars.forEach(bar => {
          const width = bar.parentElement.previousElementSibling.querySelector('span:last-child').textContent;
          bar.style.width = width;
        });
      }
    });
  }, observerOptions);

  const skillsSection = document.querySelector('#skills');
  if (skillsSection) {
    observer.observe(skillsSection);
  }

})();
