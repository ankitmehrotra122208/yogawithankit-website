// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            if (navLinks) {
                navLinks.style.display = 'none';
            }
        }
    });
});

// Form Submission Handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        
        // Get form values
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const subject = this.querySelector('input:nth-of-type(3)').value;
        const message = this.querySelector('textarea').value;
        
        // Basic validation
        if (!name || !email || !subject || !message) {
            alert('Please fill in all fields');
            return;
        }
        
        // Simulate form submission
        console.log('Form submitted:', { name, email, subject, message });
        
        // Show success message
        alert('Thank you for your message! We will get back to you soon.');
        
        // Reset form
        this.reset();
    });
}

// Enroll Button Handler
const enrollButtons = document.querySelectorAll('.course-card .btn-secondary');
enrollButtons.forEach(button => {
    button.addEventListener('click', function (e) {
        e.preventDefault();
        const courseName = this.parentElement.querySelector('h3').textContent;
        alert(`You have enrolled in: ${courseName}\n\nWelcome to your learning journey!`);
    });
});

// Navbar Scroll Effect
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function () {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop) {
        // Scrolling down
        navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
    } else {
        // Scrolling up
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// Intersection Observer for Fade-in Animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Add fade-in effect to course cards and other elements
document.querySelectorAll('.course-card, .feature, .instructor-card, .testimonial-card').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// Counter Animation for Stats (if added to page)
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Responsive Navigation
function handleResponsiveNav() {
    if (window.innerWidth > 768 && navLinks) {
        navLinks.style.display = 'flex';
    }
}

window.addEventListener('resize', handleResponsiveNav);

// Add active state to navigation links
function setActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// Initialize active nav links
setActiveNavLink();

// Add CSS for active nav link
const style = document.createElement('style');
style.textContent = `.nav-links a.active { 
    color: #fdb913; 
    border-bottom: 2px solid #fdb913;
}`;
document.head.appendChild(style);

// Email validation
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Enhanced form validation
if (contactForm) {
    const emailInput = contactForm.querySelector('input[type="email"]');
    
    emailInput.addEventListener('blur', function () {
        if (this.value && !isValidEmail(this.value)) {
            this.style.borderColor = '#e74c3c';
            this.style.backgroundColor = '#fadbd8';
        } else {
            this.style.borderColor = '#ddd';
            this.style.backgroundColor = '#fff';
        }
    });
}

// Loading animation for buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function () {
        if (this.classList.contains('btn-secondary') && this.textContent === 'Enroll Now') {
            // Enroll button logic handled above
            return;
        }
        
        if (this.textContent === 'Start Learning Today') {
            alert('Welcome! Redirecting to course selection...');
        }
    });
});

console.log('Salesforce Academy website loaded successfully!');
