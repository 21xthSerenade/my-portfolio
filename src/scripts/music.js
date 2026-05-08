export function setupMusicPlayer() {
    let isPlaying = false;
    
    // Fungsi ini ditempel ke window biar bisa dipanggil dari HTML (onclick)
    window.toggleMusic = () => {
        const audio = document.getElementById('bgMusic');
        const playIcon = document.getElementById('playIcon');
        const playerNode = document.getElementById('playerNode');
        
        if (!audio || !playIcon || !playerNode) return;

        if (isPlaying) {
            audio.pause(); 
            playIcon.classList.replace('fa-pause', 'fa-play');
            playerNode.classList.remove('playing');
        } else {
            audio.play(); 
            playIcon.classList.replace('fa-play', 'fa-pause');
            playerNode.classList.add('playing');
        }
        isPlaying = !isPlaying;
    };
}