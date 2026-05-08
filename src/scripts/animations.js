export function initParticles() {
    const starsContainer = document.getElementById('starsContainer');
    if (!starsContainer) return;
    starsContainer.innerHTML = ''; // Bersihin efek sebelumnya
    
    for (let i = 0; i < 60; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = Math.random() * 2 + 'px';
        star.style.width = size; 
        star.style.height = size;
        star.style.left = Math.random() * 100 + '%'; 
        star.style.top = Math.random() * 100 + '%';
        star.style.setProperty('--duration', Math.random() * 3 + 2 + 's');
        starsContainer.appendChild(star);
    }
}

export function initCursorAndTilt() {
    window.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth) * 100 + '%';
        const y = (e.clientY / window.innerHeight) * 100 + '%';
        document.documentElement.style.setProperty('--cursor-x', x);
        document.documentElement.style.setProperty('--cursor-y', y);
    });
}

export function setupScrollSpy() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-btn');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 250) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('text-galaxy', 'underline', 'decoration-2', 'underline-offset-8');
            link.classList.add('text-slate-400');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('text-galaxy', 'underline', 'decoration-2', 'underline-offset-8');
                link.classList.remove('text-slate-400');
            }
        });
    });
}