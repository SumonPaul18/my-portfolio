// Portfolio Website JavaScript
// All dynamic functionality and animations

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeNavigation();
    loadPersonalInfo();
    initializeHeroSection();
    loadAboutSection();
    loadSkillsSection();
    loadCertificatesSection();
    loadWorkHistorySection();
    loadEducationSection();
    loadProjectsSection();
    loadBlogPostsSection();
    loadContactSection();
    loadFooterSection();
    initializeContactForm();
    initializeSmoothScrolling();
    initializeScrollAnimations();
});

// Navigation functionality
function initializeNavigation() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.add('hidden');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        });
    });

    // Active navigation highlighting
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;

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
    });
}

// Load personal information
function loadPersonalInfo() {
    document.getElementById('hero-name').textContent = appConfig.personal.name;
    document.getElementById('nav-logo').textContent = appConfig.personal.name;
    document.title = `Portfolio - ${appConfig.personal.name}`;
    
    // Load profile image with fallback
    const profileImg = document.getElementById('profile-image');
    loadImageWithFallback(profileImg, appConfig.personal.profileImage);
    
    // Set CV download link
    document.getElementById('download-cv-btn').href = appConfig.personal.cvPath;
}

// Hero section initialization
function initializeHeroSection() {
    initializeTypingAnimation();
    initializeOrbitalAnimation();
}

// Typing animation for hero subtitle
function initializeTypingAnimation() {
    const typingElement = document.getElementById('typing-text');
    const subtitles = appConfig.heroSubtitles;
    let currentIndex = 0;
    let currentText = '';
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentSubtitle = subtitles[currentIndex];
        
        if (isDeleting) {
            currentText = currentSubtitle.substring(0, currentText.length - 1);
            typeSpeed = 50;
        } else {
            currentText = currentSubtitle.substring(0, currentText.length + 1);
            typeSpeed = 100;
        }
        
        typingElement.textContent = currentText;
        
        if (!isDeleting && currentText === currentSubtitle) {
            typeSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && currentText === '') {
            isDeleting = false;
            currentIndex = (currentIndex + 1) % subtitles.length;
            typeSpeed = 500; // Pause before next word
        }
        
        setTimeout(type, typeSpeed);
    }
    
    type();
}

// Orbital animation for logos
function initializeOrbitalAnimation() {
    const orbitalContainer = document.getElementById('orbital-logos');
    
    appConfig.orbitalLogos.forEach((logo, index) => {
        const logoElement = document.createElement('div');
        logoElement.className = 'orbital-logo';
        logoElement.title = logo.name;
        
        const img = document.createElement('img');
        img.alt = logo.name;
        loadImageWithFallback(img, logo);
        
        logoElement.appendChild(img);
        orbitalContainer.appendChild(logoElement);
    });
}

// Load about section
function loadAboutSection() {
    document.getElementById('about-description').textContent = appConfig.about.description;
}

// Load skills section
function loadSkillsSection() {
    const skillsGrid = document.getElementById('skills-grid');
    
    appConfig.skills.forEach(skill => {
        const skillItem = document.createElement('div');
        skillItem.className = 'skill-item';
        
        const img = document.createElement('img');
        img.alt = skill.name;
        loadImageWithFallback(img, skill);
        
        const span = document.createElement('span');
        span.textContent = skill.name;
        
        skillItem.appendChild(img);
        skillItem.appendChild(span);
        skillsGrid.appendChild(skillItem);
    });
}

// Load certificates section
function loadCertificatesSection() {
    const certificatesGrid = document.getElementById('certificates-grid');
    
    appConfig.certificates.forEach(cert => {
        const certCard = document.createElement('div');
        certCard.className = 'certificate-card';
        
        certCard.innerHTML = `
            <h3>${cert.title}</h3>
            <div class="issuer">${cert.issuer}</div>
            <div class="date">${cert.date}</div>
        `;
        
        certCard.addEventListener('click', () => {
            window.open(cert.link, '_blank');
        });
        
        certificatesGrid.appendChild(certCard);
    });
}

// Load work history section
function loadWorkHistorySection() {
    const workTimeline = document.getElementById('work-timeline');
    
    appConfig.workHistory.forEach(work => {
        const workItem = document.createElement('div');
        workItem.className = 'work-item';
        
        workItem.innerHTML = `
            <h3>${work.title}</h3>
            <div class="company">${work.company}</div>
            <div class="duration">${work.duration}</div>
            <div class="description">${work.description}</div>
        `;
        
        workTimeline.appendChild(workItem);
    });
}

// Load education section
function loadEducationSection() {
    const educationTimeline = document.getElementById('education-timeline');
    
    appConfig.education.forEach(edu => {
        const eduItem = document.createElement('div');
        eduItem.className = 'education-item';
        
        eduItem.innerHTML = `
            <h3>${edu.degree}</h3>
            <div class="institution">${edu.institution}</div>
            <div class="duration">${edu.duration}</div>
            <div class="description">${edu.description}</div>
        `;
        
        educationTimeline.appendChild(eduItem);
    });
}

// Load projects section
function loadProjectsSection() {
    const projectsGrid = document.getElementById('projects-grid');
    
    appConfig.projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        
        const img = document.createElement('img');
        img.alt = project.title;
        loadImageWithFallback(img, project.image);
        
        const content = document.createElement('div');
        content.className = 'content';
        
        content.innerHTML = `
            <h3>${project.title}</h3>
            <div class="description">${project.description}</div>
            <div class="buttons">
                <a href="${project.viewLink}" target="_blank" class="btn-small btn-view">
                    <i class="fas fa-external-link-alt mr-2"></i>View
                </a>
                <a href="${project.codeLink}" target="_blank" class="btn-small btn-code">
                    <i class="fab fa-github mr-2"></i>Code
                </a>
            </div>
        `;
        
        projectCard.appendChild(img);
        projectCard.appendChild(content);
        projectsGrid.appendChild(projectCard);
    });
}

// Load blog posts section
function loadBlogPostsSection() {
    const blogGrid = document.getElementById('blog-grid');
    
    appConfig.blogPosts.forEach(post => {
        const blogCard = document.createElement('div');
        blogCard.className = 'blog-card';
        
        blogCard.innerHTML = `
            <h3>${post.title}</h3>
            <div class="date">${formatDate(post.date)}</div>
            <div class="excerpt">${post.excerpt}</div>
            <a href="${post.link}" target="_blank" class="read-more">
                Read More <i class="fas fa-arrow-right ml-1"></i>
            </a>
        `;
        
        blogGrid.appendChild(blogCard);
    });
}

// Load contact section
function loadContactSection() {
    document.getElementById('contact-email').textContent = appConfig.personal.email;
    document.getElementById('contact-phone').textContent = appConfig.personal.phone;
    document.getElementById('contact-location').textContent = appConfig.personal.location;
}

// Load footer section
function loadFooterSection() {
    document.getElementById('footer-email').textContent = appConfig.personal.email;
    document.getElementById('footer-phone').textContent = appConfig.personal.phone;
    document.getElementById('footer-location').textContent = appConfig.personal.location;
    document.getElementById('footer-name').textContent = appConfig.personal.name;
    
    // Load social media links
    const socialLinks = document.getElementById('social-links');
    const socialMedia = appConfig.socialMedia;
    
    const socialIcons = [
        { key: 'github', icon: 'fab fa-github' },
        { key: 'linkedin', icon: 'fab fa-linkedin' },
        { key: 'twitter', icon: 'fab fa-twitter' },
        { key: 'facebook', icon: 'fab fa-facebook' }
    ];
    
    socialIcons.forEach(social => {
        if (socialMedia[social.key]) {
            const link = document.createElement('a');
            link.href = socialMedia[social.key];
            link.target = '_blank';
            link.className = 'social-icon';
            link.innerHTML = `<i class="${social.icon}"></i>`;
            socialLinks.appendChild(link);
        }
    });
}

// Contact form functionality
function initializeContactForm() {
    const form = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const submitBtn = form.querySelector('button[type="submit"]');
    const btnText = document.getElementById('form-btn-text');
    const btnIcon = document.getElementById('form-btn-icon');
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Show loading state
        showFormStatus('loading', 'Sending message...');
        btnText.textContent = 'Sending...';
        btnIcon.className = 'loading-spinner ml-2';
        submitBtn.disabled = true;
        
        // Get form data
        const formData = new FormData(form);
        
        try {
            const response = await fetch(appConfig.contact.formspreeEndpoint, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                showFormStatus('success', appConfig.contact.successMessage);
                form.reset();
            } else {
                throw new Error('Form submission failed');
            }
        } catch (error) {
            showFormStatus('error', appConfig.contact.errorMessage);
        } finally {
            // Reset button state
            btnText.textContent = 'Send Message';
            btnIcon.className = 'fas fa-paper-plane ml-2';
            submitBtn.disabled = false;
        }
    });
    
    function showFormStatus(type, message) {
        formStatus.className = `form-${type}`;
        formStatus.textContent = message;
        formStatus.classList.remove('hidden');
        
        if (type === 'success' || type === 'error') {
            setTimeout(() => {
                formStatus.classList.add('hidden');
            }, 5000);
        }
    }
}

// Smooth scrolling for navigation links
function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed header
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe all sections and cards
    const elementsToAnimate = document.querySelectorAll('section, .skill-item, .certificate-card, .work-item, .education-item, .project-card, .blog-card');
    elementsToAnimate.forEach(el => observer.observe(el));
}

// Utility function to load images with fallback
function loadImageWithFallback(imgElement, imageConfig) {
    const localSrc = appConfig.isLocalDevelopment && imageConfig.localSrc.startsWith('assets/') 
        ? `chrome-untrusted://new-tab-page/${imageConfig.localSrc}`
        : imageConfig.localSrc;
    
    imgElement.src = localSrc;
    
    imgElement.onerror = function() {
        this.onerror = null; // Prevent infinite loop
        this.src = imageConfig.onlineSrc;
    };
}

// Utility function to format dates
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Utility function to handle responsive orbital animations
function handleResponsiveOrbital() {
    const orbitalContainer = document.querySelector('.orbital-container');
    const orbitalLogos = document.querySelectorAll('.orbital-logo');
    
    function updateOrbitalSize() {
        const screenWidth = window.innerWidth;
        let radius;
        
        if (screenWidth <= 640) {
            radius = 100;
        } else if (screenWidth <= 768) {
            radius = 130;
        } else {
            radius = 180;
        }
        
        // Update CSS custom property for orbital radius
        document.documentElement.style.setProperty('--orbital-radius', `${radius}px`);
    }
    
    updateOrbitalSize();
    window.addEventListener('resize', updateOrbitalSize);
}

// Initialize responsive orbital animations
handleResponsiveOrbital();

// Performance optimization: Lazy load images
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
initializeLazyLoading();

// Add loading animation for page load
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Add stagger animation to hero elements
    const heroElements = document.querySelectorAll('#home h1, #home .text-2xl, #home .flex');
    heroElements.forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 200);
    });
});

// Add initial styles for hero elements
document.addEventListener('DOMContentLoaded', function() {
    const heroElements = document.querySelectorAll('#home h1, #home .text-2xl, #home .flex');
    heroElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
    });
});

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const mobileMenu = document.getElementById('mobile-menu');
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        
        if (!mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        }
    }
});

// Add focus management for accessibility
function initializeAccessibility() {
    const focusableElements = document.querySelectorAll(
        'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
    );
    
    focusableElements.forEach(el => {
        el.addEventListener('focus', function() {
            this.style.outline = '2px solid var(--primary-color)';
            this.style.outlineOffset = '2px';
        });
        
        el.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
}

// Initialize accessibility features
initializeAccessibility();

// Add print styles support
function initializePrintSupport() {
    const printButton = document.createElement('button');
    printButton.innerHTML = '<i class="fas fa-print"></i> Print Resume';
    printButton.className = 'btn-secondary fixed bottom-4 right-4 z-50 hidden print:hidden';
    printButton.id = 'print-btn';
    
    printButton.addEventListener('click', function() {
        window.print();
    });
    
    document.body.appendChild(printButton);
    
    // Show print button on larger screens
    if (window.innerWidth > 768) {
        printButton.classList.remove('hidden');
    }
    
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            printButton.classList.remove('hidden');
        } else {
            printButton.classList.add('hidden');
        }
    });
}

// Initialize print support
initializePrintSupport();

// Add theme toggle functionality (bonus feature)
function initializeThemeToggle() {
    const themeToggle = document.createElement('button');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    themeToggle.className = 'fixed top-20 right-4 w-12 h-12 bg-gray-800 text-white rounded-full flex items-center justify-center z-50 transition-all hover:bg-gray-700';
    themeToggle.id = 'theme-toggle';
    themeToggle.title = 'Toggle Theme';
    
    document.body.appendChild(themeToggle);
    
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('light-theme');
        const icon = this.querySelector('i');
        
        if (document.body.classList.contains('light-theme')) {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    });
}

// Initialize theme toggle
initializeThemeToggle();

// Console welcome message
console.log(`
🚀 Portfolio Website Loaded Successfully!
👨‍💻 Built with modern web technologies
🎨 Customizable via config.js
📱 Fully responsive design
✨ Smooth animations and interactions

Portfolio of: ${appConfig.personal.name}
Contact: ${appConfig.personal.email}
`);

// Export functions for potential external use
window.portfolioAPI = {
    loadImageWithFallback,
    formatDate,
    showFormStatus: function(type, message) {
        const formStatus = document.getElementById('form-status');
        formStatus.className = `form-${type}`;
        formStatus.textContent = message;
        formStatus.classList.remove('hidden');
    }
};