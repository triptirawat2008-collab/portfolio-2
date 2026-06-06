// Game-like interactions and animations
document.addEventListener('DOMContentLoaded', function() {
    // Menu navigation - updated for mixed navigation (links + buttons)
    const menuButtons = document.querySelectorAll('.menu-btn[data-section]');
    const sections = document.querySelectorAll('.game-section');
    
    menuButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetSection = button.getAttribute('data-section');
            
            // Remove active class from all buttons and sections
            menuButtons.forEach(btn => btn.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));
            
            // Add active class to clicked button and corresponding section
            button.classList.add('active');
            const targetElement = document.getElementById(targetSection);
            if (targetElement) {
                targetElement.classList.add('active');
            }
            
            // Play sound effect (optional - requires audio files)
            playMenuSound();
        });
    });
    
    // Handle contact section from URL hash
    if (window.location.hash === '#contact') {
        sections.forEach(section => section.classList.remove('active'));
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.classList.add('active');
        }
        menuButtons.forEach(btn => btn.classList.remove('active'));
        const contactBtn = document.querySelector('[data-section="contact"]');
        if (contactBtn) {
            contactBtn.classList.add('active');
        }
    }
    
    // Animated typing effect for dialog text
    function typeWriter(element, text, speed = 50) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }
    
    // Add hover effects to project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Animated skill bars
    function animateSkillBars() {
        const skillFills = document.querySelectorAll('.stat-fill');
        skillFills.forEach(fill => {
            const width = fill.style.width;
            fill.style.width = '0%';
            setTimeout(() => {
                fill.style.width = width;
            }, 500);
        });
    }
    
    // Trigger skill bar animation when skills section is active
    const skillsButton = document.querySelector('[data-section="skills"]');
    skillsButton.addEventListener('click', () => {
        setTimeout(animateSkillBars, 300);
    });
    
    // Form submission with game-like feedback
    const contactForm = document.querySelector('.contact-form form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = document.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        
        // Simulate sending with Ghibli magic
        submitBtn.textContent = 'SENDING TO SPIRITS...';
        submitBtn.style.background = 'linear-gradient(135deg, #ffb74d, #ffa726)';
        
        setTimeout(() => {
            submitBtn.textContent = 'MESSAGE DELIVERED! 🌸';
            submitBtn.style.background = 'linear-gradient(135deg, #81c784, #66bb6a)';
            
            // Add magical success effect
            createSparkleEffect(submitBtn.parentElement);
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = 'linear-gradient(135deg, #f8bbd9, #f48fb1)';
                contactForm.reset();
            }, 3000);
        }, 2000);
    });
    
    // Add floating Ghibli-inspired elements
    function createFloatingElement() {
        const elements = ['🌸', '🍃', '✨', '🌙', '⭐', '🦋', '🌿'];
        const element = document.createElement('div');
        const randomEmoji = elements[Math.random() * elements.length | 0];
        
        element.style.cssText = `
            position: fixed;
            font-size: ${Math.random() * 20 + 15}px;
            pointer-events: none;
            z-index: -1;
            left: ${Math.random() * 100}vw;
            top: 100vh;
            animation: floatUp ${Math.random() * 3 + 4}s linear forwards;
            opacity: ${Math.random() * 0.7 + 0.3};
        `;
        element.textContent = randomEmoji;
        
        document.body.appendChild(element);
        
        setTimeout(() => {
            element.remove();
        }, 7000);
    }
    
    // Add CSS for enhanced particle animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% {
                transform: translateY(0) rotate(0deg) scale(1);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg) scale(0.5);
                opacity: 0;
            }
        }
        
        @keyframes gentleFloat {
            0%, 100% { 
                transform: translateY(0px) translateX(0px) rotate(0deg); 
            }
            25% { 
                transform: translateY(-8px) translateX(3px) rotate(2deg); 
            }
            50% { 
                transform: translateY(-5px) translateX(-2px) rotate(-1deg); 
            }
            75% { 
                transform: translateY(-12px) translateX(1px) rotate(1deg); 
            }
        }
        
        .character-sprite {
            animation: gentleFloat 6s ease-in-out infinite;
        }
    `;
    document.head.appendChild(style);
    
    // Create floating elements more frequently for magical effect
    setInterval(createFloatingElement, 800);
    
    // Add magical sparkle effect on hover for project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            createSparkleEffect(card);
        });
    });
    
    function createSparkleEffect(element) {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.textContent = '✨';
                sparkle.style.cssText = `
                    position: absolute;
                    font-size: 12px;
                    pointer-events: none;
                    left: ${Math.random() * 100}%;
                    top: ${Math.random() * 100}%;
                    animation: sparkleAnimation 1s ease-out forwards;
                `;
                
                element.style.position = 'relative';
                element.appendChild(sparkle);
                
                setTimeout(() => sparkle.remove(), 1000);
            }, i * 100);
        }
    }
    
    // Add sparkle animation
    const sparkleStyle = document.createElement('style');
    sparkleStyle.textContent = `
        @keyframes sparkleAnimation {
            0% {
                opacity: 0;
                transform: scale(0) rotate(0deg);
            }
            50% {
                opacity: 1;
                transform: scale(1.2) rotate(180deg);
            }
            100% {
                opacity: 0;
                transform: scale(0) rotate(360deg);
            }
        }
    `;
    document.head.appendChild(sparkleStyle);
    
    // Achievement unlock animation
    function unlockAchievement(achievementElement) {
        achievementElement.style.animation = 'none';
        setTimeout(() => {
            achievementElement.style.animation = 'glow 2s ease-in-out infinite alternate, bounce 0.5s ease';
        }, 10);
    }
    
    // Trigger achievement animations when about section is viewed
    const aboutButton = document.querySelector('[data-section="about"]');
    aboutButton.addEventListener('click', () => {
        setTimeout(() => {
            const achievements = document.querySelectorAll('.achievement');
            achievements.forEach((achievement, index) => {
                setTimeout(() => {
                    unlockAchievement(achievement);
                }, index * 200);
            });
        }, 500);
    });
    
    // Sound effects (placeholder functions)
    function playMenuSound() {
        // Add actual sound file here if desired
        // const audio = new Audio('menu-beep.mp3');
        // audio.play();
    }
    
    // Easter egg: Konami code
    let konamiCode = [];
    const konamiSequence = [
        'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
        'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
        'KeyB', 'KeyA'
    ];
    
    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.code);
        
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        if (konamiCode.join(',') === konamiSequence.join(',')) {
            // Ghibli magic activated!
            document.body.style.filter = 'hue-rotate(120deg) saturate(1.3)';
            setTimeout(() => {
                document.body.style.filter = 'none';
            }, 5000);
            
            // Show magical Totoro message
            const secretMsg = document.createElement('div');
            secretMsg.innerHTML = '� TOTORO MAGIC ACTIVATED! �<br/>✨ The forest spirits are with you! ✨';
            secretMsg.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: linear-gradient(135deg, #fce4ec, #f8bbd9);
                color: #5d4037;
                padding: 30px;
                border-radius: 20px;
                font-family: 'Press Start 2P', monospace;
                font-size: 10px;
                z-index: 1000;
                animation: fadeIn 0.5s ease;
                text-align: center;
                border: 3px solid #f8bbd9;
                box-shadow: 0 16px 40px rgba(248, 187, 217, 0.6);
            `;
            
            document.body.appendChild(secretMsg);
            
            // Add floating Totoros
            for (let i = 0; i < 3; i++) {
                setTimeout(() => {
                    const totoro = document.createElement('div');
                    totoro.textContent = '🌳';
                    totoro.style.cssText = `
                        position: fixed;
                        font-size: 40px;
                        left: ${Math.random() * 80 + 10}%;
                        top: ${Math.random() * 80 + 10}%;
                        animation: gentleFloat 3s ease-in-out infinite;
                        z-index: 999;
                    `;
                    document.body.appendChild(totoro);
                    
                    setTimeout(() => totoro.remove(), 5000);
                }, i * 500);
            }
            
            setTimeout(() => {
                secretMsg.remove();
            }, 5000);
            
            konamiCode = [];
        }
    });
    
    // Initialize with welcome section active
    const welcomeSection = document.getElementById('welcome');
    if (welcomeSection) {
        welcomeSection.classList.add('active');
    }
    
    // Add loading screen effect
    const gameContainer = document.querySelector('.game-container');
    gameContainer.style.opacity = '0';
    gameContainer.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
        gameContainer.style.transition = 'all 0.5s ease';
        gameContainer.style.opacity = '1';
        gameContainer.style.transform = 'scale(1)';
    }, 100);
});