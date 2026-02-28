// ========================================
// ETEPB - Escola Técnica e de Educação Profissional
// JavaScript Principal
// ========================================

document.addEventListener('DOMContentLoaded', async function() {
    const CONTENT_URL = 'data/content.json';
    const FORMSUBMIT_EMAIL = 'alawysal@gmail.com';
    const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${FORMSUBMIT_EMAIL}`;

    const setText = (selector, text) => {
        const element = document.querySelector(selector);
        if (element && typeof text === 'string') {
            element.textContent = text;
        }
    };

    const setHtml = (selector, html) => {
        const element = document.querySelector(selector);
        if (element && typeof html === 'string') {
            element.innerHTML = html;
        }
    };

    const slugify = (text) => text
        .toString()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

    const isExternal = (href = '') => /^https?:\/\//.test(href) || href.startsWith('https://wa.me/');

    function applyContent(content) {
        if (!content || typeof content !== 'object') return;

        // Head + branding
        if (content.site) {
            if (content.site.title) document.title = content.site.title;
            const metaDescription = document.querySelector('meta[name="description"]');
            if (metaDescription && content.site.description) metaDescription.setAttribute('content', content.site.description);
            setText('.logo-text', content.site.brandName);
            setText('.footer-logo span', content.site.brandName);
        }

        // Navigation
        if (Array.isArray(content.nav?.items)) {
            const navMenu = document.getElementById('navMenu');
            if (navMenu) {
                navMenu.innerHTML = content.nav.items.map((item, index) => {
                    const isButton = item.type === 'button';
                    const cls = isButton ? 'btn btn-primary nav-btn' : `nav-link${index === 0 ? ' active' : ''}`;
                    return `<li><a href="${item.href}" class="${cls}">${item.label}</a></li>`;
                }).join('');
            }
        }

        // Hero
        if (content.hero) {
            setText('#home .hero-title', content.hero.title);
            setText('#home .hero-subtitle', content.hero.subtitle);

            if (Array.isArray(content.hero.buttons)) {
                setHtml('#home .hero-buttons', content.hero.buttons.map((btn) => (
                    `<a href="${btn.href}" class="btn ${btn.variant === 'secondary' ? 'btn-secondary' : 'btn-primary'} btn-lg">` +
                    `<i class="${btn.icon}"></i> ${btn.label}</a>`
                )).join(''));
            }

            if (Array.isArray(content.hero.stats)) {
                setHtml('#home .hero-stats', content.hero.stats.map((stat) => (
                    `<div class="stat-item">` +
                    `<i class="${stat.icon}"></i>` +
                    `<div class="stat-content"><span class="stat-number">${stat.number}</span><span class="stat-label">${stat.label}</span></div>` +
                    `</div>`
                )).join(''));
            }
        }

        // About
        if (content.about) {
            setText('#about .section-title', content.about.title);
            setText('#about .section-subtitle', content.about.subtitle);

            if (Array.isArray(content.about.blocks)) {
                const aboutBlocks = content.about.blocks.map((block) => (
                    `<h3>${block.title}</h3><p>${block.text}</p>`
                )).join('');
                const values = Array.isArray(content.about.values) ? (
                    `<h3>${content.about.valuesTitle || 'Valores'}</h3>` +
                    `<ul class="values-list">${content.about.values.map((v) => `<li><i class="fas fa-check-circle"></i> ${v}</li>`).join('')}</ul>`
                ) : '';
                setHtml('#about .about-text', aboutBlocks + values);
            }

            if (Array.isArray(content.about.features)) {
                setHtml('#about .about-features', content.about.features.map((feature) => (
                    `<div class="feature-card">` +
                    `<div class="feature-icon"><i class="${feature.icon}"></i></div>` +
                    `<h4>${feature.title}</h4><p>${feature.text}</p>` +
                    `</div>`
                )).join(''));
            }
        }

        // Courses
        if (content.courses) {
            setText('#courses .section-title', content.courses.title);
            setText('#courses .section-subtitle', content.courses.subtitle);

            if (Array.isArray(content.courses.filters)) {
                setHtml('#courses .courses-filter', content.courses.filters.map((filter, index) => (
                    `<button class="filter-btn${index === 0 ? ' active' : ''}" data-filter="${filter.value}">${filter.label}</button>`
                )).join(''));
            }

            if (Array.isArray(content.courses.items)) {
                setHtml('#courses .courses-grid', content.courses.items.map((course) => (
                    `<div class="course-card" data-category="${course.category}">` +
                    `<div class="course-icon"><i class="${course.icon}"></i></div>` +
                    `<h3>${course.title}</h3>` +
                    `<p class="course-description">${course.description}</p>` +
                    `<ul class="course-info">${course.info.map((info) => `<li><i class="${info.icon}"></i> ${info.text}</li>`).join('')}</ul>` +
                    `<a href="${course.buttonHref || '#enrollment'}" class="btn btn-outline">${course.buttonText || 'Saiba Mais'}</a>` +
                    `</div>`
                )).join(''));
            }
        }

        // Enrollment
        if (content.enrollment) {
            setText('#enrollment .enrollment-info h2', content.enrollment.title);
            setText('#enrollment .enrollment-info > p', content.enrollment.subtitle);
            setText('#enrollment .enrollment-process h3', content.enrollment.processTitle);
            setText('#enrollment .enrollment-form h3', content.enrollment.formTitle);
            setText('#enrollment .form-note', content.enrollment.formNote);

            if (Array.isArray(content.enrollment.benefits)) {
                setHtml('#enrollment .enrollment-benefits', content.enrollment.benefits.map((benefit) => (
                    `<div class="benefit-item"><i class="fas fa-check-circle"></i><span>${benefit}</span></div>`
                )).join(''));
            }

            if (Array.isArray(content.enrollment.steps)) {
                setHtml('#enrollment .process-steps', content.enrollment.steps.map((step, index) => (
                    `<div class="step"><span class="step-number">${index + 1}</span><p>${step}</p></div>`
                )).join(''));
            }

            if (Array.isArray(content.enrollment.courseOptions)) {
                const courseSelect = document.getElementById('course');
                if (courseSelect) {
                    const placeholder = content.enrollment.coursePlaceholder || 'Selecione um curso';
                    courseSelect.innerHTML = `<option value="">${placeholder}</option>` + content.enrollment.courseOptions
                        .map((option) => `<option value="${slugify(option)}">${option}</option>`)
                        .join('');
                }
            }

            if (Array.isArray(content.enrollment.shiftOptions)) {
                const shiftSelect = document.getElementById('shift');
                if (shiftSelect) {
                    const placeholder = content.enrollment.shiftPlaceholder || 'Selecione um turno';
                    shiftSelect.innerHTML = `<option value="">${placeholder}</option>` + content.enrollment.shiftOptions
                        .map((option) => `<option value="${slugify(option)}">${option}</option>`)
                        .join('');
                }
            }
        }

        // Testimonials
        if (content.testimonials) {
            setText('#testimonials .section-title', content.testimonials.title);
            setText('#testimonials .section-subtitle', content.testimonials.subtitle);

            if (Array.isArray(content.testimonials.items)) {
                setHtml('#testimonials .testimonials-slider', content.testimonials.items.map((item) => (
                    `<div class="testimonial-card">` +
                    `<div class="testimonial-header">` +
                    `<img loading="lazy" decoding="async" src="${item.image}" alt="${item.name}" class="testimonial-avatar">` +
                    `<div class="testimonial-info"><h4>${item.name}</h4><p>${item.course}</p>` +
                    `<div class="rating">${'<i class="fas fa-star"></i>'.repeat(item.rating || 5)}</div>` +
                    `</div></div><p class="testimonial-text">"${item.text}"</p></div>`
                )).join(''));
            }
        }

        // Gallery
        if (content.gallery) {
            setText('#gallery .section-title', content.gallery.title);
            setText('#gallery .section-subtitle', content.gallery.subtitle);

            if (Array.isArray(content.gallery.items)) {
                setHtml('#gallery .gallery-grid', content.gallery.items.map((item) => (
                    `<div class="gallery-item" data-category="${item.category || 'geral'}">` +
                    `<img loading="lazy" decoding="async" src="${item.image}" alt="${item.alt}">` +
                    `<div class="gallery-overlay"><h4>${item.title}</h4><p>${item.text}</p></div>` +
                    `</div>`
                )).join(''));
            }
        }

        // News
        if (content.news) {
            setText('#news .section-title', content.news.title);
            setText('#news .section-subtitle', content.news.subtitle);

            if (Array.isArray(content.news.items)) {
                setHtml('#news .news-grid', content.news.items.map((item) => (
                    `<article class="news-card">` +
                    `<div class="news-image"><img loading="lazy" decoding="async" src="${item.image}" alt="${item.alt}">` +
                    `<span class="news-badge">${item.badge}</span></div>` +
                    `<div class="news-content"><span class="news-date"><i class="fas fa-calendar"></i> ${item.date}</span>` +
                    `<h3>${item.title}</h3><p>${item.text}</p>` +
                    `<a href="${item.link}" class="news-link">${item.linkText || 'Leia mais'} <i class="fas fa-arrow-right"></i></a>` +
                    `</div></article>`
                )).join(''));
            }
        }

        // Contact
        if (content.contact) {
            setText('#contact .section-title', content.contact.title);
            setText('#contact .section-subtitle', content.contact.subtitle);
            setText('#contact .contact-form h3', content.contact.formTitle);

            if (Array.isArray(content.contact.items)) {
                setHtml('#contact .contact-info', content.contact.items.map((item) => (
                    `<div class="contact-item"><div class="contact-icon"><i class="${item.icon}"></i></div>` +
                    `<div><h4>${item.title}</h4><p>${(item.lines || []).join('<br>')}</p></div></div>`
                )).join('') +
                `<div class="social-links"><h4>${content.contact.socialTitle || 'Siga-nos nas Redes Sociais'}</h4>` +
                `<div class="social-icons">${(content.contact.socialLinks || []).map((link) => {
                    const rel = isExternal(link.href) ? ' target="_blank" rel="noopener noreferrer"' : '';
                    return `<a href="${link.href}" class="social-icon ${link.className || ''}" aria-label="${link.label}"${rel}><i class="${link.icon}"></i></a>`;
                }).join('')}</div></div>`);
            }

            const map = document.querySelector('#contact .map-container iframe');
            if (map && content.contact.mapEmbedUrl) {
                map.setAttribute('src', content.contact.mapEmbedUrl);
            }
        }

        // Floating WhatsApp
        if (content.contact?.whatsappFloatUrl) {
            const whatsappFloat = document.querySelector('.whatsapp-float');
            if (whatsappFloat) whatsappFloat.setAttribute('href', content.contact.whatsappFloatUrl);
        }

        // Footer
        if (content.footer) {
            setText('.footer .footer-section:first-child p', content.footer.description);
            setText('.footer .footer-section:nth-child(4) h4', content.footer.newsletterTitle);
            setText('.footer .footer-section:nth-child(4) p', content.footer.newsletterText);
            setText('.footer .footer-bottom p', content.footer.copyright);

            if (Array.isArray(content.footer.socialLinks)) {
                setHtml('.footer .footer-social', content.footer.socialLinks.map((link) => {
                    const rel = isExternal(link.href) ? ' target="_blank" rel="noopener noreferrer"' : '';
                    return `<a href="${link.href}" aria-label="${link.label}"${rel}><i class="${link.icon}"></i></a>`;
                }).join(''));
            }

            if (Array.isArray(content.footer.quickLinks)) {
                setHtml('.footer .footer-section:nth-child(2) ul', content.footer.quickLinks
                    .map((link) => `<li><a href="${link.href}">${link.label}</a></li>`).join(''));
            }

            if (Array.isArray(content.footer.featuredCourses)) {
                setHtml('.footer .footer-section:nth-child(3) ul', content.footer.featuredCourses
                    .map((link) => `<li><a href="${link.href}">${link.label}</a></li>`).join(''));
            }

            if (Array.isArray(content.footer.bottomLinks)) {
                setHtml('.footer .footer-links', content.footer.bottomLinks
                    .map((link) => `<a href="${link.href}">${link.label}</a>`).join(''));
            }

            const newsletterInput = document.querySelector('#newsletterForm input[type="email"]');
            if (newsletterInput && content.footer.newsletterPlaceholder) {
                newsletterInput.setAttribute('placeholder', content.footer.newsletterPlaceholder);
            }
        }
    }

    async function loadContentFromJson() {
        try {
            const noCacheUrl = `${CONTENT_URL}?t=${Date.now()}`;
            const response = await fetch(noCacheUrl, { cache: 'no-store' });
            if (!response.ok) throw new Error(`Falha ao carregar ${CONTENT_URL}`);
            const content = await response.json();
            applyContent(content);
        } catch (error) {
            console.warn('Conteudo JSON nao carregado. Mantendo HTML padrao.', error);
        }
    }

    await loadContentFromJson();
    
    // ========================================
    // NAVIGATION
    // ========================================
    
    // Hamburger Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger && navMenu) {
        const closeMenu = () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            hamburger.setAttribute('aria-label', 'Abrir menu');
            document.body.style.overflow = '';
        };

        const openMenu = () => {
            hamburger.classList.add('active');
            navMenu.classList.add('active');
            hamburger.setAttribute('aria-expanded', 'true');
            hamburger.setAttribute('aria-label', 'Fechar menu');
            document.body.style.overflow = 'hidden';
        };

        hamburger.addEventListener('click', function() {
            if (navMenu.classList.contains('active')) {
                closeMenu();
            } else {
                openMenu();
            }
        });
        
        // Close menu when clicking nav link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                closeMenu();
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (navMenu.classList.contains('active') && !hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                closeMenu();
            }
        });

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                closeMenu();
            }
        });

        window.addEventListener('resize', function() {
            if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
                closeMenu();
            }
        });
    }
    
    // Active Navigation Link on Scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinksAll = document.querySelectorAll('.nav-link');
    
    function setActiveNav() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinksAll.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', setActiveNav);
    setActiveNav();
    
    // Header Scroll Effect
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // Smooth Scroll for All Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = target.offsetTop - headerHeight;
                    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: prefersReducedMotion ? 'auto' : 'smooth'
                    });
                }
            }
        });
    });
    
    // ========================================
    // COURSES FILTER
    // ========================================
    
    const filterButtons = document.querySelectorAll('.filter-btn');
    const courseCards = document.querySelectorAll('.course-card');
    
    if (filterButtons.length > 0 && courseCards.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Filter courses with animation
                courseCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    
                    if (filter === 'all' || category === filter) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 10);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'scale(0.9)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }
    
    // ========================================
    // ENROLLMENT FORM
    // ========================================
    
    const enrollmentForm = document.getElementById('enrollmentForm');
    
    if (enrollmentForm) {
        // CPF Mask
        const cpfInput = document.getElementById('cpf');
        if (cpfInput) {
            cpfInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length > 11) value = value.slice(0, 11);
                
                value = value.replace(/(\d{3})(\d)/, '$1.$2');
                value = value.replace(/(\d{3})(\d)/, '$1.$2');
                value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
                
                e.target.value = value;
            });
        }
        
        // Phone Mask
        const phoneInput = document.getElementById('phone');
        if (phoneInput) {
            phoneInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length > 11) value = value.slice(0, 11);
                
                if (value.length <= 10) {
                    value = value.replace(/(\d{2})(\d)/, '($1) $2');
                    value = value.replace(/(\d{4})(\d)/, '$1-$2');
                } else {
                    value = value.replace(/(\d{2})(\d)/, '($1) $2');
                    value = value.replace(/(\d{5})(\d)/, '$1-$2');
                }
                
                e.target.value = value;
            });
        }
        
        // Form Submission
        enrollmentForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const submitButton = enrollmentForm.querySelector('button[type="submit"]');
            
            // Get form data
            const formData = new FormData(enrollmentForm);
            const data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });
            
            // Validate
            if (!validateEnrollmentForm(data)) {
                return;
            }

            try {
                if (submitButton) submitButton.disabled = true;

                await sendFormByEmail(formData, 'Nova pré-inscrição - ETEPB');

                // Show success message
                showMessage('success', 'Pré-inscrição enviada com sucesso! Entraremos em contato em breve.');

                // Reset form
                enrollmentForm.reset();

                // Scroll to top
                window.scrollTo({ top: 0, behavior: 'smooth' });

                console.log('Enrollment Data:', data);
            } catch (error) {
                console.error('Enrollment submit error:', error);
                showMessage('error', 'Não foi possível enviar agora. Tente novamente em instantes.');
            } finally {
                if (submitButton) submitButton.disabled = false;
            }
        });
    }
    
    // ========================================
    // CONTACT FORM
    // ========================================
    
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const submitButton = contactForm.querySelector('button[type="submit"]');
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });

            try {
                if (submitButton) submitButton.disabled = true;

                await sendFormByEmail(formData, 'Nova mensagem de contato - ETEPB');

                // Show success message
                showMessage('success', 'Mensagem enviada com sucesso! Responderemos em breve.');

                // Reset form
                contactForm.reset();

                console.log('Contact Data:', data);
            } catch (error) {
                console.error('Contact submit error:', error);
                showMessage('error', 'Não foi possível enviar sua mensagem agora. Tente novamente em instantes.');
            } finally {
                if (submitButton) submitButton.disabled = false;
            }
        });
    }
    
    // ========================================
    // NEWSLETTER FORM
    // ========================================
    
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            if (email && validateEmail(email)) {
                showMessage('success', 'Inscrição realizada! Você receberá nossas novidades.');
                emailInput.value = '';
            } else {
                showMessage('error', 'Por favor, insira um e-mail válido.');
            }
            
            // In a real application, you would send this to a server
            console.log('Newsletter Email:', email);
        });
    }
    
    // ========================================
    // SCROLL TO TOP BUTTON
    // ========================================
    
    const scrollTopBtn = document.getElementById('scrollTop');
    
    if (scrollTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });
        
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ========================================
    // GALLERY LIGHTBOX (Simple Implementation)
    // ========================================
    
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        const title = item.querySelector('h4')?.textContent || 'Abrir imagem';
        item.setAttribute('role', 'button');
        item.setAttribute('tabindex', '0');
        item.setAttribute('aria-label', title);

        const openGalleryItem = () => {
            const img = item.querySelector('img');
            const title = item.querySelector('h4').textContent;
            const description = item.querySelector('p').textContent;
            
            // Create lightbox
            createLightbox(img.src, title, description);
        };

        item.addEventListener('click', openGalleryItem);
        item.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openGalleryItem();
            }
        });
    });
    
    // ========================================
    // ANIMATIONS ON SCROLL
    // ========================================
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const animateElements = document.querySelectorAll('.course-card, .feature-card, .testimonial-card, .news-card, .gallery-item');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!('IntersectionObserver' in window) || prefersReducedMotion) {
        animateElements.forEach(element => {
            element.style.opacity = '1';
            element.style.transform = 'none';
            element.style.transition = 'none';
        });
    } else {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe elements for animation
        animateElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(element);
        });
    }
    
    // ========================================
    // UTILITY FUNCTIONS
    // ========================================

    async function sendFormByEmail(formData, subject) {
        const payload = new FormData();

        formData.forEach((value, key) => {
            payload.append(key, value);
        });

        payload.append('_subject', subject);
        payload.append('_captcha', 'false');
        payload.append('_template', 'table');

        const response = await fetch(FORMSUBMIT_ENDPOINT, {
            method: 'POST',
            body: payload,
            headers: {
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`Erro no envio: ${response.status}`);
        }

        const result = await response.json();
        if (result && result.success === 'false') {
            throw new Error(result.message || 'Falha ao enviar formulário');
        }

        return result;
    }
    
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    function validateEnrollmentForm(data) {
        // Check required fields
        const requiredFields = ['name', 'email', 'phone', 'birthdate', 'cpf', 'course', 'shift'];
        
        for (let field of requiredFields) {
            if (!data[field] || data[field].trim() === '') {
                showMessage('error', 'Por favor, preencha todos os campos obrigatórios.');
                return false;
            }
        }
        
        // Validate email
        if (!validateEmail(data.email)) {
            showMessage('error', 'Por favor, insira um e-mail válido.');
            return false;
        }
        
        // Validate CPF length
        if (data.cpf.replace(/\D/g, '').length !== 11) {
            showMessage('error', 'Por favor, insira um CPF válido.');
            return false;
        }
        
        // Validate phone length
        const phoneDigits = data.phone.replace(/\D/g, '');
        if (phoneDigits.length < 10 || phoneDigits.length > 11) {
            showMessage('error', 'Por favor, insira um telefone válido.');
            return false;
        }
        
        return true;
    }
    
    function showMessage(type, message) {
        // Remove existing messages
        const existingMessages = document.querySelectorAll('.message-alert');
        existingMessages.forEach(msg => msg.remove());
        
        // Create message element
        const messageDiv = document.createElement('div');
        messageDiv.className = `message-alert message-${type}`;
        messageDiv.innerHTML = `
            <div class="message-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
                <span>${message}</span>
            </div>
            <button class="message-close">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        // Add styles
        messageDiv.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            max-width: 400px;
            padding: 1rem 1.5rem;
            background-color: ${type === 'success' ? '#10b981' : '#ef4444'};
            color: white;
            border-radius: 0.75rem;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
            animation: slideInRight 0.3s ease;
        `;
        
        const messageContent = messageDiv.querySelector('.message-content');
        messageContent.style.cssText = `
            display: flex;
            align-items: center;
            gap: 0.75rem;
        `;
        
        const closeBtn = messageDiv.querySelector('.message-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            font-size: 1.25rem;
            padding: 0;
            display: flex;
            align-items: center;
        `;
        
        // Add to page
        document.body.appendChild(messageDiv);
        
        // Close button
        closeBtn.addEventListener('click', () => {
            messageDiv.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => messageDiv.remove(), 300);
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (messageDiv.parentElement) {
                messageDiv.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => messageDiv.remove(), 300);
            }
        }, 5000);
    }
    
    function createLightbox(imageSrc, title, description) {
        // Remove existing lightbox
        const existingLightbox = document.querySelector('.lightbox');
        if (existingLightbox) {
            existingLightbox.remove();
        }
        
        // Create lightbox
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-overlay"></div>
            <div class="lightbox-content">
                <button class="lightbox-close">
                    <i class="fas fa-times"></i>
                </button>
                <img src="${imageSrc}" alt="${title}">
                <div class="lightbox-info">
                    <h3>${title}</h3>
                    <p>${description}</p>
                </div>
            </div>
        `;
        
        // Add styles
        lightbox.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
            animation: fadeIn 0.3s ease;
        `;
        
        const overlay = lightbox.querySelector('.lightbox-overlay');
        overlay.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: rgba(0, 0, 0, 0.9);
        `;
        
        const content = lightbox.querySelector('.lightbox-content');
        content.style.cssText = `
            position: relative;
            max-width: 900px;
            width: 100%;
            background-color: white;
            border-radius: 1rem;
            overflow: hidden;
            animation: scaleIn 0.3s ease;
        `;
        
        const closeBtn = lightbox.querySelector('.lightbox-close');
        closeBtn.style.cssText = `
            position: absolute;
            top: 1rem;
            right: 1rem;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            background-color: rgba(0, 0, 0, 0.5);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            z-index: 10;
            transition: all 0.3s ease;
        `;
        
        const img = lightbox.querySelector('img');
        img.style.cssText = `
            width: 100%;
            height: auto;
            display: block;
        `;
        
        const info = lightbox.querySelector('.lightbox-info');
        info.style.cssText = `
            padding: 1.5rem;
        `;
        
        // Add to page
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';
        
        // Close handlers
        let isClosing = false;
        const onEscape = (e) => {
            if (e.key === 'Escape' && document.querySelector('.lightbox')) {
                closeLightbox();
            }
        };

        const closeLightbox = () => {
            if (isClosing) return;
            isClosing = true;
            lightbox.style.animation = 'fadeOut 0.3s ease';
            content.style.animation = 'scaleOut 0.3s ease';
            setTimeout(() => {
                lightbox.remove();
                document.body.style.overflow = '';
                document.removeEventListener('keydown', onEscape);
            }, 300);
        };
        
        closeBtn.addEventListener('click', closeLightbox);
        overlay.addEventListener('click', closeLightbox);
        
        // Close on ESC key
        document.addEventListener('keydown', onEscape);
        
        // Hover effect for close button
        closeBtn.addEventListener('mouseenter', () => {
            closeBtn.style.backgroundColor = '#ef4444';
            closeBtn.style.transform = 'scale(1.1)';
        });
        
        closeBtn.addEventListener('mouseleave', () => {
            closeBtn.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
            closeBtn.style.transform = 'scale(1)';
        });
    }
    
    // ========================================
    // ADD ANIMATIONS CSS
    // ========================================
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
        
        @keyframes fadeIn {
            from {
                opacity: 0;
            }
            to {
                opacity: 1;
            }
        }
        
        @keyframes fadeOut {
            from {
                opacity: 1;
            }
            to {
                opacity: 0;
            }
        }
        
        @keyframes scaleIn {
            from {
                transform: scale(0.8);
                opacity: 0;
            }
            to {
                transform: scale(1);
                opacity: 1;
            }
        }
        
        @keyframes scaleOut {
            from {
                transform: scale(1);
                opacity: 1;
            }
            to {
                transform: scale(0.8);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // ========================================
    // INITIALIZE
    // ========================================
    
    console.log('ETEPB Website Loaded Successfully! 🎓');
    
});
