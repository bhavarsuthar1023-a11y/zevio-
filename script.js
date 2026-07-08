document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. GLOBAL HEADER SCROLL EFFECT
    // ==========================================
    const header = document.getElementById('main-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // ==========================================
    // 2. MOBILE NAVIGATION MENU
    // ==========================================
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle hamburger icon between bars and X
            const icon = menuToggle.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });
        
        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                if (icon) icon.className = 'fa-solid fa-bars';
            });
        });
    }

    // ==========================================
    // 3. HERO SLIDER (index.html)
    // ==========================================
    const slides = document.querySelectorAll('.hero-slide');
    const prevSlideBtn = document.getElementById('prev-slide');
    const nextSlideBtn = document.getElementById('next-slide');
    
    if (slides.length > 0) {
        let currentSlide = 0;
        let slideInterval;
        
        const showSlide = (index) => {
            slides.forEach(slide => slide.classList.remove('active'));
            slides[index].classList.add('active');
        };
        
        const nextSlide = () => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        };
        
        const prevSlide = () => {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        };
        
        if (nextSlideBtn && prevSlideBtn) {
            nextSlideBtn.addEventListener('click', () => {
                nextSlide();
                resetInterval();
            });
            
            prevSlideBtn.addEventListener('click', () => {
                prevSlide();
                resetInterval();
            });
        }
        
        const startInterval = () => {
            slideInterval = setInterval(nextSlide, 6000);
        };
        
        const resetInterval = () => {
            clearInterval(slideInterval);
            startInterval();
        };
        
        startInterval();
    }

    // ==========================================
    // 4. BUDGET CALCULATOR (services.html)
    // ==========================================
    const calcSpace = document.getElementById('calc-space-type');
    const calcArea = document.getElementById('calc-area');
    const calcAreaDisplay = document.getElementById('calc-area-display');
    const calcTiers = document.getElementsByName('calc-tier');
    const calcTotal = document.getElementById('calc-total');
    const calcTimeline = document.getElementById('calc-timeline');
    const calcRateDisplay = document.getElementById('calc-rate-display');
    const calcIncludes = document.getElementById('calc-includes-list');
    const btnCalcBook = document.getElementById('btn-calc-book');
    
    if (calcSpace && calcArea && calcTotal) {
        
        const calculateCost = () => {
            const area = parseInt(calcArea.value);
            calcAreaDisplay.textContent = area.toLocaleString('en-IN');
            
            // Get material tier details
            let baseRate = 350; // default premium
            let tierName = 'premium';
            for (const radio of calcTiers) {
                if (radio.checked) {
                    tierName = radio.value;
                    if (tierName === 'standard') baseRate = 150;
                    else if (tierName === 'luxe') baseRate = 750;
                }
            }
            
            // Space Multipliers
            const spaceMultipliers = {
                'living-room': 1.1,
                'bedroom': 0.9,
                'kitchen': 1.6,
                'full-apartment': 2.3,
                'villa': 3.6,
                'commercial': 2.6
            };
            
            const spaceVal = calcSpace.value;
            const multiplier = spaceMultipliers[spaceVal] || 1.0;
            
            // Core calculation
            let total = area * baseRate * multiplier;
            
            // Format to Indian currency format
            calcTotal.textContent = Math.round(total).toLocaleString('en-IN');
            calcRateDisplay.textContent = '₹' + baseRate;
            
            // Timeline calculation
            let minDays = 30;
            let maxDays = 45;
            if (area > 800 && area <= 1800) {
                minDays = 45;
                maxDays = 60;
            } else if (area > 1800 && area <= 3000) {
                minDays = 60;
                maxDays = 80;
            } else if (area > 3000) {
                minDays = 80;
                maxDays = 110;
            }
            
            if (tierName === 'luxe') {
                minDays += 10;
                maxDays += 15;
            }
            calcTimeline.textContent = `${minDays} - ${maxDays} Days`;
            
            // Update Checklist
            updateChecklist(tierName, spaceVal);
        };
        
        const updateChecklist = (tier, space) => {
            let checklistHTML = '';
            
            if (tier === 'standard') {
                checklistHTML = `
                    <li><i class="fa-solid fa-circle-check"></i> Standard modular layouts & color guide consultation</li>
                    <li><i class="fa-solid fa-circle-check"></i> Grade-B hardwood plywood works (Laminate finish)</li>
                    <li><i class="fa-solid fa-circle-check"></i> Standard soft-close drawer slides</li>
                    <li><i class="fa-solid fa-circle-check"></i> Basic electrical layout points</li>
                `;
            } else if (tier === 'premium') {
                checklistHTML = `
                    <li><i class="fa-solid fa-circle-check"></i> Bespoke space planning with full 3D layout renders</li>
                    <li><i class="fa-solid fa-circle-check"></i> Grade-A BWR plywood (Natural veneer & lacquer finish)</li>
                    <li><i class="fa-solid fa-circle-check"></i> Premium soft-close hinges (Hettich / Hafele)</li>
                    <li><i class="fa-solid fa-circle-check"></i> Ambient ceiling profile LED lighting systems</li>
                    <li><i class="fa-solid fa-circle-check"></i> Dedicated designer supervisor during installation</li>
                `;
            } else if (tier === 'luxe') {
                checklistHTML = `
                    <li><i class="fa-solid fa-circle-check"></i> Elite conceptual drawings & unlimited 3D video walk-throughs</li>
                    <li><i class="fa-solid fa-circle-check"></i> Imported Italian marble countertops & fluted metal claddings</li>
                    <li><i class="fa-solid fa-circle-check"></i> Smart voice/app-integrated home automation systems</li>
                    <li><i class="fa-solid fa-circle-check"></i> Acoustic wood panels & designer false ceiling works</li>
                    <li><i class="fa-solid fa-circle-check"></i> Lifetime service warranty & elite premium handover</li>
                `;
            }
            calcIncludes.innerHTML = checklistHTML;
        };
        
        // Listeners for calculator
        calcSpace.addEventListener('change', calculateCost);
        calcArea.addEventListener('input', calculateCost);
        calcTiers.forEach(radio => {
            radio.addEventListener('change', calculateCost);
        });
        
        // Initial run
        calculateCost();
        
        // Book calculator redirect
        if (btnCalcBook) {
            btnCalcBook.addEventListener('click', () => {
                let tier = 'premium';
                for (const radio of calcTiers) {
                    if (radio.checked) tier = radio.value;
                }
                
                // Store in session storage to parse in contact.html
                sessionStorage.setItem('calc_space', calcSpace.value);
                sessionStorage.setItem('calc_area', calcArea.value);
                sessionStorage.setItem('calc_tier', tier);
                sessionStorage.setItem('calc_total', calcTotal.textContent);
                
                // Redirect
                window.location.href = 'contact.html';
            });
        }
    }

    // ==========================================
    // 5. INTERACTIVE STYLE QUIZ (portfolio.html)
    // ==========================================
    const quizForm = document.getElementById('style-quiz-form');
    const quizSteps = document.querySelectorAll('.quiz-step');
    const btnQuizPrev = document.getElementById('btn-quiz-prev');
    const btnQuizNext = document.getElementById('btn-quiz-next');
    const quizProgressFill = document.getElementById('quiz-progress');
    const quizResults = document.getElementById('quiz-results');
    const btnQuizReset = document.getElementById('btn-quiz-reset');
    
    if (quizForm && quizSteps.length > 0) {
        let activeStepIndex = 0;
        
        const updateQuizUI = () => {
            quizSteps.forEach((step, idx) => {
                if (idx === activeStepIndex) {
                    step.classList.add('active');
                } else {
                    step.classList.remove('active');
                }
            });
            
            // Progress fill
            const progressPct = ((activeStepIndex + 1) / quizSteps.length) * 100;
            if (quizProgressFill) quizProgressFill.style.width = `${progressPct}%`;
            
            // Buttons visibility
            if (activeStepIndex === 0) {
                btnQuizPrev.style.visibility = 'hidden';
            } else {
                btnQuizPrev.style.visibility = 'visible';
            }
            
            if (activeStepIndex === quizSteps.length - 1) {
                btnQuizNext.innerHTML = 'Reveal Style <i class="fa-solid fa-wand-magic-sparkles"></i>';
            } else {
                btnQuizNext.innerHTML = 'Next <i class="fa-solid fa-arrow-right"></i>';
            }
        };
        
        const validateStep = (stepIdx) => {
            const currentStep = quizSteps[stepIdx];
            const checkedRadio = currentStep.querySelector('input[type="radio"]:checked');
            return !!checkedRadio;
        };
        
        if (btnQuizNext && btnQuizPrev) {
            btnQuizNext.addEventListener('click', () => {
                if (!validateStep(activeStepIndex)) {
                    alert('Please select an option to proceed!');
                    return;
                }
                
                if (activeStepIndex < quizSteps.length - 1) {
                    activeStepIndex++;
                    updateQuizUI();
                } else {
                    // Quiz is complete! Compile results.
                    const answers = {
                        q1: quizForm.querySelector('input[name="q1"]:checked').value,
                        q2: quizForm.querySelector('input[name="q2"]:checked').value,
                        q3: quizForm.querySelector('input[name="q3"]:checked').value
                    };
                    
                    revealQuizResult(answers);
                }
            });
            
            btnQuizPrev.addEventListener('click', () => {
                if (activeStepIndex > 0) {
                    activeStepIndex--;
                    updateQuizUI();
                }
            });
        }
        
        const revealQuizResult = (answers) => {
            // Count dominant answer type (minimal, cozy, industrial, luxe)
            const counts = { minimal: 0, cozy: 0, industrial: 0, luxe: 0 };
            counts[answers.q1]++;
            counts[answers.q2]++;
            counts[answers.q3]++;
            
            let dominantStyle = 'luxe'; // default
            let maxCount = 0;
            
            for (const style in counts) {
                if (counts[style] > maxCount) {
                    maxCount = counts[style];
                    dominantStyle = style;
                }
            }
            
            // Hide form and show results
            quizForm.style.display = 'none';
            if (quizProgressFill) quizProgressFill.parentElement.style.display = 'none';
            quizResults.style.display = 'block';
            
            const resultsTitle = document.getElementById('results-title');
            const resultsDesc = document.getElementById('results-desc');
            const resultsImg = document.getElementById('results-img');
            
            if (dominantStyle === 'minimal') {
                resultsTitle.textContent = 'Japandi Modernist';
                resultsDesc.textContent = 'You prefer clean, minimal layouts with lots of daylight and natural wood accents. Clean space makes you feel focused and calm. Think light oak, natural linoleums, and open-plan breathing room.';
                resultsImg.src = 'images/quiz-minimal.jpg';
                sessionStorage.setItem('quiz_style', 'Japandi Minimalist');
            } else if (dominantStyle === 'cozy') {
                resultsTitle.textContent = 'Bohemian Sanctuary';
                resultsDesc.textContent = 'You value warmth, textured layering, and cozy corners. Your style embraces earth tones like terracotta and mustard, rich woven fabrics, organic woods, and warm ambient floor lanterns.';
                resultsImg.src = 'images/quiz-cozy.jpg';
                sessionStorage.setItem('quiz_style', 'Bohemian Warmth');
            } else if (dominantStyle === 'industrial') {
                resultsTitle.textContent = 'Industrial Luxury Loft';
                resultsDesc.textContent = 'You connect with bold architectures, raw natural steel, and functional structural frames. Matte black metals, brick wall highlights, heavy distress leather, and raw concrete textures fit your style.';
                resultsImg.src = 'images/quiz-industrial.jpg';
                sessionStorage.setItem('quiz_style', 'Industrial Luxury Loft');
            } else {
                resultsTitle.textContent = 'Modern Luxury Gold';
                resultsDesc.textContent = 'You enjoy deep opulence, fine details, and glowing metals. Your ideal home contains champagne gold metal trims, dark rich marble countertops, plush velvet lounges, and intricate ambient false ceilings.';
                resultsImg.src = 'images/quiz-classic.jpg';
                sessionStorage.setItem('quiz_style', 'Modern Luxury Gold');
            }
        };
        
        if (btnQuizReset) {
            btnQuizReset.addEventListener('click', () => {
                quizForm.reset();
                activeStepIndex = 0;
                quizForm.style.display = 'block';
                if (quizProgressFill) quizProgressFill.parentElement.style.display = 'block';
                quizResults.style.display = 'none';
                updateQuizUI();
            });
        }
    }

    // ==========================================
    // 6. FILTERABLE GALLERY & LIGHTBOX (portfolio.html)
    // ==========================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const lightbox = document.getElementById('portfolio-lightbox');
    
    // Gallery filters
    if (filterBtns.length > 0 && portfolioItems.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all and add to clicked
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const filterVal = btn.getAttribute('data-filter');
                
                portfolioItems.forEach(item => {
                    const itemCat = item.getAttribute('data-category');
                    if (filterVal === 'all' || itemCat === filterVal) {
                        item.classList.remove('hidden');
                    } else {
                        item.classList.add('hidden');
                    }
                });
            });
        });
        
        // Lightbox trigger
        portfolioItems.forEach(item => {
            item.addEventListener('click', () => {
                const title = item.getAttribute('data-title');
                const desc = item.getAttribute('data-desc');
                const cat = item.getAttribute('data-category');
                const imgUrl = item.getAttribute('data-img');
                
                const lbImg = document.getElementById('lightbox-img');
                const lbCat = document.getElementById('lightbox-cat');
                const lbTitle = document.getElementById('lightbox-title');
                const lbDesc = document.getElementById('lightbox-desc');
                
                if (lbImg && lightbox) {
                    lbImg.src = imgUrl;
                    lbCat.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
                    lbTitle.textContent = title;
                    lbDesc.textContent = desc;
                    
                    lightbox.classList.add('active');
                }
            });
        });
        
        // Lightbox close
        const lbClose = document.getElementById('lightbox-close');
        if (lbClose && lightbox) {
            lbClose.addEventListener('click', () => {
                lightbox.classList.remove('active');
            });
            
            // Close when clicking modal backdrop
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) {
                    lightbox.classList.remove('active');
                }
            });
        }
    }

    // ==========================================
    // 7. CONTACT & ESTIMATOR PREFILL & LOCAL STORAGE
    // ==========================================
    const contactForm = document.getElementById('consultation-form');
    const contactSpace = document.getElementById('contact-space');
    const contactBudget = document.getElementById('contact-budget');
    const contactDesc = document.getElementById('contact-desc');
    const successMsg = document.getElementById('contact-success-msg');
    
    // Prefill form if redirecting from calculator or style quiz
    if (contactForm) {
        const checkPrefills = () => {
            const calcSpaceVal = sessionStorage.getItem('calc_space');
            const calcAreaVal = sessionStorage.getItem('calc_area');
            const calcTierVal = sessionStorage.getItem('calc_tier');
            const calcTotalVal = sessionStorage.getItem('calc_total');
            const quizStyleVal = sessionStorage.getItem('quiz_style');
            
            if (calcSpaceVal) {
                // select layout space
                if (contactSpace) contactSpace.value = calcSpaceVal;
                
                // select corresponding budget tier based on calculator total
                if (contactBudget) {
                    if (calcTierVal === 'standard') contactBudget.value = 'below-5';
                    else if (calcTierVal === 'premium') contactBudget.value = '5-15';
                    else contactBudget.value = '15-30';
                }
                
                // Prefill description
                if (contactDesc) {
                    contactDesc.value = `Hello, I checked your price estimator for a ${calcSpaceVal.replace('-', ' ')} with approx area of ${calcAreaVal} sq.ft. utilizing ${calcTierVal} finishes. The estimated price was ₹${calcTotalVal}. I would like to schedule a site staging review.`;
                }
                
                // clear session so it doesn't stay permanently
                sessionStorage.removeItem('calc_space');
                sessionStorage.removeItem('calc_area');
                sessionStorage.removeItem('calc_tier');
                sessionStorage.removeItem('calc_total');
            } else if (quizStyleVal) {
                if (contactDesc) {
                    contactDesc.value = `Hi, I took your design style quiz and my result was "${quizStyleVal}". I would like to explore this aesthetic style further in my project.`;
                }
                sessionStorage.removeItem('quiz_style');
            }
        };
        
        checkPrefills();
        
        // Consult list database handling
        const renderBookings = () => {
            const bookingsBox = document.getElementById('bookings-history-box');
            const listContainer = document.getElementById('bookings-list-container');
            
            if (!listContainer || !bookingsBox) return;
            
            const bookings = JSON.parse(localStorage.getItem('zevio_bookings') || '[]');
            
            if (bookings.length === 0) {
                bookingsBox.style.display = 'none';
                return;
            }
            
            bookingsBox.style.display = 'block';
            listContainer.innerHTML = '';
            
            // Loop in reverse order to show newest bookings first
            bookings.slice().reverse().forEach(b => {
                const item = document.createElement('div');
                item.className = 'booking-item';
                
                const spaceText = b.space.replace('-', ' ').toUpperCase();
                const budgetText = b.budget === 'below-5' ? 'Under 5L' : b.budget === '5-15' ? '5L - 15L' : b.budget === '15-30' ? '15L - 30L' : '30L+';
                
                item.innerHTML = `
                    <div class="booking-item-title">
                        <span>${spaceText}</span>
                        <span>Budget: ${budgetText}</span>
                    </div>
                    <div class="booking-item-meta">
                        <span>Client: ${b.name}</span>
                        <span>Date: ${b.date}</span>
                    </div>
                    <div style="font-size: 0.8rem; margin-top: 0.3rem; font-style: italic; color: var(--text-muted);">
                        Style notes: ${b.desc || 'No details provided.'}
                    </div>
                `;
                listContainer.appendChild(item);
            });
        };
        
        renderBookings();
        
        // Form submit handler
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('contact-name').value;
            const email = document.getElementById('contact-email').value;
            const phone = document.getElementById('contact-phone').value;
            const space = contactSpace.value;
            const budget = contactBudget.value;
            const desc = contactDesc.value;
            
            const newBooking = {
                name,
                email,
                phone,
                space,
                budget,
                desc,
                date: new Date().toLocaleDateString('en-IN')
            };
            
            // Read, append, write back
            const currentBookings = JSON.parse(localStorage.getItem('zevio_bookings') || '[]');
            currentBookings.push(newBooking);
            localStorage.setItem('zevio_bookings', JSON.stringify(currentBookings));
            
            // Show alert
            if (successMsg) {
                successMsg.style.display = 'block';
                contactForm.reset();
                setTimeout(() => {
                    successMsg.style.display = 'none';
                }, 8000);
            }
            
            // Re-render
            renderBookings();
            
            // Scroll to success message
            window.scrollTo({
                top: contactForm.parentElement.offsetTop - 50,
                behavior: 'smooth'
            });
        });
    }
});
