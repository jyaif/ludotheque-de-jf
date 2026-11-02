// Setup Audio Context for Procedural Sensory Sound Feedback
let audioCtx = null;

// Pentatonic Scale Frequencies (C Major Pentatonic: C, D, E, G, A)
// Ensures any random key press combination sounds wonderfully harmonious and pleasing.
const pentatonicScale = [
    261.63, // C4
    293.66, // D4
    329.63, // E4
    392.00, // G4
    440.00, // A4
    523.25, // C5
    587.33, // D5
    659.25, // E5
    783.99, // G5
    880.00  // A5
];

function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

// Play a delightful, soft pop/marimba tone
function playPlayfulTone() {
    if (!audioCtx) return;

    try {
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        // Pick a random frequency from the pentatonic scale
        const randomFreq = pentatonicScale[Math.floor(Math.random() * pentatonicScale.length)];
        osc.frequency.setValueAtTime(randomFreq, audioCtx.currentTime);

        // Soft sine wave sounds friendly and xylophone-like
        osc.type = 'sine';

        // Apply a beautiful percussion envelope (instant attack, exponential decay)
        gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.4);

        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc.start();
        osc.stop(audioCtx.currentTime + 0.45);
    } catch (e) {
        // Fallback silently if audio context faces constraints
    }
}

// Multi-Language Dictionaries for Key-to-Emoji Mappings
const languageDictionaries = {
    en: {
        // Alphabet mapped to friendly animals/objects in English
        'a': '🍎', 'b': '🐻', 'c': '🐱', 'd': '🐶', 'e': '🐘',
        'f': '🐸', 'g': '🦒', 'h': '🐴', 'i': '🍦', 'j': '🚙',
        'k': '🦘', 'l': '🦁', 'm': '🐵', 'n': '🦉', 'o': '🐙',
        'p': '🐧', 'q': '👑', 'r': '🚀', 's': '🌟', 't': '🐯',
        'u': '🦄', 'v': '🌋', 'w': '🐳', 'x': '🪄', 'y': '🪀',
        'z': '🦓',
        '0': '🎈', '1': '🥇', '2': '🚗', '3': '🦋', '4': '🍀',
        '5': '🖐️', '6': '🐞', '7': '🌈', '8': '🍕', '9': '🍓',
        ' ': '🎉', 'enter': '🟢', 'backspace': '🔴', 'escape': '🚪',
        'arrowup': '⬆️', 'arrowdown': '⬇️', 'arrowleft': '⬅️', 'arrowright': '➡️'
    },
    es: {
        // Spanish mapping (e.g. A=🐝 Abeja, B=🐳 Ballena, C=🦓 Cebra, F=🍓 Fresa, G=🐱 Gato, P=🐶 Perro, S=☀️ Sol)
        'a': '🐝', 'b': '🐳', 'c': '🦓', 'd': '🐬', 'e': '🐘',
        'f': '🍓', 'g': '🐱', 'h': '🍦', 'i': '🏝️', 'j': '🦒',
        'k': '🦘', 'l': '🦁', 'm': '🐵', 'n': '🍊', 'o': '🐻',
        'p': '🐶', 'q': '🧀', 'r': '🐭', 's': '☀️', 't': '🐯',
        'u': '🦄', 'v': '🐄', 'w': '🧇', 'x': '🪄', 'y': '🪀',
        'z': '🥕',
        '0': '🎈', '1': '🥇', '2': '🚗', '3': '🦋', '4': '🍀',
        '5': '🖐️', '6': '🐞', '7': '🌈', '8': '🍕', '9': '🍓',
        ' ': '🎉', 'enter': '🟢', 'backspace': '🔴', 'escape': '🚪',
        'arrowup': '⬆️', 'arrowdown': '⬇️', 'arrowleft': '⬅️', 'arrowright': '➡️'
    },
    fr: {
        // French mapping (e.g. A=✈️ Avion, B=🐳 Baleine, C=🐱 Chat, P=🍎 Pomme, Q=🎳 Quilles, U=🪐 Univers, W=🚋 Wagon, X=🎹 Xylophone, Y=⛵ Yacht)
        'a': '✈️', 'b': '🐳', 'c': '🐱', 'd': '🐬', 'e': '🐘',
        'f': '🍓', 'g': '🦒', 'h': '🚁', 'i': '🏝️', 'j': '🧃',
        'k': '🦘', 'l': '🦁', 'm': '🏠', 'n': '☁️', 'o': '🐻',
        'p': '🍎', 'q': '🎳', 'r': '🦊', 's': '☀️', 't': '🚂',
        'u': '🪐', 'v': '🚗', 'w': '🚋', 'x': '🎹', 'y': '⛵',
        'z': '🦓',
        '0': '🎈', '1': '🥇', '2': '🚗', '3': '🦋', '4': '🍀',
        '5': '🖐️', '6': '🐞', '7': '🌈', '8': '🍕', '9': '🦄',
        ' ': '🎉', 'enter': '🟢', 'backspace': '🔴', 'escape': '🚪',
        'arrowup': '⬆️', 'arrowdown': '⬇️', 'arrowleft': '⬅️', 'arrowright': '➡️'
    },
    de: {
        // German mapping (e.g. A=🍎 Apfel, B=🐻 Bär, E=🐘 Elefant, F=🐸 Frosch, H=🐶 Hund, K=🐱 Katze, L=🦁 Löwe, M=🐭 Maus, S=☀️ Sonne, T=🐯 Tiger, V=🐦 Vogel, Z=🦓 Zebra)
        'a': '🍎', 'b': '🐻', 'c': '🤡', 'd': '🐬', 'e': '🐘',
        'f': '🐸', 'g': '🦒', 'h': '🐶', 'i': '🏝️', 'j': '🪀',
        'k': '🐱', 'l': '🦁', 'm': '🐭', 'n': '🦛', 'o': '🍊',
        'p': '🐧', 'q': '👑', 'r': '🚀', 's': '☀️', 't': '🐯',
        'u': '🦄', 'v': '🐦', 'w': '🐳', 'x': '🪄', 'y': '🪀',
        'z': '🦓',
        '0': '🎈', '1': '🥇', '2': '🚗', '3': '🦋', '4': '🍀',
        '5': '🖐️', '6': '🐞', '7': '🌈', '8': '🍕', '9': '🍓',
        ' ': '🎉', 'enter': '🟢', 'backspace': '🔴', 'escape': '🚪',
        'arrowup': '⬆️', 'arrowdown': '⬇️', 'arrowleft': '⬅️', 'arrowright': '➡️'
    },
    it: {
        // Italian mapping (e.g. A=🐝 Ape, C=🐶 Cane, G=🐱 Gatto, L=🦁 Leone, M=🍎 Mela, O=🐻 Orso, S=☀️ Sole, T=🐯 Tigre, U=🐦 Uccello, Z=🦓 Zebra)
        'a': '🐝', 'b': '🐳', 'c': '🐶', 'd': '🐬', 'e': '🐘',
        'f': '🍓', 'g': '🐱', 'h': '🏨', 'i': '🏝️', 'j': '🚙',
        'k': '🦘', 'l': '🦁', 'm': '🍎', 'n': '☁️', 'o': '🐻',
        'p': '🐧', 'q': '🧀', 'r': '🐸', 's': '☀️', 't': '🐯',
        'u': '🐦', 'v': '🌋', 'w': '🧇', 'x': '🪄', 'y': '🪀',
        'z': '🦓',
        '0': '🎈', '1': '🥇', '2': '🚗', '3': '🦋', '4': '🍀',
        '5': '🖐️', '6': '🐞', '7': '🌈', '8': '🍕', '9': '🍓',
        ' ': '🎉', 'enter': '🟢', 'backspace': '🔴', 'escape': '🚪',
        'arrowup': '⬆️', 'arrowdown': '⬇️', 'arrowleft': '⬅️', 'arrowright': '➡️'
    },
    pt: {
        // Portuguese mapping (e.g. A=🐝 Abelha, B=🐳 Baleia, C=🐶 Cachorro, E=🐘 Elefante, G=🐱 Gato, L=🦁 Leão, M=🐵 Macaco, O=🐻 Urso, S=☀️ Sol, T=🐯 Tigre, U=🦄 Unicórnio, Z=🦓 Zebra)
        'a': '🐝', 'b': '🐳', 'c': '🐶', 'd': '🦕', 'e': '🐘',
        'f': '🍓', 'g': '🐱', 'h': '🚁', 'i': '🏝️', 'j': '🐊',
        'k': '🦘', 'l': '🦁', 'm': '🐵', 'n': '☁️', 'o': '🐻',
        'p': '🦆', 'q': '🧀', 'r': '🐭', 's': '☀️', 't': '🐯',
        'u': '🦄', 'v': '🐄', 'w': '🧇', 'x': '🪄', 'y': '🪀',
        'z': '🦓',
        '0': '🎈', '1': '🥇', '2': '🚗', '3': '🦋', '4': '🍀',
        '5': '🖐️', '6': '🐞', '7': '🌈', '8': '🍕', '9': '🍓',
        ' ': '🎉', 'enter': '🟢', 'backspace': '🔴', 'escape': '🚪',
        'arrowup': '⬆️', 'arrowdown': '⬇️', 'arrowleft': '⬅️', 'arrowright': '➡️'
    }
};

// Dynamic UI Localization Dictionary
const uiStrings = {
    en: {
        title: "Magical Playtime!",
        subtitle: "Press keys for fun emojis and move your mouse for colorful sparkles!",
        langLabel: "🌐 Language:",
        layoutLabel: "⌨️ Keyboard:",
        startBtn: "Start Playing!",
        exitBtn: "🏠 Exit"
    },
    es: {
        title: "¡Juego Mágico!",
        subtitle: "¡Presiona teclas para ver emojis y mueve el ratón para crear chispas de colores!",
        langLabel: "🌐 Idioma:",
        layoutLabel: "⌨️ Teclado:",
        startBtn: "¡Empezar a Jugar!",
        exitBtn: "🏠 Salir"
    },
    fr: {
        title: "Jeu Magique !",
        subtitle: "Appuyez sur les touches pour des emojis et bougez la souris pour des étincelles !",
        langLabel: "🌐 Langue :",
        layoutLabel: "⌨️ Clavier :",
        startBtn: "Commencer le Jeu !",
        exitBtn: "🏠 Quitter"
    },
    de: {
        title: "Magische Spielzeit!",
        subtitle: "Drücke Tasten für lustige Emojis und bewege die Maus für buntes Funkeln!",
        langLabel: "🌐 Sprache:",
        layoutLabel: "⌨️ Tastatur:",
        startBtn: "Spiel Starten!",
        exitBtn: "🏠 Beenden"
    },
    it: {
        title: "Gioco Magico!",
        subtitle: "Premi i tasti per vedere le emoji e muovi il mouse per creare scintille colorate!",
        langLabel: "🌐 Lingua:",
        layoutLabel: "⌨️ Tastiera:",
        startBtn: "Inizia a Giocare!",
        exitBtn: "🏠 Esci"
    },
    pt: {
        title: "Brincadeira Mágica!",
        subtitle: "Pressione as teclas para ver emojis e mova o mouse para brilhos coloridos!",
        langLabel: "🌐 Idioma:",
        layoutLabel: "⌨️ Teclado:",
        startBtn: "Começar a Brincar!",
        exitBtn: "🏠 Sair"
    }
};

// Forced layouts: keys whose letter differs from the QWERTY position they sit on
// (event.code names QWERTY positions). The 'auto' layout has no entry: it trusts the OS.
const layoutOverrides = {
    qwerty: {},
    azerty: {
        'KeyQ': 'a', 'KeyW': 'z', 'KeyA': 'q', 'KeyZ': 'w',
        'Semicolon': 'm', 'KeyM': ','
    }
};

// Resolve a key press to its dictionary key.
function resolveKey(event) {
    const code = event.code || '';
    // The number row is read by position in every mode, so digits on the
    // AZERTY top row map to 0-9 rather than & é " ' etc.
    if (code.startsWith('Digit')) return code.slice(5);

    const overrides = layoutOverrides[currentLayout];
    if (overrides) {
        if (overrides[code]) return overrides[code];
        if (code.startsWith('Key')) return code.slice(3).toLowerCase();
    }
    return event.key.toLowerCase();
}

// Fun generic fallback array if key is not found
const fallbackEmojis = ['🚁', '🦖', '🦕', '🐠', '🌻', '☀️', '🎁', '⚽', '🎺', '🧸', '🐥', '🐬'];

// UI References
const splashScreen = document.getElementById('splash-screen');
const gameScreen = document.getElementById('game-screen');
const startBtn = document.getElementById('start-button');
const exitBtn = document.getElementById('exit-button');
const emojiContainer = document.getElementById('emoji-container');
const mouseTrailContainer = document.getElementById('mouse-trail-container');
const langSelect = document.getElementById('lang-select');
const layoutSelect = document.getElementById('layout-select');

function updateUI() {
    const strings = uiStrings[currentLanguage] || uiStrings.en;
    const titleEl = document.getElementById('ui-title');
    const subtitleEl = document.getElementById('ui-subtitle');
    const langLabelEl = document.getElementById('ui-lang-label');
    const layoutLabelEl = document.getElementById('ui-layout-label');
    const startBtnEl = document.getElementById('ui-start-btn');
    const exitBtnEl = document.getElementById('ui-exit-btn');

    if (titleEl) titleEl.textContent = strings.title;
    if (subtitleEl) subtitleEl.textContent = strings.subtitle;
    if (langLabelEl) langLabelEl.textContent = strings.langLabel;
    if (layoutLabelEl) layoutLabelEl.textContent = strings.layoutLabel;
    if (startBtnEl) startBtnEl.textContent = strings.startBtn;
    if (exitBtnEl) exitBtnEl.textContent = strings.exitBtn;
}

// Manage Selected Language with localStorage Persistence
let currentLanguage = localStorage.getItem('toddler_game_lang') || 'en';
if (langSelect) {
    langSelect.value = currentLanguage;
    updateUI();
    langSelect.addEventListener('change', (e) => {
        currentLanguage = e.target.value;
        localStorage.setItem('toddler_game_lang', currentLanguage);
        updateUI();
    });
}

// Manage Selected Keyboard Layout with localStorage Persistence
let currentLayout = localStorage.getItem('toddler_game_layout') || 'auto';
if (layoutSelect) {
    layoutSelect.value = currentLayout;
    layoutSelect.addEventListener('change', (e) => {
        currentLayout = e.target.value;
        localStorage.setItem('toddler_game_layout', currentLayout);
    });
}

// Game State
let isPlaying = false;
let activeEmojiCount = 0;
const MAX_ACTIVE_EMOJIS = 50; // Prevent browser slow-down from endless key-mashing

// Start Game Function
startBtn.addEventListener('click', () => {
    // CRITICAL: Request Fullscreen as the absolute first action to preserve user-activation tokens
    const elem = document.documentElement;
    try {
        if (elem.requestFullscreen) {
            elem.requestFullscreen().catch((err) => console.warn("Fullscreen blocked:", err));
        } else if (elem.webkitRequestFullscreen) {
            elem.webkitRequestFullscreen();
        } else if (elem.mozRequestFullScreen) {
            elem.mozRequestFullScreen();
        } else if (elem.msRequestFullscreen) {
            elem.msRequestFullscreen();
        }
    } catch (e) {
        console.warn("Fullscreen request error:", e);
    }

    initAudio();
    playPlayfulTone();

    // Transition Screens
    splashScreen.classList.remove('active');
    gameScreen.classList.add('active');
    isPlaying = true;
});

// Exit Game Function
function exitGame() {
    isPlaying = false;
    gameScreen.classList.remove('active');
    splashScreen.classList.add('active');

    // Exit Fullscreen safely
    if (document.fullscreenElement || document.webkitFullscreenElement) {
        if (document.exitFullscreen) {
            document.exitFullscreen().catch(() => { });
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen().catch(() => { });
        }
    }
}

exitBtn.addEventListener('click', exitGame);

// Handle Key Presses
window.addEventListener('keydown', (event) => {
    if (!isPlaying) return;

    // Prevent default behaviors like space scrolling, search bars, etc.
    // Let escape act as native exit if browser forces it, but we handle it visually too.
    if (event.key !== 'Escape') {
        event.preventDefault();
    }

    // Cap max elements to guarantee rendering smoothness
    if (activeEmojiCount >= MAX_ACTIVE_EMOJIS) {
        // Remove the oldest emoji element in the container
        const oldest = emojiContainer.firstElementChild;
        if (oldest) {
            oldest.remove();
            activeEmojiCount--;
        }
    }

    // Retrieve mapped emoji based on selected language
    const keyLower = resolveKey(event);
    const activeDict = languageDictionaries[currentLanguage] || languageDictionaries.en;
    let chosenEmoji = activeDict[keyLower];
    if (!chosenEmoji) {
        chosenEmoji = fallbackEmojis[Math.floor(Math.random() * fallbackEmojis.length)];
    }

    // Create Element
    const emojiSpan = document.createElement('span');
    emojiSpan.className = 'game-emoji';
    emojiSpan.textContent = chosenEmoji;

    // Calculate safe random positions keeping elements well inside screen boundaries
    const margin = 100;
    const x = Math.random() * (window.innerWidth - margin * 2) + margin;
    const y = Math.random() * (window.innerHeight - margin * 2) + margin;

    emojiSpan.style.left = `${x}px`;
    emojiSpan.style.top = `${y}px`;

    // Generate dynamic CSS animation variables
    // Random sizes between 5rem and 9rem
    const targetScale = (Math.random() * 0.8 + 0.8).toFixed(2);
    emojiSpan.style.setProperty('--target-scale', targetScale);

    // Random rotation pathways
    emojiSpan.style.setProperty('--start-rotation', `${Math.floor(Math.random() * 60 - 30)}deg`);
    emojiSpan.style.setProperty('--mid-rotation', `${Math.floor(Math.random() * 120 - 60)}deg`);
    emojiSpan.style.setProperty('--end-rotation', `${Math.floor(Math.random() * 180 - 90)}deg`);

    // Random translation drift during fade
    emojiSpan.style.setProperty('--move-x', `${Math.floor(Math.random() * 150 - 75)}px`);
    emojiSpan.style.setProperty('--move-y', `${Math.floor(Math.random() * -150 - 50)}px`); // Biased upwards

    // Base sizing
    emojiSpan.style.fontSize = '7rem';

    // Append and update tracking
    emojiContainer.appendChild(emojiSpan);
    activeEmojiCount++;

    // Trigger delightful sound
    playPlayfulTone();

    // Clean up element after animation
    emojiSpan.addEventListener('animationend', () => {
        if (emojiSpan.parentElement) {
            emojiSpan.remove();
            activeEmojiCount--;
        }
    });
});

// Mouse and Touch Trail Implementation
let lastTrailTime = 0;
const trailColors = ['#ff5e62', '#ff9966', '#00F2FE', '#4FACFE', '#F093FB', '#F5576C', '#FFE000', '#799F0C'];

function spawnTrailParticle(x, y) {
    const now = Date.now();
    // Throttle creation to maintain buttery smooth 60fps/120fps frame rates
    if (now - lastTrailTime < 35) return;
    lastTrailTime = now;

    const particle = document.createElement('div');
    particle.className = 'trail-particle';

    // Randomize size between 12px and 28px
    const size = Math.floor(Math.random() * 16 + 12);
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    // Randomize vibrant color
    particle.style.backgroundColor = trailColors[Math.floor(Math.random() * trailColors.length)];

    // Set coordinates
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;

    // Add small custom float drifts
    particle.style.setProperty('--drift-x', `${Math.floor(Math.random() * 60 - 30)}px`);
    particle.style.setProperty('--drift-y', `${Math.floor(Math.random() * 60 - 30)}px`);

    mouseTrailContainer.appendChild(particle);

    // Remove particle after fade completes
    particle.addEventListener('animationend', () => {
        if (particle.parentElement) {
            particle.remove();
        }
    });
}

// Mouse Move Event
window.addEventListener('mousemove', (event) => {
    if (!isPlaying) return;
    spawnTrailParticle(event.clientX, event.clientY);
});

// Touch Move Event (for Touchscreen displays/tablets)
window.addEventListener('touchmove', (event) => {
    if (!isPlaying || !event.touches[0]) return;
    spawnTrailParticle(event.touches[0].clientX, event.touches[0].clientY);
});

// Additional interaction: Clicking/Tapping anywhere creates a mini-explosion of particles and a tone
window.addEventListener('mousedown', (event) => {
    if (!isPlaying) return;
    // Don't trigger if clicking UI buttons
    if (event.target.closest('.game-ui')) return;

    playPlayfulTone();

    // Spawn a ring of trail particles
    for (let i = 0; i < 6; i++) {
        setTimeout(() => {
            spawnTrailParticle(
                event.clientX + (Math.random() * 40 - 20),
                event.clientY + (Math.random() * 40 - 20)
            );
        }, i * 15);
    }
});
