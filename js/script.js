// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Set active navigation link based on current page
    function setActiveNavLink() {
        const currentPage = window.location.pathname.split('/').pop();
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            
            if (currentPage === 'index.html' || currentPage === '') {
                if (link.getAttribute('href') === 'index.html' || link.getAttribute('href') === './') {
                    link.classList.add('active');
                }
            } else if (link.getAttribute('href').includes(currentPage)) {
                link.classList.add('active');
            }
        });
    }
    
    setActiveNavLink();

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Update URL without scrolling
                history.pushState(null, null, targetId);
            }
        });
    });
    
    // Video background fallback
    const bgVideo = document.getElementById('bg-video');
    if (bgVideo) {
        bgVideo.addEventListener('error', function() {
            console.log('Video failed to load, using fallback background');
            document.querySelector('.video-background').style.backgroundImage = 'linear-gradient(45deg, #0a0a0a, #333)';
        });
        
        // Ensure video plays on mobile devices
        bgVideo.play().catch(error => {
            console.log('Video autoplay prevented:', error);
            // Fallback to background image
            document.querySelector('.video-background').style.backgroundImage = 'linear-gradient(45deg, #0a0a0a, #333)';
        });
    }
    
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Prevent body scrolling when menu is open
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Animate paragraphs in about section
                if (entry.target.id === 'about') {
                    const paragraphs = entry.target.querySelectorAll('p');
                    paragraphs.forEach((p, index) => {
                        setTimeout(() => {
                            p.classList.add('visible');
                        }, 300 * (index + 1));
                    });
                }
                
                // Animate service items
                if (entry.target.classList.contains('services-overview')) {
                    const items = entry.target.querySelectorAll('.service-item');
                    items.forEach((item, index) => {
                        setTimeout(() => {
                            item.classList.add('visible');
                        }, 200 * (index + 1));
                    });
                }
                
                // Animate product cards
                if (entry.target.classList.contains('featured')) {
                    const cards = entry.target.querySelectorAll('.product-card');
                    cards.forEach((card, index) => {
                        setTimeout(() => {
                            card.classList.add('visible');
                        }, 200 * (index + 1));
                    });
                }
                
                // Animate social links
                if (entry.target.id === 'contact') {
                    const links = entry.target.querySelectorAll('.social-link');
                    links.forEach((link, index) => {
                        setTimeout(() => {
                            link.classList.add('visible');
                        }, 100 * (index + 1));
                    });
                }
            }
        });
    }, observerOptions);
    
    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
    
    // Navbar hide/show on scroll
    let lastScrollY = window.scrollY;
    const navbar = document.querySelector('.navbar');
    const navbarHeight = navbar ? navbar.offsetHeight : 0;
    
    window.addEventListener('scroll', () => {
        if (!navbar) return;
        
        if (window.scrollY > lastScrollY && window.scrollY > navbarHeight) {
            navbar.classList.add('hidden');
        } else {
            navbar.classList.remove('hidden');
        }
        
        lastScrollY = window.scrollY;
    });
    
    // Add current year to copyright
    const yearElements = document.querySelectorAll('.footer-copyright, #current-year');
    if (yearElements.length > 0) {
        const currentYear = new Date().getFullYear();
        yearElements.forEach(element => {
            if (element.innerHTML.includes('2023')) {
                element.innerHTML = element.innerHTML.replace('2023', currentYear);
            } else {
                element.innerHTML = currentYear;
            }
        });
    }
    
    // Handle social icon fallbacks
    const socialIcons = document.querySelectorAll('.social-icon');
    socialIcons.forEach(icon => {
        icon.addEventListener('error', function() {
            this.style.display = 'none';
            const socialName = this.nextElementSibling;
            if (socialName && socialName.classList.contains('social-name')) {
                socialName.style.marginLeft = '0';
            }
        });
    });
});