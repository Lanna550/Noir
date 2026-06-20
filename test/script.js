/* ========================================
   NØIR STUDIO — Interactive Script
   Neo-Brutalist Fashion Website
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ---- PRELOADER ----
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
            // Trigger hero animations
            setTimeout(animateHero, 300);
        }, 2200);
    });

    // Fallback: hide preloader after 4 seconds
    setTimeout(() => {
        preloader.classList.add('hidden');
        setTimeout(animateHero, 300);
    }, 4000);

    // ---- CUSTOM CURSOR ----
    const cursor = document.getElementById('cursorFollower');
    let cursorX = 0, cursorY = 0;
    let currentX = 0, currentY = 0;

    document.addEventListener('mousemove', (e) => {
        cursorX = e.clientX;
        cursorY = e.clientY;
    });

    function updateCursor() {
        const dx = cursorX - currentX;
        const dy = cursorY - currentY;
        currentX += dx * 0.15;
        currentY += dy * 0.15;
        cursor.style.transform = `translate(${currentX - 10}px, ${currentY - 10}px)`;
        requestAnimationFrame(updateCursor);
    }
    updateCursor();

    // Add hover effect to interactive elements
    const hoverTargets = document.querySelectorAll('a, button, .collection-card, .service-card, .form-input');
    hoverTargets.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });

    // Hide cursor on mobile
    if (window.matchMedia('(max-width: 1024px)').matches) {
        cursor.style.display = 'none';
    }

    // ---- NAVIGATION ----
    const nav = document.getElementById('mainNav');
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll behavior
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        // Add scrolled class
        if (scrollY > 80) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        lastScroll = scrollY;

        // Update active nav link
        updateActiveNavLink();
    });

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Update active nav link based on scroll position
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 150;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('data-section') === id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // ---- HERO ANIMATION ----
    function animateHero() {
        const animateElements = document.querySelectorAll('.animate-in');
        animateElements.forEach((el, i) => {
            setTimeout(() => {
                el.classList.add('visible');
            }, i * 150);
        });
    }

    // ---- SCROLL REVEAL ----
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        }
    );

    document.querySelectorAll('.scroll-reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // ---- COUNTER ANIMATION ----
    const counterObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-count'));
                    animateCounter(counter, target);
                    counterObserver.unobserve(counter);
                }
            });
        },
        { threshold: 0.5 }
    );

    document.querySelectorAll('.stat-number').forEach(el => {
        counterObserver.observe(el);
    });

    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 40;
        const duration = 1500;
        const stepTime = duration / 40;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, stepTime);
    }

    // ---- TESTIMONIAL CAROUSEL ----
    const testimonials = document.querySelectorAll('.testimonial');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    let currentTestimonial = 0;
    let testimonialInterval;

    function showTestimonial(index) {
        testimonials.forEach(t => t.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        
        currentTestimonial = index;
        if (currentTestimonial >= testimonials.length) currentTestimonial = 0;
        if (currentTestimonial < 0) currentTestimonial = testimonials.length - 1;

        testimonials[currentTestimonial].classList.add('active');
        dots[currentTestimonial].classList.add('active');
    }

    function startTestimonialAutoplay() {
        testimonialInterval = setInterval(() => {
            showTestimonial(currentTestimonial + 1);
        }, 5000);
    }

    function resetAutoplay() {
        clearInterval(testimonialInterval);
        startTestimonialAutoplay();
    }

    nextBtn.addEventListener('click', () => {
        showTestimonial(currentTestimonial + 1);
        resetAutoplay();
    });

    prevBtn.addEventListener('click', () => {
        showTestimonial(currentTestimonial - 1);
        resetAutoplay();
    });

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            showTestimonial(parseInt(dot.getAttribute('data-index')));
            resetAutoplay();
        });
    });

    startTestimonialAutoplay();

    // ---- SMOOTH SCROLL ----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                    top: top,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ---- CONTACT FORM ----
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = document.getElementById('submitBtn');
        const originalText = submitBtn.querySelector('.btn-text').textContent;
        
        submitBtn.querySelector('.btn-text').textContent = 'SENDING...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.querySelector('.btn-text').textContent = 'INQUIRY SENT ✓';
            submitBtn.style.background = '#1a8a1a';
            submitBtn.style.borderColor = '#1a8a1a';
            
            setTimeout(() => {
                submitBtn.querySelector('.btn-text').textContent = originalText;
                submitBtn.style.background = '';
                submitBtn.style.borderColor = '';
                submitBtn.disabled = false;
                contactForm.reset();
            }, 3000);
        }, 1500);
    });

    // ---- PARALLAX EFFECT ON HERO IMAGE ----
    const heroImage = document.getElementById('heroImage');
    if (heroImage && !window.matchMedia('(max-width: 1024px)').matches) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            const heroSection = document.getElementById('home');
            const heroHeight = heroSection.offsetHeight;

            if (scrollY < heroHeight) {
                const translateY = scrollY * 0.15;
                heroImage.style.transform = `scale(1) translateY(${translateY}px)`;
            }
        });
    }

    // ---- COLLECTION CARDS STAGGER ----
    const cardObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('revealed');
                    }, index * 200);
                    cardObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );

    document.querySelectorAll('.collection-card').forEach(card => {
        cardObserver.observe(card);
    });

    // ---- NEWSLETTER FORM ----
    const newsletterBtn = document.getElementById('newsletterBtn');
    const newsletterInput = document.getElementById('newsletterInput');
    
    if (newsletterBtn) {
        newsletterBtn.addEventListener('click', () => {
            if (newsletterInput.value.includes('@')) {
                newsletterBtn.textContent = '✓';
                newsletterBtn.style.background = '#1a8a1a';
                newsletterInput.value = '';
                newsletterInput.placeholder = 'Subscribed!';
                
                setTimeout(() => {
                    newsletterBtn.textContent = '→';
                    newsletterBtn.style.background = '';
                    newsletterInput.placeholder = 'Enter your email';
                }, 3000);
            }
        });
    }

    // ---- TILT EFFECT ON SERVICE CARDS ----
    if (!window.matchMedia('(max-width: 1024px)').matches) {
        document.querySelectorAll('.service-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 30;
                const rotateY = (centerX - x) / 30;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    // ---- MAGNETIC BUTTONS ----
    if (!window.matchMedia('(max-width: 1024px)').matches) {
        document.querySelectorAll('.btn-primary').forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px) translateY(-2px)`;
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
            });
        });
    }
});
