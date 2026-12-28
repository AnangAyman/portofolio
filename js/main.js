// Disable automatic scroll restoration
if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
}

document.addEventListener('DOMContentLoaded', function () {

    // ── Initialize AOS ──────────────────────────────────────────────────────
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 600,
            easing: 'ease-out',
            once: true,
            offset: 100
        });
    }

    // ── Custom Scroll Spy ─────────────────────────────────────────────────────
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link[href^="#"]');

    function setActiveLink(id) {
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === '#' + id) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Also check dropdown-items and activate their parent dropdown-toggle
        document.querySelectorAll('.navbar-nav .dropdown-item').forEach(item => {
            const href = item.getAttribute('href');
            const dropdownToggle = item.closest('.dropdown')?.querySelector('.dropdown-toggle');
            if (!dropdownToggle) return;
            if (href === '#' + id) {
                dropdownToggle.classList.add('active');
            } else {
                const hasActive = [...document.querySelectorAll('.navbar-nav .dropdown-item')]
                    .filter(i => i.closest('.dropdown') === dropdownToggle.closest('.dropdown'))
                    .some(i => i.getAttribute('href') === '#' + id);
                if (!hasActive) {
                    dropdownToggle.classList.remove('active');
                }
            }
        });
    }

    const visibleSections = new Map();

    const scrollSpyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                visibleSections.set(entry.target.id, entry.boundingClientRect.top);
            } else {
                visibleSections.delete(entry.target.id);
            }
        });

        if (visibleSections.size > 0) {
            let activeId = null;
            let closestTop = Infinity;
            visibleSections.forEach((top, id) => {
                if (top < closestTop) {
                    closestTop = top;
                    activeId = id;
                }
            });
            if (activeId) setActiveLink(activeId);
        }
    }, {
        rootMargin: '-10% 0px -70% 0px',
        threshold: 0
    });

    sections.forEach(section => scrollSpyObserver.observe(section));

    // ── Leadership & Volunteering Tab Switching ─────────────────────────────
    const tabBtns = document.querySelectorAll('.leadership-tab-btn');
    const panels = document.querySelectorAll('.leadership-panel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(t => t.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // ── Credentials Tab Switching ────────────────────────────────────────────
    const credentialsTabBtns = document.querySelectorAll('.credentials-tab-btn');
    const credentialsPanels = document.querySelectorAll('.credentials-panel');

    credentialsTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            credentialsTabBtns.forEach(tab => {
                tab.classList.remove('active');
                tab.setAttribute('aria-selected', 'false');
            });

            credentialsPanels.forEach(panel => panel.classList.remove('active'));

            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            const targetId = btn.getAttribute('data-target');
            const targetPanel = document.getElementById(targetId);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });

    // ── Experience Expandable Cards ──────────────────────────────────────────
    const expandBtns = document.querySelectorAll('.btn-expand');
    expandBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const isExpanded = btn.getAttribute('aria-expanded') === 'true';
            const detailsPanel = btn.closest('.experience-body').querySelector('.experience-details');
            
            if (isExpanded) {
                btn.setAttribute('aria-expanded', 'false');
                detailsPanel.classList.remove('open');
                detailsPanel.setAttribute('aria-hidden', 'true');
            } else {
                btn.setAttribute('aria-expanded', 'true');
                detailsPanel.classList.add('open');
                detailsPanel.setAttribute('aria-hidden', 'false');
            }
        });
    });

    // ── 4-Block Case Study Modal ─────────────────────────────────────────────
    const caseStudies = {
        signlingo: {
            eyebrow: 'Featured Case Study · Product Owner, Scrum Master & Lead Developer',
            title: 'SignLingo AI',
            meta: 'Feb. 2025 - Present · BISINDO MVP & Korean Sign Language Expansion',
            blocks: [
                {
                    label: '01 · Problem',
                    text: 'Learners practicing Indonesian Sign Language (BISINDO) lacked interactive, low-cost tools that give real-time gesture feedback on ordinary webcams without specialized hardware.'
                },
                {
                    label: '02 · Why It Was Hard',
                    text: 'Coordinating a 10-person student team on fast sprint cycles while making computer vision run smoothly under <50 ms on low-end, blurry webcams rather than clean studio footage.'
                },
                {
                    label: '03 · Key Trade-off / Decision',
                    text: 'Shipped a letter-only, web-based MVP first (with noise/blur augmentation and Duolingo-style gamification: EXP, streaks, virtual shop, leaderboards) to test demand fast instead of over-building full-sentence recognition upfront. When ~80 testers consistently asked for whole words over isolated letters, pivoted research focus directly into the follow-on word-recognition thesis.'
                },
                {
                    label: '04 · Outcome & Status',
                    text: 'Working web MVP tested with ~80 people; 26-letter CNN-LSTM hit 95.3% validation accuracy at <50 ms webcam latency. Korean Sign Language expansion (revamped DB, UX, gamification with an international team of 3) is currently in progress.'
                }
            ],
            tags: ['Product Discovery', 'Agile / Scrum', 'Flask', 'Computer Vision', 'CNN-LSTM'],
            note: 'Alphabet MVP metrics (95.3%, <50 ms) are separate from the 40-word thesis model.',
            href: 'project-signlingo.html?from=main',
            ctaLabel: 'Read Full Deep Dive'
        },
        oidc: {
            eyebrow: 'Proprietary Systems Case Study · Backend Engineer Intern',
            title: 'Custom OIDC Identity Provider (Digital Agri Solutions)',
            meta: 'Oct. 2024 - Sept. 2025 · Melbourne, Australia (Remote)',
            blocks: [
                {
                    label: '01 · Problem',
                    text: 'Aging SHA-256 authentication lacked standardized authorization protocols, blocking safe integration across internal web and mobile products.'
                },
                {
                    label: '02 · Why It Was Hard',
                    text: 'Replacing authentication in production without forcing disruptive mass password resets or locking out 1,000+ active users across legacy table schemas.'
                },
                {
                    label: '03 · Key Trade-off / Decision',
                    text: 'Enforced OAuth 2.0 / OIDC with PKCE, brute-force lockouts, strict scope-based API access, and token revocation (plus trusted first-party bypass of redundant consent screens). Used a dynamic login interceptor to upgrade legacy SHA-256 passwords to Werkzeug cryptographic hashes silently on successful login, paired with memory-efficient, rollback-safe SQLAlchemy batch ETL.'
                },
                {
                    label: '04 · Outcome & Status',
                    text: 'Migrated 1,000+ active users with zero downtime and zero forced password resets from QA to production, validated with PyTest and Postman, unblocking multi-product SSO integration.'
                }
            ],
            tags: ['Systems Architecture', 'OAuth 2.0 / OIDC', 'Zero-Downtime Migration', 'GCP'],
            note: 'Source code is proprietary (no public repo).',
            href: 'project-oidc.html?from=main',
            ctaLabel: 'View Architecture Page'
        }
    };

    const csModal = document.getElementById('case-study-modal');
    if (csModal) {
        const csEyebrow = document.getElementById('cs-modal-eyebrow');
        const csTitle = document.getElementById('cs-modal-title');
        const csMeta = document.getElementById('cs-modal-meta');
        const csBlocks = document.getElementById('cs-modal-blocks');
        const csTags = document.getElementById('cs-modal-tags');
        const csNote = document.getElementById('cs-modal-note');
        const csLink = document.getElementById('cs-modal-link');
        const csCloseBtn = csModal.querySelector('.cs-modal-close');
        const csBackdrop = csModal.querySelector('.cs-modal-backdrop');
        let lastTrigger = null;

        function openCaseStudy(id, triggerEl) {
            const data = caseStudies[id];
            if (!data) return;
            lastTrigger = triggerEl || null;

            csEyebrow.textContent = data.eyebrow;
            csTitle.textContent = data.title;
            csMeta.textContent = data.meta;
            csBlocks.innerHTML = '';
            data.blocks.forEach(block => {
                const div = document.createElement('div');
                div.className = 'cs-block';
                const label = document.createElement('span');
                label.className = 'cs-block-label';
                label.textContent = block.label;
                const p = document.createElement('p');
                p.textContent = block.text;
                div.appendChild(label);
                div.appendChild(p);
                csBlocks.appendChild(div);
            });
            csTags.innerHTML = '';
            data.tags.forEach(tag => {
                const span = document.createElement('span');
                span.className = 'tech-pill';
                span.textContent = tag;
                csTags.appendChild(span);
            });
            csNote.textContent = data.note || '';
            csLink.href = data.href;
            csLink.innerHTML = `${data.ctaLabel} <i class="fas fa-arrow-right ms-2"></i>`;

            csModal.classList.add('open');
            csModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            csCloseBtn.focus();
        }

        function closeCaseStudy() {
            csModal.classList.remove('open');
            csModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            if (lastTrigger) lastTrigger.focus();
        }

        document.querySelectorAll('[data-case-study]').forEach(btn => {
            btn.addEventListener('click', () => {
                openCaseStudy(btn.getAttribute('data-case-study'), btn);
            });
        });

        csCloseBtn.addEventListener('click', closeCaseStudy);
        csBackdrop.addEventListener('click', closeCaseStudy);
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && csModal.classList.contains('open')) {
                closeCaseStudy();
            }
        });
    }
});

// Smooth scrolling for navigation links (skip dropdown toggles)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (this.getAttribute('data-bs-toggle') === 'dropdown') return;
        const targetId = this.getAttribute('href');
        if (!targetId || targetId === '#' || !targetId.startsWith('#')) return;
        e.preventDefault();
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            // Close mobile menu if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse, { toggle: true });
                bsCollapse.hide();
            }
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const hero = document.querySelector('.hero');
    const threshold = hero ? hero.offsetHeight * 0.6 : 10;
    if (window.scrollY > threshold) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});