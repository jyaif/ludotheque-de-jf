// --- Audio ---

let audioCtx = null;
let output = null;
let noiseBuffer = null;

function getAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();

        // The compressor stops loud key-mashing from clipping
        output = audioCtx.createDynamicsCompressor();
        output.connect(audioCtx.destination);

        noiseBuffer = audioCtx.createBuffer(1, audioCtx.sampleRate * 2, audioCtx.sampleRate);
        const samples = noiseBuffer.getChannelData(0);
        for (let i = 0; i < samples.length; i++) {
            samples[i] = Math.random() * 2 - 1;
        }
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    return audioCtx;
}

function envelope(ctx, peak, decay, delay = 0, attack = 0.002) {
    const t = ctx.currentTime + delay;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(peak, t + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
    gain.connect(output);
    return gain;
}

function tone({ type = 'sine', freq, endFreq, sweep = 0.1, peak, decay, attack, destination }) {
    const ctx = getAudio();
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (endFreq) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, t + sweep);
    }
    osc.connect(destination || envelope(ctx, peak, decay, 0, attack));
    osc.start(t);
    osc.stop(t + decay + 0.05);
}

function noise({ filter, freq, q = 1, peak, decay, delay = 0 }) {
    const ctx = getAudio();
    const t = ctx.currentTime + delay;
    const source = ctx.createBufferSource();
    source.buffer = noiseBuffer;
    const biquad = ctx.createBiquadFilter();
    biquad.type = filter;
    biquad.frequency.value = freq;
    biquad.Q.value = q;
    source.connect(biquad);
    biquad.connect(envelope(ctx, peak, decay, delay));
    source.start(t);
    source.stop(t + decay + 0.05);
}

function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
}

function playPiano(midi) {
    const freq = midiToFreq(midi);
    // [harmonic, loudness, decay]: higher harmonics fade first, like a struck string
    const partials = [[1, 0.5, 1.8], [2, 0.22, 1.2], [3, 0.1, 0.8], [4, 0.05, 0.5], [5, 0.025, 0.3]];
    for (const [harmonic, peak, decay] of partials) {
        tone({ freq: freq * harmonic, peak, decay, attack: 0.004 });
    }
}

function playXylophone(midi) {
    const freq = midiToFreq(midi);
    tone({ freq, peak: 0.55, decay: 0.45 });
    tone({ freq: freq * 3, peak: 0.2, decay: 0.12 });
    tone({ freq: freq * 6.2, peak: 0.08, decay: 0.05 });
}

function playTom(freq) {
    tone({ freq: freq * 1.6, endFreq: freq, sweep: 0.08, peak: 0.8, decay: 0.4 });
}

// --- Instruments: one entry per key, left to right along the keyboard row ---

// event.code names a key's physical position, so the rows stay the same on any keyboard layout.
const PIANO_CODES = ['KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyY', 'KeyU', 'KeyI', 'KeyO', 'KeyP', 'BracketLeft', 'BracketRight'];
const XYLOPHONE_CODES = ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon', 'Quote'];
const DRUM_CODES = ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN', 'KeyM', 'Comma', 'Period', 'Slash'];

// C major, as MIDI notes: C4 to G5 on the piano, C5 to F6 on the xylophone
const PIANO_NOTES = [60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79];
const PIANO_NOTE_NAMES = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C', 'D', 'E', 'F', 'G'];
const XYLOPHONE_NOTES = [72, 74, 76, 77, 79, 81, 83, 84, 86, 88, 89];

const DRUMS = [
    {
        name: 'Kick', size: 0.98, rim: '#ff5e62',
        play: () => tone({ freq: 150, endFreq: 45, sweep: 0.12, peak: 1, decay: 0.35 })
    },
    {
        name: 'Snare', size: 0.82, rim: '#c0c6d4',
        play: () => {
            noise({ filter: 'highpass', freq: 1000, peak: 0.6, decay: 0.18 });
            tone({ type: 'triangle', freq: 220, endFreq: 150, sweep: 0.05, peak: 0.5, decay: 0.1 });
        }
    },
    { name: 'Tom 1', size: 0.8, rim: '#ff9966', play: () => playTom(190) },
    { name: 'Tom 2', size: 0.86, rim: '#ff9966', play: () => playTom(135) },
    { name: 'Tom 3', size: 0.92, rim: '#ff9966', play: () => playTom(90) },
    {
        name: 'Hi-hat', size: 0.68, rim: '#d9a92f', style: 'cymbal',
        play: () => noise({ filter: 'highpass', freq: 7000, peak: 0.4, decay: 0.05 })
    },
    {
        name: 'Open hat', size: 0.74, rim: '#d9a92f', style: 'cymbal',
        play: () => noise({ filter: 'highpass', freq: 7000, peak: 0.35, decay: 0.35 })
    },
    {
        name: 'Crash', size: 0.92, rim: '#d9a92f', style: 'cymbal',
        play: () => noise({ filter: 'highpass', freq: 4500, peak: 0.45, decay: 1.4 })
    },
    {
        name: 'Cowbell', size: 0.7, rim: '#4facfe', style: 'percussion',
        play: () => {
            tone({ type: 'square', freq: 540, peak: 0.12, decay: 0.25 });
            tone({ type: 'square', freq: 800, peak: 0.12, decay: 0.25 });
        }
    },
    {
        name: 'Clap', size: 0.7, rim: '#4facfe', style: 'percussion',
        play: () => {
            for (const delay of [0, 0.012, 0.024]) {
                noise({ filter: 'bandpass', freq: 1500, peak: 0.5, decay: 0.03, delay });
            }
            noise({ filter: 'bandpass', freq: 1500, peak: 0.45, decay: 0.16, delay: 0.036 });
        }
    }
];

// --- Building the instruments ---

const keys = new Map(); // event.code -> { element, play, hitAnimation }
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function createKey(parent, className, label) {
    const element = document.createElement('button');
    element.type = 'button';
    element.className = className;
    element.tabIndex = -1;
    element.setAttribute('aria-label', label);
    parent.appendChild(element);
    return element;
}

function animateXylophoneBar(element) {
    element.animate(
        [{ transform: 'translateY(0)' }, { transform: 'translateY(4px)' }, { transform: 'translateY(-2px)' }, { transform: 'translateY(0)' }],
        { duration: 220, easing: 'ease-out' }
    );
}

function animateDrum(element) {
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    element.appendChild(ripple);
    ripple.animate(
        [{ transform: 'scale(1)', opacity: 0.9 }, { transform: 'scale(1.5)', opacity: 0 }],
        { duration: 400, easing: 'ease-out' }
    ).onfinish = () => ripple.remove();
}

function buildPiano() {
    const row = document.getElementById('piano');
    PIANO_CODES.forEach((code, i) => {
        const element = createKey(row, 'piano-key', `Piano ${PIANO_NOTE_NAMES[i]}`);
        keys.set(code, { element, play: () => playPiano(PIANO_NOTES[i]) });

        // A black key follows every white key except E and B, and the final key
        const name = PIANO_NOTE_NAMES[i];
        if (name !== 'E' && name !== 'B' && i < PIANO_CODES.length - 1) {
            const black = document.createElement('div');
            black.className = 'piano-black-key';
            black.style.left = `${((i + 1) / PIANO_CODES.length) * 100}%`;
            row.appendChild(black);
        }
    });
}

function buildXylophone() {
    const row = document.getElementById('xylophone');
    XYLOPHONE_CODES.forEach((code, i) => {
        const element = createKey(row, 'xylophone-bar', `Xylophone bar ${i + 1}`);
        // Rainbow colours, with bars getting shorter as the pitch rises
        element.style.setProperty('--hue', Math.round((i * 300) / XYLOPHONE_CODES.length));
        element.style.setProperty('--length', `${100 - i * 4}%`);
        keys.set(code, {
            element,
            play: () => playXylophone(XYLOPHONE_NOTES[i]),
            hitAnimation: animateXylophoneBar
        });
    });
}

function buildDrums() {
    const row = document.getElementById('drums');
    DRUM_CODES.forEach((code, i) => {
        const drum = DRUMS[i];
        const cell = document.createElement('div');
        cell.className = 'drum-cell';
        row.appendChild(cell);

        const element = createKey(cell, `drum ${drum.style || ''}`, drum.name);
        element.textContent = drum.name;
        element.style.setProperty('--size', drum.size);
        element.style.setProperty('--rim', drum.rim);
        keys.set(code, { element, play: drum.play, hitAnimation: animateDrum });
    });
}

buildPiano();
buildXylophone();
buildDrums();

// --- Playing ---

function hit(key) {
    getAudio();
    key.play();
    key.element.classList.add('pressed');
    if (key.hitAnimation && !reduceMotion) {
        key.hitAnimation(key.element);
    }
}

function release(key) {
    key.element.classList.remove('pressed');
}

window.addEventListener('keydown', (event) => {
    // Leave browser shortcuts such as Cmd+R alone
    if (event.ctrlKey || event.metaKey || event.altKey) return;

    const key = keys.get(event.code);
    if (!key) return;

    event.preventDefault();
    if (!event.repeat) hit(key);
});

window.addEventListener('keyup', (event) => {
    const key = keys.get(event.code);
    if (key) release(key);
});

// A key released while the window is in the background never sends keyup
window.addEventListener('blur', () => keys.forEach(release));

// Mouse and touch can play the instruments too
for (const key of keys.values()) {
    key.element.addEventListener('pointerdown', (event) => {
        event.preventDefault();
        hit(key);
        window.addEventListener('pointerup', () => release(key), { once: true });
        window.addEventListener('pointercancel', () => release(key), { once: true });
    });
}

// --- Fullscreen ---

const fullscreenButton = document.getElementById('fullscreen-button');
const root = document.documentElement;

function fullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement;
}

// Browsers without a fullscreen API (such as iPhone Safari) keep the button hidden
if (root.requestFullscreen || root.webkitRequestFullscreen) {
    fullscreenButton.hidden = false;

    fullscreenButton.addEventListener('click', () => {
        if (fullscreenElement()) {
            (document.exitFullscreen || document.webkitExitFullscreen).call(document);
        } else {
            (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
        }
        // Otherwise Space or Enter would press the button again while playing
        fullscreenButton.blur();
    });

    // Also fires when leaving with Esc, so the label stays correct
    const updateLabel = () => {
        fullscreenButton.textContent = fullscreenElement() ? '⛶ Exit fullscreen' : '⛶ Fullscreen';
    };
    document.addEventListener('fullscreenchange', updateLabel);
    document.addEventListener('webkitfullscreenchange', updateLabel);
}
