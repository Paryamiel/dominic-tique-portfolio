// ===== Loading Screen =====
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').classList.add('loaded');
    }, 1700);
});

// ===== Hero Floating Particles =====
(function createHeroParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;
    const count = 25;
    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.classList.add('hero-particle');
        p.style.left = Math.random() * 100 + '%';
        p.style.bottom = '-5%';
        p.style.animationDuration = (Math.random() * 8 + 6) + 's';
        p.style.animationDelay = (Math.random() * 10) + 's';
        p.style.width = (Math.random() * 3 + 1) + 'px';
        p.style.height = p.style.width;
        container.appendChild(p);
    }
})();

// ===== Scroll Progress Bar =====
const scrollProgress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = progress + '%';
});

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== Mobile Menu Toggle =====
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('open');
    });
});

// ===== Scroll Reveal Animation =====
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===== Animated Stat Counter =====
function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 1500;
    const startTime = performance.now();
    function update(currentTime) {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            statObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(el => statObserver.observe(el));

// ===== Active Nav Link on Scroll =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        if (scrollPos >= top && scrollPos < top + height) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
        }
    });
});

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// ===== Back to Top Button =====
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 500);
});
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== Project Filter =====
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Filter cards with animation
        projectCards.forEach(card => {
            const category = card.getAttribute('data-category') || '';

            if (filter === 'all' || category.includes(filter)) {
                card.classList.remove('hidden-card', 'fade-out');
                card.classList.add('fade-in');
            } else {
                card.classList.add('fade-out');
                setTimeout(() => {
                    card.classList.add('hidden-card');
                    card.classList.remove('fade-out');
                }, 350);
            }
        });
    });
});

// ===== Contact Form Validation & Submission =====
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const btnText = submitBtn.querySelector('.btn-text');
const btnLoader = submitBtn.querySelector('.btn-loader');
const formMessage = document.getElementById('formMessage');
const messageField = document.getElementById('message');
const charCount = document.getElementById('charCount');

// Character counter
messageField.addEventListener('input', () => {
    const len = messageField.value.length;
    charCount.textContent = `${len} / 1000`;
    charCount.classList.remove('warning', 'danger');
    if (len > 900) charCount.classList.add('danger');
    else if (len > 700) charCount.classList.add('warning');
});

// Real-time validation on blur
const validators = {
    name: (val) => {
        if (!val.trim()) return 'Full name is required';
        if (val.trim().length < 2) return 'Name must be at least 2 characters';
        return '';
    },
    email: (val) => {
        if (!val.trim()) return 'Email is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return 'Enter a valid email address';
        return '';
    },
    subject: (val) => {
        if (!val.trim()) return 'Subject is required';
        if (val.trim().length < 3) return 'Subject must be at least 3 characters';
        return '';
    },
    message: (val) => {
        if (!val.trim()) return 'Message is required';
        if (val.trim().length < 10) return 'Message must be at least 10 characters';
        if (val.length > 1000) return 'Message cannot exceed 1000 characters';
        return '';
    }
};

// Attach blur and input validation
['name', 'email', 'subject', 'message'].forEach(fieldName => {
    const input = document.getElementById(fieldName);
    const errorEl = document.getElementById(fieldName + 'Error');

    input.addEventListener('blur', () => validateField(fieldName, input, errorEl));
    input.addEventListener('input', () => {
        // Clear error on typing
        if (input.classList.contains('input-error')) {
            validateField(fieldName, input, errorEl);
        }
    });
});

function validateField(name, input, errorEl) {
    const error = validators[name](input.value);
    errorEl.textContent = error;
    input.classList.toggle('input-error', !!error);
    input.classList.toggle('input-success', !error && input.value.trim().length > 0);
    return !error;
}

function showFormMessage(type, text) {
    formMessage.className = 'form-message ' + type;
    formMessage.querySelector('.form-message-icon').textContent = type === 'success' ? '\u2705' : '\u274C';
    formMessage.querySelector('.form-message-text').textContent = text;
    formMessage.classList.remove('hidden');
}

function resetForm() {
    contactForm.reset();
    charCount.textContent = '0 / 1000';
    charCount.classList.remove('warning', 'danger');
    ['name', 'email', 'subject', 'message'].forEach(f => {
        const input = document.getElementById(f);
        input.classList.remove('input-error', 'input-success');
        document.getElementById(f + 'Error').textContent = '';
    });
}

// Form submission
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validate all fields
    let allValid = true;
    ['name', 'email', 'subject', 'message'].forEach(fieldName => {
        const input = document.getElementById(fieldName);
        const errorEl = document.getElementById(fieldName + 'Error');
        if (!validateField(fieldName, input, errorEl)) allValid = false;
    });

    if (!allValid) {
        showFormMessage('error', 'Please fix the errors above before submitting.');
        return;
    }

    // Check for placeholder access key
    const accessKey = contactForm.querySelector('input[name="access_key"]').value;
    if (accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
        showFormMessage('error', 'Web3Forms access key not configured. Please replace YOUR_WEB3FORMS_ACCESS_KEY in the HTML with your actual key from web3forms.com');
        return;
    }

    // Show loading state
    btnText.classList.add('hidden');
    btnLoader.classList.remove('hidden');
    submitBtn.disabled = true;
    formMessage.classList.add('hidden');

    try {
        const formData = new FormData(contactForm);
        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            showFormMessage('success', 'Message sent successfully! I\'ll get back to you soon.');
            resetForm();
        } else {
            showFormMessage('error', data.message || 'Something went wrong. Please try again.');
        }
    } catch (error) {
        showFormMessage('error', 'Network error. Please check your connection and try again.');
    } finally {
        btnText.classList.remove('hidden');
        btnLoader.classList.add('hidden');
        submitBtn.disabled = false;
    }
});