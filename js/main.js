/*
 ===================================================================
  CORE INTERACTION & AI LAB ENGINE - SHRIKANT PAWAR
 ===================================================================
*/

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. Loading Screen & Preloader
    // ==========================================
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.style.opacity = '0';
                preloader.style.visibility = 'hidden';
            }, 600); // Smooth fading out after load completes
        });
        
        // Fallback in case load event already fired
        if (document.readyState === 'complete') {
            setTimeout(() => {
                preloader.style.opacity = '0';
                preloader.style.visibility = 'hidden';
            }, 600);
        }
    }

    // ==========================================
    // 2. Scroll Progress & Sticky Navbar
    // ==========================================
    const scrollProgress = document.getElementById('scroll-progress');
    const header = document.querySelector('header');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        
        if (scrollProgress) {
            scrollProgress.style.width = `${progress}%`;
        }

        // Sticky Navbar
        if (header) {
            if (scrollTop > 50) {
                header.classList.add('sticky');
            } else {
                header.classList.remove('sticky');
            }
        }

        // Back to top button
        if (backToTopBtn) {
            if (scrollTop > 500) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ==========================================
    // 3. Mobile Navigation Menu
    // ==========================================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // ==========================================
    // 4. Active Scrollspy
    // ==========================================
    const sections = document.querySelectorAll('section[id]');
    
    function scrollActive() {
        const scrollY = window.scrollY;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 150;
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);
            
            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    }
    window.addEventListener('scroll', scrollActive);

    // ==========================================
    // 5. Dark/Light Theme Toggle
    // ==========================================
    const themeBtn = document.getElementById('theme-btn');
    const currentTheme = localStorage.getItem('theme') || 'dark';

    document.documentElement.setAttribute('data-theme', currentTheme);

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const theme = document.documentElement.getAttribute('data-theme');
            let newTheme = 'dark';
            
            if (theme === 'dark') {
                newTheme = 'light';
            }
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            
            // Dispatch a theme changed event for canvas particles to adapt
            const themeEvent = new CustomEvent('themeChanged');
            window.dispatchEvent(themeEvent);
        });
    }

    // ==========================================
    // 6. Reveal Animations on Scroll
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => revealObserver.observe(el));

    // ==========================================
    // 7. Typing Animation Effect
    // ==========================================
    const typewriterText = document.getElementById('typewriter-text');
    const roles = ["Python Developer", "Machine Learning Enthusiast", "Data Analyst", "Power BI Developer"];
    
    if (typewriterText) {
        let roleIdx = 0;
        let charIdx = 0;
        let isDeleting = false;
        let delay = 150;

        function typeEffect() {
            const currentRole = roles[roleIdx];
            
            if (isDeleting) {
                typewriterText.textContent = currentRole.substring(0, charIdx - 1);
                charIdx--;
                delay = 75; // Faster deletion
            } else {
                typewriterText.textContent = currentRole.substring(0, charIdx + 1);
                charIdx++;
                delay = 150; // Regular typing speed
            }

            if (!isDeleting && charIdx === currentRole.length) {
                isDeleting = true;
                delay = 2000; // Pause at end of role
            } else if (isDeleting && charIdx === 0) {
                isDeleting = false;
                roleIdx = (roleIdx + 1) % roles.length;
                delay = 500; // Pause before starting next role
            }

            setTimeout(typeEffect, delay);
        }
        setTimeout(typeEffect, 1000);
    }

    // ==========================================
    // 8. Skill Progress Bars Animation
    // ==========================================
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const percentage = bar.getAttribute('data-percentage');
                bar.style.width = percentage;
                skillObserver.unobserve(bar);
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => skillObserver.observe(bar));

    // ==========================================
    // 9. Stats / Achievement Numerical Counters
    // ==========================================
    const counters = document.querySelectorAll('.counter-val');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000; // 2 seconds animation
                const stepTime = Math.max(Math.floor(duration / target), 15);
                let current = 0;
                
                const timer = setInterval(() => {
                    current += Math.ceil(target / (duration / stepTime));
                    if (current >= target) {
                        counter.textContent = target + (counter.id === 'counter-problems' ? '+' : '');
                        clearInterval(timer);
                    } else {
                        counter.textContent = current;
                    }
                }, stepTime);
                
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));

    // ==========================================
    // 10. AI Lab - Hand-Coded Neural Network Classifier
    // ==========================================
    // Neural Network implementation (2 inputs, 4 hidden neurons, 1 output)
    class NeuralNetwork {
        constructor() {
            this.w1 = [[Math.random() - 0.5, Math.random() - 0.5],
                       [Math.random() - 0.5, Math.random() - 0.5],
                       [Math.random() - 0.5, Math.random() - 0.5],
                       [Math.random() - 0.5, Math.random() - 0.5]]; // 4x2
            this.b1 = [0, 0, 0, 0]; // 4
            this.w2 = [Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5]; // 1x4
            this.b2 = 0;
            
            this.h = [0, 0, 0, 0];
            this.o = 0;
        }

        sigmoid(x) {
            return 1 / (1 + Math.exp(-x));
        }

        sigmoidDeriv(y) {
            return y * (1 - y);
        }

        forward(x) {
            // x: [x1, x2]
            // Hidden Layer
            for (let i = 0; i < 4; i++) {
                let sum = this.b1[i];
                for (let j = 0; j < 2; j++) {
                    sum += x[j] * this.w1[i][j];
                }
                this.h[i] = Math.tanh(sum); // Use Tanh in hidden layer
            }
            
            // Output Layer
            let outSum = this.b2;
            for (let i = 0; i < 4; i++) {
                outSum += this.h[i] * this.w2[i];
            }
            this.o = this.sigmoid(outSum);
            return this.o;
        }

        backward(x, target, lr) {
            // Forward pass is already calculated
            // Output delta
            const dLoss_o = this.o - target;
            const delta_o = dLoss_o * this.sigmoidDeriv(this.o);
            
            // Hidden deltas
            const delta_h = [];
            for (let i = 0; i < 4; i++) {
                const dLoss_h = delta_o * this.w2[i];
                const delta = dLoss_h * (1 - this.h[i] * this.h[i]); // Tanh derivative
                delta_h.push(delta);
            }
            
            // Update weights output
            for (let i = 0; i < 4; i++) {
                this.w2[i] -= lr * delta_o * this.h[i];
            }
            this.b2 -= lr * delta_o;
            
            // Update weights hidden
            for (let i = 0; i < 4; i++) {
                for (let j = 0; j < 2; j++) {
                    this.w1[i][j] -= lr * delta_h[i] * x[j];
                }
                this.b1[i] -= lr * delta_h[i];
            }
        }
    }

    const nnCanvas = document.getElementById('nn-canvas');
    if (nnCanvas) {
        const ctx = nnCanvas.getContext('2d');
        const trainBtn = document.getElementById('train-btn');
        const resetBtn = document.getElementById('reset-btn');
        const dataSelect = document.getElementById('dataset-select');
        const lrSelect = document.getElementById('lr-select');
        
        const epochDisplay = document.getElementById('nn-epochs');
        const lossDisplay = document.getElementById('nn-loss');
        const accDisplay = document.getElementById('nn-acc');
        
        let nn = new NeuralNetwork();
        let trainingPoints = []; // List of {x, y, label} x,y in [-1, 1], label in [0, 1]
        let isTraining = false;
        let epochCount = 0;
        let animationFrameId = null;
        let learningRate = 0.1;
        let currentClass = 0; // Click places Class 0 (Cyan), Shift+Click places Class 1 (Purple)
        
        // Listen to custom classes
        const radioCyan = document.getElementById('class-cyan');
        const radioPurple = document.getElementById('class-purple');
        
        // Auto-scale canvas coordinates
        const scale = 300;
        nnCanvas.width = scale;
        nnCanvas.height = scale;
        
        // Generate pre-loaded XOR dataset initially
        generateDataset('xor');
        drawNNVisualizer();

        function generateDataset(type) {
            trainingPoints = [];
            epochCount = 0;
            isTraining = false;
            if (trainBtn) trainBtn.innerHTML = '<i class="fas fa-play"></i> Train Model';
            
            if (type === 'xor') {
                // XOR cluster
                for (let i = 0; i < 40; i++) {
                    const x = (Math.random() - 0.5) * 1.6;
                    const y = (Math.random() - 0.5) * 1.6;
                    const label = (x * y > 0) ? 1 : 0;
                    trainingPoints.push({ x, y, label });
                }
            } else if (type === 'circle') {
                // Circle dataset
                for (let i = 0; i < 40; i++) {
                    const x = (Math.random() - 0.5) * 1.8;
                    const y = (Math.random() - 0.5) * 1.8;
                    const r = Math.sqrt(x*x + y*y);
                    const label = (r < 0.6) ? 0 : 1;
                    trainingPoints.push({ x, y, label });
                }
            } else if (type === 'linear') {
                // Linearly separable
                for (let i = 0; i < 40; i++) {
                    const x = (Math.random() - 0.5) * 1.8;
                    const y = (Math.random() - 0.5) * 1.8;
                    const label = (y > x + 0.1) ? 1 : 0;
                    trainingPoints.push({ x, y, label });
                }
            }
            nn = new NeuralNetwork(); // Reset weights
            updateStats();
        }

        function drawNNVisualizer() {
            // Draw background decision boundary grid
            const gridSize = 4; // Render pixels block size
            for (let px = 0; px < scale; px += gridSize) {
                for (let py = 0; py < scale; py += gridSize) {
                    const x = (px - scale/2) / (scale/2);
                    const y = (py - scale/2) / (scale/2);
                    const pred = nn.forward([x, y]);
                    
                    // Blend colors: Cyan (0) and Purple (1)
                    // Cyan: #06b6d4 -> rgb(6, 182, 212)
                    // Purple: #8b5cf6 -> rgb(139, 92, 246)
                    const r = Math.floor(6 + (139 - 6) * pred);
                    const g = Math.floor(182 + (92 - 182) * pred);
                    const b = Math.floor(212 + (246 - 212) * pred);
                    
                    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.22)`;
                    ctx.fillRect(px, py, gridSize, gridSize);
                }
            }
            
            // Draw center axes grid lines
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(scale/2, 0); ctx.lineTo(scale/2, scale);
            ctx.moveTo(0, scale/2); ctx.lineTo(scale, scale/2);
            ctx.stroke();

            // Draw training points
            trainingPoints.forEach(p => {
                const cx = p.x * (scale/2) + scale/2;
                const cy = p.y * (scale/2) + scale/2;
                
                ctx.beginPath();
                ctx.arc(cx, cy, 6, 0, Math.PI * 2);
                
                if (p.label === 0) {
                    ctx.fillStyle = '#06b6d4'; // Cyan
                } else {
                    ctx.fillStyle = '#8b5cf6'; // Purple
                }
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 1.5;
                ctx.fill();
                ctx.stroke();
            });
        }

        function calculateLoss() {
            if (trainingPoints.length === 0) return 0;
            let sumSqErr = 0;
            let correct = 0;
            trainingPoints.forEach(p => {
                const pred = nn.forward([p.x, p.y]);
                sumSqErr += Math.pow(pred - p.label, 2);
                
                const predClass = pred >= 0.5 ? 1 : 0;
                if (predClass === p.label) correct++;
            });
            
            const loss = sumSqErr / trainingPoints.length;
            const acc = (correct / trainingPoints.length) * 100;
            return { loss, acc };
        }

        function updateStats() {
            const metrics = calculateLoss();
            if (epochDisplay) epochDisplay.textContent = epochCount;
            if (lossDisplay) lossDisplay.textContent = metrics.loss.toFixed(4);
            if (accDisplay) accDisplay.textContent = metrics.acc.toFixed(1) + '%';
        }

        function trainLoop() {
            if (!isTraining) return;
            
            learningRate = parseFloat(lrSelect.value) || 0.1;
            
            // Train 15 iterations per frame for speed
            for (let iter = 0; iter < 15; iter++) {
                // Shuffle array
                const points = [...trainingPoints].sort(() => Math.random() - 0.5);
                points.forEach(p => {
                    nn.forward([p.x, p.y]);
                    nn.backward([p.x, p.y], [p.label], learningRate);
                });
                epochCount++;
            }
            
            drawNNVisualizer();
            updateStats();
            
            if (epochCount < 2000) {
                animationFrameId = requestAnimationFrame(trainLoop);
            } else {
                isTraining = false;
                if (trainBtn) trainBtn.innerHTML = '<i class="fas fa-play"></i> Train Model';
            }
        }

        // Handlers
        if (trainBtn) {
            trainBtn.addEventListener('click', () => {
                if (isTraining) {
                    isTraining = false;
                    trainBtn.innerHTML = '<i class="fas fa-play"></i> Train Model';
                    cancelAnimationFrame(animationFrameId);
                } else {
                    if (trainingPoints.length === 0) {
                        alert('Add some data points on the screen first!');
                        return;
                    }
                    isTraining = true;
                    trainBtn.innerHTML = '<i class="fas fa-pause"></i> Pause';
                    trainLoop();
                }
            });
        }

        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                isTraining = false;
                cancelAnimationFrame(animationFrameId);
                if (trainBtn) trainBtn.innerHTML = '<i class="fas fa-play"></i> Train Model';
                
                const type = dataSelect ? dataSelect.value : 'xor';
                if (type === 'custom') {
                    trainingPoints = [];
                    epochCount = 0;
                    nn = new NeuralNetwork();
                    drawNNVisualizer();
                    updateStats();
                } else {
                    generateDataset(type);
                    drawNNVisualizer();
                }
            });
        }

        if (dataSelect) {
            dataSelect.addEventListener('change', () => {
                const type = dataSelect.value;
                if (type === 'custom') {
                    trainingPoints = [];
                    epochCount = 0;
                    isTraining = false;
                    if (trainBtn) trainBtn.innerHTML = '<i class="fas fa-play"></i> Train Model';
                    nn = new NeuralNetwork();
                    drawNNVisualizer();
                    updateStats();
                } else {
                    generateDataset(type);
                    drawNNVisualizer();
                }
            });
        }

        // Add points on click
        nnCanvas.addEventListener('mousedown', (e) => {
            const rect = nnCanvas.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const clickY = e.clientY - rect.top;
            
            // Map to [-1, 1] bounds
            const mapX = (clickX - scale/2) / (scale/2);
            const mapY = (clickY - scale/2) / (scale/2);
            
            // Choose label (Cyan = 0, Purple = 1)
            // Checked radio or shift key decides
            let label = 0;
            if (radioPurple && radioPurple.checked) {
                label = 1;
            } else if (e.shiftKey) {
                label = 1;
            }
            
            trainingPoints.push({ x: mapX, y: mapY, label });
            epochCount = 0; // Reset learning epochs on point addition
            
            // Force redraw immediately
            drawNNVisualizer();
            updateStats();
        });
    }

    // ==========================================
    // 11. Contact Form Client-side Validation
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const toast = document.getElementById('success-toast');

    if (contactForm && toast) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nameInput = document.getElementById('form-name');
            const emailInput = document.getElementById('form-email');
            const subjectInput = document.getElementById('form-subject');
            const messageInput = document.getElementById('form-message');
            
            let isValid = true;
            
            // Validate Name
            if (!nameInput.value.trim()) {
                nameInput.classList.add('invalid');
                isValid = false;
            } else {
                nameInput.classList.remove('invalid');
            }
            
            // Validate Email
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim() || !emailPattern.test(emailInput.value.trim())) {
                emailInput.classList.add('invalid');
                isValid = false;
            } else {
                emailInput.classList.remove('invalid');
            }
            
            // Validate Subject
            if (!subjectInput.value.trim()) {
                subjectInput.classList.add('invalid');
                isValid = false;
            } else {
                subjectInput.classList.remove('invalid');
            }
            
            // Validate Message
            if (!messageInput.value.trim()) {
                messageInput.classList.add('invalid');
                isValid = false;
            } else {
                messageInput.classList.remove('invalid');
            }
            
            if (isValid) {
                // Show Success Toast Notification
                toast.classList.add('show');
                contactForm.reset();
                
                setTimeout(() => {
                    toast.classList.remove('show');
                }, 4000);
            }
        });

        // Remove invalid classes on input change
        const inputs = contactForm.querySelectorAll('.form-input');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                if (input.value.trim()) {
                    input.classList.remove('invalid');
                }
            });
        });
    }
});
