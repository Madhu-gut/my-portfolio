// Projects Data - dynamically loaded from available projects
const projects = [
    { name: 'Admin Dashboard', icon: '📊', description: 'Administrative dashboard with analytics and user management.', tags: ['Dashboard', 'Admin'] },
    { name: 'Authentication', icon: '🔐', description: 'User authentication system with login and registration.', tags: ['Auth', 'Security'] },
    { name: 'Blog Website', icon: '📝', description: 'Full-featured blog platform with CMS capabilities.', tags: ['Blog', 'CMS'] },
    { name: 'Drag Drop Uploader', icon: '📁', description: 'File uploader with drag and drop functionality.', tags: ['File', 'Upload'] },
    { name: 'E-Commerce', icon: '🛒', description: 'Online shopping platform with cart and checkout.', tags: ['E-Commerce', 'Shopping'] },
    { name: 'Form Builder', icon: '📋', description: 'Visual form builder with customizable fields.', tags: ['Form', 'Builder'] },
    { name: 'Project Manager', icon: '📋', description: 'Full project management dashboard with task tracking.', tags: ['Project', 'Management'] },
    { name: 'Habit Tracker', icon: '✅', description: 'Track daily habits and build consistency.', tags: ['Habit', 'Tracker'] },
    { name: 'Job Search App', icon: '💼', description: 'Job search platform with filtering and applications.', tags: ['Job', 'Career'] },
    { name: 'Markdown Editor', icon: '✍️', description: 'Rich markdown editor with preview.', tags: ['Markdown', 'Editor'] },
    { name: 'Pomodoro App', icon: '🍅', description: 'Time management using Pomodoro technique.', tags: ['Productivity', 'Timer'] },
    { name: 'Crypto Tracker', icon: '₿', description: 'Real-time cryptocurrency price tracking.', tags: ['Crypto', 'Finance'] },
    { name: 'SDashboard', icon: '📈', description: 'Statistical dashboard with data visualization.', tags: ['Dashboard', 'Statistics'] }
];

// Render Projects
function renderProjects() {
    const container = document.getElementById('projectsContainer');
    container.innerHTML = projects.map(project => `
        <div class="project-card">
            <div class="project-image">${project.icon}</div>
            <div class="project-content">
                <h3>${project.name}</h3>
                <p>${project.description}</p>
                <div class="project-tags">
                    ${project.tags.map(tag => `<span>${tag}</span>`).join('')}
                </div>
                <button class="project-btn">View Project</button>
            </div>
        </div>
    `).join('');
    
    // Add animation to project cards
    initProjectCards();
}

// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

// Close menu when clicking a link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('show');
    });
});

// Smooth Scroll
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Particles Animation
function createParticles() {
    const particles = document.getElementById('particles');
    particles.innerHTML = '';
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 5 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = 'rgba(255, 255, 255, 0.5)';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${Math.random() * 10 + 5}s infinite`;
        particles.appendChild(particle);
    }
}

// Add float animation
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% { transform: translateY(0) translateX(0); }
        25% { transform: translateY(-20px) translateX(10px); }
        50% { transform: translateY(-40px) translateX(-10px); }
        75% { transform: translateY(-20px) translateX(10px); }
    }
`;
document.head.appendChild(style);

// Typing Effect
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Initialize sections
function initSections() {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'all 0.6s ease';
        observer.observe(section);
    });
}

// Skill Cards Animation
function initSkillCards() {
    const skillCards = document.querySelectorAll('.skill-card');
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, observerOptions);

    skillCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.5s ease';
        skillObserver.observe(card);
    });
}

// Project Cards Animation
function initProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    const projectObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                }, index * 150);
            }
        });
    }, observerOptions);

    projectCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px) scale(0.9)';
        card.style.transition = 'all 0.5s ease';
        projectObserver.observe(card);
    });
}

// Contact Form
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    formMessage.textContent = 'Message sent successfully! ✓';
    formMessage.style.color = '#4caf50';
    
    setTimeout(() => {
        contactForm.reset();
        formMessage.textContent = '';
    }, 3000);
});

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(0, 0, 0, 0.98)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
    }
});

// Smooth Reveal for Stats
function initStats() {
    const stats = document.querySelectorAll('.stat-number');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.textContent);
                animateValue(entry.target, 0, target, 2000);
                statsObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    stats.forEach(stat => statsObserver.observe(stat));
}

function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            element.textContent = end + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

// Cursor Effect (Optional)
document.addEventListener('mousemove', (e) => {
    const cursor = document.createElement('div');
    cursor.style.position = 'fixed';
    cursor.style.width = '5px';
    cursor.style.height = '5px';
    cursor.style.borderRadius = '50%';
    cursor.style.background = 'rgba(0, 184, 148, 0.5)';
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursor.style.pointerEvents = 'none';
    cursor.style.zIndex = '9999';
    document.body.appendChild(cursor);
    
    setTimeout(() => {
        cursor.remove();
    }, 500);
});

// Initialize everything on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    // Initialize particles
    createParticles();
    
    // Initialize projects
    renderProjects();
    
    // Initialize other components
    initSections();
    initSkillCards();
    initStats();
});
