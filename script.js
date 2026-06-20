document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       MOBILE NAV TOGGLE
       ========================================================================== */
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });

        // Close menu when clicking nav link on mobile
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.querySelector('i').className = 'fa-solid fa-bars';
            });
        });
    }

    /* ==========================================================================
       SCROLL NAVBAR HIGHLIGHT & SCROLLSPY
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Navbar scroll background effect
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Link Highlighting (ScrollSpy)
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });

        // Trigger skills progress animation
        animateSkillsOnScroll();
    });

    /* ==========================================================================
       HERO DYNAMIC TYPING EFFECT
       ========================================================================== */
    const typingText = document.getElementById('typing-text');
    const phrases = [
        'Full Stack Developer.',
        'Creative Designer.',
        'UI/UX Enthusiast.',
        'Problem Solver.'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typingText.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // faster deleting
        } else {
            typingText.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // standard typing
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            typingSpeed = 1500; // pause at the end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500; // pause before next word
        }

        setTimeout(type, typingSpeed);
    }

    if (typingText) {
        type();
    }

    /* ==========================================================================
       SKILLS PROGRESS ANIMATION
       ========================================================================== */
    const skillsSection = document.getElementById('skills');
    const progressBars = document.querySelectorAll('.skill-progress');
    let animated = false;

    function animateSkillsOnScroll() {
        if (!skillsSection || animated) return;

        const sectionTop = skillsSection.offsetTop - window.innerHeight + 150;
        if (window.scrollY > sectionTop) {
            progressBars.forEach(bar => {
                const width = bar.style.width; // Read existing width from style
                bar.style.width = '0%'; // Reset first
                setTimeout(() => {
                    bar.style.width = width; // Set width to trigger CSS transition
                }, 100);
            });
            animated = true;
        }
    }

    // Trigger check immediately in case page loads scrolled down
    animateSkillsOnScroll();

    /* ==========================================================================
       CONTACT FORM VALIDATION & MOCK SUBMISSION
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('form-submit-btn');
    const btnText = document.getElementById('btn-text');
    const btnSpinner = document.getElementById('btn-spinner');
    const formFeedback = document.getElementById('form-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const subject = document.getElementById('form-subject').value.trim();
            const message = document.getElementById('form-message').value.trim();

            if (!name || !email || !subject || !message) {
                showFeedback('Please fill out all fields.', 'error');
                return;
            }

            // Simulate API Request
            setSubmittingState(true);

            setTimeout(() => {
                setSubmittingState(false);
                showFeedback(`Thank you, ${name}! Your message was successfully sent.`, 'success');
                contactForm.reset();
            }, 2000);
        });
    }

    function setSubmittingState(isSubmitting) {
        if (isSubmitting) {
            submitBtn.disabled = true;
            btnText.textContent = 'Sending...';
            btnSpinner.classList.remove('hidden');
            formFeedback.classList.add('hidden');
        } else {
            submitBtn.disabled = false;
            btnText.textContent = 'Send Message';
            btnSpinner.classList.add('hidden');
        }
    }

    function showFeedback(message, type) {
        formFeedback.textContent = message;
        formFeedback.className = 'form-feedback'; // reset
        formFeedback.classList.add(type);
        formFeedback.classList.remove('hidden');
    }
});
