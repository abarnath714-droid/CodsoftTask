/* ==========================================
   Aether AI - Premium JavaScript Logic file
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Header Scroll Effect ---
    const header = document.getElementById('main-header');
    
    function checkScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Run once initially

    // --- 2. Mobile Menu Toggle ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            
            // Toggle hamburger icon between bars and X
            const icon = mobileMenuBtn.querySelector('i');
            if (navMenu.classList.contains('open')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });

        // Close menu when clicking a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                const icon = mobileMenuBtn.querySelector('i');
                icon.className = 'fa-solid fa-bars';
            });
        });
    }

    // --- 3. Active Nav Link Indicator ---
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-link');
    
    function highlightNavigation() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120; // Offset for sticky nav
            const sectionId = current.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navItems.forEach(item => {
                    item.classList.remove('active');
                    if (item.getAttribute('href') === `#${sectionId}`) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavigation);
    highlightNavigation();

    // --- 4. Card Spotlight Hover Effect ---
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // --- 5. Interactive Demo Feature Tabs ---
    const demoTabs = document.querySelectorAll('.demo-tab');
    const demoPanels = document.querySelectorAll('.demo-panel');
    
    demoTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.getAttribute('data-tab');
            
            // Remove active from all tabs
            demoTabs.forEach(t => t.classList.remove('active'));
            // Remove active from all panels
            demoPanels.forEach(p => p.classList.remove('active'));
            
            // Activate selected tab and panel
            tab.classList.add('active');
            
            if (targetTab === 'ai-write') {
                document.getElementById('pane-ai-write').classList.add('active');
                resetTypewriter(); // Re-trigger typewriter animation
            } else if (targetTab === 'ai-code') {
                document.getElementById('pane-ai-code').classList.add('active');
            } else if (targetTab === 'ai-flows') {
                document.getElementById('pane-ai-flows').classList.add('active');
            }
        });
    });

    // --- 6. Typewriter Effect Simulation ---
    const typewriteEl = document.getElementById('typewrite-text');
    const txtToType = [
        '# Q3 Product Launch Brief',
        '## Campaign: Aether AI Launch',
        '- Goal: Reach 100k developers in 30 days',
        '- Channels: Product Hunt, Twitter, TechCrunch',
        '- Key message: "Code at the speed of thought."',
        'Generating copy alternatives...',
        'Done. Review draft workspace.'
    ];
    
    let lineIdx = 0;
    let charIdx = 0;
    let typeInterval = null;
    
    function runTypewriter() {
        if (!typewriteEl) return;
        
        if (lineIdx < txtToType.length) {
            const currentLine = txtToType[lineIdx];
            
            if (charIdx < currentLine.length) {
                // Add character
                typewriteEl.innerHTML += currentLine.charAt(charIdx);
                charIdx++;
                typeInterval = setTimeout(runTypewriter, 40); // Type speed
            } else {
                // Add new line break, advance line index
                typewriteEl.innerHTML += '<br>';
                lineIdx++;
                charIdx = 0;
                typeInterval = setTimeout(runTypewriter, 500); // Pause between lines
            }
        }
    }
    
    function resetTypewriter() {
        if (typeInterval) clearTimeout(typeInterval);
        if (typewriteEl) typewriteEl.innerHTML = '';
        lineIdx = 0;
        charIdx = 0;
        runTypewriter();
    }
    
    // Trigger typewriter on load
    runTypewriter();

    // --- 7. Pricing Toggle Switch ---
    const pricingToggle = document.getElementById('pricing-toggle');
    const proPrice = document.getElementById('pro-price');
    const entPrice = document.getElementById('ent-price');
    const toggleMonthlyLabel = document.getElementById('billing-monthly');
    const toggleYearlyLabel = document.getElementById('billing-yearly');
    
    if (pricingToggle && proPrice && entPrice) {
        pricingToggle.addEventListener('click', () => {
            const isYearly = pricingToggle.classList.toggle('yearly');
            
            if (isYearly) {
                // Update slider state
                toggleMonthlyLabel.classList.remove('active');
                toggleYearlyLabel.classList.add('active');
                
                // Animate value numbers
                animatePrice(proPrice, proPrice.getAttribute('data-yearly'));
                animatePrice(entPrice, entPrice.getAttribute('data-yearly'));
            } else {
                // Update slider state
                toggleMonthlyLabel.classList.add('active');
                toggleYearlyLabel.classList.remove('active');
                
                // Animate value numbers
                animatePrice(proPrice, proPrice.getAttribute('data-monthly'));
                animatePrice(entPrice, entPrice.getAttribute('data-monthly'));
            }
        });
    }
    
    function animatePrice(element, targetPrice) {
        let current = parseInt(element.textContent, 10);
        const target = parseInt(targetPrice, 10);
        const steps = 10;
        const stepValue = (target - current) / steps;
        let stepCount = 0;
        
        const priceAnim = setInterval(() => {
            current += stepValue;
            element.textContent = Math.round(current);
            stepCount++;
            
            if (stepCount >= steps) {
                clearInterval(priceAnim);
                element.textContent = target; // Ensure exact final value
            }
        }, 30);
    }

    // --- 8. FAQ Accordion Toggle ---
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentNode;
            const answer = faqItem.querySelector('.faq-answer');
            const isActive = faqItem.classList.contains('active');
            
            // Collapse all other accordion panels
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem) {
                    item.classList.remove('active');
                    item.querySelector('.faq-answer').style.maxHeight = null;
                }
            });
            
            // Toggle active class on current panel
            if (isActive) {
                faqItem.classList.remove('active');
                answer.style.maxHeight = null;
            } else {
                faqItem.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // --- 9. Newsletter Form Submit Toast ---
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterEmail = document.getElementById('newsletter-email');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterEmail.value;
            
            // Replace form content with success state
            newsletterForm.innerHTML = `
                <div class="newsletter-success" style="color: #2ecc71; font-weight: 500; font-size: 0.95rem; display: flex; align-items: center; gap: 8px;">
                    <i class="fa-solid fa-circle-check"></i> Subscribed successfully! Thank you.
                </div>
            `;
        });
    }

    // --- 10. Premium Auth Modal Interactivity & Toast System ---
    const authModal = document.getElementById('auth-modal');
    const loginButton = document.getElementById('login-button');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const tabLogin = document.getElementById('tab-login');
    const tabSignup = document.getElementById('tab-signup');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const passwordToggles = document.querySelectorAll('.password-toggle');
    const toastContainer = document.getElementById('toast-container');

    if (authModal && loginButton && modalCloseBtn && tabLogin && tabSignup && loginForm && signupForm) {
        
        // Helper to switch tabs
        function switchTab(tabName) {
            if (tabName === 'login') {
                tabLogin.classList.add('active');
                tabSignup.classList.remove('active');
                loginForm.classList.add('active');
                signupForm.classList.remove('active');
            } else {
                tabLogin.classList.remove('active');
                tabSignup.classList.add('active');
                loginForm.classList.remove('active');
                signupForm.classList.add('active');
            }
        }

        // Open modal
        function openModal(tab = 'login') {
            authModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden'; // disable scrolling behind modal
            switchTab(tab);
        }

        // Close modal
        function closeModal() {
            authModal.classList.add('hidden');
            document.body.style.overflow = ''; // restore scrolling
            loginForm.reset();
            signupForm.reset();
            enableFormInputs(loginForm, 'Log In');
            enableFormInputs(signupForm, 'Create Account');
            
            // Reset eye icons
            passwordToggles.forEach(toggle => {
                const icon = toggle.querySelector('i');
                if (icon) icon.className = 'fa-solid fa-eye';
                const input = toggle.parentNode.querySelector('input');
                if (input) input.type = 'password';
            });
        }

        // Toggle password visibility
        passwordToggles.forEach(toggle => {
            toggle.addEventListener('click', () => {
                const input = toggle.parentNode.querySelector('input');
                const icon = toggle.querySelector('i');
                
                if (input && icon) {
                    if (input.type === 'password') {
                        input.type = 'text';
                        icon.className = 'fa-solid fa-eye-slash';
                    } else {
                        input.type = 'password';
                        icon.className = 'fa-solid fa-eye';
                    }
                }
            });
        });

        // Form inputs disabling logic during submit
        function disableFormInputs(form, buttonText = 'Loading...') {
            const inputs = form.querySelectorAll('input, button');
            inputs.forEach(el => el.disabled = true);
            
            const submitBtn = form.querySelector('.modal-submit');
            if (submitBtn) {
                submitBtn.disabled = true;
                const textSpan = submitBtn.querySelector('.btn-text');
                const spinnerSpan = submitBtn.querySelector('.btn-spinner');
                if (textSpan) textSpan.textContent = buttonText;
                if (spinnerSpan) spinnerSpan.classList.remove('hidden');
            }
        }

        // Form inputs enabling logic
        function enableFormInputs(form, buttonText) {
            const inputs = form.querySelectorAll('input, button');
            inputs.forEach(el => el.disabled = false);
            
            const submitBtn = form.querySelector('.modal-submit');
            if (submitBtn) {
                submitBtn.disabled = false;
                const textSpan = submitBtn.querySelector('.btn-text');
                const spinnerSpan = submitBtn.querySelector('.btn-spinner');
                if (textSpan) textSpan.textContent = buttonText;
                if (spinnerSpan) spinnerSpan.classList.add('hidden');
            }
        }

        // Custom Toast Notifications
        function showToast(title, message, type = 'success') {
            if (!toastContainer) return;
            
            const toast = document.createElement('div');
            toast.className = `toast toast-${type}`;
            
            let iconClass = 'fa-solid fa-circle-check';
            if (type === 'error') iconClass = 'fa-solid fa-triangle-exclamation';
            if (type === 'info') iconClass = 'fa-solid fa-circle-info';
            
            toast.innerHTML = `
                <div class="toast-icon"><i class="${iconClass}"></i></div>
                <div class="toast-content">
                    <div class="toast-title">${title}</div>
                    <div class="toast-message">${message}</div>
                </div>
                <button class="toast-close" aria-label="Close Toast">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            `;
            
            toastContainer.appendChild(toast);
            
            // Trigger animation frame for CSS translate
            setTimeout(() => toast.classList.add('show'), 10);
            
            // Auto-dismiss after 4 seconds
            const autoRemoveTimeout = setTimeout(() => {
                removeToast(toast);
            }, 4000);
            
            // Close button click listener
            const closeBtn = toast.querySelector('.toast-close');
            if (closeBtn) {
                closeBtn.addEventListener('click', () => {
                    clearTimeout(autoRemoveTimeout);
                    removeToast(toast);
                });
            }
        }

        function removeToast(toast) {
            toast.classList.remove('show');
            toast.addEventListener('transitionend', () => {
                toast.remove();
            });
        }

        // Wire Event Listeners
        loginButton.addEventListener('click', (e) => {
            e.preventDefault();
            openModal('login');
        });

        modalCloseBtn.addEventListener('click', closeModal);

        authModal.addEventListener('click', (e) => {
            if (e.target === authModal) {
                closeModal();
            }
        });

        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !authModal.classList.contains('hidden')) {
                closeModal();
            }
        });

        tabLogin.addEventListener('click', () => switchTab('login'));
        tabSignup.addEventListener('click', () => switchTab('signup'));

        // Handle CTA clicks on the page to open the Signup Modal
        const pageCTAs = [
            document.getElementById('get-started-nav'),
            document.getElementById('hero-primary-cta'),
            document.getElementById('cta-starter'),
            document.getElementById('cta-pro'),
            document.getElementById('cta-enterprise'),
            document.getElementById('footer-main-cta')
        ];

        pageCTAs.forEach(cta => {
            if (cta) {
                cta.addEventListener('click', (e) => {
                    e.preventDefault();
                    openModal('signup');
                });
            }
        });

        // Submit actions
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            
            disableFormInputs(loginForm, 'Authenticating...');
            
            setTimeout(() => {
                showToast('Welcome Back!', 'Login successful. Redirecting to workspace...', 'success');
                setTimeout(() => {
                    closeModal();
                }, 1000);
            }, 1500);
        });

        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('signup-name').value;
            const email = document.getElementById('signup-email').value;
            
            disableFormInputs(signupForm, 'Creating Account...');
            
            setTimeout(() => {
                showToast('Account Created!', `Welcome, ${name}! Your free workspace is ready. Check ${email} for confirmation.`, 'success');
                setTimeout(() => {
                    closeModal();
                }, 1000);
            }, 1500);
        });

        // Social Button Simulators
        const socialGoogle = document.getElementById('social-google');
        const socialGithub = document.getElementById('social-github');
        const forgotPasswordLink = document.getElementById('forgot-password-link');

        if (socialGoogle) {
            socialGoogle.addEventListener('click', () => {
                showToast('OAuth Connecting', 'Connecting to Google Authentication Services...', 'info');
                setTimeout(() => {
                    showToast('OAuth Success', 'Authenticated with Google successfully.', 'success');
                    setTimeout(() => closeModal(), 800);
                }, 1500);
            });
        }

        if (socialGithub) {
            socialGithub.addEventListener('click', () => {
                showToast('OAuth Connecting', 'Connecting to GitHub Developer Services...', 'info');
                setTimeout(() => {
                    showToast('OAuth Success', 'Authenticated with GitHub successfully.', 'success');
                    setTimeout(() => closeModal(), 800);
                }, 1500);
            });
        }

        if (forgotPasswordLink) {
            forgotPasswordLink.addEventListener('click', (e) => {
                e.preventDefault();
                const email = document.getElementById('login-email').value;
                if (!email) {
                    showToast('Email Required', 'Please enter your email address to reset password.', 'error');
                } else {
                    showToast('Reset Link Sent', `Password reset instructions sent to ${email}`, 'success');
                }
            });
        }
    }
});
