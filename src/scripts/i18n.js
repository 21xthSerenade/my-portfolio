let currentLang = 'en';

export function setupI18n() {
    setGreeting();
    
    // Fungsi ini ditempel ke window biar bisa dipanggil dari HTML (onclick)
    window.toggleLanguage = () => {
        currentLang = currentLang === 'en' ? 'jp' : 'en';
        
        const langBtn = document.getElementById('langBtn');
        if(langBtn) {
            langBtn.innerText = currentLang === 'en' ? 'Switch to JP' : 'EN に戻す';
        }
        
        const translatable = document.querySelectorAll('[data-en]');
        translatable.forEach(el => {
            const translation = el.getAttribute(`data-${currentLang}`);
            if (translation) {
                el.innerText = translation;
            }
        });

        setGreeting();
    };
}

function setGreeting() {
    const hour = new Date().getHours();
    const greetEl = document.getElementById('greeting');
    if(!greetEl) return;

    let en, jp;
    if (hour < 12) {
        en = "> Good Morning, Traveler";
        jp = "> おはよう、旅人さん";
    } else if (hour < 18) {
        en = "> Good Afternoon, Traveler";
        jp = "> こんにちは、旅人さん";
    } else {
        en = "> Good Evening, Traveler";
        jp = "> こんばんは、旅人さん";
    }

    greetEl.setAttribute('data-en', en);
    greetEl.setAttribute('data-jp', jp);
    greetEl.innerText = currentLang === 'en' ? en : jp;
}