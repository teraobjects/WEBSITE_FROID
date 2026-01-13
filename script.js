// ============================================
// Global Variables & Configuration
// ============================================
const CONFIG = {
    animationOffset: 100,
    animationDuration: 600,
    lazyLoadOffset: 200,
    productsPerPage: 12,
    useCMS: false // Set to true and configure cms-config.json to enable CMS integration
};

let productsData = [];
let filteredProducts = [];
let cmsIntegration = null;

// ============================================
// DOM Elements
// ============================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const productsGrid = document.getElementById('productsGrid');
const productModal = document.getElementById('productModal');
const modalClose = document.getElementById('modalClose');
const modalBody = document.getElementById('modalBody');
const filterButtons = document.querySelectorAll('.filter-btn');
const contactForm = document.querySelector('.contact-form');

// ============================================
// Initialize
// ============================================
document.addEventListener('DOMContentLoaded', async () => {
    initNavbar();
    initAnimations();
    
    // Initialize CMS if enabled
    if (CONFIG.useCMS) {
        await initCMS();
    }
    
    initProducts();
    initModal();
    initContactForm();
    initStatsCounter();
    initLazyLoading();
});

// ============================================
// CMS Initialization
// ============================================
async function initCMS() {
    try {
        const cmsConfigResponse = await fetch('cms-config.json');
        const cmsConfig = await cmsConfigResponse.json();
        
        if (cmsConfig.cms.enabled && typeof CMSIntegration !== 'undefined') {
            cmsIntegration = new CMSIntegration(cmsConfig);
            await cmsIntegration.init();
            console.log('CMS integration initialized');
        }
    } catch (error) {
        console.warn('CMS configuration not found or CMS disabled. Using local data.', error);
    }
}


// ============================================
// Navbar Functionality
// ============================================
function initNavbar() {
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // Close mobile menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// Scroll Animations
// ============================================
function initAnimations() {
    const animatedElements = document.querySelectorAll('[data-animate]');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const delay = element.getAttribute('data-delay') || 0;
                
                setTimeout(() => {
                    element.classList.add('animated');
                }, delay);
                
                observer.unobserve(element);
            }
        });
    }, observerOptions);

    animatedElements.forEach(element => {
        observer.observe(element);
    });

    // Hero animations on load
    setTimeout(() => {
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        const heroButtons = document.querySelector('.hero-buttons');
        
        if (heroTitle) {
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
        }
        if (heroSubtitle) {
            setTimeout(() => {
                heroSubtitle.style.opacity = '1';
                heroSubtitle.style.transform = 'translateY(0)';
            }, 200);
        }
        if (heroButtons) {
            setTimeout(() => {
                heroButtons.style.opacity = '1';
                heroButtons.style.transform = 'translateY(0)';
            }, 400);
        }
    }, 100);
}

// ============================================
// Products Management
// ============================================
async function initProducts() {
    try {
        // Try CMS first if enabled
        if (cmsIntegration) {
            productsData = await cmsIntegration.fetchProducts();
        } else {
            // Fallback to local JSON
            const response = await fetch('products.json');
            const data = await response.json();
            // Handle both array format and object with products property
            productsData = Array.isArray(data) ? data : (data.products || []);
        }
        
        filteredProducts = [...productsData];
        renderProducts(filteredProducts);
        initFilters();
    } catch (error) {
        console.error('Error loading products:', error);
        if (productsGrid) {
            productsGrid.innerHTML = '<p style="text-align: center; padding: 2rem; color: var(--text-light);">Unable to load products. Please check your connection or CMS configuration.</p>';
        }
    }
}

function renderProducts(products) {
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    products.forEach((product, index) => {
        const productCard = createProductCard(product, index);
        productsGrid.appendChild(productCard);
    });

    // Animate product cards
    setTimeout(() => {
        const cards = document.querySelectorAll('.product-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('visible');
            }, index * 100);
        });
    }, 100);
}

function createProductCard(product, index) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.transitionDelay = `${index * 0.1}s`;
    
    const badge = product.badge ? `<div class="product-badge">${product.badge}</div>` : '';
    const image = product.image || 'https://via.placeholder.com/400x300?text=Product+Image';
    
    card.innerHTML = `
        <div class="product-image-wrapper">
            ${badge}
            <img src="${image}" alt="${product.name}" class="product-image" loading="lazy" data-src="${image}">
        </div>
        <div class="product-info">
            <div class="product-category">${product.category}</div>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-footer">
                <div class="product-price">$${product.price}</div>
                <button class="product-btn" onclick="openProductModal(${product.id})">View Details</button>
            </div>
        </div>
    `;
    
    card.addEventListener('click', () => openProductModal(product.id));
    
    return card;
}

function initFilters() {
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter products
            const filter = btn.getAttribute('data-filter');
            filterProducts(filter);
        });
    });
}

function filterProducts(filter) {
    if (filter === 'all') {
        filteredProducts = [...productsData];
    } else {
        filteredProducts = productsData.filter(product => {
            if (filter === 'new') return product.badge === 'New';
            if (filter === 'premium') return product.category.toLowerCase() === 'premium';
            if (filter === 'standard') return product.category.toLowerCase() === 'standard';
            return true;
        });
    }
    
    renderProducts(filteredProducts);
}

// ============================================
// Product Modal
// ============================================
function initModal() {
    if (modalClose) {
        modalClose.addEventListener('click', closeProductModal);
    }
    
    if (productModal) {
        productModal.addEventListener('click', (e) => {
            if (e.target === productModal) {
                closeProductModal();
            }
        });
    }
    
    // Close modal on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && productModal.classList.contains('show')) {
            closeProductModal();
        }
    });
}

async function openProductModal(productId) {
    let product = productsData.find(p => p.id === productId);
    
    // If not found locally and CMS is enabled, try fetching from CMS
    if (!product && cmsIntegration) {
        try {
            product = await cmsIntegration.fetchProduct(productId);
        } catch (error) {
            console.error('Error fetching product from CMS:', error);
        }
    }
    
    if (!product || !modalBody) return;
    
    const image = product.image || 'https://via.placeholder.com/600x400?text=Product+Image';
    
    modalBody.innerHTML = `
        <div class="modal-product">
            <img src="${image}" alt="${product.name}" class="modal-product-image">
            <div class="modal-product-info">
                <div class="product-category">${product.category}</div>
                <h2>${product.name}</h2>
                <div class="product-price">$${product.price}</div>
                <p style="margin-bottom: 1rem; color: var(--text-light); line-height: 1.8;">${product.description}</p>
                ${product.features ? `
                    <div style="margin-bottom: 1rem;">
                        <h3 style="margin-bottom: 0.5rem; font-size: 1.125rem;">Features:</h3>
                        <ul style="list-style: none; padding: 0;">
                            ${product.features.map(feature => `<li style="padding: 0.5rem 0; color: var(--text-light);">✓ ${feature}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}
                <button class="btn btn-primary" style="width: 100%; margin-top: 1rem;">Add to Cart</button>
            </div>
        </div>
    `;
    
    productModal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    productModal.classList.remove('show');
    document.body.style.overflow = '';
}

// Make function globally available
window.openProductModal = openProductModal;

// ============================================
// Contact Form
// ============================================
function initContactForm() {
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };
            
            try {
                // Submit to CMS if enabled
                if (cmsIntegration) {
                    await cmsIntegration.submitContactForm(formData);
                } else {
                    // Fallback: log or send to your backend
                    console.log('Form submitted:', formData);
                    // You can add fetch() call to your backend API here
                }
                
                // Show success message
                showNotification('Thank you! Your message has been sent.', 'success');
                contactForm.reset();
            } catch (error) {
                console.error('Error submitting form:', error);
                showNotification('Sorry, there was an error. Please try again.', 'error');
            }
        });
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#6366f1'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ============================================
// Stats Counter Animation
// ============================================
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                animateCounter(entry.target);
                entry.target.classList.add('counted');
            }
        });
    }, observerOptions);
    
    statNumbers.forEach(stat => observer.observe(stat));
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + (element.getAttribute('data-suffix') || '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + (element.getAttribute('data-suffix') || '');
        }
    }, 16);
}

// ============================================
// Lazy Loading Images
// ============================================
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.classList.add('loaded');
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px'
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ============================================
// Performance Optimizations
// ============================================
// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for resize events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Optimize scroll performance
window.addEventListener('scroll', throttle(() => {
    // Scroll-based animations handled by IntersectionObserver
}, 16));

// ============================================
// CMS Integration Helper Functions
// ============================================
// These functions can be used when integrating with a headless CMS

async function fetchFromCMS(endpoint) {
    try {
        const response = await fetch(endpoint);
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.error('CMS fetch error:', error);
        return null;
    }
}

function updateProductFromCMS(productData) {
    // Update product in the DOM
    const productCard = document.querySelector(`[data-product-id="${productData.id}"]`);
    if (productCard) {
        // Update card content
        renderProducts(productsData);
    }
}

// Export for CMS integration
window.CMSHelpers = {
    fetchFromCMS,
    updateProductFromCMS,
    renderProducts,
    filterProducts
};
