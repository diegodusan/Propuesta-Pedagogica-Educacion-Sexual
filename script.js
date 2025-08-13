document.addEventListener('DOMContentLoaded', () => {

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
        {
            bot: "¡Hola! Tu amigo/a te cuenta un secreto y te pide que no se lo digas a nadie. ¿Qué haces?",
            options: ["Se lo cuento a mi mejor amigo/a", "Guardo el secreto, ¡la confianza es clave!", "Lo publico en redes sociales"],
            correct: 1
        },
        {
            bot: "¡Genial! Ahora, alguien quiere darte un abrazo, pero no te apetece. ¿Qué le dices?",
            options: ["'Ahora no, gracias'", "Me aguanto y no digo nada", "Lo empujo"],
            correct: 0
        },
        {
            bot: "¡Excelente decisión! Has completado el desafío del diálogo. ¡Recuerda siempre ser respetuoso/a y escuchar a tu corazón!",
            options: [],
            correct: -1
        }
    ];
    let currentScenario = 0;

    function displayScenario() {
        if (currentScenario >= scenarios.length) return;
        const scenario = scenarios[currentScenario];
        addMessage(scenario.bot, 'bot');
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
            addMessage("Mmm, intenta otra opción. ¡El respeto es lo primero!", 'bot');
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
            infoBoxTitle.innerText = star.dataset.title;
            infoBoxText.innerText = star.dataset.text;
        });
    });

    // --- FLASHCARD LOGIC ---
    const flashcards = document.querySelectorAll('.flashcard');
    flashcards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('is-flipped');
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
            modalTitle.innerText = item.dataset.title;
            modalText.innerText = item.dataset.text;
            modal.style.display = 'flex';
        });
    });

    closeButton.onclick = () => modal.style.display = 'none';
    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    };
});