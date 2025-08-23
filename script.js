// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, TextPlugin);

// Global variables
let isLoading = true;
let currentTheme = 'dark';
let cursor, cursorFollower;

// Initialize everything when page loads
window.addEventListener('load', function() {
    initializePortfolio();
});

function initializePortfolio() {
    initCursor();
    showLoadingScreen();
}

// Custom Cursor
function initCursor() {
    cursor = document.querySelector('.cursor');
    cursorFollower = document.querySelector('.cursor-follower');
    
    if (!cursor || !cursorFollower) return;
    
    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            duration: 0.1,
            x: e.clientX - 5,
            y: e.clientY - 5
        });
        
        gsap.to(cursorFollower, {
            duration: 0.3,
            x: e.clientX - 20,
            y: e.clientY - 20
        });
    });
    
    // Cursor interactions
    const interactiveElements = document.querySelectorAll('a, button, .project-card, .expertise-item, .tech-tag, .social-link');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(cursor, {
                duration: 0.2,
                scale: 2,
                backgroundColor: 'var(--accent-primary)'
            });
            gsap.to(cursorFollower, {
                duration: 0.2,
                scale: 1.5,
                borderColor: 'var(--accent-primary)'
            });
        });
        
        el.addEventListener('mouseleave', () => {
            gsap.to(cursor, {
                duration: 0.2,
                scale: 1,
                backgroundColor: 'var(--accent-primary)'
            });
            gsap.to(cursorFollower, {
                duration: 0.2,
                scale: 1,
                borderColor: 'var(--accent-primary)'
            });
        });
    });
}

// Loading Screen Animation
function showLoadingScreen() {
    const loadingScreen = document.getElementById('loading');
    const loadingText = document.querySelector('.loading-text');
    
    // Animate loading text
    gsap.to(loadingText, {
        duration: 0.8,
        opacity: 1,
        y: 0,
        delay: 0.5
    });
    
    // Hide loading screen after delay
    gsap.to(loadingScreen, {
        opacity: 0,
        duration: 0.8,
        delay: 2.5,
        onComplete: function() {
            loadingScreen.style.display = 'none';
            isLoading = false;
            startMainAnimations();
        }
    });
}

// Main Animation Sequence
function startMainAnimations() {
    animateNavigation();
    animateHero();
    setupScrollAnimations();
    setupInteractions();
    setupForm();
    setupSmoothScroll();
}

// Navigation Animations
function animateNavigation() {
    const logoContainer = document.querySelector('.logo-container');
    const navbar = document.querySelector('.navbar');
    
    // Animate logo
    gsap.to(logoContainer, {
        opacity: 1,
        x: 0,
        duration: 1,
        delay: 0.3,
        ease: "power3.out"
    });
    
    // Animate navbar
    gsap.to(navbar, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        delay: 0.6,
        ease: "power3.out"
    });
    
    // Navbar hide/show on scroll
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            gsap.to(navbar, { y: -100, duration: 0.3, ease: "power2.out" });
        } else {
            gsap.to(navbar, { y: 0, duration: 0.3, ease: "power2.out" });
        }
        lastScrollTop = scrollTop;
    });
}

// Hero Section Animations
function animateHero() {
    const heroTimeline = gsap.timeline({ delay: 1 });
    
    // Animate floating shapes
    gsap.to('.shape', {
        y: -20,
        duration: 3,
        ease: "power2.inOut",
        stagger: 0.5,
        repeat: -1,
        yoyo: true
    });
    
    // Hero content animation
    heroTimeline
        .to('.hero-title .title-line', {
            opacity: 1,
            y: 0,
            duration: 1.2,
            stagger: 0.2,
            ease: "power3.out"
        })
        .to('.hero-subtitle', {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out"
        }, "-=0.8")
        .to('.hero-buttons', {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out"
        }, "-=0.6")
        .to('.social-links', {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out"
        }, "-=0.4");
    
    // Typing effect for subtitle
    const typingText = document.querySelector('.typing-text');
    if (typingText) {
        const text = typingText.textContent;
        typingText.textContent = '';
        
        gsap.to(typingText, {
            duration: 2,
            text: text,
            ease: "none",
            delay: 2
        });
    }
}

// Scroll-based Animations
function setupScrollAnimations() {
    // Section headers
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.fromTo(header, 
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: header,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });
    
    // About section animations
    animateAboutSection();
    
    // Projects animations
    animateProjectsSection();
    
    // Case studies animations
    animateCaseStudiesSection();
    
    // Contact section animations
    animateContactSection();
}

function animateAboutSection() {
    // About subtitle and journey text
    gsap.fromTo('.about-subtitle',
        { opacity: 0, x: -50 },
        {
            opacity: 1,
            x: 0,
            duration: 1,
            scrollTrigger: {
                trigger: '.about-subtitle',
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        }
    );
    
    gsap.utils.toArray('.journey-text').forEach((text, i) => {
        gsap.fromTo(text,
            { opacity: 0, x: -50 },
            {
                opacity: 1,
                x: 0,
                duration: 1,
                delay: i * 0.2,
                scrollTrigger: {
                    trigger: text,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });
    
    // Achievement items
    gsap.utils.toArray('.achievement-item').forEach((item, i) => {
        gsap.fromTo(item,
            { opacity: 0, x: -50 },
            {
                opacity: 1,
                x: 0,
                duration: 1,
                delay: i * 0.15,
                scrollTrigger: {
                    trigger: item,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
        
        // Counter animation for achievement numbers
        const number = item.querySelector('.achievement-number');
        const finalNumber = number.textContent.replace('+', '');
        
        ScrollTrigger.create({
            trigger: item,
            start: "top 85%",
            onEnter: () => {
                gsap.fromTo(number, 
                    { textContent: 0 },
                    {
                        duration: 2,
                        textContent: finalNumber,
                        ease: "power2.out",
                        snap: { textContent: 1 },
                        onUpdate: function() {
                            const current = Math.ceil(this.targets()[0].textContent);
                            this.targets()[0].textContent = current + (finalNumber.includes('+') ? '+' : '');
                        }
                    }
                );
            }
        });
    });
    
    // Skills section
    gsap.fromTo('.skills-section',
        { opacity: 0, x: 50 },
        {
            opacity: 1,
            x: 0,
            duration: 1,
            scrollTrigger: {
                trigger: '.skills-section',
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        }
    );
    
    // Expertise items
    gsap.utils.toArray('.expertise-item').forEach((item, i) => {
        gsap.fromTo(item,
            { opacity: 0, x: 50 },
            {
                opacity: 1,
                x: 0,
                duration: 1,
                delay: i * 0.1,
                scrollTrigger: {
                    trigger: item,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });
    
    // Tech tags
    gsap.utils.toArray('.tech-tag').forEach((tag, i) => {
        gsap.fromTo(tag,
            { opacity: 0, x: 50 },
            {
                opacity: 1,
                x: 0,
                duration: 1,
                delay: i * 0.05,
                scrollTrigger: {
                    trigger: tag,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });
}

function animateProjectsSection() {
    gsap.utils.toArray('.project-card').forEach((card, i) => {
        gsap.fromTo(card,
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                delay: i * 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });
}

function animateCaseStudiesSection() {
    gsap.utils.toArray('.case-study').forEach((study, i) => {
        gsap.fromTo(study,
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                delay: i * 0.1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: study,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
        
        // Animate result numbers
        const resultNumbers = study.querySelectorAll('.result-number');
        resultNumbers.forEach(numberEl => {
            ScrollTrigger.create({
                trigger: study,
                start: "top 85%",
                onEnter: () => {
                    const text = numberEl.textContent;
                    const finalNumber = parseFloat(text.replace(/[^0-9.]/g, ''));
                    const suffix = text.replace(/[0-9.]/g, '');
                    
                    gsap.fromTo(numberEl,
                        { textContent: 0 },
                        {
                            duration: 2,
                            textContent: finalNumber,
                            ease: "power2.out",
                            snap: { textContent: 0.1 },
                            onUpdate: function() {
                                const current = this.targets()[0].textContent;
                                this.targets()[0].textContent = parseFloat(current).toFixed(suffix.includes('/') ? 1 : 0) + suffix;
                            }
                        }
                    );
                }
            });
        });
    });
}

function animateContactSection() {
    gsap.fromTo('.contact-info',
        { opacity: 0, x: -50 },
        {
            opacity: 1,
            x: 0,
            duration: 1,
            scrollTrigger: {
                trigger: '.contact-info',
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        }
    );
    
    gsap.fromTo('.contact-form',
        { opacity: 0, x: 50 },
        {
            opacity: 1,
            x: 0,
            duration: 1,
            delay: 0.2,
            scrollTrigger: {
                trigger: '.contact-form',
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        }
    );
}

// Interactive Elements
function setupInteractions() {
    // Button hover effects
    document.querySelectorAll('.btn-primary').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            gsap.to(this, {
                scale: 1.05,
                duration: 0.3,
                ease: "power2.out"
            });
            
            gsap.to(this.querySelector('.btn-glow'), {
                left: '100%',
                duration: 0.6,
                ease: "power2.out"
            });
        });
        
        btn.addEventListener('mouseleave', function() {
            gsap.to(this, {
                scale: 1,
                duration: 0.3,
                ease: "power2.out"
            });
            
            gsap.to(this.querySelector('.btn-glow'), {
                left: '-100%',
                duration: 0.1
            });
        });
    });
    
    // Project card hover effects
    document.querySelectorAll('.project-card').forEach(card => {
        const projectIcon = card.querySelector('.project-icon');
        
        card.addEventListener('mouseenter', function() {
            if (projectIcon) {
                gsap.to(projectIcon, {
                    scale: 1.2,
                    rotation: 10,
                    duration: 0.4,
                    ease: "back.out(1.7)"
                });
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (projectIcon) {
                gsap.to(projectIcon, {
                    scale: 1,
                    rotation: 0,
                    duration: 0.4,
                    ease: "back.out(1.7)"
                });
            }
        });
    });
    
    // Expertise item animations
    document.querySelectorAll('.expertise-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            gsap.to(this, {
                y: -8,
                duration: 0.3,
                ease: "power2.out"
            });
            
            gsap.to(this.querySelector('i'), {
                scale: 1.2,
                duration: 0.3,
                ease: "back.out(1.7)"
            });
        });
        
        item.addEventListener('mouseleave', function() {
            gsap.to(this, {
                y: 0,
                duration: 0.3,
                ease: "power2.out"
            });
            
            gsap.to(this.querySelector('i'), {
                scale: 1,
                duration: 0.3,
                ease: "back.out(1.7)"
            });
        });
    });
    
    // Tech tag hover effects
    document.querySelectorAll('.tech-tag').forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            gsap.to(this, {
                y: -4,
                scale: 1.05,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        tag.addEventListener('mouseleave', function() {
            gsap.to(this, {
                y: 0,
                scale: 1,
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });
    
    // Social link animations
    document.querySelectorAll('.social-link').forEach(link => {
        link.addEventListener('mouseenter', function() {
            gsap.to(this, {
                y: -8,
                scale: 1.1,
                rotation: 5,
                duration: 0.4,
                ease: "back.out(1.7)"
            });
        });
        
        link.addEventListener('mouseleave', function() {
            gsap.to(this, {
                y: 0,
                scale: 1,
                rotation: 0,
                duration: 0.4,
                ease: "back.out(1.7)"
            });
        });
    });
    
    // Contact item hover effects
    document.querySelectorAll('.contact-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            gsap.to(this, {
                x: -10,
                duration: 0.3,
                ease: "power2.out"
            });
            
            gsap.to(this.querySelector('.contact-icon'), {
                scale: 1.1,
                rotation: 5,
                duration: 0.3,
                ease: "back.out(1.7)"
            });
        });
        
        item.addEventListener('mouseleave', function() {
            gsap.to(this, {
                x: 0,
                duration: 0.3,
                ease: "power2.out"
            });
            
            gsap.to(this.querySelector('.contact-icon'), {
                scale: 1,
                rotation: 0,
                duration: 0.3,
                ease: "back.out(1.7)"
            });
        });
    });
}

// Form Handling
function setupForm() {
    const form = document.getElementById('contact-form');
    const submitBtn = form.querySelector('button[type="submit"]');

    submitBtn.addEventListener('click', function(event) {
        event.preventDefault();

        // Validate and submit the form
        if (validateForm(form)) {
            submitForm(form);
        }
    });
}