/**
 * GOD OF WAR FÃ-SITE
 * Main JavaScript — Interatividade & Animações Épicas
 */

'use strict';

// ===================== INIT =====================
document.addEventListener('DOMContentLoaded', () => {
    initAOS();
    initNavbar();
    initMobileMenu();
    initHeroParticles();
    initStatsCounter();
    initGalleryLightbox();
    initSmoothScrolling();
    initPageReveal();
    initScrollProgress();
    initTypingEffect();
});

// ===================== AOS ANIMATION =====================
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-out-quart',
            once: true,
            offset: 80,
            delay: 0,
        });
    }
}

// ===================== NAVBAR SCROLL BEHAVIOR =====================
function initNavbar() {
    const header = document.getElementById('main-header');
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        if (scrollY > 80) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active nav link based on scroll
        updateActiveNavLink();
    }, { passive: true });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    const scrollPos = window.scrollY + 200;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ===================== MOBILE MENU =====================
function initMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });

    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.classList.remove('menu-open');
        });
    });

    // Close on background click
    document.addEventListener('click', (e) => {
        if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
            toggle.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    });
}

// ===================== HERO PARTICLES =====================
function initHeroParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;

    const particleCount = window.innerWidth > 768 ? 40 : 20;
    const colors = ['#c0392b', '#e74c3c', '#c9a84c', '#8b0000', '#ff6b35'];

    for (let i = 0; i < particleCount; i++) {
        createParticle(container, colors);
    }
}

function createParticle(container, colors) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    const size = Math.random() * 4 + 1;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 100;
    const duration = Math.random() * 6 + 4;
    const delay = Math.random() * 8;

    particle.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        left: ${left}%;
        --duration: ${duration}s;
        --delay: ${delay}s;
        box-shadow: 0 0 ${size * 3}px ${color};
    `;

    container.appendChild(particle);
}

// ===================== STATS COUNTER ANIMATION =====================
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    if (!statNumbers.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(num => observer.observe(num));
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// ===================== GALLERY LIGHTBOX =====================
function initGalleryLightbox() {
    const galItems = document.querySelectorAll('.galeria-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');

    if (!lightbox || !galItems.length) return;

    let currentIndex = 0;
    const images = [];

    galItems.forEach((item, index) => {
        const img = item.querySelector('img');
        const caption = item.querySelector('.galeria-caption h4');
        
        if (img) {
            images.push({
                src: img.src,
                alt: img.alt,
                caption: caption ? caption.textContent : ''
            });
        }

        item.addEventListener('click', () => {
            currentIndex = index;
            openLightbox(images[currentIndex]);
        });
    });

    function openLightbox(imageData) {
        lightboxImg.src = imageData.src;
        lightboxImg.alt = imageData.alt;
        lightboxCaption.textContent = imageData.caption;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        lightbox.style.animation = 'fadeIn 0.3s ease';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        lightboxImg.src = '';
    }

    function showPrev() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        lightboxImg.style.opacity = '0';
        setTimeout(() => {
            openLightbox(images[currentIndex]);
            lightboxImg.style.opacity = '1';
        }, 200);
    }

    function showNext() {
        currentIndex = (currentIndex + 1) % images.length;
        lightboxImg.style.opacity = '0';
        setTimeout(() => {
            openLightbox(images[currentIndex]);
            lightboxImg.style.opacity = '1';
        }, 200);
    }

    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', showPrev);
    nextBtn.addEventListener('click', showNext);

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPrev();
        if (e.key === 'ArrowRight') showNext();
    });

    // Transition for lightbox img
    lightboxImg.style.transition = 'opacity 0.2s ease';
}

// ===================== SMOOTH SCROLLING =====================
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                const offset = 80;
                const targetPos = target.offsetTop - offset;
                window.scrollTo({
                    top: targetPos,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===================== PAGE REVEAL =====================
function initPageReveal() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    window.addEventListener('load', () => {
        document.body.style.opacity = '1';
    });

    // Fallback
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 300);
}

// ===================== SCROLL PROGRESS BAR =====================
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #8b0000, #c0392b, #c9a84c);
        z-index: 9999;
        width: 0%;
        transition: width 0.1s ease;
        pointer-events: none;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = `${progress}%`;
    }, { passive: true });
}

// ===================== TYPING EFFECT FOR HERO =====================
function initTypingEffect() {
    const subtitle = document.querySelector('.hero-subtitle');
    if (!subtitle) return;

    // Add cursor blink to italic text
    const italic = subtitle.querySelector('em');
    if (italic) {
        italic.style.borderRight = '2px solid rgba(201, 168, 76, 0.7)';
        italic.style.paddingRight = '3px';
        italic.style.animation = 'cursorBlink 1s infinite';
    }

    // Inject cursor blink keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes cursorBlink {
            0%, 100% { border-color: rgba(201, 168, 76, 0.7); }
            50% { border-color: transparent; }
        }
    `;
    document.head.appendChild(style);
}

// ===================== PERSONAGEM CARD PARALLAX =====================
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.personagem-card:not(.featured)');
    
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const deltaX = (e.clientX - centerX) / rect.width;
        const deltaY = (e.clientY - centerY) / rect.height;
        
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        
        if (distance < 1) {
            const rotateX = deltaY * -5;
            const rotateY = deltaX * 5;
            card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        } else {
            card.style.transform = '';
        }
    });
});

// ===================== JOGO CARD HOVER EFFECT =====================
function initJogoCards() {
    document.querySelectorAll('.jogo-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            const icon = card.querySelector('.jogo-icon i');
            if (icon) {
                icon.style.animation = 'iconBounce 0.5s ease';
                icon.addEventListener('animationend', () => {
                    icon.style.animation = '';
                }, { once: true });
            }
        });
    });
}

// Inject icon bounce
const iconStyle = document.createElement('style');
iconStyle.textContent = `
    @keyframes iconBounce {
        0% { transform: scale(1) rotate(0deg); }
        30% { transform: scale(1.3) rotate(-10deg); }
        60% { transform: scale(0.9) rotate(5deg); }
        100% { transform: scale(1) rotate(0deg); }
    }
    
    .nav-links a.active {
        color: #e74c3c !important;
    }

    .nav-links a.active::after {
        transform: scaleX(1) !important;
    }
    
    .menu-open {
        overflow: hidden;
    }
    
    /* Red ember glow for hero section */
    @keyframes emberGlow {
        0%, 100% { opacity: 0.3; transform: scale(1); }
        50% { opacity: 0.6; transform: scale(1.05); }
    }
`;
document.head.appendChild(iconStyle);

// ===================== FIRE EMBERS EFFECT =====================
function initFireEmbers() {
    const hero = document.querySelector('.hero-section');
    if (!hero) return;

    for (let i = 0; i < 15; i++) {
        const ember = document.createElement('div');
        ember.style.cssText = `
            position: absolute;
            width: ${Math.random() * 6 + 2}px;
            height: ${Math.random() * 6 + 2}px;
            background: ${Math.random() > 0.5 ? '#c0392b' : '#c9a84c'};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            bottom: ${Math.random() * 30}%;
            pointer-events: none;
            z-index: 2;
            opacity: 0;
            animation: emberRise ${Math.random() * 4 + 3}s ${Math.random() * 5}s infinite ease-in;
            filter: blur(1px);
        `;
        hero.appendChild(ember);
    }

    const emberStyle = document.createElement('style');
    emberStyle.textContent = `
        @keyframes emberRise {
            0% { opacity: 0; transform: translateY(0) translateX(0) scale(1); }
            20% { opacity: 0.8; }
            80% { opacity: 0.4; }
            100% { opacity: 0; transform: translateY(-${Math.random() * 200 + 100}px) translateX(${(Math.random() - 0.5) * 100}px) scale(0.3); }
        }
    `;
    document.head.appendChild(emberStyle);
}

// ===================== RUNE PARALLAX =====================
function initRuneParallax() {
    const bgRunes = document.querySelector('.section-bg-runes');
    if (!bgRunes) return;

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        bgRunes.style.transform = `translateY(${scrollY * 0.05}px)`;
    }, { passive: true });
}

// ===================== SCROLL REVEAL FOR SCORE BARS =====================
function initScoreBars() {
    const scoreBars = document.querySelectorAll('.score-fill');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.style.width;
                bar.style.width = '0%';
                setTimeout(() => {
                    bar.style.transition = 'width 1.5s ease';
                    bar.style.width = width;
                }, 200);
                observer.unobserve(bar);
            }
        });
    }, { threshold: 0.3 });

    scoreBars.forEach(bar => {
        const originalWidth = bar.style.width;
        bar.setAttribute('data-width', originalWidth);
        bar.style.width = '0%';
        observer.observe(bar);
    });
}

// ===================== FOOTER RUNE ANIMATION =====================
function initFooterRunes() {
    const runes = document.querySelector('.footer-runes');
    if (!runes) return;
    
    let offset = 0;
    setInterval(() => {
        offset -= 0.5;
        runes.style.transform = `translateX(${offset}px)`;
        if (offset < -runes.scrollWidth / 2) {
            offset = 0;
        }
    }, 20);
}

// ===================== HERO TITLE GLITCH EFFECT =====================
function initTitleGlitch() {
    const titleWar = document.querySelector('.hero-title-war');
    if (!titleWar) return;
    
    setInterval(() => {
        if (Math.random() > 0.95) {
            titleWar.style.textShadow = `
                ${Math.random() * 6 - 3}px 0 #ff0000,
                ${Math.random() * -6 + 3}px 0 #0000ff,
                0 0 80px rgba(192, 57, 43, 0.9)
            `;
            setTimeout(() => {
                titleWar.style.textShadow = `
                    0 0 80px rgba(192, 57, 43, 0.9),
                    0 0 160px rgba(192, 57, 43, 0.4),
                    3px 3px 0 rgba(100, 0, 0, 1)
                `;
            }, 100);
        }
    }, 2000);
}

// ===================== OMEGA SYMBOL INTERACTIONS =====================
function initOmegaInteractions() {
    const omegas = document.querySelectorAll('.personagem-rune, .cta-omega, .sep-omega');
    
    omegas.forEach(omega => {
        omega.addEventListener('mouseenter', () => {
            omega.style.transform = 'scale(1.2) rotate(10deg)';
            omega.style.transition = 'transform 0.3s ease';
        });
        omega.addEventListener('mouseleave', () => {
            omega.style.transform = '';
        });
    });
}

// ===================== LAUNCH ALL ADDITIONAL INITS =====================
window.addEventListener('load', () => {
    initJogoCards();
    initFireEmbers();
    initRuneParallax();
    initScoreBars();
    initFooterRunes();
    initTitleGlitch();
    initOmegaInteractions();
    
    // Refresh AOS after all images load
    if (typeof AOS !== 'undefined') {
        setTimeout(() => AOS.refresh(), 500);
    }
});

// ===================== PERFORMANCE: LAZY LOAD FALLBACK =====================
if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ===================== EASTER EGG: KONAMI CODE =====================
let konamiCode = [];
const konamiSequence = [38,38,40,40,37,39,37,39,66,65];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.keyCode);
    konamiCode = konamiCode.slice(-10);
    
    if (JSON.stringify(konamiCode) === JSON.stringify(konamiSequence)) {
        triggerKratos();
    }
});

function triggerKratos() {
    const flash = document.createElement('div');
    flash.style.cssText = `
        position: fixed;
        inset: 0;
        background: radial-gradient(circle, rgba(192, 57, 43, 0.8), transparent);
        z-index: 99999;
        pointer-events: none;
        animation: flashFade 1.5s ease forwards;
    `;
    
    const message = document.createElement('div');
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-family: 'Cinzel Decorative', serif;
        font-size: clamp(1.5rem, 5vw, 4rem);
        color: #c9a84c;
        text-shadow: 0 0 30px rgba(192, 57, 43, 1);
        z-index: 100000;
        pointer-events: none;
        text-align: center;
        letter-spacing: 0.2em;
        animation: flashFade 2s ease forwards;
    `;
    message.textContent = 'BOY!';
    
    const style = document.createElement('style');
    style.textContent = `@keyframes flashFade { 0% { opacity: 0; } 20% { opacity: 1; } 80% { opacity: 1; } 100% { opacity: 0; } }`;
    
    document.head.appendChild(style);
    document.body.appendChild(flash);
    document.body.appendChild(message);
    
    setTimeout(() => {
        flash.remove();
        message.remove();
    }, 2000);
}

console.log('%c⚔ GOD OF WAR FÃ-SITE ⚔', 
    'color: #c0392b; font-size: 20px; font-weight: bold; font-family: serif; text-shadow: 2px 2px 4px rgba(0,0,0,0.8);'
);
console.log('%c"O caos é uma dádiva." — Kratos', 
    'color: #c9a84c; font-size: 12px; font-style: italic;'
);
console.log('%cTente o Código Konami para uma surpresa! ↑↑↓↓←→←→BA', 
    'color: #666; font-size: 11px;'
);
