// Main Application Controller
class PortfolioApp {
    constructor() {
        this.currentFilter = 'all';
        this.isAnimating = false;
        this.initializeElements();
        this.setupEventListeners();
    }

    initializeElements() {
        this.progressBar = document.getElementById('progressBar');
        this.themeToggle = document.getElementById('themeToggle');
        this.contactForm = document.getElementById('contactForm');
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.projectCards = document.querySelectorAll('.project-card');
        this.navLinks = document.querySelectorAll('.nav-link');
    }

    setupEventListeners() {
        // Scroll events
        window.addEventListener('scroll', this.handleScroll.bind(this));
        window.addEventListener('resize', this.handleResize.bind(this));
        
        // Navigation
        this.setupSmoothScrolling();
        
        // Project filtering
        this.setupProjectFilters();
        
        // Contact form
        this.setupContactForm();
        
        // Theme toggle
        this.setupThemeToggle();
        
        // Easter egg
        this.setupKonamiCode();
        
        // Mouse interactions
        this.setupMouseInteractions();
        
        // Demo animations
        this.setupDemoAnimations();
    }

    handleScroll() {
        this.updateScrollProgress();
        this.updateActiveNav();
        
        // Throttle scroll events
        if (!this.ticking) {
            requestAnimationFrame(() => {
                this.ticking = false;
            });
            this.ticking = true;
        }
    }

    handleResize() {
        // Handle responsive adjustments
        if (window.innerWidth <= 768) {
            const navMenu = document.querySelector('.nav-menu');
            if (navMenu) navMenu.style.display = 'none';
        } else {
            const navMenu = document.querySelector('.nav-menu');
            if (navMenu) navMenu.style.display = 'flex';
        }
    }

    updateScrollProgress() {
        if (!this.progressBar) return;
        
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.offsetHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        this.progressBar.style.width = scrollPercent + '%';
    }

    updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        this.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    setupProjectFilters() {
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                if (this.isAnimating) return;
                
                // Update active filter
                this.filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const filter = btn.getAttribute('data-filter');
                this.currentFilter = filter;
                this.isAnimating = true;
                
                this.filterProjects(filter);
                
                setTimeout(() => {
                    this.isAnimating = false;
                }, 500);
            });
        });
    }

    filterProjects(filter) {
        this.projectCards.forEach(card => {
            const categories = card.getAttribute('data-category');
            
            if (filter === 'all' || categories.includes(filter)) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }

    setupContactForm() {
        if (this.contactForm) {
            this.contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const submitBtn = this.contactForm.querySelector('.submit-btn');
                const originalHTML = submitBtn.innerHTML;
                
                // Validate form
                if (!this.validateContactForm()) {
                    return;
                }
                
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                submitBtn.disabled = true;
                
                // Simulate form submission
                setTimeout(() => {
                    submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
                    submitBtn.style.background = 'var(--accent-green)';
                    
                    setTimeout(() => {
                        submitBtn.innerHTML = originalHTML;
                        submitBtn.style.background = '';
                        submitBtn.disabled = false;
                        this.contactForm.reset();
                    }, 2000);
                }, 2000);
            });
        }
    }

    validateContactForm() {
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const subject = document.getElementById('subject');
        const message = document.getElementById('message');
        
        if (!name || !email || !subject || !message) return false;
        
        const nameVal = name.value.trim();
        const emailVal = email.value.trim();
        const subjectVal = subject.value.trim();
        const messageVal = message.value.trim();
        
        if (!nameVal || !emailVal || !subjectVal || !messageVal) {
            this.showNotification('Please fill in all fields', 'error');
            return false;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailVal)) {
            this.showNotification('Please enter a valid email address', 'error');
            return false;
        }
        
        return true;
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 2rem;
            border-radius: 10px;
            color: white;
            z-index: 10000;
            animation: slideInFromRight 0.3s ease;
            font-weight: 500;
        `;
        
        if (type === 'error') {
            notification.style.background = '#e74c3c';
        } else if (type === 'success') {
            notification.style.background = 'var(--accent-green)';
        } else {
            notification.style.background = 'var(--accent-cyan)';
        }
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 3000);
    }

    setupThemeToggle() {
        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', () => {
                document.body.classList.toggle('light-theme');
                const icon = this.themeToggle.querySelector('i');
                
                if (document.body.classList.contains('light-theme')) {
                    icon.className = 'fas fa-sun';
                } else {
                    icon.className = 'fas fa-moon';
                }
            });
        }
    }

    setupKonamiCode() {
        let konamiCode = [];
        const sequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA

        document.addEventListener('keydown', (e) => {
            konamiCode.push(e.keyCode);
            if (konamiCode.length > sequence.length) {
                konamiCode.shift();
            }
            if (konamiCode.join(',') === sequence.join(',')) {
                this.triggerEasterEgg();
                konamiCode = [];
            }
        });
    }

    triggerEasterEgg() {
        document.body.style.animation = 'hue-rotate 3s linear';
        this.showNotification('Easter egg activated! 🎉', 'success');
        
        // Add extra particles
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                if (window.ParticleManager) {
                    window.ParticleManager.addParticle(
                        Math.random() * 100,
                        Math.random() * 100
                    );
                }
            }, i * 100);
        }
        
        setTimeout(() => {
            document.body.style.animation = '';
        }, 3000);
    }

    setupMouseInteractions() {
        // Parallax effect on mouse move for cards
        document.querySelectorAll('.project-card, .skill-category, .personality-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
            });
        });
    }

    // Demo functions for the interactive section
    setupDemoAnimations() {
        const playBtn = document.getElementById('play-animation');
        const resetBtn = document.getElementById('reset-animation');
        
        if (playBtn && resetBtn) {
            playBtn.addEventListener('click', this.startMLAnimation.bind(this));
            resetBtn.addEventListener('click', this.resetMLAnimation.bind(this));
        }
    }

    startMLAnimation() {
        const epochEl = document.getElementById('current-epoch');
        const trainAccEl = document.getElementById('train-accuracy');
        const valAccEl = document.getElementById('val-accuracy');
        const lossEl = document.getElementById('train-loss');
        
        if (!epochEl || !trainAccEl || !valAccEl || !lossEl) return;
        
        let currentEpoch = 1;
        const maxEpochs = 100;
        
        const interval = setInterval(() => {
            if (currentEpoch <= maxEpochs) {
                epochEl.textContent = currentEpoch;
                
                const trainAcc = Math.min(98.5, 75 + (currentEpoch / maxEpochs) * 23).toFixed(1);
                const valAcc = Math.min(96.8, 70 + (currentEpoch / maxEpochs) * 26).toFixed(1);
                const loss = Math.max(0.001, 0.5 - (currentEpoch / maxEpochs) * 0.499).toFixed(3);
                
                trainAccEl.textContent = trainAcc + '%';
                valAccEl.textContent = valAcc + '%';
                lossEl.textContent = loss;
                
                currentEpoch++;
            } else {
                clearInterval(interval);
                this.showNotification('Training completed!', 'success');
            }
        }, 100);
    }

    resetMLAnimation() {
        const epochEl = document.getElementById('current-epoch');
        const trainAccEl = document.getElementById('train-accuracy');
        const valAccEl = document.getElementById('val-accuracy');
        const lossEl = document.getElementById('train-loss');
        
        if (epochEl) epochEl.textContent = '1';
        if (trainAccEl) trainAccEl.textContent = '75.0%';
        if (valAccEl) valAccEl.textContent = '70.0%';
        if (lossEl) lossEl.textContent = '0.500';
    }

    // Initialize everything
    init() {
        try {
            // Create particles
            if (window.ParticleManager) {
                window.ParticleManager.createParticles();
                window.ParticleManager.updateParticles();
            }
            
            // Start typewriter effect
            if (window.AnimationManager) {
                window.AnimationManager.typewriterEffect();
                window.AnimationManager.observeElements();
            }
            
            // Setup demo animations
            this.setupDemoAnimations();
            
            // Initial scroll check
            this.updateActiveNav();
            
            console.log('Portfolio initialized successfully!');
        } catch (error) {
            console.error('Error initializing portfolio:', error);
        }
    }
}

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new PortfolioApp();
    app.init();
});

// Export for potential use in other scripts
window.PortfolioApp = PortfolioApp;