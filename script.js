document.addEventListener('DOMContentLoaded', () => {

    // --- GLOBAL AUDIO CONTROL ---
    const audioToggler = document.getElementById('audio-toggler');
    let isAudioEnabled = true; // Audio is on by default

    function applyAudioPreference() {
        const savedAudioPref = localStorage.getItem('audioEnabled');
        if (savedAudioPref === 'false') {
            isAudioEnabled = false;
            audioToggler.classList.remove('active');
        } else {
            isAudioEnabled = true;
            audioToggler.classList.add('active');
        }
    }

    audioToggler.addEventListener('click', () => {
        isAudioEnabled = !isAudioEnabled;
        audioToggler.classList.toggle('active');
        localStorage.setItem('audioEnabled', isAudioEnabled);
        // If user turns audio off, stop any current speech
        if (!isAudioEnabled) {
            window.speechSynthesis.cancel();
        }
    });

    applyAudioPreference(); // Set initial state on load

    /**
     * Centralized function to speak text.
     * It will only speak if the global audio toggle is enabled.
     * @param {...string} texts - The texts to be spoken.
     */
    function speakText(...texts) {
        if (!isAudioEnabled) return; // Guard clause: do nothing if audio is off
        
        window.speechSynthesis.cancel(); // Stop any previous speech
        const combinedText = texts.join(' . ');

        if (!combinedText.trim()) return;

        const utterance = new SpeechSynthesisUtterance(combinedText);
        utterance.lang = 'es-ES';
        utterance.rate = 1.1;
        window.speechSynthesis.speak(utterance);
    }


    // --- THEME TOGGLER ---
    const themeToggler = document.getElementById('theme-toggler');
    const body = document.body;
    const applyTheme = () => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') body.classList.add('dark-mode');
        else body.classList.remove('dark-mode');
    };
    applyTheme();
    themeToggler.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        localStorage.setItem('theme', body.classList.contains('dark-mode') ? 'dark' : 'light');
    });

    // --- INTERACTIVE CHAT LOGIC ---
    const chatDisplay = document.querySelector('.chat-display');
    const chatOptions = document.querySelector('.chat-options');
    const scenarios = [
        { bot: "¡Hola! Tu amigo/a te cuenta un secreto y te pide que no se lo digas a nadie. ¿Qué haces?", options: ["Se lo cuento a mi mejor amigo/a", "Guardo el secreto, ¡la confianza es clave!", "Lo publico en redes sociales"], correct: 1 },
        { bot: "¡Genial! Ahora, alguien quiere darte un abrazo, pero no te apetece. ¿Qué le dices?", options: ["'Ahora no, gracias'", "Me aguanto y no digo nada", "Lo empujo"], correct: 0 },
        { bot: "¡Excelente decisión! Has completado el desafío del diálogo. ¡Recuerda siempre ser respetuoso/a y escuchar a tu corazón!", options: [], correct: -1 }
    ];
    let currentScenario = 0;

    function displayScenario() {
        if (currentScenario >= scenarios.length) return;
        const scenario = scenarios[currentScenario];
        addMessage(scenario.bot, 'bot');
        speakText(scenario.bot); // Speak bot message
        chatOptions.innerHTML = '';
        scenario.options.forEach((opt, index) => {
            const button = document.createElement('button');
            button.className = 'chat-option-btn';
            button.innerText = opt;
            button.onclick = () => handleOptionClick(index);
            chatOptions.appendChild(button);
        });
    }

    function handleOptionClick(selectedIndex) {
        const scenario = scenarios[currentScenario];
        addMessage(scenario.options[selectedIndex], 'user');
        if (selectedIndex === scenario.correct) {
            currentScenario++;
            setTimeout(displayScenario, 800);
        } else {
            const wrongAnswerMsg = "Mmm, intenta otra opción. ¡El respeto es lo primero!";
            addMessage(wrongAnswerMsg, 'bot');
            speakText(wrongAnswerMsg);
        }
    }

    function addMessage(text, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${type}-message`;
        messageDiv.innerText = text;
        chatDisplay.appendChild(messageDiv);
        chatDisplay.scrollTop = chatDisplay.scrollHeight;
    }
    
    displayScenario();

    // --- CONSTELLATION LOGIC ---
    const stars = document.querySelectorAll('.star');
    const infoBoxTitle = document.getElementById('info-box-title');
    const infoBoxText = document.getElementById('info-box-text');
    stars.forEach(star => {
        star.addEventListener('click', () => {
            const title = star.dataset.title;
            const text = star.dataset.text;
            infoBoxTitle.innerText = title;
            infoBoxText.innerText = text;
            speakText(title, text); // Speak star info
        });
    });

    // --- FLASHCARD LOGIC ---
    const flashcards = document.querySelectorAll('.flashcard');
    flashcards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('is-flipped');
            if (card.classList.contains('is-flipped')) {
                const answerBanner = card.querySelector('.answer-banner').innerText;
                const explanation = card.querySelector('.explanation').innerText;
                setTimeout(() => {
                    speakText(answerBanner, explanation); // Speak card back after flip
                }, 500); // Wait for animation
            }
        });
    });
    
    // --- TREASURE CHEST MODAL LOGIC ---
    const modal = document.getElementById('treasure-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalText = document.getElementById('modal-text');
    const treasureItems = document.querySelectorAll('.treasure-item');
    const closeButton = document.querySelector('.close-button');

    treasureItems.forEach(item => {
        item.addEventListener('click', () => {
            const title = item.dataset.title;
            const text = item.dataset.text;
            modalTitle.innerText = title;
            modalText.innerText = text;
            modal.style.display = 'flex';
            speakText(title, text); // Speak modal content
        });
    });

    closeButton.onclick = () => modal.style.display = 'none';
    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    };
});