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
       'Shower of Love ♡',
    'Before we begin, Honey... you have spent over a thousand days showering me with the cutest names. Now it is my turn! 💗'
    ],
    [
        'Calmness Collector',
        'Even on my loudest days, your gentle voice makes everything feel peaceful.'
    ],
    [
        'Hug-O-Meter',
         'Some hugs just feel like home... Honey, bring Beduk closer to Panda! 🐼🐸'
    ],
    ['The Lifetime Gift ♡',
    'Congratulations, Honey! You have been selected to receive an exclusive, non-refundable lifetime gift! 🎁'
    ],
    [
       'The Love-O-Matic 3000 ♡',
    'Panda and Beduk have invented a machine to measure how much Lady Love loves you. This should be interesting... 😂'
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

    const curtain = $('curtain');

    curtain.classList.remove('opened');

    show('curtain');

    setTimeout(() => {
        curtain.classList.add('opened');
    }, 150);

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

    const nicknames = [
        "Love",
        "Cute Sunshine",
        "Cute Fresh Air",
        "Calm Green Tree",
        "Cute Poha",
        "Fireball Lily",
        "Cute Eagle",
        "Cute Monkey",
        "Sweet Potato",
        "Cute Chatpate Songs",
        "Cute Protein Museli",
        "Cute Water Bottle",
        "Cute Commute Process",
        "Cute Cherry Blossom",
        "Nile Tulip Flower",
        "Peacock Flower",
        "Paper Flower",
        "Heliconia Flower",
        "Torch Ginger",
        "Cute Flowers",
        "Gulmohar Flower",
        "Frangipani Flower",
        "Hibiscus Flower",
        "Crown Flower",
        "Oleander Flower",
        "Jatropha Flower",
        "Cute Pink Flower",
        "Cherry Flower",
        "Temple Flowers",
        "Krishnachura Flower",
        "Sadabahar Flower",
        "Daisy Flower",
        "Kaner Flower",
        "Champa Flower",
        "Ixora Flower",
        "Cute Siri",
        "Apple of My Eye",
        "Baby Kitten",
        "Cute Workspace",
        "Monkey",
        "Princess",
        "Cozy Jacket",
        "Cute Wallet",
        "Cute Rose",
        "My Cute Me",
        "Goat Kid",
        "Cute Lady",
        "My Cute Robin",
        "Cute Lotus",
        "Cute Potato"
    ];

    const gameArea = document.getElementById("gameArea");

    gameArea.innerHTML = `
        <div class="love-shower" id="loveShower">

            <div class="honey-photo">
                <img src="assets/images/honey.jpg" alt="Honey">
                <p>My favourite human ♡</p>
            </div>

            <button id="startShower">
                💗 Shower Me With Love!
            </button>

        </div>
    `;

    const shower = document.getElementById("loveShower");
    const startButton = document.getElementById("startShower");

    startButton.addEventListener("click", function() {

    startButton.hidden = true;

    // Fast nickname shower
    nicknames.forEach((name, index) => {

        setTimeout(() => {

            const heart = document.createElement("div");

            heart.className = "nickname-heart";
            heart.textContent = "💗 " + name;

            heart.style.left = Math.random() * 75 + "%";

            heart.style.animationDuration =
                (0.7 + Math.random() * 0.5) + "s";

            shower.appendChild(heart);

            setTimeout(() => heart.remove(), 3000);

        }, index * 35);

    });

    // Extra hearts and sparkles
    for (let i = 0; i < 100; i++) {

        setTimeout(() => {

            const sparkle = document.createElement("span");

            sparkle.className = "shower-sparkle";

            sparkle.textContent =
                ["💗", "💕", "💖", "✨", "🌸", "💛"][i % 6];

            sparkle.style.left = Math.random() * 95 + "%";

            sparkle.style.animationDuration =
                (0.6 + Math.random() * 0.6) + "s";

            shower.appendChild(sparkle);

            setTimeout(() => sparkle.remove(), 2500);

        }, i * 20);
    }

    // Finish quickly and unlock the next level
    setTimeout(() => {

        win(
            "A thousand days, countless little names... " +
            "and somehow, you still find new ways to make me smile. ♡"
        );

        // Automatically move to the next game
        setTimeout(() => {
            level++;
            render();
        }, 1500);

    }, 3000);

});
}

// ==========================================
// GAME 2: THE CALM IN MY CHAOS
// ==========================================

function calm() {
    const gameArea = document.getElementById("gameArea");

    gameArea.innerHTML = `
        <div class="storm-world" id="stormWorld">
            <div class="storm-sky"></div>
            <div class="storm-flash"></div>

            <div class="storm-vortex">
                <i></i><i></i><i></i><i></i><i></i>
            </div>

            <div class="storm-rain" id="stormRain"></div>
            <div class="storm-hills"></div>
            <div class="storm-sun"></div>

            <div class="storm-heart">💗</div>

            <div class="storm-flowers">
                🌷 🌼 🌸 🌻 🌷 🌺
            </div>

            <div class="storm-butterflies">
                🦋 ✨ 🦋
            </div>

            <p class="storm-caption" id="stormCaption">
                Sometimes the world gets a little too loud...
            </p>

            <button class="storm-trigger" id="playMagic">
                ▶ PLAY YOUR MAGIC ♡
            </button>
        </div>
    `;

    const scene = document.getElementById("stormWorld");
    const rain = document.getElementById("stormRain");
    const button = document.getElementById("playMagic");
    const caption = document.getElementById("stormCaption");

    // Create 85 animated raindrops
    for (let i = 0; i < 85; i++) {
        const drop = document.createElement("span");

        drop.style.left = Math.random() * 100 + "%";
        drop.style.animationDelay = -Math.random() * 1.3 + "s";
        drop.style.animationDuration =
            (0.4 + Math.random() * 0.45) + "s";

        rain.appendChild(drop);
    }

    let started = false;

    button.addEventListener("click", function () {
        if (started) return;

        started = true;
        button.hidden = true;

        scene.classList.add("healing");
        caption.textContent = "And then your voice finds me...";

        // Temporary gentle chime
        try {
            const audio = new (
                window.AudioContext || window.webkitAudioContext
            )();

            [523, 659, 784].forEach((frequency, index) => {
                const oscillator = audio.createOscillator();
                const volume = audio.createGain();

                const start = audio.currentTime + index * 0.22;

                oscillator.type = "sine";
                oscillator.frequency.value = frequency;

                volume.gain.setValueAtTime(0.001, start);
                volume.gain.linearRampToValueAtTime(0.07, start + 0.04);
                volume.gain.exponentialRampToValueAtTime(
                    0.001,
                    start + 0.6
                );

                oscillator.connect(volume);
                volume.connect(audio.destination);

                oscillator.start(start);
                oscillator.stop(start + 0.62);
            });
        } catch (error) {
            console.log("Audio unavailable:", error);
        }

        // Sunshine and flowers arrive
        setTimeout(() => {
            scene.classList.add("blooming");

            caption.textContent =
                "Your voice makes even my loudest days feel peaceful. ♡";
        }, 1800);

        // Award the second stamp
        setTimeout(() => {
            win("Your voice makes everything bloom. ♡");
        }, 3500);

        // Automatically continue
        setTimeout(() => {
            if (level === 1) {
                level = 2;
                render();
            }
        }, 5300);
    });
}

// ==========================================
// GAME 3: THE HUG THAT MELTS MY WORLD
// ==========================================

function hug() {
    const gameArea = document.getElementById("gameArea");

    gameArea.innerHTML = `
        <div class="hug-room" id="hugRoom">

            <div class="hug-wall-art">♡ HOME ♡</div>
            <div class="hug-lamp">💡</div>

            <div class="hug-sofa"></div>

            <div class="hug-character panda-character" id="hugPanda">
                🐼
                <span>Panda ♡</span>
            </div>

            <div class="hug-character beduk-character" id="hugBeduk">
                🐸
                <span>Beduk ♡</span>
            </div>

            <div class="hug-hearts" id="hugHearts"></div>

            <div class="hug-message" id="hugMessage">
                🐼 Panda: Honeyyyy, I need a hug!
            </div>

            <p class="hug-instruction">
                Drag Beduk towards Panda ♡
            </p>

        </div>
    `;

    const room = document.getElementById("hugRoom");
    const beduk = document.getElementById("hugBeduk");
    const panda = document.getElementById("hugPanda");
    const hearts = document.getElementById("hugHearts");
    const message = document.getElementById("hugMessage");

    let dragging = false;
    let completed = false;

    function finishHug() {
        if (completed) return;

        completed = true;
        dragging = false;

        room.classList.add("hug-complete");

        message.textContent =
            "🐼 Panda: I'm meltinggggg! 🫠";

        for (let i = 0; i < 35; i++) {
            const heart = document.createElement("span");

            heart.textContent =
                ["💗", "💕", "💖", "✨"][i % 4];

            heart.style.left = Math.random() * 100 + "%";
            heart.style.animationDelay =
                Math.random() * 0.8 + "s";

            hearts.appendChild(heart);
        }

        setTimeout(() => {
            message.textContent =
                "🐸 Beduk: Again?! I literally just hugged you! 😂";
        }, 1300);

        setTimeout(() => {
            win(
                "Every time you hold me, Honey, I melt a little more. " +
                "And honestly, I never want you to let go. ♡"
            );
        }, 3000);

        setTimeout(() => {
            if (level === 2) {
                level = 3;
                render();
            }
        }, 5000);
    }

    beduk.addEventListener("pointerdown", function(event) {
        if (completed) return;

        dragging = true;
        beduk.setPointerCapture(event.pointerId);
    });

    beduk.addEventListener("pointermove", function(event) {
        if (!dragging || completed) return;

        const roomRect = room.getBoundingClientRect();

        const x = event.clientX - roomRect.left;

        const percentage = Math.max(
            10,
            Math.min(90, (x / roomRect.width) * 100)
        );

        beduk.style.left = percentage + "%";

        const pandaRect = panda.getBoundingClientRect();
        const bedukRect = beduk.getBoundingClientRect();

        const distance = Math.abs(
            (pandaRect.left + pandaRect.width / 2) -
            (bedukRect.left + bedukRect.width / 2)
        );

        if (distance < 85) {
            finishHug();
        }
    });

    beduk.addEventListener("pointerup", function() {
        dragging = false;
    });

    beduk.addEventListener("pointercancel", function() {
        dragging = false;
    });
}

// ==========================================
// GAME 4: THE LIFETIME GIFT
// ==========================================

function puzzle() {

    const gameArea = document.getElementById("gameArea");

    let currentLock = 0;
    let completed = false;

    const challenges = [
        {
            title: "🔐 Lock 1: The Promise",
            question: "What lasts longer than forever?",
            options: [
                "A really long weekend",
                "US ♡",
                "Beduk's snack cravings"
            ],
            answer: 1
        },
        {
            title: "🔐 Lock 2: The Fine Print",
            question: "What's the return policy?",
            options: [
                "30-day returns",
                "Store credit only",
                "ABSOLUTELY NO REFUNDS"
            ],
            answer: 2
        },
        {
            title: "🔐 Lock 3: The Final Agreement",
            question: "Ready to accept your lifetime gift?",
            options: [
                "YES, FOREVER! ♡",
                "NO THANKS"
            ],
            answer: 0
        }
    ];

    gameArea.innerHTML = `
        <div class="lifetime-gift" id="lifetimeGift">

            <div class="gift-box" id="giftBox">
                🎁
            </div>

            <div class="gift-locks" id="giftLocks">
                🔒 🔒 🔒
            </div>

            <h3 id="lockTitle"></h3>

            <p id="lockQuestion"></p>

            <div class="gift-options" id="giftOptions"></div>

            <p class="gift-reaction" id="giftReaction"></p>

            <div class="gift-reveal" id="giftReveal" hidden>

                <img
                    src="assets/images/our-puzzle.jpg"
                    alt="Our favourite memory"
                >

                <h2>IT'S MEEEE, HONEYYYY! 💗😂</h2>

                <p>
                    Your lifetime gift has officially arrived!
                </p>

                <p>
                    Non-refundable. Non-exchangeable.
                    Comes with unlimited hugs,
                    dramatic affection,
                    and occasional nonsense.
                </p>

            </div>

        </div>
    `;

    const giftBox = document.getElementById("giftBox");
    const giftLocks = document.getElementById("giftLocks");
    const lockTitle = document.getElementById("lockTitle");
    const lockQuestion = document.getElementById("lockQuestion");
    const giftOptions = document.getElementById("giftOptions");
    const reaction = document.getElementById("giftReaction");
    const reveal = document.getElementById("giftReveal");

    function showChallenge() {

        const challenge = challenges[currentLock];

        lockTitle.textContent = challenge.title;
        lockQuestion.textContent = challenge.question;

        giftOptions.innerHTML = "";
        reaction.textContent = "";

        challenge.options.forEach((option, index) => {

            const button = document.createElement("button");

            button.textContent = option;

            if (
                currentLock === 2 &&
                index === 1
            ) {
                button.disabled = true;
            }

            button.addEventListener("click", function() {

                if (index === challenge.answer) {

                    currentLock++;

                    giftLocks.textContent =
                        "🔓 ".repeat(currentLock) +
                        "🔒 ".repeat(3 - currentLock);

                    reaction.textContent =
                        "🐼 Panda: Access granted! 💗";

                    if (currentLock < 3) {

                        setTimeout(showChallenge, 800);

                    } else {

                        openGift();

                    }

                } else {

                    reaction.textContent =
                        "🐸 Beduk: WRONGGG! Read the fine print, Honey! 😂";

                }

            });

            giftOptions.appendChild(button);

        });

    }

    function openGift() {

        if (completed) return;

        completed = true;

        lockTitle.hidden = true;
        lockQuestion.hidden = true;
        giftOptions.hidden = true;

        giftBox.classList.add("gift-opening");

        reaction.textContent =
            "🐸 Beduk: Honey, you're officially stuck with her! 😂";

        setTimeout(() => {

            giftBox.hidden = true;
            giftLocks.hidden = true;

            reveal.hidden = false;

            burst(180);

        }, 1200);

        setTimeout(() => {

            win(
                "Jokes aside, Honey... loving you is " +
                "the greatest gift life has ever given me. ♡"
            );

        }, 3000);

        setTimeout(() => {

            if (level === 3) {
                level = 4;
                render();
            }

        }, 5500);

    }

    showChallenge();
}

// ==========================================
// GAME 5: THE LOVE-O-MATIC 3000
// ==========================================

function shop() {

    const gameArea = document.getElementById("gameArea");

    let loveLevel = 0;
    let emergencyClicks = 0;
    let completed = false;

    gameArea.innerHTML = `
        <div class="love-machine" id="loveMachine">

            <div class="machine-title">
                💗 LOVE-O-MATIC 3000 💗
            </div>

            <div class="machine-screen" id="machineScreen">

                <div class="machine-heart">💖</div>

                <div class="love-percentage" id="lovePercentage">
                    0%
                </div>

                <div class="machine-status" id="machineStatus">
                    READY TO SCAN
                </div>

                <div class="love-meter">
                    <div class="love-meter-fill" id="loveMeterFill"></div>
                </div>

            </div>

            <div class="machine-controls" id="machineControls">

                <button id="startLoveScan">
                    💗 START LOVE SCAN
                </button>

            </div>

            <div class="machine-receipt" id="machineReceipt" hidden>

                <h3>♡ LOVE-O-MATIC 3000 ♡</h3>

                <p>SUBJECT: HONEY</p>
                <p>SCAN RESULT: ∞</p>
                <p>LOVE LEVEL: UNMEASURABLE</p>
                <p>STATUS: PERMANENTLY LOVED</p>
                <p>REFUNDS: NOT APPLICABLE</p>

                <strong>♡ END OF REPORT ♡</strong>

            </div>

        </div>
    `;

    const machine = document.getElementById("loveMachine");
    const percentage = document.getElementById("lovePercentage");
    const status = document.getElementById("machineStatus");
    const meter = document.getElementById("loveMeterFill");
    const controls = document.getElementById("machineControls");
    const receipt = document.getElementById("machineReceipt");

    function updateMeter(value) {
        loveLevel = value;
        percentage.textContent = value + "%";
        meter.style.width = Math.min(value, 100) + "%";
    }

    document.getElementById("startLoveScan")
        .addEventListener("click", function() {

            controls.innerHTML = "";

            status.textContent = "SCANNING HONEY...";

            let progress = 0;

            const scanner = setInterval(() => {

                progress += 25;
                updateMeter(progress);

                if (progress >= 1000) {

                    clearInterval(scanner);

                    machine.classList.add("machine-overload");

                    status.textContent =
                        "⚠️ ERROR: LOVE EXCEEDS MAXIMUM CAPACITY!";

                    showEmergencyButtons();
                }

            }, 100);

        });

    function showEmergencyButtons() {

        controls.innerHTML = "";

        const buttons = [
            "💗 REDUCE LOVE",
            "🧊 COOL DOWN",
            "🛑 EMERGENCY STOP"
        ];

        buttons.forEach(label => {

            const button = document.createElement("button");

            button.textContent = label;

            button.addEventListener("click", function() {

                emergencyClicks++;

                updateMeter(loveLevel + 1000);

                status.textContent =
                    "🚨 CRITICAL LOVE OVERLOAD!";

                if (emergencyClicks === 1) {
                    say("🐸 Beduk: WHY IS IT GOING HIGHER?! 😂");
                }

                if (emergencyClicks === 2) {
                    say("🐼 Panda: I THINK WE BROKE IT!");
                }

                if (emergencyClicks >= 3) {
                    explodeMachine();
                }

            });

            controls.appendChild(button);

        });

    }

    function explodeMachine() {

        if (completed) return;
        completed = true;

        controls.innerHTML = "";

        machine.classList.add("machine-exploding");

        status.textContent = "💥 LOVE SYSTEM EXPLODED!";

        burst(250);

        setTimeout(() => {

            receipt.hidden = false;

            status.textContent =
                "♡ INFINITE LOVE DETECTED ♡";

            percentage.textContent = "∞";

            say("🐸 Beduk: We need a bigger machine. 😂");

        }, 1200);

        setTimeout(() => {

            win(
                "The machine couldn't measure my love for you, Honey. " +
                "Apparently, infinity isn't enough. ♡"
            );

        }, 2800);

        setTimeout(() => {

            if (level === 4) {
                level = 5;
                show("finale");
                burst(180);
            }

        }, 5500);

    }
}

// ==========================================
// GRAND BIRTHDAY CAKE FINALE
// ==========================================

let wishMade = false;
let cakeSliced = false;

const birthdayCake = document.getElementById("birthdayCake");
const makeWishButton = document.getElementById("makeWish");
const cutCakeButton = document.getElementById("cut");
const cakeInstruction = document.getElementById("cakeInstruction");

makeWishButton.addEventListener("click", function() {

    if (wishMade) return;

    wishMade = true;

    birthdayCake.classList.add("wish-made");

    cakeInstruction.textContent =
        "🐸 Beduk: Wish granted! Now where's my cake?! 😂";

    makeWishButton.hidden = true;

    setTimeout(() => {
        cutCakeButton.hidden = false;

        cakeInstruction.textContent =
            "💗 One last thing, Honey... cut your birthday cake!";
    }, 1800);

});

cutCakeButton.addEventListener("click", function() {

    if (cakeSliced) return;

    cakeSliced = true;

    birthdayCake.classList.add("cut");

    cutCakeButton.hidden = true;

    cakeInstruction.textContent =
        "🐼 Panda: HAPPY BIRTHDAY, HONEYYYY! 🎂";

    // Full-screen confetti
    burst(350);

    setTimeout(() => {

        document.getElementById("ending").hidden = false;

        burst(250);

    }, 1500);

});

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

