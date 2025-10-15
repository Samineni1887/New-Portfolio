// Portfolio enhanced interactivity and animations
document.addEventListener('DOMContentLoaded', function() {
    // Theme Toggle Functionality
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const body = document.body;

    // Load saved theme from localStorage or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        body.setAttribute('data-theme', 'dark');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }

    // Toggle theme function
    function toggleTheme() {
        const currentTheme = body.getAttribute('data-theme');

        if (currentTheme === 'dark') {
            body.removeAttribute('data-theme');
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
            localStorage.setItem('theme', 'light');
        } else {
            body.setAttribute('data-theme', 'dark');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
            localStorage.setItem('theme', 'dark');
        }
    }

    // Add click event to theme toggle button
    themeToggle.addEventListener('click', toggleTheme);

    // Create loading animation
    const loading = document.createElement('div');
    loading.id = 'loading';
    loading.innerHTML = `
        <div class="loading-container">
            <div class="loading-spinner"></div>
            <div class="loading-text">Loading Portfolio</div>
        </div>
        <style>
            #loading {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: linear-gradient(135deg, #2c3e50, #3498db);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 9999;
                transition: all 0.5s ease-out;
            }
            .loading-container {
                text-align: center;
                color: white;
            }
            .loading-spinner {
                width: 50px;
                height: 50px;
                border: 4px solid rgba(255,255,255,0.3);
                border-top: 4px solid #fff;
                border-radius: 50%;
                animation: spin 1s linear infinite;
                margin: 0 auto 20px;
            }
            .loading-text {
                font-size: 1.2rem;
                font-weight: 300;
                animation: pulse 1.5s ease-in-out infinite;
            }
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
            @keyframes pulse {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.5; }
            }
        </style>
    `;
    document.body.appendChild(loading);

    // Hide loading after page loads
    setTimeout(() => {
        loading.style.opacity = '0';
        setTimeout(() => loading.style.display = 'none', 500);
    }, 1500);

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Enhanced hover effects for project items
    const projectItems = document.querySelectorAll('.project-item');
    projectItems.forEach((item, index) => {
        item.style.transitionDelay = `${index * 0.1}s`;

        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
            this.style.transform += ' rotateY(2deg)';
            this.querySelector('h3').style.color = '#3498db';
        });

        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1) rotateY(0deg)';
            this.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            this.querySelector('h3').style.color = '#2c3e50';
        });
    });

    // Enhanced hover effects for skill categories
    const skillCategories = document.querySelectorAll('.skill-category');
    skillCategories.forEach((category, index) => {
        category.style.transitionDelay = `${index * 0.05}s`;

        category.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.03)';
            this.style.boxShadow = '0 15px 30px rgba(52, 152, 219, 0.2)';
            this.style.borderLeftColor = '#2ecc71';
        });

        category.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            this.style.borderLeftColor = '#3498db';
        });
    });

    // Advanced typing effect for the name in hero section
    const nameElement = document.querySelector('.hero h1');
    if (nameElement) {
        const text = nameElement.textContent.trim();
        let index = 0;
        let isDeleting = false;
        nameElement.textContent = '';

        function advancedTypeWriter() {
            const currentText = text.substring(0, index);
            const cursor = isDeleting ? '' : '|';

            nameElement.innerHTML = currentText + '<span class="cursor">' + cursor + '</span>';

            if (!isDeleting) {
                if (index < text.length) {
                    index++;
                    setTimeout(advancedTypeWriter, 150);
                } else {
                    setTimeout(() => isDeleting = true, 1500);
                    setTimeout(advancedTypeWriter, 1000);
                }
            } else {
                if (index > 0) {
                    index--;
                    setTimeout(advancedTypeWriter, 50);
                } else {
                    isDeleting = false;
                    setTimeout(advancedTypeWriter, 500);
                }
            }
        }

        const cursorStyle = document.createElement('style');
        cursorStyle.innerHTML = `
            .cursor {
                animation: blink 1s infinite;
                color: #3498db;
            }
            @keyframes blink {
                0%, 50% { opacity: 1; }
                51%, 100% { opacity: 0; }
            }
        `;
        document.head.appendChild(cursorStyle);

        // Delay typing effect until loading is done
        setTimeout(advancedTypeWriter, 2000);
    }

    // Advanced scroll reveal animation with stagger effect
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries, observer) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) rotateX(0deg)';
                    entry.target.style.animationPlayState = 'running';
                }, index * 150 + 100);
            }
        });
    }, observerOptions);

    // Observe all sections except hero with initial state
    document.querySelectorAll('section:not(.hero)').forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px) rotateX(10deg)';
        section.style.transition = `all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)`;
        section.style.animationPlayState = 'paused';
        observer.observe(section);
    });

    // Parallax effect for hero background
    let parallaxBackground = document.querySelector('.hero');
    window.addEventListener('scroll', function() {
        if (parallaxBackground) {
            let scrolled = window.pageYOffset;
            parallaxBackground.style.backgroundPositionY = -(scrolled * 0.5) + 'px';
        }
    });

    // Enhanced contact info animations
    const contactInfos = document.querySelectorAll('.contact-info p');
    contactInfos.forEach((info, index) => {
        info.style.transitionDelay = `${index * 0.1}s`;

        info.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(2deg)';
            this.style.color = '#2ecc71';
            this.style.animation = 'bounce 0.6s ease';
        });

        info.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
            this.style.color = '#fff';
            this.style.animation = 'none';
        });
    });

    // Add floating animation to section headers
    const sectionHeaders = document.querySelectorAll('section h2');
    sectionHeaders.forEach(header => {
        header.addEventListener('mouseenter', function() {
            this.style.animation = 'float 3s ease-in-out infinite';
        });

        header.addEventListener('mouseleave', function() {
            this.style.animation = 'none';
        });
    });

    // Certification card animations
    const certifications = document.querySelectorAll('.certifications li');
    certifications.forEach(cert => {
        cert.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 15px 30px rgba(0,0,0,0.2)';
        });

        cert.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        });
    });

    // Achievement items slide in animation
    const achievements = document.querySelectorAll('.achievements li');
    achievements.forEach((achievement, index) => {
        achievement.style.transform = `translateX(${index % 2 === 0 ? '-50px' : '50px'})`;
        achievement.style.opacity = '0';
        achievement.style.transition = `all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)`;
        achievement.style.transitionDelay = `${index * 0.2}s`;
    });

    // Trigger achievement animations on scroll
    const achievementObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }
        });
    });

    achievements.forEach(achievement => {
        achievementObserver.observe(achievement);
    });

    // Add CSS for advanced animations
    const animationStyles = document.createElement('style');
    animationStyles.innerHTML = `
        @keyframes bounce {
            0%, 20%, 53%, 80%, 100% { transform: translate3d(0, 0, 0); }
            40%, 43% { transform: translate3d(0, -30px, 0); }
            70% { transform: translate3d(0, -15px, 0); }
            90% { transform: translate3d(0, -4px, 0); }
        }

        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
        }

        .project-item {
            transform-style: preserve-3d;
            perspective: 1000px;
        }

        .skill-category {
            transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        section h2 {
            position: relative;
            overflow: hidden;
        }

        section h2::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, #3498db, #2ecc71);
            transition: width 1s ease;
        }

        section h2:hover::after {
            width: 100%;
        }
    `;
    document.head.appendChild(animationStyles);

    // Add particle background effect to hero
    function createParticleBackground() {
        const particleContainer = document.createElement('div');
        particleContainer.id = 'particles';
        particleContainer.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            overflow: hidden;
        `;

        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 6 + 2}px;
                height: ${Math.random() * 6 + 2}px;
                background: rgba(255,255,255,${Math.random() * 0.5 + 0.1});
                border-radius: 50%;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                animation: float-particle ${Math.random() * 10 + 10}s infinite linear;
            `;
            particleContainer.appendChild(particle);
        }

        document.querySelector('.hero').appendChild(particleContainer);

        const particleStyle = document.createElement('style');
        particleStyle.innerHTML = `
            @keyframes float-particle {
                0% { transform: translateY(0px) rotate(0deg); opacity: 0; }
                10% { opacity: 1; }
                90% { opacity: 1; }
                100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
            }
            .hero { position: relative; overflow: hidden; }
        `;
        document.head.appendChild(particleStyle);
    }

    createParticleBackground();
});
