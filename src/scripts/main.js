import '../styles/main.css';

import { initParticles, initCursorAndTilt, setupScrollSpy } from './animations.js';
import { setupI18n } from './i18n.js';
import { setupMusicPlayer } from './music.js';
import { setupTerminal } from './terminal.js'; // <-- Import terminal baru lu
import { setupLogs } from './logs.js';

let isSudo = false;
window.toggleSudo = () => {
    isSudo = !isSudo;
    const body = document.body;
    const terminal = document.getElementById('terminalOverlay');
    const input = document.getElementById('terminalInput');
    
    body.classList.toggle('matrix-mode', isSudo);
    
    if (isSudo) {
        terminal.classList.remove('hidden');
        // Kasih delay dikit biar efek fade-in (opacity) CSS-nya jalan mulus
        setTimeout(() => {
            terminal.classList.remove('opacity-0');
            input.focus();
        }, 50);
    } else {
        terminal.classList.add('opacity-0');
        setTimeout(() => {
            terminal.classList.add('hidden');
        }, 300); // Sesuaikan dengan durasi transition CSS lu
    }
};

window.toggleSudo = () => {
    isSudo = !isSudo;
    const body = document.body;
    const terminal = document.getElementById('terminalOverlay');
    const input = document.getElementById('terminalInput');
    
    body.classList.toggle('matrix-mode', isSudo);
    
    // JURUS KUNCI BODY: Biar home utama ga bisa di-scroll pas terminal buka
    if (isSudo) {
        body.style.overflow = 'hidden'; // MATIIN SCROLL BODY
        terminal.classList.remove('hidden');
        setTimeout(() => {
            terminal.classList.remove('opacity-0');
            input.focus();
        }, 50);
    } else {
        body.style.overflow = ''; // BALIKIN SCROLL BODY
        terminal.classList.add('opacity-0');
        setTimeout(() => {
            terminal.classList.add('hidden');
        }, 300);
    }
};

document.addEventListener('DOMContentLoaded', () => {
    initParticles(); 
    initCursorAndTilt();
    setupScrollSpy();
    setupI18n();
    setupMusicPlayer();
    setupTerminal();
    setupLogs();
});

// Tambahin ini di dalem DOMContentLoaded atau di luar
function initTheme() {
    const toggle = document.getElementById('darkModeToggle');
    const html = document.documentElement;

    // Cek settingan sebelumnya atau preferensi browser
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        html.classList.add('dark');
    } else {
        html.classList.remove('dark');
    }

    toggle.addEventListener('click', () => {
        if (html.classList.contains('dark')) {
            html.classList.remove('dark');
            localStorage.theme = 'light';
        } else {
            html.classList.add('dark');
            localStorage.theme = 'dark';
        }
    });
}

// Panggil di DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    // ... init lainnya ...
    initTheme();
});

// Taruh di dalem DOMContentLoaded
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a[href^='#']");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 100) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        // Hapus garis biru dari semua menu
        link.classList.remove("text-galaxy", "border-b-2", "border-galaxy");
        
        // Tambahin garis biru ke menu yang lagi aktif
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("text-galaxy", "border-b-2", "border-galaxy");
        }
    });
});