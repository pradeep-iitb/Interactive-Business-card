gsap.registerPlugin(ScrollTrigger, TextPlugin);

// Ensure elements are visible as fallback
window.addEventListener('load', function() {
    // Double-check that animations have run
    setTimeout(() => {
        const businessCard = document.querySelector('.business-card');
        if (businessCard && parseFloat(getComputedStyle(businessCard).opacity) < 0.1) {
            // If card is still invisible after 2 seconds, force show it
            console.warn('Animation fallback triggered');
            businessCard.style.opacity = '1';
            businessCard.style.transform = 'none';
        }
    }, 2000);
});

document.addEventListener('DOMContentLoaded', function() {
    // Ensure GSAP is loaded before proceeding
    if (typeof gsap === 'undefined') {
        console.error('GSAP not loaded, showing elements without animation');
        showElementsWithoutAnimation();
        return;
    }
    
    initializeAnimations();
    createParticles();
    setupMouseTracking();
    setupInteractiveEffects();
});

function showElementsWithoutAnimation() {
    // Fallback function if GSAP fails to load
    const elements = document.querySelectorAll('.business-card, .profile-photo, .name, .contact-info p, .bio, .card-button');
    elements.forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
    });
}

function initializeAnimations() {
    const businessCard = document.querySelector('.business-card');
    const profilePhoto = document.querySelector('.profile-photo');
    const name = document.querySelector('.name');
    const contactInfo = document.querySelectorAll('.contact-info p');
    const bio = document.querySelector('.bio');
    const buttons = document.querySelectorAll('.card-button');

    // Check if elements exist before animating
    if (!businessCard || !profilePhoto || !name || !bio) {
        console.error('Required elements not found');
        return;
    }

    gsap.set(businessCard, { opacity: 0, y: 100, scale: 0.8, rotateX: -15 });
    gsap.set(profilePhoto, { opacity: 0, scale: 0, rotate: -180 });
    gsap.set(name, { opacity: 0, y: 30 });
    gsap.set(contactInfo, { opacity: 0, x: -50 });
    gsap.set(bio, { opacity: 0, y: 20 });
    gsap.set(buttons, { opacity: 0, y: 30, scale: 0.8 });

    const tl = gsap.timeline({ delay: 0.5 });

    tl.to(businessCard, {
        duration: 1.2,
        opacity: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
        ease: "back.out(1.7)"
    })
    
    .to(profilePhoto, {
        duration: 1,
        opacity: 1,
        scale: 1,
        rotate: 0,
        ease: "elastic.out(1, 0.5)"
    }, "-=0.6")
    

    .to(name, {
        duration: 0.8,
        opacity: 1,
        y: 0,
        ease: "power2.out"
    }, "-=0.4")
    
    .to(contactInfo, {
        duration: 0.6,
        opacity: 1,
        x: 0,
        stagger: 0.1,
        ease: "power2.out"
    }, "-=0.3")
    
    .to(bio, {
        duration: 0.8,
        opacity: 1,
        y: 0,
        ease: "power2.out"
    }, "-=0.2")
    
    .to(buttons, {
        duration: 0.6,
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.1,
        ease: "back.out(1.7)"
    }, "-=0.3");

    gsap.to(businessCard, {
        duration: 8,
        y: "+=6",
        rotation: "+=0.5",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });
}

function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
                const size = Math.random() * 3 + 1;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.opacity = Math.random() * 0.6 + 0.2;
        
        particlesContainer.appendChild(particle);
    }
}

function setupMouseTracking() {
    const businessCard = document.querySelector('.business-card');
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = (e.clientY / window.innerHeight) * 2 - 1;
        
        gsap.to(businessCard, {
            duration: 0.3,
            rotateY: mouseX * 5,
            rotateX: -mouseY * 5,
            ease: "power2.out"
        });
        
        createTrailParticle(e.clientX, e.clientY);
    });
}

function createTrailParticle(x, y) {
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.width = '4px';
    particle.style.height = '4px';
    particle.style.background = 'rgba(255, 255, 255, 0.8)';
    particle.style.borderRadius = '50%';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '5';
    
    document.body.appendChild(particle);
    
    gsap.to(particle, {
        duration: 1,
        scale: 0,
        opacity: 0,
        ease: "power2.out",
        onComplete: () => particle.remove()
    });
}

function setupInteractiveEffects() {
    const buttons = document.querySelectorAll('.card-button');
    const profilePhoto = document.querySelector('.profile-photo');
    const name = document.querySelector('.name');
    
    // Button hover animations
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            gsap.to(button, {
                duration: 0.3,
                y: -3,
                ease: "power2.out"
            });
            
            // Create ripple effect
            createRipple(button);
        });
        
        button.addEventListener('mouseleave', () => {
            gsap.to(button, {
                duration: 0.3,
                y: 0,
                ease: "power2.out"
            });
        });
        
        button.addEventListener('click', (e) => {
            // Brief opacity flash on click instead of scaling
            gsap.to(button, {
                duration: 0.1,
                opacity: 0.8,
                yoyo: true,
                repeat: 1,
                ease: "power2.inOut"
            });
            
            setTimeout(() => {
                window.open(button.href, '_blank');
            }, 100);
        });
    });
    
    profilePhoto.addEventListener('click', () => {
        gsap.to(profilePhoto, {
            duration: 0.8,
            rotation: "+=360",
            ease: "elastic.out(1, 0.3)"
        });
    });
    
    name.addEventListener('click', () => {
        const originalText = name.textContent;
        
        
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        let iterations = 0;
        const maxIterations = 10;
        
        const interval = setInterval(() => {
            name.textContent = originalText
                .split("")
                .map((char, index) => {
                    if (index < iterations) {
                        return originalText[index];
                    }
                    return chars[Math.floor(Math.random() * chars.length)];
                })
                .join("");
            
            if (iterations >= originalText.length) {
                clearInterval(interval);
                name.textContent = originalText;
            }
            
            iterations += 1/3;
        }, 30);
    });
}

// Create ripple effect
function createRipple(element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = '50%';
    ripple.style.top = '50%';
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.3)';
    ripple.style.transform = 'translate(-50%, -50%) scale(0)';
    ripple.style.pointerEvents = 'none';
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    gsap.to(ripple, {
        duration: 0.6,
        scale: 2,
        opacity: 0,
        ease: "power2.out",
        onComplete: () => ripple.remove()
    });
}

function setupBackgroundEffects() {
    // Create sophisticated moving orbs
    const orbContainer = document.createElement('div');
    orbContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
        overflow: hidden;
    `;
    document.body.appendChild(orbContainer);
    
    // Create multiple floating orbs with different properties
    for (let i = 0; i < 5; i++) {
        const orb = document.createElement('div');
        const size = 150 + Math.random() * 200;
        const colors = [
            'rgba(138, 43, 226, 0.1)',
            'rgba(30, 144, 255, 0.1)',
            'rgba(255, 20, 147, 0.08)',
            'rgba(120, 219, 226, 0.1)',
            'rgba(255, 165, 0, 0.08)'
        ];
        
        orb.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: radial-gradient(circle, ${colors[i]} 0%, transparent 70%);
            filter: blur(2px);
            opacity: 0.7;
        `;
        
        orb.style.left = Math.random() * 100 + '%';
        orb.style.top = Math.random() * 100 + '%';
        
        orbContainer.appendChild(orb);
        
        gsap.to(orb, {
            duration: 15 + Math.random() * 10,
            x: (Math.random() - 0.5) * 400,
            y: (Math.random() - 0.5) * 400,
            scale: 0.8 + Math.random() * 0.4,
            opacity: 0.3 + Math.random() * 0.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: Math.random() * 5
        });
    }
    
    const shimmerOverlay = document.createElement('div');
    shimmerOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(45deg, 
            transparent 30%, 
            rgba(255, 255, 255, 0.03) 50%, 
            transparent 70%);
        pointer-events: none;
        z-index: 2;
        animation: shimmerMove 8s ease-in-out infinite;
    `;
    document.body.appendChild(shimmerOverlay);
}

setupBackgroundEffects();

ScrollTrigger.create({
    trigger: ".business-card",
    start: "top 80%",
    end: "bottom 20%",
    scrub: 1,
    onUpdate: self => {
        const progress = self.progress;
        gsap.to(".business-card", {
            duration: 0.3,
            rotateY: progress * 10 - 5,
            ease: "none"
        });
    }
});

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        gsap.globalTimeline.pause();
    } else {
        gsap.globalTimeline.play();
    }
});