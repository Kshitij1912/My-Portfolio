document.addEventListener('DOMContentLoaded', () => {
    // 1. Interactive Particles Background (Canvas-based for performance)
    initParticles();

    // 2. Navigation Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. ScrollSpy Navigation Link Highlights
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    // 4. Scroll Reveal Stats Count-Up
    const statsSection = document.querySelector('.hero-stats');
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    const countUp = (element) => {
        const target = +element.getAttribute('data-target');
        const speed = 200; // Speed modifier
        const inc = target / speed;
        let count = 0;

        const updateCount = () => {
            count += inc;
            if (count < target) {
                element.innerText = Math.ceil(count) + (element.innerText.includes('+') ? '+' : '');
                setTimeout(updateCount, 5);
            } else {
                element.innerText = target + (element.innerText.includes('+') ? '+' : '');
            }
        };
        updateCount();
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statNumbers.forEach(stat => countUp(stat));
                statsAnimated = true;
            }
        });
    }, { threshold: 0.5 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // 5. Skill Bar Animations
    const skillsSection = document.querySelector('.skills-grid');
    const skillFills = document.querySelectorAll('.skill-bar-fill');

    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillFills.forEach(fill => {
                    const percent = fill.getAttribute('data-percent');
                    fill.style.width = `${percent}%`;
                });
            }
        });
    }, { threshold: 0.1 });

    if (skillsSection) {
        skillsObserver.observe(skillsSection);
    }

    // 6. Dynamic Project Filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state of buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter || (filter === 'featured' && card.getAttribute('data-featured') === 'true')) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // 7. Interactive Project Modals
    const modalOverlay = document.querySelector('.modal-overlay');
    const modalContainer = document.querySelector('.modal-container');
    const modalClose = document.querySelector('.modal-close');

    // Project Details Data
    const projectDetails = {
        'rag-pipeline': {
            title: 'RAG Pipeline System',
            img: '/static/images/project1.jpg',
            tech: ['Python', 'LangChain', 'OpenAI', 'Pinecone', 'FastAPI'],
            desc: 'An advanced Retrieval-Augmented Generation pipeline using vector databases and Large Language Models for intelligent document querying and semantic search. This tool allows users to upload custom PDFs and document formats, chunk them efficiently with custom semantic overlap algorithms, generate embeddings, and query them with low latency (<300ms).'
        },
        'ai-task-manager': {
            title: 'AI Task Manager',
            img: '/static/images/project2.jpg',
            tech: ['React', 'Python', 'TensorFlow', 'MongoDB'],
            desc: 'An intelligent task management application that integrates machine learning algorithms to prioritize outstanding tasks, forecast project completion dates, and automatically categorize workflow bottlenecks based on historical user velocity.'
        },
        'collab-platform': {
            title: 'Real-Time Collaboration Platform',
            img: '/static/images/project3.jpg',
            tech: ['Next.js', 'Socket.io', 'WebRTC', 'PostgreSQL'],
            desc: 'A robust, multi-tenant web application supporting fully real-time doc editing, rich video & voice chats, concurrent project boards, and high-fidelity messaging. Features a custom CRDT implementation for conflict resolution.'
        },
        'ecommerce-analytics': {
            title: 'E-Commerce Analytics Dashboard',
            img: '/static/images/project4.jpg',
            desc: 'Comprehensive visual analytics suite built for modern retail enterprises. Leverages high-frequency data pipelines to present real-time sales performance metrics, customer behavior flows, heatmaps, and automatic cohort calculations.',
            tech: ['React', 'D3.js', 'FastAPI', 'Redis']
        },
        'fitness-app': {
            title: 'Fitness Tracking Mobile App',
            img: '/static/images/project5.jpg',
            tech: ['React Native', 'Node.js', 'MongoDB', 'Firebase'],
            desc: 'A beautiful mobile-first application focused on tracking personal health records, exercises, nutritional values, and offering customizable fitness targets. Fully utilizes device accelerometer and geolocation APIs.'
        },
        'snippet-manager': {
            title: 'Code Snippet Manager',
            img: '/static/images/project6.jpg',
            tech: ['Vue.js', 'Express', 'Elasticsearch', 'Docker'],
            desc: 'DevOps-focused developer utility built to safely store, catalog, and query reusable code segments. Features dynamic syntax highlighting, elastic fuzzy-search indexing, and secure collaborative sharing modules.'
        },
        'weather-ml': {
            title: 'Weather Prediction ML Model',
            img: '/static/images/project7.jpg',
            tech: ['Python', 'Scikit-learn', 'Pandas', 'Flask'],
            desc: 'High-accuracy meteorological prediction algorithm developed with regression model architectures. Trained on massive public historical data pools to forecast dynamic patterns (precipitation, temperature spikes) with 94%+ baseline precision.'
        }
    };

    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.getAttribute('data-project');
            const data = projectDetails[projectId];

            if (data) {
                // Populate Modal Content
                document.getElementById('modal-img').src = card.querySelector('.project-img').src;
                document.getElementById('modal-title').innerText = data.title;
                document.getElementById('modal-desc').innerText = data.desc;

                const techWrap = document.getElementById('modal-tech');
                techWrap.innerHTML = '';
                data.tech.forEach(t => {
                    const span = document.createElement('span');
                    span.className = 'project-tech-tag';
                    span.innerText = t;
                    techWrap.appendChild(span);
                });

                // Open Modal with Animation
                modalOverlay.classList.add('active');
                document.body.style.overflow = 'hidden'; // Disable page scrolling
            }
        });
    });

    const closeModal = () => {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto'; // Enable scrolling
    };

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // 8. Contact AJAX Submission
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Setup loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;

            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };

            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                const result = await response.json();

                formStatus.className = 'form-status'; // Reset classes
                if (response.ok && result.success) {
                    formStatus.classList.add('success');
                    formStatus.innerText = result.message;
                    contactForm.reset();
                } else {
                    formStatus.classList.add('error');
                    formStatus.innerText = result.message || 'An error occurred. Please try again.';
                }
            } catch (error) {
                formStatus.className = 'form-status error';
                formStatus.innerText = 'Could not establish connection to the server.';
            } finally {
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
                setTimeout(() => {
                    formStatus.style.display = 'none';
                }, 5000);
            }
        });
    }
});

// Canvas Particles Setup (Zero dependencies)
function initParticles() {
    const canvas = document.createElement('canvas');
    canvas.id = 'particles-js';
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    let particlesArray = [];

    // Resize canvas
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = Math.random() * 0.4 - 0.2;
            this.speedY = Math.random() * 0.4 - 0.2;
            this.color = Math.random() > 0.5 ? 'rgba(0, 242, 254, 0.15)' : 'rgba(16, 185, 129, 0.12)';
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Boundary collision/wrap
            if (this.x > canvas.width) this.x = 0;
            else if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            else if (this.y < 0) this.y = canvas.height;
        }
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function init() {
        particlesArray = [];
        const count = Math.min(70, Math.floor((canvas.width * canvas.height) / 18000));
        for (let i = 0; i < count; i++) {
            particlesArray.push(new Particle());
        }
    }
    init();
    window.addEventListener('resize', init);

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particlesArray.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }
    animate();
}
