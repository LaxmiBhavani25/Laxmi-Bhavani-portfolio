// Portfolio Website JavaScript
// Author: Laxmi Bhavani

document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all functionality
    initSmoothScrolling();
    initScrollAnimations();
    initSkillAnimations();
    initContactForm();
    initMobileMenu();
    initNavbarScroll();
    
    // Smooth scrolling for navigation links
    function initSmoothScrolling() {
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
        const heroButtons = document.querySelectorAll('a[href^="#"]');
        
        [...navLinks, ...heroButtons].forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                // Only handle internal links
                if (href.startsWith('#')) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    
                    if (target) {
                        const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                        
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                        
                        // Close mobile menu if open
                        const navbarCollapse = document.querySelector('.navbar-collapse');
                        if (navbarCollapse.classList.contains('show')) {
                            const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                            bsCollapse.hide();
                        }
                        
                        // Update active nav link
                        updateActiveNavLink(this);
                    }
                }
            });
        });
    }
    
    // Update active navigation link
    function updateActiveNavLink(clickedLink) {
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
        navLinks.forEach(link => link.classList.remove('active'));
        clickedLink.classList.add('active');
    }
    
    // Scroll-based animations
    function initScrollAnimations() {
        const animateElements = document.querySelectorAll('.card, .skill-card, .project-card, .contact-item');
        
        // Add scroll-animate class to elements
        animateElements.forEach(element => {
            element.classList.add('scroll-animate');
        });
        
        // Intersection Observer for scroll animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        animateElements.forEach(element => {
            observer.observe(element);
        });
    }
    
    // Skills section animations
    function initSkillAnimations() {
        const skillCards = document.querySelectorAll('.skill-card');
        
        // Add hover effects
        skillCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
        
        // Animate skills on scroll
        const skillsSection = document.querySelector('#skills');
        const skillsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateSkillsSequentially();
                    skillsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        if (skillsSection) {
            skillsObserver.observe(skillsSection);
        }
        
        function animateSkillsSequentially() {
            skillCards.forEach((card, index) => {
                setTimeout(() => {
                    card.classList.add('animate-in');
                }, index * 100);
            });
        }
    }
    
    // Contact form handling
    function initContactForm() {
        const contactForm = document.getElementById('contactForm');
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Reset previous validation states
                clearValidation();
                
                let isValid = true;
                
                // Validate name
                if (!nameInput.value.trim()) {
                    showError(nameInput, 'Please enter your name');
                    isValid = false;
                } else if (nameInput.value.trim().length < 2) {
                    showError(nameInput, 'Name must be at least 2 characters long');
                    isValid = false;
                } else {
                    showSuccess(nameInput);
                }
                
                // Validate email
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailInput.value.trim()) {
                    showError(emailInput, 'Please enter your email address');
                    isValid = false;
                } else if (!emailRegex.test(emailInput.value.trim())) {
                    showError(emailInput, 'Please enter a valid email address');
                    isValid = false;
                } else {
                    showSuccess(emailInput);
                }
                
                // Validate message
                if (!messageInput.value.trim()) {
                    showError(messageInput, 'Please enter your message');
                    isValid = false;
                } else if (messageInput.value.trim().length < 10) {
                    showError(messageInput, 'Message must be at least 10 characters long');
                    isValid = false;
                } else {
                    showSuccess(messageInput);
                }
                
                // If form is valid, simulate submission
                if (isValid) {
                    submitForm();
                }
            });
            
            // Real-time validation
            [nameInput, emailInput, messageInput].forEach(input => {
                if (input) {
                    input.addEventListener('blur', function() {
                        validateField(this);
                    });
                    
                    input.addEventListener('input', function() {
                        if (this.classList.contains('is-invalid')) {
                            validateField(this);
                        }
                    });
                }
            });
        }
        
        function validateField(field) {
            const value = field.value.trim();
            
            switch(field.id) {
                case 'name':
                    if (!value) {
                        showError(field, 'Please enter your name');
                    } else if (value.length < 2) {
                        showError(field, 'Name must be at least 2 characters long');
                    } else {
                        showSuccess(field);
                    }
                    break;
                    
                case 'email':
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!value) {
                        showError(field, 'Please enter your email address');
                    } else if (!emailRegex.test(value)) {
                        showError(field, 'Please enter a valid email address');
                    } else {
                        showSuccess(field);
                    }
                    break;
                    
                case 'message':
                    if (!value) {
                        showError(field, 'Please enter your message');
                    } else if (value.length < 10) {
                        showError(field, 'Message must be at least 10 characters long');
                    } else {
                        showSuccess(field);
                    }
                    break;
            }
        }
        
        function showError(field, message) {
            field.classList.remove('is-valid');
            field.classList.add('is-invalid');
            const feedback = field.nextElementSibling;
            if (feedback && feedback.classList.contains('invalid-feedback')) {
                feedback.textContent = message;
            }
        }
        
        function showSuccess(field) {
            field.classList.remove('is-invalid');
            field.classList.add('is-valid');
            const feedback = field.nextElementSibling;
            if (feedback && feedback.classList.contains('invalid-feedback')) {
                feedback.textContent = '';
            }
        }
        
        function clearValidation() {
            [nameInput, emailInput, messageInput].forEach(field => {
                if (field) {
                    field.classList.remove('is-valid', 'is-invalid');
                    const feedback = field.nextElementSibling;
                    if (feedback && feedback.classList.contains('invalid-feedback')) {
                        feedback.textContent = '';
                    }
                }
            });
            
            // Remove any existing success message
            const existingAlert = contactForm.querySelector('.alert-success');
            if (existingAlert) {
                existingAlert.remove();
            }
        }
        
        function submitForm() {
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            // Show loading state
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
            submitBtn.disabled = true;
            
            // Simulate form submission (replace with actual submission logic)
            setTimeout(() => {
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Show success message
                showSuccessMessage();
                
                // Reset form
                contactForm.reset();
                clearValidation();
                
            }, 2000);
        }
        
        function showSuccessMessage() {
            const successMessage = document.createElement('div');
            successMessage.className = 'alert alert-success';
            successMessage.innerHTML = `
                <i class="fas fa-check-circle me-2"></i>
                Thank you for your message! I'll get back to you soon.
            `;
            
            contactForm.appendChild(successMessage);
            
            // Remove success message after 5 seconds
            setTimeout(() => {
                successMessage.remove();
            }, 5000);
        }
    }
    
    // Mobile menu handling
    function initMobileMenu() {
        const navbarToggler = document.querySelector('.navbar-toggler');
        const navbarCollapse = document.querySelector('.navbar-collapse');
        
        if (navbarToggler && navbarCollapse) {
            // Close menu when clicking outside
            document.addEventListener('click', function(e) {
                if (!e.target.closest('.navbar') && navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                    bsCollapse.hide();
                }
            });
        }
    }
    
    // Navbar scroll effects
    function initNavbarScroll() {
        const navbar = document.querySelector('.navbar');
        
        if (navbar) {
            window.addEventListener('scroll', function() {
                if (window.scrollY > 50) {
                    navbar.style.backdropFilter = 'blur(20px)';
                    navbar.style.background = 'linear-gradient(135deg, rgba(33, 128, 141, 0.95) 0%, rgba(29, 116, 128, 0.95) 100%)';
                } else {
                    navbar.style.backdropFilter = 'blur(10px)';
                    navbar.style.background = 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-teal-600) 100%)';
                }
            });
        }
    }
    
    // Scroll spy functionality
    function initScrollSpy() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
        
        window.addEventListener('scroll', function() {
            let currentSection = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                const sectionHeight = section.clientHeight;
                
                if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                    currentSection = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + currentSection) {
                    link.classList.add('active');
                }
            });
        });
    }
    
    // Initialize scroll spy
    initScrollSpy();
    
    // Project card hover effects
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add loading animation for page
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // Trigger hero animations
        const heroElements = document.querySelectorAll('.hero-content .fade-in');
        heroElements.forEach((element, index) => {
            setTimeout(() => {
                element.style.animationDelay = (index * 0.1) + 's';
                element.classList.add('animate');
            }, index * 100);
        });
    });
    
    // Typing effect for hero section
    function initTypingEffect() {
        const typedElement = document.querySelector('.hero-content h2');
        if (typedElement) {
            const text = '3rd Year B.Tech Computer Science Student';
            const originalText = typedElement.textContent;
            
            setTimeout(() => {
                let index = 0;
                typedElement.textContent = '';
                
                const typeInterval = setInterval(() => {
                    if (index < text.length) {
                        typedElement.textContent += text.charAt(index);
                        index++;
                    } else {
                        clearInterval(typeInterval);
                    }
                }, 50);
            }, 1000);
        }
    }
    
    // Initialize typing effect
    initTypingEffect();
    
    // Add click effect to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add ripple effect styles
    const style = document.createElement('style');
    style.textContent = `
        .btn {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Lazy loading for heavy elements
    const lazyElements = document.querySelectorAll('.skill-card, .project-card');
    
    if ('IntersectionObserver' in window) {
        const lazyObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('loaded');
                    lazyObserver.unobserve(entry.target);
                }
            });
        });
        
        lazyElements.forEach(element => {
            lazyObserver.observe(element);
        });
    }
    
    // Performance optimization: throttle scroll events
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }
    
    // Apply throttling to scroll events
    window.addEventListener('scroll', throttle(function() {
        // Scroll-based optimizations can go here
    }, 16));
    
    console.log('Portfolio website initialized successfully!');
});