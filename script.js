document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Background Interativo (Luz segue o mouse) ---
    const bgLight = document.querySelector('.interactive-bg-light');
    
    document.addEventListener('mousemove', (e) => {
        // Captura a posição X e Y do mouse
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        // Envia essas coordenadas para o CSS atualizar o gradiente
        bgLight.style.setProperty('--mouse-x', `${mouseX}px`);
        bgLight.style.setProperty('--mouse-y', `${mouseY}px`);
    });

    // --- 2. Reveal Animation (Scroll suave) ---
    const reveals = document.querySelectorAll('.reveal');

    function reveal() {
        const windowHeight = window.innerHeight;
        const elementVisible = 150; // Distância do topo para ativar
        
        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    }
    
    // Ativa no scroll e no carregamento inicial
    window.addEventListener('scroll', reveal);
    reveal();

    // --- 3. Countdown Timer (Senso de Urgência) ---
    // Define 4 horas de contagem regressiva
    let timeInSeconds = 4 * 60 * 60; 
    const timerElement = document.getElementById('countdown');

    function updateTimer() {
        const hours = Math.floor(timeInSeconds / 3600);
        const minutes = Math.floor((timeInSeconds % 3600) / 60);
        const seconds = timeInSeconds % 60;

        // Formata para ficar sempre com 2 dígitos (ex: 09:05:01)
        timerElement.textContent = 
            `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

        if (timeInSeconds > 0) {
            timeInSeconds--;
        } else {
            // Reinicia o loop se acabar (para demonstração)
            timeInSeconds = 4 * 60 * 60;
        }
    }

    // Atualiza a cada segundo
    setInterval(updateTimer, 1000);
    updateTimer();
});