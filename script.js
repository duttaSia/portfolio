document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const siteNav = document.getElementById('siteNav');
    const form = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    menuToggle.addEventListener('click', function() {
        siteNav.classList.toggle('active');
    });

    // Close mobile menu after click
    siteNav.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function() {
            if (siteNav.classList.contains('active')) {
                siteNav.classList.remove('active');
            }
        });
    });

    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(event) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                event.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Form submit behavior - local
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const message = form.message.value.trim();

        if (!name || !email || !message) {
            formStatus.textContent = 'Please fill in all fields.';
            formStatus.style.color = '#bf2c4f';
            return;
        }

        formStatus.textContent = 'Sending message...';
        formStatus.style.color = '#1f2533';

        setTimeout(function() {
            formStatus.textContent = 'Thank you! Your message has been submitted.';
            formStatus.style.color = '#2f7a31';
            form.reset();
        }, 700);
    });

    // Scroll reveal animation
    const revealElements = document.querySelectorAll('.section, .card, .about-box, .skill-item');

    const revealObserver = new IntersectionObserver((entries)=>{
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    revealElements.forEach(el => revealObserver.observe(el));

    // Typed text effect in hero
    const typingElement = document.getElementById('typed-text');
    if (typingElement) {
        const roles = ['Journalist', 'UX Designer', 'Web developer'];
        const typeSpeed = 100;
        const backSpeed = 100;
        const backDelay = 1000;
        let roleIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function updateTyping() {
            const currentRole = roles[roleIndex];
            if (!deleting) {
                typingElement.textContent = currentRole.slice(0, charIndex + 1);
                charIndex++;
                if (charIndex === currentRole.length) {
                    deleting = true;
                    setTimeout(updateTyping, backDelay);
                    return;
                }
            } else {
                typingElement.textContent = currentRole.slice(0, charIndex - 1);
                charIndex--;
                if (charIndex === 0) {
                    deleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                }
            }
            setTimeout(updateTyping, deleting ? backSpeed : typeSpeed);
        }

        updateTyping();
    }
});