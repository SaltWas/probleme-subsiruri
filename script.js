document.addEventListener('DOMContentLoaded', () => {
    // 1. Intersection Observer for Fade In Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // 2. 3D Tilt Effect for Cards
    const cards = document.querySelectorAll('.glass-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -5; // Max 5deg rotation
            const rotateY = ((x - centerX) / centerX) * 5;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    });

    // 3. Smooth Navigation Active State
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 4. Modal Logic
    const modal = document.getElementById('code-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalCode = document.getElementById('modal-code');
    const closeModalBtn = document.querySelector('.close-modal');
    const solutionButtons = document.querySelectorAll('.toggle-solution');

    function openModal(title, code) {
        modalTitle.textContent = title;
        modalCode.textContent = code;
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }

    function closeModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    solutionButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Stop propagation to prevent card tilt issues if necessary, 
            // though 3D tilt is on mousemove not click, so it should be fine.
            e.stopPropagation();

            const card = btn.closest('.problem-card');
            const title = card.querySelector('h4').textContent;
            const template = card.querySelector('.solution-template');

            if (template) {
                // Get content from template
                const code = template.innerHTML.trim(); // .innerHTML for template usually works, or .content.textContent
                // Since <template> content is DocumentFragment, getting innerHTML of template element itself
                // gives the HTML string inside.
                // However, <template>.innerHTML returns escaped HTML entities if not careful. 
                // Better: template.content.textContent if it's text.
                // But browsers parse <template> content. 
                // Let's rely on innerHTML of the template tag itself if we use a non-standard script tag or simple div.
                // Standard <template> tag usage:

                // If using <template>:
                // const clone = template.content.cloneNode(true);
                // But we want the text. 
                // Let's actually use <script type="text/plain"> as the container in HTML.
                // It's safer for preserving raw code including angle brackets without escaping issues if we are careful.
                // Or just a hidden div.

                openModal(title, code);
            }
        });
    });

    closeModalBtn.addEventListener('click', closeModal);

    // Close on click outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeModal();
        }
    });
});
