document.addEventListener('DOMContentLoaded', function() {
    initializeSmoothScroll();
    initializeScrollAnimations();
    initializeContactForm();
    initializeMobileMenu();
});

function initializeSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    const logoLink = document.querySelector('.logo');
    if (logoLink) {
        logoLink.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-on-scroll');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const elementsToAnimate = document.querySelectorAll(
        '.about-content, .project-card, .skill-category, .contact-form'
    );

    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
}

function initializeContactForm() {
    const form = document.getElementById('contactForm');
    const feedback = document.getElementById('formFeedback');

    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        feedback.textContent = '';
        feedback.className = 'form-feedback';

        if (!validateForm(name, email, message)) {
            return;
        }

        simulateFormSubmission(name, email, message);
    });
}

function validateForm(name, email, message) {
    const feedback = document.getElementById('formFeedback');

    if (!name || !email || !message) {
        showFeedback('Please fill in all fields.', 'error');
        return false;
    }

    if (!isValidEmail(email)) {
        showFeedback('Please enter a valid email address.', 'error');
        return false;
    }

    if (message.length < 10) {
        showFeedback('Message must be at least 10 characters long.', 'error');
        return false;
    }

    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showFeedback(message, type) {
    const feedback = document.getElementById('formFeedback');
    feedback.textContent = message;
    feedback.className = `form-feedback ${type}`;
}

function simulateFormSubmission(name, email, message) {
    const submitBtn = document.querySelector('.contact-form .btn-primary');
    const originalText = submitBtn.textContent;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    setTimeout(() => {
        showFeedback('Message sent successfully! I\'ll get back to you soon.', 'success');
        document.getElementById('contactForm').reset();
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;

        setTimeout(() => {
            document.getElementById('formFeedback').style.display = 'none';
        }, 5000);
    }, 1500);
}

function initializeMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navMenu.style.display = 'none';
            }
        });
    });
}

window.addEventListener('resize', () => {
    const navMenu = document.querySelector('.nav-menu');
    if (window.innerWidth > 768) {
        navMenu.style.display = 'flex';
    }
});
