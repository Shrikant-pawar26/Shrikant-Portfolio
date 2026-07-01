/*
 ===================================================================
  INTERACTIVE NEURAL NETWORK BACKGROUND PARTICLES
 ===================================================================
*/

class ParticleNetwork {
    constructor() {
        this.canvas = document.getElementById('particle-canvas');
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.mouse = { x: null, y: null, radius: 150 };
        this.particleCount = 65;
        this.maxDistance = 120;
        
        this.init();
        this.animate();
        this.setupEvents();
    }

    init() {
        this.resize();
        this.particles = [];
        
        // Retrieve theme colors
        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        const color1 = isLight ? 'rgba(37, 99, 235, ' : 'rgba(59, 130, 246, '; // Blue
        const color2 = isLight ? 'rgba(124, 58, 237, ' : 'rgba(139, 92, 246, '; // Purple
        
        for (let i = 0; i < this.particleCount; i++) {
            const size = Math.random() * 2 + 1;
            const x = Math.random() * this.canvas.width;
            const y = Math.random() * this.canvas.height;
            const vx = (Math.random() - 0.5) * 0.4;
            const vy = (Math.random() - 0.5) * 0.4;
            const baseColor = Math.random() > 0.5 ? color1 : color2;
            
            this.particles.push({ x, y, vx, vy, size, baseColor });
        }
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Update and draw particles
        for (let i = 0; i < this.particles.length; i++) {
            const p = this.particles[i];
            
            p.x += p.vx;
            p.y += p.vy;
            
            // Boundary checks
            if (p.x < 0 || p.x > this.canvas.width) p.vx = -p.vx;
            if (p.y < 0 || p.y > this.canvas.height) p.vy = -p.vy;
            
            // Mouse interaction (push effect)
            if (this.mouse.x !== null && this.mouse.y !== null) {
                const dx = p.x - this.mouse.x;
                const dy = p.y - this.mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < this.mouse.radius) {
                    const force = (this.mouse.radius - dist) / this.mouse.radius;
                    const angle = Math.atan2(dy, dx);
                    p.x += Math.cos(angle) * force * 1.2;
                    p.y += Math.sin(angle) * force * 1.2;
                }
            }
            
            // Draw particle
            this.ctx.fillStyle = p.baseColor + '0.5)';
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fill();
        }
        
        // Draw lines
        for (let i = 0; i < this.particles.length; i++) {
            const p1 = this.particles[i];
            for (let j = i + 1; j < this.particles.length; j++) {
                const p2 = this.particles[j];
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < this.maxDistance) {
                    const alpha = (1 - dist / this.maxDistance) * 0.15;
                    this.ctx.strokeStyle = p1.baseColor + alpha + ')';
                    this.ctx.lineWidth = 1;
                    this.ctx.beginPath();
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.stroke();
                }
            }
        }
        
        requestAnimationFrame(() => this.animate());
    }

    setupEvents() {
        window.addEventListener('resize', () => {
            this.resize();
            this.init();
        });
        
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
        
        window.addEventListener('mouseleave', () => {
            this.mouse.x = null;
            this.mouse.y = null;
        });

        // Listen for theme change events to reinitialize particles
        window.addEventListener('themeChanged', () => {
            this.init();
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new ParticleNetwork();
});
