// Animation Manager
class AnimationManager {
    constructor() {
        this.isAnimating = false;
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        this.setupIntersectionObserver();
    }

    // Typewriter Effect
    typewriterEffect() {
        const elements = [
            { id: 'greeting', delay: 500 },
            { id: 'name', delay: 1500 },
            { id: 'role', delay: 2800 },
            { id: 'description', delay: 3800 },
            { id: 'buttons', delay: 5500 }
        ];

        elements.forEach((element, index) => {
            setTimeout(() => {
                const el = document.getElementById(element.id);
                if (el) {
                    if (element.id === 'buttons') {
                        el.style.opacity = '0';
                        el.style.animation = 'fadeInUp 1s ease forwards';
                    } else {
                        el.classList.add('typing');
                        
                        const text = el.textContent;
                        el.textContent = '';
                        el.style.opacity = '1';
                        
                        let charIndex = 0;
                        const typingInterval = setInterval(() => {
                            if (charIndex < text.length) {
                                el.textContent += text.charAt(charIndex);
                                charIndex++;
                            } else {
                                clearInterval(typingInterval);
                                if (element.id !== 'description') {
                                    setTimeout(() => {
                                        el.classList.remove('typewriter');
                                    }, 500);
                                }
                            }
                        }, 50);
                    }
                }
            }, element.delay);
        });
    }

    // Setup Intersection Observer
    setupIntersectionObserver() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Animate skill bars
                    if (entry.target.classList.contains('skill-category')) {
                        this.animateSkillBars(entry.target);
                    }
                    
                    // Add counter animation for stats
                    if (entry.target.classList.contains('stat-card')) {
                        this.animateCounter(entry.target);
                    }
                }
            });
        }, this.observerOptions);
    }

    // Animate Skill Bars
    animateSkillBars(skillCategory) {
        const skillBars = skillCategory.querySelectorAll('.skill-progress');
        skillBars.forEach((bar, index) => {
            setTimeout(() => {
                const width = bar.getAttribute('data-width');
                bar.style.width = width + '%';
            }, index * 200);
        });
    }

    // Animate Counters
    animateCounter(statCard) {
        const statNumber = statCard.querySelector('.stat-number');
        if (!statNumber) return;
        
        const targetText = statNumber.textContent;
        const hasPlus = targetText.includes('+');
        const targetNumber = parseInt(targetText.replace(/\D/g, ''));
        
        if (isNaN(targetNumber)) return;
        
        let currentNumber = 0;
        const increment = targetNumber / 50;
        const timer = setInterval(() => {
            currentNumber += increment;
            if (currentNumber >= targetNumber) {
                statNumber.textContent = targetText;
                clearInterval(timer);
            } else {
                statNumber.textContent = Math.floor(currentNumber) + (hasPlus ? '+' : '');
            }
        }, 30);
    }

    // Initialize observations
    observeElements() {
        document.querySelectorAll('.fade-in').forEach(el => {
            this.observer.observe(el);
        });
        
        document.querySelectorAll('.skill-category').forEach(category => {
            this.observer.observe(category);
        });
        
        document.querySelectorAll('.stat-card').forEach(card => {
            this.observer.observe(card);
        });
    }

    // Scroll reveal animation
    scrollReveal() {
        const elements = document.querySelectorAll('.fade-in');
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('visible');
            }
        });
    }

    // Parallax effect for hero section
    parallaxScroll() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-image');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }
}

// Initialize Animation Manager
window.AnimationManager = new AnimationManager();