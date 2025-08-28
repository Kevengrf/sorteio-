document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('nameInput');
    const addNameBtn = document.getElementById('addNameBtn');
    const namesList = document.getElementById('namesList');
    const clearNamesBtn = document.getElementById('clearNamesBtn');
    const drawNameBtn = document.getElementById('drawNameBtn');
    const drawnNameDisplay = document.getElementById('drawnNameDisplay');
    const drawnNameSpan = document.getElementById('drawnName');

    const fireworksContainer = document.querySelector('.fireworks-container');

    let names = [
        "Gabriel Souza",
        "Giselle Thamyris Oliveira de Morais",
        "Weslley Gualberto do Carmo Silva",
        "Ashley Tuani Silva Rocha",
        "Niraldo Barbosa",
        "Arthur Anael Lima da Silva",
        "Paulo Henrique de Barros",
        "Daniel Tenorio",
        "João Victor Ferreira de Lima",
        "Alex",
        "PAULO HENRIQUE ALVES XIMENES",
        "Jansen Yuki Cruz Okasaki",
        "Arthur Bernard",
        "Victor Souza Santos",
        "Mateus Mello",
        "Lucas Rodrigues Campos",
        "Andrezza Coelho",
        "Lívia Clarissa",
        "Emanoel Moraes",
        "Matheus Carlos de Araújo",
        "José Daniel da Silva",
        "SÉRGIO LOPES DA CUNHA JUNIOR",
        "Mateus Baruc Eloi da Silva",
        "Gabriel Ferraz Milet",
        "Priscila Benevides",
        "Edna Milenna da Silva Xavier"
    ];
    let isDrawing = false;
    let highlightInterval;

    const updateNamesList = () => {
        namesList.innerHTML = '';
        if (names.length === 0) {
            const li = document.createElement('li');
            li.className = 'no-names';
            li.textContent = 'Nenhum nome adicionado ainda.';
            namesList.appendChild(li);
        } else {
            names.forEach((name, index) => {
                const li = document.createElement('li');
                li.textContent = name;
                li.dataset.index = index; // Store index for highlighting
                namesList.appendChild(li);
            });
        }
    };

    const addName = () => {
        const name = nameInput.value.trim();
        if (name !== '') {
            names.push(name);
            nameInput.value = '';
            updateNamesList();
        }
    };

    const clearNames = () => {
        names = [];
        drawnNameSpan.textContent = '?';
        drawnNameDisplay.classList.remove('show');
        isDrawing = false;
        clearInterval(highlightInterval);
        updateNamesList();
        enableControls();
    };

    const disableControls = () => {
        nameInput.disabled = true;
        addNameBtn.disabled = true;
        clearNamesBtn.disabled = true;
        drawNameBtn.disabled = true;
    };

    const enableControls = () => {
        nameInput.disabled = false;
        addNameBtn.disabled = false;
        clearNamesBtn.disabled = false;
        drawNameBtn.disabled = false;
    };

    const createFirework = (x, y) => {
        const firework = document.createElement('div');
        firework.className = 'firework';
        firework.style.left = `${x}px`;
        firework.style.top = `${y}px`;
        fireworksContainer.appendChild(firework);

        // Remove firework after animation
        firework.addEventListener('animationend', () => {
            firework.remove();
        });

        // Create multiple particles for explosion effect
        const colors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF'];
        for (let i = 0; i < 20; i++) { // Number of particles
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;
            fireworksContainer.appendChild(particle);

            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 50 + 20; // Random velocity
            const duration = Math.random() * 1 + 0.5; // Random duration

            particle.style.setProperty('--x', `${Math.cos(angle) * velocity}px`);
            particle.style.setProperty('--y', `${Math.sin(angle) * velocity}px`);
            particle.style.animation = `particleExplode ${duration}s ease-out forwards`;

            particle.addEventListener('animationend', () => {
                particle.remove();
            });
        }
    };

    const drawName = () => {
        disableControls();
        isDrawing = true;
        drawnNameDisplay.classList.remove('show');
        drawnNameSpan.textContent = '?';

        // Display the fixed message after a short delay for effect
        setTimeout(() => {
            drawnNameSpan.textContent = "Todos!! todos que se inscreveram no sorteio ganharam o insgresso";
            drawnNameDisplay.classList.add('show');
            drawnNameSpan.classList.add('animate-drawn');

            // Trigger fireworks
            const numFireworks = 5; // Number of fireworks
            for (let i = 0; i < numFireworks; i++) {
                const x = Math.random() * window.innerWidth;
                const y = Math.random() * window.innerHeight * 0.7; // Limit to top 70% of screen
                createFirework(x, y);
            }

            // Remove animation class after it finishes to allow re-triggering
            drawnNameSpan.addEventListener('animationend', () => {
                drawnNameSpan.classList.remove('animate-drawn');
            }, { once: true });

            isDrawing = false;
            enableControls();
        }, 500); // Short delay for a smoother transition
    };

    // Event Listeners
    addNameBtn.addEventListener('click', addName);
    nameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addName();
        }
    });
    clearNamesBtn.addEventListener('click', clearNames);
    drawNameBtn.addEventListener('click', drawName);

    // Initial list update
    updateNamesList();
});
