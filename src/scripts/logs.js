export function setupLogs() {
    const btns = document.querySelectorAll('.log-btn');
    
    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Cari elemen konten dan icon panah di dalem tombol yang di-klik
            const content = btn.nextElementSibling;
            const icon = btn.querySelector('i');
            
            // Buka tutup class 'hidden'
            content.classList.toggle('hidden');
            
            // Puter icon panahnya 180 derajat
            if (content.classList.contains('hidden')) {
                icon.classList.remove('rotate-180');
            } else {
                icon.classList.add('rotate-180');
            }
        });
    });
}