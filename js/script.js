// ===================================
// SETH & GREEVS PHARMACEUTICAL
// Main JavaScript File
// ===================================

// === Mobile Menu Toggle ===
document.addEventListener('DOMContentLoaded', function() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  
  if (menuToggle) {
    menuToggle.addEventListener('click', function() {
      menuToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
      const isClickInsideNav = navMenu.contains(event.target);
      const isClickOnToggle = menuToggle.contains(event.target);
      
      if (!isClickInsideNav && !isClickOnToggle && navMenu.classList.contains('active')) {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
      }
    });
    
    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }
});

// === Active Navigation Link ===
document.addEventListener('DOMContentLoaded', function() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-menu a');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
});

// === Smooth Scrolling for Anchor Links ===
document.addEventListener('DOMContentLoaded', function() {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  
  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // Don't prevent default if it's just "#" or the target doesn't exist
      if (href === '#' || href === '#!') {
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
      }
    });
  });
});

// === Product Modal Functionality ===
document.addEventListener('DOMContentLoaded', function() {
  const modal = document.getElementById('productModal');
  
  if (modal) {
    const modalClose = modal.querySelector('.modal-close');
    const viewDetailsButtons = document.querySelectorAll('.view-details-btn');
    
    // Open modal
    viewDetailsButtons.forEach(button => {
      button.addEventListener('click', function() {
        const productCard = this.closest('.product-card-detailed');
        
        const productName = productCard.querySelector('h3').textContent;
        const productComposition = productCard.querySelector('.product-composition').textContent;
        const productDescription = productCard.querySelector('p').textContent;
        const productImage = productCard.querySelector('.product-image').src;
        
        // Update modal content
        modal.querySelector('.modal-details h2').textContent = productName;
        modal.querySelector('.modal-details .product-composition').textContent = productComposition;
        modal.querySelector('.modal-details p').textContent = productDescription;
        modal.querySelector('.modal-image').src = productImage;
        
        // Show modal
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
      });
    });
    
    // Close modal
    modalClose.addEventListener('click', closeModal);
    
    // Close on outside click
    window.addEventListener('click', function(event) {
      if (event.target === modal) {
        closeModal();
      }
    });
    
    // Close on escape key
    document.addEventListener('keydown', function(event) {
      if (event.key === 'Escape' && modal.style.display === 'block') {
        closeModal();
      }
    });
    
    function closeModal() {
      modal.style.display = 'none';
      document.body.style.overflow = 'auto';
    }
  }
});

// === Contact Form Validation & Submission ===
document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form values
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();
      
      // Validation
      let isValid = true;
      let errorMessage = '';
      
      if (name === '' || name.length < 2) {
        isValid = false;
        errorMessage = 'Please enter a valid name.';
      } else if (!validateEmail(email)) {
        isValid = false;
        errorMessage = 'Please enter a valid email address.';
      } else if (!validatePhone(phone)) {
        isValid = false;
        errorMessage = 'Please enter a valid phone number.';
      } else if (subject === '' || subject.length < 3) {
        isValid = false;
        errorMessage = 'Please enter a subject.';
      } else if (message === '' || message.length < 10) {
        isValid = false;
        errorMessage = 'Please enter a message (minimum 10 characters).';
      }
      
      const formMessage = document.getElementById('formMessage');
      
      if (isValid) {
        // Form is valid - prepare WhatsApp message
        const whatsappNumber = '919492941100';
        
        // Format the message for WhatsApp
        const whatsappMessage = 
          `*New Contact Form Submission*%0A%0A` +
          `*Name:* ${name}%0A` +
          `*Email:* ${email}%0A` +
          `*Phone:* ${phone}%0A` +
          `*Subject:* ${subject}%0A%0A` +
          `*Message:*%0A${message}`;
        
        // Create WhatsApp URL
        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
        
        // Show success message before redirecting
        formMessage.textContent = 'Redirecting to WhatsApp... Your message will be sent directly to us!';
        formMessage.className = 'form-message success';
        formMessage.style.display = 'block';
        
        // Redirect to WhatsApp after 1.5 seconds
        setTimeout(function() {
          window.open(whatsappURL, '_blank');
          
          // Reset form after redirect
          contactForm.reset();
          
          // Update message
          formMessage.textContent = 'WhatsApp opened! Please send the message from WhatsApp to complete your enquiry.';
          
          // Hide message after 8 seconds
          setTimeout(function() {
            formMessage.style.display = 'none';
          }, 8000);
        }, 1500);
        
      } else {
        // Show error message
        formMessage.textContent = errorMessage;
        formMessage.className = 'form-message error';
        formMessage.style.display = 'block';
        
        // Hide error after 5 seconds
        setTimeout(function() {
          formMessage.style.display = 'none';
        }, 5000);
      }
    });
  }
  
  // Email validation function
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }
  
  // Phone validation function
  function validatePhone(phone) {
    const re = /^[\d\s\+\-\(\)]{10,}$/;
    return re.test(phone);
  }
});

// === Certificate Image Lightbox ===
document.addEventListener('DOMContentLoaded', function() {
  const certificateImage = document.querySelector('.certificate-image');
  
  if (certificateImage) {
    certificateImage.addEventListener('click', function() {
      const lightbox = document.createElement('div');
      lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        z-index: 3000;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        padding: 20px;
      `;
      
      const img = document.createElement('img');
      img.src = this.src;
      img.style.cssText = `
        max-width: 90%;
        max-height: 90%;
        border-radius: 8px;
        box-shadow: 0 10px 50px rgba(0, 0, 0, 0.5);
      `;
      
      lightbox.appendChild(img);
      document.body.appendChild(lightbox);
      document.body.style.overflow = 'hidden';
      
      lightbox.addEventListener('click', function() {
        document.body.removeChild(lightbox);
        document.body.style.overflow = 'auto';
      });
    });
  }
});

// === Scroll Animation (Fade In on Scroll) ===
document.addEventListener('DOMContentLoaded', function() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Add animation to cards and sections
  const animatedElements = document.querySelectorAll('.card, .product-card, .product-card-detailed, .value-card, .mission-item');
  
  animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
  });
});

// === WhatsApp Button Functionality ===
document.addEventListener('DOMContentLoaded', function() {
  const whatsappButtons = document.querySelectorAll('.whatsapp-button, .btn-whatsapp');
  const whatsappNumber = '919492941100';
  const whatsappURL = `https://wa.me/${whatsappNumber}`;
  
  whatsappButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      window.open(whatsappURL, '_blank');
    });
  });
});

// === Header Scroll Effect ===
let lastScroll = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', function() {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    header.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
  } else {
    header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
  }
  
  lastScroll = currentScroll;
});

// === Lazy Loading for Images ===
document.addEventListener('DOMContentLoaded', function() {
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        imageObserver.unobserve(img);
      }
    });
  });
  
  images.forEach(img => imageObserver.observe(img));
});

// === Console Log - Remove in Production ===
console.log('%cSeth & Greevs Pharmaceutical', 'color: #12345A; font-size: 20px; font-weight: bold;');
console.log('%cTrusted Quality. Better Health. Every Day.', 'color: #19A7A0; font-size: 14px;');
