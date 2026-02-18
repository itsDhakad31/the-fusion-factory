// Initialize AOS
AOS.init();

// GSAP animations for hero
gsap.from('.hero-content h1', { duration: 1, y: 50, opacity: 0, delay: 0.5 });
gsap.from('.hero-content p', { duration: 1, y: 50, opacity: 0, delay: 1 });
gsap.from('.cta-buttons', { duration: 1, y: 50, opacity: 0, delay: 1.5 });

// Smooth scrolling for navigation links
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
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

// Contact form handling
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const formData = new FormData(this);
  const messageDiv = document.getElementById('form-message');

  // Simple validation
  const name = formData.get('name');
  const email = formData.get('email');
  const message = formData.get('message');

  if (!name || !email || !message) {
    messageDiv.textContent = 'Please fill in all required fields.';
    messageDiv.style.color = 'red';
    return;
  }

  // Simulate form submission
  messageDiv.textContent = 'Thank you for your message! We\'ll get back to you soon.';
  messageDiv.style.color = 'green';

  // Reset form
  this.reset();
});