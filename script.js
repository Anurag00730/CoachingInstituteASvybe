/* ==========================================================================
   INTERACTIVE JS FUNCTIONS - COACHING ACADEMY
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Header Scroll Effect
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNavClose = document.getElementById('mobileNavClose');
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavOverlay = document.getElementById('mobileNavOverlay');
  const mobileNavLinksList = document.querySelectorAll('.mobile-nav-links a');

  const toggleMobileMenu = (open) => {
    if (open) {
      mobileNav.classList.add('open');
      mobileNavOverlay.classList.add('open');
      document.body.style.overflow = 'hidden'; // prevent background scrolling
    } else {
      mobileNav.classList.remove('open');
      mobileNavOverlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  };

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => toggleMobileMenu(true));
  }

  if (mobileNavClose) {
    mobileNavClose.addEventListener('click', () => toggleMobileMenu(false));
  }

  if (mobileNavOverlay) {
    mobileNavOverlay.addEventListener('click', () => toggleMobileMenu(false));
  }

  mobileNavLinksList.forEach(link => {
    link.addEventListener('click', () => toggleMobileMenu(false));
  });

  // 3. Scroll Reveal Animation Trigger
  const reveals = document.querySelectorAll('.reveal');
  const revealOnScroll = () => {
    reveals.forEach(reveal => {
      const windowHeight = window.innerHeight;
      const elementTop = reveal.getBoundingClientRect().top;
      const elementVisible = 150; // trigger offset
      
      if (elementTop < windowHeight - elementVisible) {
        reveal.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Trigger once on load in case elements are already visible

  // 4. JS Stats Counter Animation
  const statsSection = document.querySelector('.stats-bar');
  const statNumbers = document.querySelectorAll('.stat-number');
  let counterStarted = false;

  const startCounters = () => {
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'), 10);
      const suffix = stat.getAttribute('data-suffix') || '';
      const duration = 2000; // Total duration in ms
      const startTime = performance.now();

      const updateCounter = (currentTime) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        
        // Easing out function for smoother finish
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(easeProgress * target);
        
        // Format thousands with commas
        stat.textContent = currentValue.toLocaleString() + suffix;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          stat.textContent = target.toLocaleString() + suffix;
        }
      };

      requestAnimationFrame(updateCounter);
    });
  };

  // Run stats counter when stats bar is in viewport
  if (statsSection && statNumbers.length > 0) {
    const observerOptions = {
      root: null,
      threshold: 0.2
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !counterStarted) {
          counterStarted = true;
          startCounters();
          observer.unobserve(entry.target); // trigger once only
        }
      });
    }, observerOptions);

    statsObserver.observe(statsSection);
  }

  // 5. JS Course Tab Switcher
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetPanelId = btn.getAttribute('data-tab');

      // Update active states in buttons
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Update active states in panels
      tabPanels.forEach(panel => {
        panel.classList.remove('active');
        if (panel.id === targetPanelId) {
          panel.classList.add('active');
        }
      });
    });
  });

  // 6. JS FAQ Accordion Section (Smooth Max-Height Transition)
  const faqTriggers = document.querySelectorAll('.faq-trigger');

  faqTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const faqItem = trigger.closest('.faq-item');
      const faqContent = faqItem.querySelector('.faq-content');
      const isActive = faqItem.classList.contains('active');

      // Close all other FAQ items first
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        item.querySelector('.faq-content').style.maxHeight = null;
      });

      // Toggle current item
      if (!isActive) {
        faqItem.classList.add('active');
        faqContent.style.maxHeight = faqContent.scrollHeight + 'px';
      }
    });
  });

  // 7. Form Submission & WhatsApp Redirect
  const bookingForm = document.getElementById('demoBookingForm');

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Gather form inputs
      const studentName = document.getElementById('studentName').value.trim();
      const studentPhone = document.getElementById('studentPhone').value.trim();
      const targetCourse = document.getElementById('targetCourse').value;
      const batchMode = document.getElementById('batchMode').value;

      // Validate basics
      if (!studentName || !studentPhone || !targetCourse || !batchMode) {
        alert('Please fill out all fields before booking.');
        return;
      }

      // Format WhatsApp pre-filled text
      const baseMessage = `Hello, I'd like to book a Free Demo Class.\n\n` +
                          `*Name:* ${studentName}\n` +
                          `*Phone:* ${studentPhone}\n` +
                          `*Course:* ${targetCourse}\n` +
                          `*Batch Mode:* ${batchMode}`;

      // Encode for URI
      const encodedText = encodeURIComponent(baseMessage);
      
      // WhatsApp Business Link
      // Using ASvybe template contact number or professional coaching number (919999999999 placeholder)
      const whatsappNumber = '919999999999'; 
      const whatsappURL = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedText}`;

      // Redirect
      window.open(whatsappURL, '_blank');
    });
  }
});
