// Galaxy Particle System
class GalaxyParticleSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.targetMouseX = 0;
        this.targetMouseY = 0;

        this.resize();
        this.init();
        this.bindEvents();
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    init() {
        this.particles = [];
        const particleCount = Math.floor((this.canvas.width * this.canvas.height) / 12000);

        for (let i = 0; i < particleCount; i++) {
            this.particles.push(this.createParticle());
        }
    }

    createParticle() {
        return {
            x: Math.random() * this.canvas.width,
            y: Math.random() * this.canvas.height,
            size: Math.random() * 2 + 0.5,
            baseX: Math.random() * this.canvas.width,
            baseY: Math.random() * this.canvas.height,
            density: Math.random() * 30 + 1,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            // Galaxy colors
            color: this.getRandomGalaxyColor(),
            alpha: Math.random() * 0.8 + 0.2,
            pulseSpeed: Math.random() * 0.02 + 0.01,
            pulseOffset: Math.random() * Math.PI * 2
        };
    }

    getRandomGalaxyColor() {
        const colors = [
            { r: 34, g: 211, b: 238 },   // Cyan
            { r: 168, g: 85, b: 247 },    // Purple
            { r: 236, g: 72, b: 153 },    // Pink
            { r: 59, g: 130, b: 246 },    // Blue
            { r: 139, g: 92, b: 246 },    // Violet
            { r: 236, g: 180, b: 255 },   // Light Purple
            { r: 103, g: 232, b: 249 }    // Light Cyan
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    bindEvents() {
        window.addEventListener('resize', () => {
            this.resize();
            this.init();
        });

        window.addEventListener('mousemove', (e) => {
            this.targetMouseX = e.x;
            this.targetMouseY = e.y;
        });

        window.addEventListener('touchmove', (e) => {
            this.targetMouseX = e.touches[0].clientX;
            this.targetMouseY = e.touches[0].clientY;
        });
    }

    update() {
        // Smooth mouse movement
        this.mouseX += (this.targetMouseX - this.mouseX) * 0.05;
        this.mouseY += (this.targetMouseY - this.mouseY) * 0.05;

        this.particles.forEach(particle => {
            // Natural floating movement
            particle.x += particle.vx;
            particle.y += particle.vy;

            // Mouse interaction - gravitational effect
            const dx = this.mouseX - particle.x;
            const dy = this.mouseY - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const maxDistance = 200;

            if (distance < maxDistance) {
                const force = (maxDistance - distance) / maxDistance;
                const angle = Math.atan2(dy, dx);

                // Gentle gravitational pull towards mouse
                particle.x += Math.cos(angle) * force * 2;
                particle.y += Math.sin(angle) * force * 2;

                // Increase alpha when near mouse
                particle.alpha = Math.min(1, particle.alpha + 0.02);
            } else {
                particle.alpha = Math.max(0.2, particle.alpha - 0.01);
            }

            // Wrap around screen edges
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            if (particle.y > this.canvas.height) particle.y = 0;

            // Pulsing effect
            particle.pulse = Math.sin(Date.now() * particle.pulseSpeed + particle.pulseOffset) * 0.3 + 0.7;
        });
    }

    draw() {
        this.ctx.fillStyle = 'rgba(10, 10, 15, 0.1)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.forEach(particle => {
            const pulse = particle.pulse || 1;
            const alpha = particle.alpha * pulse;

            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size * pulse, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(${particle.color.r}, ${particle.color.g}, ${particle.color.b}, ${alpha})`;
            this.ctx.fill();

            // Glow effect for larger particles
            if (particle.size > 1.5) {
                const gradient = this.ctx.createRadialGradient(
                    particle.x, particle.y, 0,
                    particle.x, particle.y, particle.size * 3 * pulse
                );
                gradient.addColorStop(0, `rgba(${particle.color.r}, ${particle.color.g}, ${particle.color.b}, ${alpha * 0.3})`);
                gradient.addColorStop(1, `rgba(${particle.color.r}, ${particle.color.g}, ${particle.color.b}, 0)`);
                this.ctx.beginPath();
                this.ctx.arc(particle.x, particle.y, particle.size * 3 * pulse, 0, Math.PI * 2);
                this.ctx.fillStyle = gradient;
                this.ctx.fill();
            }
        });

        // Draw connections between nearby particles
        this.drawConnections();
    }

    drawConnections() {
        const maxDistance = 100;
        const mouseInfluenceRadius = 150;

        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const p1 = this.particles[i];
                const p2 = this.particles[j];

                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < maxDistance) {
                    // Check if particles are near mouse
                    const distToMouse1 = Math.sqrt(
                        Math.pow(this.mouseX - p1.x, 2) + Math.pow(this.mouseY - p1.y, 2)
                    );
                    const distToMouse2 = Math.sqrt(
                        Math.pow(this.mouseX - p2.x, 2) + Math.pow(this.mouseY - p2.y, 2)
                    );

                    let alpha = (1 - distance / maxDistance) * 0.15;

                    // Increase opacity near mouse
                    if (distToMouse1 < mouseInfluenceRadius || distToMouse2 < mouseInfluenceRadius) {
                        alpha *= 2;
                    }

                    if (alpha > 0) {
                        this.ctx.beginPath();
                        this.ctx.strokeStyle = `rgba(34, 211, 238, ${alpha})`;
                        this.ctx.lineWidth = 0.5;
                        this.ctx.moveTo(p1.x, p1.y);
                        this.ctx.lineTo(p2.x, p2.y);
                        this.ctx.stroke();
                    }
                }
            }
        }
    }

    animate() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('galaxy-canvas');
    if (canvas) {
        new GalaxyParticleSystem(canvas);
    }
});
