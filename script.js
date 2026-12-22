// ==========================================
// GLOBAL VARIABLES
// ==========================================

const $ = id => document.getElementById(id);

const scenes = [
    'invite',
    'curtain',
    'journey',
    'finale'
];

let level = 0;
let won = new Set();
let cakeCut = false;

const games = [
    [
        'Morning Message Machine',
        'Tap the three little nicknames he calls you. Make the machine print a morning surprise!'
    ],
    [
        'Calmness Collector',
        'Catch five musical notes to chase away the storm clouds.'
    ],
    [
        'Hug-O-Meter',
        'Panda and Beduk need five hugs. Tap the cuddle button and watch the meter melt!'
    ],
    [
        'The Impossible Puzzle',
        'Find the matching pairs to put a heart back together.'
    ],
    [
        'The World’s Most Expensive Gift Shop',
        'Buy the entire universe. Then discover the one gift that matters most.'
    ]
];


// ==========================================
// SCENE NAVIGATION
// ==========================================

function show(id) {
    scenes.forEach(x =>
        $(x).classList.toggle('active', x === id)
    );

    window.scrollTo(0, 0);
}


// YES BUTTON

$('yes').onclick = () => {
    show('curtain');

    setTimeout(() => {
        $('curtain').classList.add('opened');
    }, 100);
};


// ENTER BUTTON

$('enter').onclick = () => {
    show('journey');
    render();
};


// NEXT BUTTON

$('next').onclick = () => {
    level++;

    if (level === 5) {
        show('finale');
        burst(180);
    } else {
        render();
    }
};


// ==========================================
// GAME HELPER FUNCTIONS
// ==========================================

// Create a button

function make(label, fn, cls = '') {
    const b = document.createElement('button');

    b.textContent = label;
    b.className = cls;
    b.onclick = fn;

    $('gameArea').appendChild(b);

    return b;
}


// Display a reaction message

function say(t) {
    $('reaction').textContent = t;
}


// Mark a game as completed

function win(t) {
    if (won.has(level)) return;

    won.add(level);

    say(t);

    $('next').hidden = false;

    $('counter').textContent = `${won.size} / 5 stamps`;

    $('stamps').textContent =
        '♥ '.repeat(won.size) +
        '♡ '.repeat(5 - won.size);

    burst(100);
}


// ==========================================
// RENDER CURRENT GAME
// ==========================================

function render() {
    let [name, desc] = games[level];

    $('gameTitle').textContent = `0${level + 1} / ${name}`;

    $('instructions').textContent = desc;

    $('gameArea').replaceChildren();

    say('');

    $('next').hidden = true;

    if (level === 0) morning();
    if (level === 1) calm();
    if (level === 2) hug();
    if (level === 3) puzzle();
    if (level === 4) shop();
}


// ==========================================
// GAME 1: MORNING MESSAGE MACHINE
// ==========================================

function morning() {
    let words = [
        '🐔 Marinated chicken',
        '🍎 Apple of my eye',
        '🐱 Baby kitten',
        '🧦 Dusty sock',
        '🦖 Angry dinosaur'
    ];

    let chosen = new Set();

    words.forEach((w, i) => {
        make(w, () => {

            if (i > 2) {
                say('🐸 Beduk: Who invited THAT nickname? 😂');
                return;
            }

            chosen.add(i);

            say([
                '🐼 Panda: That one is ridiculously cute!',
                '🐸 Beduk: He really says these things?',
                '💗 Morning message machine: PRINTING LOVE...'
            ][chosen.size - 1]);

            if (chosen.size === 3) {
                win(
                    '💌 Your cute messages make every morning brighter. ♡'
                );
            }
        });
    });
}


// ==========================================
// GAME 2: CALMNESS COLLECTOR
// ==========================================

function calm() {
    let caught = 0;

    let storm = document.createElement('div');

    storm.className = 'big';
    storm.textContent = '☁️ 🌧️ 💗 🌧️ ☁️';

    $('gameArea').appendChild(storm);

    let notes = document.createElement('div');

    notes.style.width = '100%';

    $('gameArea').appendChild(notes);

    function spawn() {
        notes.replaceChildren();

        for (let i = 0; i < 4; i++) {
            let b = document.createElement('button');

            b.textContent = [
                '🎵',
                '🎶',
                '🎼'
            ][i % 3];

            b.onclick = () => {
                caught++;

                b.remove();

                storm.textContent =
                    caught >= 5
                        ? '☀️ 💗 ✨'
                        : '☁️ 💗 ☁️';

                say(`🎶 ${caught}/5 gentle notes collected`);

                if (caught >= 5) {
                    win(
                        'Your calmest voice makes everything feel okay. ♡'
                    );
                } else if (!notes.children.length) {
                    spawn();
                }
            };

            notes.appendChild(b);
        }
    }

    spawn();
}


// ==========================================
// GAME 3: HUG-O-METER
// ==========================================

function hug() {
    let n = 0;

    const faces = document.createElement('div');

    faces.className = 'big';
    faces.textContent = '🐼 🐸';

    $('gameArea').appendChild(faces);

    const meter = document.createElement('div');

    meter.className = 'meter';

    meter.innerHTML = '<div class="fill"></div>';

    $('gameArea').appendChild(meter);

    make('GIVE A HUG ♡', () => {

        n = Math.min(5, n + 1);

        meter.firstElementChild.style.width =
            (n * 20) + '%';

        faces.textContent =
            n >= 5
                ? '🐼💗🐸'
                : '🐼 🫶 🐸';

        say(`Hug level: ${n}/5`);

        if (n === 5) {
            win(
                'Warning: your hugs make Lady Love completely melt. ♡'
            );
        }
    });
}


// ==========================================
// GAME 4: THE IMPOSSIBLE PUZZLE
// ==========================================

function puzzle() {
    let icons = [
        '💗',
        '🏡',
        '✨'
    ];

    let deck = [
        ...icons,
        ...icons
    ].sort(() => Math.random() - .5);

    let open = [];
    let matches = 0;
    let busy = false;

    deck.forEach(icon => {

        const b = make('♡', () => {

            if (
                busy ||
                b.dataset.done ||
                open.includes(b)
            ) {
                return;
            }

            b.textContent = icon;

            open.push(b);

            if (open.length === 2) {

                if (
                    open[0].textContent ===
                    open[1].textContent
                ) {

                    open.forEach(x => {
                        x.dataset.done = 'yes';
                        x.classList.add('selected');
                    });

                    open = [];

                    matches++;

                    if (matches === 3) {
                        win(
                            'I never imagined I could love and be loved this much. ♡'
                        );
                    }

                } else {

                    busy = true;

                    setTimeout(() => {

                        open.forEach(x => {
                            x.textContent = '♡';
                        });

                        open = [];

                        busy = false;

                    }, 650);
                }
            }

        }, 'piece');
    });
}


// ==========================================
// GAME 5: THE WORLD'S MOST EXPENSIVE GIFT SHOP
// ==========================================

function shop() {
    let items = [
        '🌙 Moon',
        '⭐ Stars',
        '🌊 Oceans',
        '🏔️ Mountains'
    ];

    let basket = new Set();

    const msg = document.createElement('div');

    msg.className = 'bubble';

    msg.textContent = 'Your imaginary budget: ∞';

    $('gameArea').appendChild(msg);

    items.forEach((it, i) => {

        make(it, () => {

            basket.add(i);

            say(`${basket.size}/4 wonders purchased!`);

            if (basket.size === 4) {

                msg.textContent =
                    'Receipt: The whole world purchased. But one gift is still missing...';

                const b = make(
                    '🎁 THE FINAL GIFT',
                    () => {

                        b.textContent = 'YOU ♡';

                        win(
                            'I could give you the whole world, Honey. But you are the only gift I could ever ask for.'
                        );
                    }
                );
            }

        }, 'gift');
    });
}


// ==========================================
// BIRTHDAY CAKE INTERACTION
// ==========================================

function slice() {
    if (cakeCut) return;

    cakeCut = true;

    $('cake').classList.add('cut');

    $('cut').textContent = 'Cake sliced! ♡';

    setTimeout(() => {
        $('ending').hidden = false;
    }, 800);

    burst(320);
}


// Cake cutting button

$('cut').onclick = slice;


// Clicking the cake

$('cake').onclick = slice;


// Keyboard accessibility

$('cake').onkeydown = e => {

    if (
        e.key === 'Enter' ||
        e.key === ' '
    ) {
        e.preventDefault();
        slice();
    }
};


// ==========================================
// CONFETTI ANIMATION
// ==========================================

const c = $('confetti');

const ctx = c.getContext('2d');

let pieces = [];

let animating = false;


// Launch confetti

function burst(n) {

    if (
        matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches
    ) {
        return;
    }

    const d = devicePixelRatio || 1;

    c.width = innerWidth * d;
    c.height = innerHeight * d;

    ctx.setTransform(d, 0, 0, d, 0, 0);

    const colors = [
        '#ee789c',
        '#e7b85c',
        '#91c9d6',
        '#aa8dd2',
        '#b1d7ad'
    ];

    for (let i = 0; i < n; i++) {

        pieces.push({
            x: Math.random() * innerWidth,
            y: -Math.random() * innerHeight,
            v: 2 + Math.random() * 4,
            drift: Math.random() * 3 - 1.5,
            size: 5 + Math.random() * 8,
            col: colors[i % 5],
            life: 0
        });
    }

    if (!animating) {
        animating = true;
        requestAnimationFrame(frame);
    }
}


// ==========================================
// CONFETTI ANIMATION FRAME
// ==========================================

function frame() {

    ctx.clearRect(
        0,
        0,
        innerWidth,
        innerHeight
    );

    pieces = pieces.filter(
        p =>
            p.y < innerHeight + 20 &&
            p.life++ < 280
    );

    for (let p of pieces) {

        p.y += p.v;
        p.x += p.drift;

        ctx.fillStyle = p.col;

        ctx.fillRect(
            p.x,
            p.y,
            p.size,
            p.size * .6
        );
    }

    if (pieces.length) {
        requestAnimationFrame(frame);
    } else {
        animating = false;
    }
}