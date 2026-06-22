document.addEventListener('DOMContentLoaded', () => {
  // Sticky Header
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Scroll Animations (Fade Up)
  function reveal() {
    var reveals = document.querySelectorAll('.fade-up');
    for (var i = 0; i < reveals.length; i++) {
      var windowHeight = window.innerHeight;
      var elementTop = reveals[i].getBoundingClientRect().top;
      var elementVisible = 100;
      if (elementTop < windowHeight - elementVisible) {
        reveals[i].classList.add('visible');
      }
    }
  }
  window.addEventListener('scroll', reveal);
  reveal(); // Trigger on load

  // Active Link Highlighting
  const currentLocation = location.pathname.split('/').pop();
  const navItems = document.querySelectorAll('.nav-links a');
  navItems.forEach(item => {
    const itemPath = item.getAttribute('href');
    if (itemPath === currentLocation || (currentLocation === '' && itemPath === 'index.html')) {
      item.classList.add('active');
    }
  });
});

// Lightbox functionality for gallery
function openLightbox(src) {
    const img = document.getElementById('lightbox-img');
    const lightbox = document.getElementById('lightbox');
    if(img && lightbox) {
        img.src = src;
        lightbox.classList.add('active');
    }
}
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if(lightbox) {
        lightbox.classList.remove('active');
    }
}
