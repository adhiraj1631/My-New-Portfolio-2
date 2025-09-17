// Particle System
class ParticleSystem {
    constructor() {
        this.particles = [];
        this.particleCount = 20;
        this.colors = ['cyan', 'purple', 'pink'];
        this.container = null;
    }

    createParticles() {
        const particlesBg = document.getElementById('particlesBg');
        if (!particlesBg) return;
        
        this.container = particlesBg;
        
        for (let i = 0; i < this.particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = `particle ${this.colors[Math.floor(Math.random() * this.colors.length)]}`;
            
            const size = Math.random() * 10 + 3;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 8 + 's';
            particle.style.animationDuration = (Math.random() * 12 + 8) + 's';

            particlesBg.appendChild(particle);
            this.particles.push(particle);
        }
    }

    updateParticles() {
        this.particles.forEach((particle, index) => {
            // Add interactive behavior on mouse move
            particle.addEventListener('mouseenter', () => {
                particle.style.transform = 'scale(1.5)';
                particle.style.opacity = '1';
            });
            
            particle.addEventListener('mouseleave', () => {
                particle.style.transform = 'scale(1)';
                particle.style.opacity = '0.6';
            });
        });
    }

    addParticle(x, y) {
        if (!this.container || this.particles.length >= this.particleCount * 2) return;
        
        const particle = document.createElement('div');
        particle.className = `particle ${this.colors[Math.floor(Math.random() * this.colors.length)]}`;
        
        const size = Math.random() * 8 + 4;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = x + '%';
        particle.style.top = y + '%';
        particle.style.animationDuration = '3s';
        
        this.container.appendChild(particle);
        this.particles.push(particle);
        
        // Remove after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
            const index = this.particles.indexOf(particle);
            if (index > -1) {
                this.particles.splice(index, 1);
            }
        }, 3000);
    }

    destroy() {
        this.particles.forEach(particle => {
            if (particle.parentNode) {
                particle.remove();
            }
        });
        this.particles = [];
    }
}

// Initialize particle system
window.ParticleManager = new ParticleSystem();