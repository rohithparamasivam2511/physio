// ===================================
// Mano Physiotherapy - Main JavaScript
// ===================================

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile menu toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close menu when clicking on a link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

// Active navigation link
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});

// Smooth scroll for anchor links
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

// Form validation and submission
const forms = document.querySelectorAll('form');
forms.forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Basic validation
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    
    inputs.forEach(input => {
      if (!input.value.trim()) {
        isValid = false;
        input.style.borderColor = 'var(--error-color)';
      } else {
        input.style.borderColor = 'var(--gray-200)';
      }
    });
    
    if (isValid) {
      // Show success message
      showNotification('Form submitted successfully! We will contact you soon.', 'success');
      form.reset();
    } else {
      showNotification('Please fill in all required fields.', 'error');
    }
  });
});

// Notification system
function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    padding: 1rem 1.5rem;
    background: ${type === 'success' ? 'var(--success-color)' : 'var(--error-color)'};
    color: white;
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-lg);
    z-index: 10000;
    animation: slideInRight 0.3s ease-out;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease-out';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOutRight {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Testimonials slider
let currentSlide = 0;
const testimonialSlider = document.querySelector('.testimonials-slider');
const testimonialCards = document.querySelectorAll('.testimonial-card');

function showSlide(index) {
  if (!testimonialSlider || testimonialCards.length === 0) return;
  
  if (index >= testimonialCards.length) currentSlide = 0;
  if (index < 0) currentSlide = testimonialCards.length - 1;
  
  const offset = -currentSlide * 100;
  testimonialSlider.style.transform = `translateX(${offset}%)`;
}

function nextSlide() {
  currentSlide++;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide--;
  showSlide(currentSlide);
}

// Auto-advance testimonials
if (testimonialCards.length > 0) {
  setInterval(nextSlide, 5000);
}

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe all cards and sections
document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll('.card, .service-card, .treatment-card');
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
  });
});

// WhatsApp and Call button functionality
function openWhatsApp() {
  const phoneNumber = '919876543210'; // Replace with actual number
  const message = 'Hello, I would like to book an appointment at Mano Physiotherapy.';
  window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
}

function makeCall() {
  window.location.href = 'tel:+919876543210'; // Replace with actual number
}

// Gallery lightbox
let currentImageIndex = 0;
let galleryImages = [];

function openLightbox(index) {
  currentImageIndex = index;
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  
  if (lightbox && lightboxImg && galleryImages[index]) {
    lightboxImg.src = galleryImages[index].src;
    lightbox.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    lightbox.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

function changeImage(direction) {
  currentImageIndex += direction;
  if (currentImageIndex >= galleryImages.length) currentImageIndex = 0;
  if (currentImageIndex < 0) currentImageIndex = galleryImages.length - 1;
  
  const lightboxImg = document.getElementById('lightbox-img');
  if (lightboxImg && galleryImages[currentImageIndex]) {
    lightboxImg.src = galleryImages[currentImageIndex].src;
  }
}

// Initialize gallery
document.addEventListener('DOMContentLoaded', () => {
  galleryImages = Array.from(document.querySelectorAll('.gallery-img'));
  
  galleryImages.forEach((img, index) => {
    img.addEventListener('click', () => openLightbox(index));
  });
});

// FAQ accordion
document.querySelectorAll('.faq-question').forEach(question => {
  question.addEventListener('click', () => {
    const faqItem = question.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    // Close all other FAQs
    document.querySelectorAll('.faq-item').forEach(item => {
      item.classList.remove('active');
    });
    
    // Toggle current FAQ
    if (!isActive) {
      faqItem.classList.add('active');
    }
  });
});

// Appointment date picker - disable past dates
const dateInputs = document.querySelectorAll('input[type="date"]');
dateInputs.forEach(input => {
  const today = new Date().toISOString().split('T')[0];
  input.setAttribute('min', today);
});

// Loading animation
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

console.log('Mano Physiotherapy website loaded successfully!');
