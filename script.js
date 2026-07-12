// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Filter functionality for conversations
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const filter = this.getAttribute('data-filter');
        
        // Update active button
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        // Filter conversations
        document.querySelectorAll('.conversation-card').forEach(card => {
            const intent = card.getAttribute('data-intent');
            if (filter === 'all' || intent === filter) {
                card.style.display = '';
                setTimeout(() => {
                    card.style.opacity = '1';
                }, 10);
            } else {
                card.style.display = 'none';
                card.style.opacity = '0';
            }
        });
    });
});

// Form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formStatus = document.getElementById('formStatus');
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Basic validation
    if (!name || !email || !message) {
        formStatus.classList.remove('success');
        formStatus.classList.add('error');
        formStatus.textContent = 'Please fill in all fields.';
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        formStatus.classList.remove('success');
        formStatus.classList.add('error');
        formStatus.textContent = 'Please enter a valid email address.';
        return;
    }
    
    // Simulate form submission
    // In production, this would send data to a backend service
    formStatus.classList.remove('error');
    formStatus.classList.add('success');
    formStatus.textContent = 'Thank you for reaching out! I\'ll get back to you within 24 hours.';
    
    // Reset form
    this.reset();
    
    // Clear message after 5 seconds
    setTimeout(() => {
        formStatus.classList.remove('success');
        formStatus.textContent = '';
    }, 5000);
});

// Navbar background on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(15, 17, 23, 1)';
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.backgroundColor = 'rgba(15, 17, 23, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.problem-card, .pipeline-step, .dataset-stat, .impact-box, .matters-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Track user interactions for analytics
document.addEventListener('DOMContentLoaded', function() {
    // Log page load
    console.log('NativData Demo loaded');
    
    // Track button clicks
    document.querySelectorAll('.btn, .filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            console.log('Button clicked:', this.textContent.trim());
        });
    });
    
    // Track navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            console.log('Navigation:', this.textContent.trim());
        });
    });
});

// Preload data for better performance
window.addEventListener('load', function() {
    // Lazy load images if any
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        lazyImages.forEach(img => imageObserver.observe(img));
    }
});

// Add smooth transitions
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function() {
        document.body.style.cursor = 'wait';
        setTimeout(() => {
            document.body.style.cursor = 'auto';
        }, 500);
    });
});
