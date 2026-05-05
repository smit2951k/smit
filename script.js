document.addEventListener('DOMContentLoaded', () => {

    /* ===== MOBILE NAVIGATION ===== */
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');
    const navItems = document.querySelectorAll('.nav-link');

    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        navToggle.classList.toggle('open');
    });

    // Close mobile menu when a link is clicked
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            navToggle.classList.remove('open');
        });
    });

    /* ===== STICKY NAVBAR & ACTIVE LINK UPDATE ===== */
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Sticky Navbar
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Link Update
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').slice(1) === current) {
                item.classList.add('active');
            }
        });
    });

    /* ===== TYPING ANIMATION ===== */
    const typingText = document.getElementById('typing-text');
    const phrases = ['IT Student.', 'Freelancer.', 'Web Developer.', 'Tech Enthusiast.'];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingDelay = 100;

    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typingText.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingDelay = 50; // Faster when deleting
        } else {
            typingText.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingDelay = 100; // Normal speed typing
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typingDelay = 2000; // Pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingDelay = 500; // Pause before new word
        }

        setTimeout(typeEffect, typingDelay);
    }

    // Start typing effect
    if(typingText) {
        setTimeout(typeEffect, 1000);
    }

    /* ===== SCROLL REVEAL ANIMATIONS ===== */
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('visible');
            
            // If it's the skills section, trigger skill bars
            if (entry.target.classList.contains('skills-grid')) {
                const skillBars = entry.target.querySelectorAll('.skill-progress');
                skillBars.forEach(bar => {
                    const targetWidth = bar.getAttribute('data-width');
                    bar.style.width = targetWidth + '%';
                });
            }
            
            // Stop observing once revealed
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    fadeElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    /* ===== STATS COUNTER ANIMATION ===== */
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasCounted = false;

    function startCounting() {
        statNumbers.forEach(stat => {
            const target = +stat.getAttribute('data-target');
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            let current = 0;

            const updateCount = () => {
                current += increment;
                if (current < target) {
                    stat.innerText = Math.ceil(current);
                    requestAnimationFrame(updateCount);
                } else {
                    stat.innerText = target;
                }
            };
            updateCount();
        });
    }

    // Trigger stats counter when hero is visible
    const heroObserver = new IntersectionObserver((entries) => {
        if(entries[0].isIntersecting && !hasCounted) {
            startCounting();
            hasCounted = true;
        }
    });
    
    const heroSection = document.getElementById('hero');
    if(heroSection) {
        heroObserver.observe(heroSection);
    }

    /* ===== FORM VALIDATION & HANDLING ===== */
    const form = document.getElementById('contact-form');
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const msgInput = document.getElementById('form-message');
    const submitBtn = document.getElementById('submit-btn');
    const successMsg = document.getElementById('form-success');

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function showError(input, errorId, message) {
        const formGroup = input.parentElement;
        const errorElement = document.getElementById(errorId);
        formGroup.classList.add('error');
        errorElement.innerText = message;
    }

    function clearError(input, errorId) {
        const formGroup = input.parentElement;
        formGroup.classList.remove('error');
    }

    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            // Validate Name
            if (nameInput.value.trim() === '') {
                showError(nameInput, 'name-error', 'Name is required');
                isValid = false;
            } else {
                clearError(nameInput, 'name-error');
            }

            // Validate Email
            if (emailInput.value.trim() === '') {
                showError(emailInput, 'email-error', 'Email is required');
                isValid = false;
            } else if (!validateEmail(emailInput.value.trim())) {
                showError(emailInput, 'email-error', 'Please enter a valid email');
                isValid = false;
            } else {
                clearError(emailInput, 'email-error');
            }

            // Validate Message
            if (msgInput.value.trim() === '') {
                showError(msgInput, 'message-error', 'Message is required');
                isValid = false;
            } else {
                clearError(msgInput, 'message-error');
            }

            if (isValid) {
                // Simulate form submission (e.g., to a backend)
                submitBtn.classList.add('loading');
                
                setTimeout(() => {
                    submitBtn.classList.remove('loading');
                    form.reset();
                    successMsg.classList.add('show');
                    
                    setTimeout(() => {
                        successMsg.classList.remove('show');
                    }, 5000);
                    
                }, 1500);
            }
        });

        // Clear errors on input
        [nameInput, emailInput, msgInput].forEach(input => {
            input.addEventListener('input', function() {
                const errorId = this.id.split('-')[1] + '-error';
                clearError(this, errorId);
            });
        });
    }

    /* ===== BACK TO TOP BUTTON ===== */
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* ===== BACKGROUND PARTICLES (CANVAS) ===== */
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        
        function initCanvas() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }
        
        window.addEventListener('resize', initCanvas);
        initCanvas();

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = Math.random() * 0.5 - 0.25;
                this.speedY = Math.random() * 0.5 - 0.25;
                // Generate a random shade of blue/purple/green to match theme
                const colors = ['rgba(99, 102, 241, 0.3)', 'rgba(59, 130, 246, 0.3)', 'rgba(16, 185, 129, 0.2)'];
                this.color = colors[Math.floor(Math.random() * colors.length)];
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Wrap around edges
                if (this.x > width) this.x = 0;
                else if (this.x < 0) this.x = width;
                
                if (this.y > height) this.y = 0;
                else if (this.y < 0) this.y = height;
            }

            draw() {
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // Create particles based on screen size (less on mobile)
        const particleCount = width < 768 ? 40 : 100;
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function animateCanvas() {
            ctx.clearRect(0, 0, width, height);
            
            // Update and draw particles
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
                
                // Draw connecting lines
                for (let j = i; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < 120) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(99, 102, 241, ${0.1 - distance/1200})`; // Fade based on distance
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateCanvas);
        }

        animateCanvas();
    }
});
