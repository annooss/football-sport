// Language management
const translations = {
    en: {},
    ar: {}
};

let currentLang = localStorage.getItem('selectedLanguage') || 'en';

// Initialize translations from data attributes
document.addEventListener('DOMContentLoaded', () => {
    // Collect all translatable text
    document.querySelectorAll('[data-en]').forEach(element => {
        const key = element.getAttribute('data-en');
        translations.en[key] = element.getAttribute('data-en');
        translations.ar[key] = element.getAttribute('data-ar') || element.getAttribute('data-en');
    });

    // Set initial language
    setLanguage(currentLang);

    // Language switcher buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
        });
    });
});

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('selectedLanguage', lang);
    document.documentElement.lang = lang;
    
    // Update language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });

    // Update all translatable elements
    document.querySelectorAll('[data-en]').forEach(element => {
        const key = element.getAttribute('data-en');
        const text = lang === 'en' ? element.getAttribute('data-en') : element.getAttribute('data-ar');
        
        if (element.tagName === 'INPUT') {
            const placeholderKey = `data-placeholder-${lang}`;
            element.placeholder = element.getAttribute(placeholderKey) || text;
        } else if (element.hasAttribute('data-text')) {
            element.setAttribute('data-text', text);
            element.textContent = text;
        } else {
            element.textContent = text;
        }
    });
}

// Smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Glitch effect on hover for headers
const glitchElements = document.querySelectorAll('.glitch-text');
glitchElements.forEach(element => {
    element.addEventListener('mouseenter', function() {
        this.style.animation = 'glitch 0.3s infinite';
    });
    
    element.addEventListener('mouseleave', function() {
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = 'glitch 0.3s infinite';
        }, 100);
    });
});

// Enhanced button click handlers
document.querySelector('.cta-btn').addEventListener('click', (event) => {
    createRipple(event);
    setTimeout(() => {
        document.querySelector('#champions').scrollIntoView({ behavior: 'smooth' });
    }, 300);
});

document.querySelector('.subscribe-btn').addEventListener('click', (event) => {
    const email = document.querySelector('.email-input').value;
    createRipple(event);
    if (email) {
        createParticles();
        const msg = currentLang === 'en' 
            ? 'Thank you for subscribing! Check your email for updates.'
            : 'شكراً لاشتراكك! تحقق من بريدك الإلكتروني للحصول على التحديثات.';
        alert(msg);
        document.querySelector('.email-input').value = '';
    } else {
        const msg = currentLang === 'en'
            ? 'Please enter your email address.'
            : 'يرجى إدخال عنوان بريدك الإلكتروني.';
        alert(msg);
    }
});

document.querySelector('.contact-btn').addEventListener('click', (event) => {
    createRipple(event);
    const msg = currentLang === 'en'
        ? 'Thank you for your interest! We will contact you soon.'
        : 'شكراً لاهتمامك! سنتواصل معك قريباً.';
    alert(msg);
});

// Ripple effect on button click
function createRipple(event) {
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const ripple = document.createElement('span');
    
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    button.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// Create particle effects
function createParticles() {
    const colors = ['#00d4ff', '#00ff9f', '#e94560'];
    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.width = '10px';
        particle.style.height = '10px';
        particle.style.borderRadius = '50%';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.pointerEvents = 'none';
        particle.style.left = Math.random() * window.innerWidth + 'px';
        particle.style.top = Math.random() * window.innerHeight + 'px';
        particle.style.zIndex = '9999';
        document.body.appendChild(particle);
        
        const animation = particle.animate([
            { opacity: 1, transform: 'translate(0, 0) scale(1)' },
            { opacity: 0, transform: `translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(0)` }
        ], {
            duration: 1000,
            easing: 'ease-out'
        });
        
        animation.onfinish = () => particle.remove();
    }
}

// Add scroll animation to cards with enhanced effects
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0) rotateX(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.card-animate, .league-hover, .player-hover').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px) rotateX(15deg)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Navbar scroll effect with glow
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 30px rgba(0, 212, 255, 0.5)';
    } else {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 212, 255, 0.3)';
    }
});

// Mouse tracking effect for nav links
const navLinks = document.querySelectorAll('.nav-link');
document.addEventListener('mousemove', (e) => {
    navLinks.forEach(link => {
        const rect = link.getBoundingClientRect();
        const distance = Math.sqrt(
            Math.pow(e.clientX - rect.left - rect.width / 2, 2) +
            Math.pow(e.clientY - rect.top - rect.height / 2, 2)
        );
        
        if (distance < 100) {
            link.style.textShadow = `0 0 ${10 + (100 - distance) / 10}px #00d4ff`;
        }
    });
});

// Cursor effect on cards
document.querySelectorAll('.champion-card, .league-card, .player-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        card.style.setProperty('--mouse-x', x + 'px');
        card.style.setProperty('--mouse-y', y + 'px');
    });
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
        window.scrollBy({ top: 100, behavior: 'smooth' });
    } else if (e.key === 'ArrowUp') {
        window.scrollBy({ top: -100, behavior: 'smooth' });
    }
});

// Add shine effect to buttons on load
const buttons = document.querySelectorAll('button');
buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// Performance optimized scroll listener
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            // Update any scroll-based effects here
            ticking = false;
        });
        ticking = true;
    }
});

// Footer link tracking
document.querySelectorAll('.footer-link').forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.textShadow = '0 0 15px #00d4ff';
    });
    link.addEventListener('mouseleave', function() {
        this.style.textShadow = 'none';
    });
});
