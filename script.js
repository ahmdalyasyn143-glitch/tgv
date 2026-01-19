// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
}

// Language Toggle Function
let currentLanguage = 'ar';

function toggleLanguage() {
    const body = document.body;
    const langButton = document.querySelector('.lang-switch');
    
    if (currentLanguage === 'ar') {
        // Switch to English
        body.setAttribute('dir', 'ltr');
        body.style.fontFamily = "'Roboto', 'Cairo', sans-serif";
        langButton.textContent = 'AR';
        currentLanguage = 'en';
        
        // Update content to English
        updateContent('en');
    } else {
        // Switch to Arabic
        body.setAttribute('dir', 'rtl');
        body.style.fontFamily = "'Cairo', 'Roboto', sans-serif";
        langButton.textContent = 'EN';
        currentLanguage = 'ar';
        
        // Update content to Arabic
        updateContent('ar');
    }
}

// Content translations
const translations = {
    ar: {
        title: 'خدمات نقل السيارات في دبي | Dubai Car Transport Services | سطحة الإمارات',
        description: 'أفضل خدمات نقل السيارات والإنقاذ في دبي. سطحة متاحة 24/7 لجميع مناطق دبي. Best car transport and recovery services in Dubai. 24/7 flatbed towing available.',
        heroTitle: 'خدمات نقل السيارات الاحترافية في دبي',
        heroSubtitle: 'Professional Car Transport Services in Dubai',
        heroDescription: 'متاحون 24/7 لجميع مناطق دبي - سرعة في الوصول وأمان في النقل',
        callNow: 'اتصل الآن',
        whatsapp: 'واتساب',
        home: 'الرئيسية',
        services: 'الخدمات',
        areas: 'المناطق',
        contact: 'اتصل بنا'
    },
    en: {
        title: 'Dubai Car Transport Services | خدمات نقل السيارات دبي | UAE Towing',
        description: 'Best car transport and recovery services in Dubai. 24/7 flatbed towing available across all Dubai areas. خدمات نقل السيارات والإنقاذ في دبي.',
        heroTitle: 'Professional Car Transport Services in Dubai',
        heroSubtitle: 'خدمات نقل السيارات الاحترافية في دبي',
        heroDescription: 'Available 24/7 across all Dubai areas - Fast response and safe transport',
        callNow: 'Call Now',
        whatsapp: 'WhatsApp',
        home: 'Home',
        services: 'Services',
        areas: 'Areas',
        contact: 'Contact'
    }
};

function updateContent(lang) {
    const content = translations[lang];
    
    // Update meta tags
    document.title = content.title;
    document.querySelector('meta[name="description"]').setAttribute('content', content.description);
    
    // Update hero section
    document.querySelector('.hero-title').textContent = content.heroTitle;
    document.querySelector('.hero-subtitle').textContent = content.heroSubtitle;
    document.querySelector('.hero-description').textContent = content.heroDescription;
    
    // Update navigation
    const navLinks = document.querySelectorAll('.nav-menu a');
    const navTexts = [content.home, content.services, content.areas, content.contact];
    navLinks.forEach((link, index) => {
        if (index < navTexts.length) {
            link.textContent = navTexts[index];
        }
    });
    
    // Update buttons
    document.querySelector('.fixed-buttons .call-btn span').textContent = content.callNow;
    document.querySelector('.fixed-buttons .whatsapp-btn span').textContent = content.whatsapp;
}

// Smooth Scrolling for Navigation Links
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

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe all sections for animations
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.service-card, .area-card, .contact-item');
    sections.forEach(section => {
        observer.observe(section);
    });
});

// Enhanced Mobile Menu Functionality
function setupMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle && navMenu) {
        // Create mobile menu overlay
        const overlay = document.createElement('div');
        overlay.className = 'mobile-menu-overlay';
        document.body.appendChild(overlay);
        
        // Toggle mobile menu
        mobileMenuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMobileMenu();
        });
        
        // Close menu when clicking overlay
        overlay.addEventListener('click', () => {
            closeMobileMenu();
        });
        
        // Close menu when clicking menu links
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                closeMobileMenu();
            });
        });
    }
}

function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const overlay = document.querySelector('.mobile-menu-overlay');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    
    navMenu.classList.toggle('mobile-active');
    overlay.classList.toggle('active');
    mobileMenuToggle.classList.toggle('active');
    document.body.classList.toggle('mobile-menu-open');
}

function closeMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const overlay = document.querySelector('.mobile-menu-overlay');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    
    navMenu.classList.remove('mobile-active');
    overlay.classList.remove('active');
    mobileMenuToggle.classList.remove('active');
    document.body.classList.remove('mobile-menu-open');
}

// WhatsApp Integration
function sendWhatsAppMessage(message = '') {
    const phoneNumber = '971581061588';
    const defaultMessage = currentLanguage === 'ar' ? 
        'مرحبا، أحتاج لخدمة سطحة في دبي' : 
        'Hello, I need flatbed towing service in Dubai';
    
    const finalMessage = message || defaultMessage;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(finalMessage)}`;
    window.open(whatsappUrl, '_blank');
}

// Enhanced Call Tracking
function trackCall() {
    // Analytics tracking for calls
    if (typeof gtag !== 'undefined') {
        gtag('event', 'phone_call', {
            'event_category': 'engagement',
            'event_label': 'header_phone_click'
        });
    }
}

// Add click tracking to call buttons
document.addEventListener('DOMContentLoaded', () => {
    const callButtons = document.querySelectorAll('a[href^="tel:"]');
    callButtons.forEach(button => {
        button.addEventListener('click', trackCall);
    });
});

// Scroll to Top Functionality
function createScrollToTop() {
    const scrollButton = document.createElement('button');
    scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollButton.className = 'scroll-to-top';
    scrollButton.setAttribute('aria-label', 'Scroll to top');
    
    scrollButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    document.body.appendChild(scrollButton);
    
    // Show/hide scroll button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollButton.classList.add('visible');
        } else {
            scrollButton.classList.remove('visible');
        }
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    setupMobileMenu();
    createScrollToTop();
    
    // Add loading animation
    document.body.classList.add('loaded');
    
    // Preload images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        const imageLoader = new Image();
        imageLoader.src = img.src;
    });
});

// Service Worker Registration (for PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// SEO and Performance Optimizations
function optimizePerformance() {
    // Lazy loading for images
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // Preconnect to external domains
    const preconnectDomains = [
        'https://fonts.googleapis.com',
        'https://fonts.gstatic.com',
        'https://wa.me'
    ];
    
    preconnectDomains.forEach(domain => {
        const link = document.createElement('link');
        link.rel = 'preconnect';
        link.href = domain;
        document.head.appendChild(link);
    });
}

// Initialize performance optimizations
document.addEventListener('DOMContentLoaded', optimizePerformance);

// Error handling for missing elements
function safeQuerySelector(selector, callback) {
    const element = document.querySelector(selector);
    if (element && callback) {
        callback(element);
    }
    return element;
}

// Export functions for global access
window.toggleLanguage = toggleLanguage;
window.sendWhatsAppMessage = sendWhatsAppMessage;
window.trackCall = trackCall;