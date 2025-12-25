
document.addEventListener('DOMContentLoaded', () => {
    // 1. Render Dynamic Content
    renderContent();

    // 2. Remove Loader
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 1500);

    // 3. Typing Effect
    startTypingEffect();

    // 4. Smooth Scroll & Navbar Highlight
    setupNavigation();

    // 5. Scroll Animations (Fade In)
    setupScrollAnimations();
});

// --- Rendering Functions ---

function renderContent() {
    // User Details
    document.getElementById('user-name').textContent = USER_DETAILS.name;
    document.getElementById('user-role').textContent = USER_DETAILS.role;
    document.getElementById('user-intro').textContent = USER_DETAILS.introduction;

    // Code Editor Details
    document.getElementById('code-name').textContent = USER_DETAILS.name;

    // Resume Link
    const resumeBtn = document.getElementById('resume-btn');
    if (USER_DETAILS.resumeLink) {
        resumeBtn.href = USER_DETAILS.resumeLink;
    } else {
        resumeBtn.style.display = 'none';
    }

    // Projects
    const projectsContainer = document.getElementById('projects-grid');
    PROJECTS.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card hidden-element';
        card.innerHTML = `
            <h3 class="project-title">${project.title}</h3>
            <div class="project-tech">${project.tech}</div>
            <p class="project-desc">${project.description}</p>
            <div class="project-links">
                <a href="${project.link}" target="_blank">View Project &rarr;</a>
            </div>
        `;
        projectsContainer.appendChild(card);
    });

    // Experience
    const experienceContainer = document.getElementById('experience-timeline');
    EXPERIENCE.forEach(exp => {
        const item = document.createElement('div');
        item.className = 'timeline-item hidden-element';
        item.innerHTML = `
            <div class="timeline-content">
                <div class="timeline-date">${exp.date}</div>
                <h3 class="timeline-title">${exp.title}</h3>
                <div class="timeline-subtitle">${exp.subtitle}</div>
            </div>
        `;
        experienceContainer.appendChild(item);
    });

    // Skills
    const skillsContainer = document.getElementById('skills-grid');
    SKILLS.forEach(skill => {
        const tag = document.createElement('span');
        tag.className = 'skill-tag hidden-element';
        tag.textContent = skill;
        skillsContainer.appendChild(tag);
    });

    // Contact
    const contactContainer = document.getElementById('contact-info');
    contactContainer.innerHTML = `
        <div class="contact-item">Email: <a href="mailto:${CONTACT.email}">${CONTACT.email}</a></div>
        <div class="contact-item">GitHub: <a href="https://${CONTACT.github}" target="_blank">${CONTACT.github}</a></div>
        <div class="contact-item">LinkedIn: <a href="https://${CONTACT.linkedin}" target="_blank">${CONTACT.linkedin}</a></div>
    `;

    // Footer Year
    document.getElementById('year').textContent = new Date().getFullYear();
    document.getElementById('footer-name').textContent = USER_DETAILS.name;
}

// --- Interactivity Functions ---

function startTypingEffect() {
    const textElement = document.getElementById('typing-text');
    const words = ["Developer", "Designer", "Creator", "Problem Solver"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            textElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            textElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500; // Pause before new word
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

function setupNavigation() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    const navbar = document.getElementById('navbar');

    // Mobile Menu Toggle
    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Animate Hamburger
        const bars = mobileMenu.querySelectorAll('.bar');
        bars.forEach(bar => bar.classList.toggle('open'));
    });

    // Close mobile menu on link click
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth Scrolling (Polyfill-like behavior/Edge cases)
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
}

function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, { threshold: 0.1 });

    // Add hidden class to elements we want to animate
    // Note: 'hidden-element' class needs CSS styling (opacity: 0, transform).
    // Accessing elements after they are rendered
    setTimeout(() => {
        const elements = document.querySelectorAll('.hidden-element, .section-title, .hero-content');
        elements.forEach((el) => {
            observer.observe(el);
            el.classList.add('hidden-animate'); // Base animation class
        });
    }, 100);
}

