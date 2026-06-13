// Dark Mode Toggle
const toggle = document.getElementById('themeToggle');

if (toggle) {
    toggle.addEventListener('click', () => {
        document.body.classList.toggle('dark');

        if (document.body.classList.contains('dark')) {
            localStorage.setItem('theme', 'dark');
            toggle.textContent = '☀️';
        } else {
            localStorage.setItem('theme', 'light');
            toggle.textContent = '🌙';
        }
    });
}

// Load Saved Theme
window.addEventListener('load', () => {
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'dark') {
        document.body.classList.add('dark');

        if (toggle) {
            toggle.textContent = '☀️';
        }
    }
});

// Mobile Menu Toggle
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
        nav.classList.toggle('show');
    });
}

// Contact Form Validation
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (name === '' || email === '' || message === '') {
            alert('Please fill all fields.');
            return;
        }

        alert('Thank you! Your message has been submitted.');
        contactForm.reset();
    });
}

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    },
    {
        threshold: 0.2
    }
);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});

// Animated Counter
const counters = document.querySelectorAll('.counter');

const counterObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = Number(counter.dataset.target);

                let count = 0;

                const updateCounter = () => {
                    const increment = Math.ceil(target / 100);

                    count += increment;

                    if (count >= target) {
                        counter.innerText = target + '+';
                    } else {
                        counter.innerText = count + '+';
                        requestAnimationFrame(updateCounter);
                    }
                };

                updateCounter();

                counterObserver.unobserve(counter);
            }
        });
    },
    {
        threshold: 0.5
    }
);

counters.forEach((counter) => {
    counterObserver.observe(counter);
});

// Back To Top Button
const topBtn = document.getElementById('topBtn');

window.addEventListener('scroll', () => {
    if (!topBtn) return;

    if (window.scrollY > 300) {
        topBtn.style.display = 'block';
    } else {
        topBtn.style.display = 'none';
    }
});

if (topBtn) {
    topBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}