// ======================================
// WORD WINGS
// Educational Flying Word Game
// ======================================


// GAME ELEMENTS

const bird = document.getElementById("bird");

const gameArea = document.getElementById("gameArea");

const sentenceDisplay =
    document.getElementById("sentenceDisplay");

const scoreDisplay =
    document.getElementById("score");

const livesDisplay =
    document.getElementById("lives");

const levelDisplay =
    document.getElementById("level");

const feedback =
    document.getElementById("feedback");

const startScreen =
    document.getElementById("startScreen");

const gameOverScreen =
    document.getElementById("gameOverScreen");

const startButton =
    document.getElementById("startButton");

const restartButton =
    document.getElementById("restartButton");

const finalScore =
    document.getElementById("finalScore");


// ======================================
// SENTENCES
// ======================================

const sentences = [

    {
        words: ["The", "sun", "is", "bright"]
    },

    {
        words: ["I", "like", "to", "play"]
    },

    {
        words: ["Birds", "can", "fly", "high"]
    },

    {
        words: ["She", "has", "a", "yellow", "flower"]
    },

    {
        words: ["We", "read", "books", "every", "day"]
    },

    {
        words: ["Where", "do", "you", "live"]
    },

    {
        words: ["The", "cat", "chases", "the", "mouse"]
    },

    {
        words: ["My", "favorite", "color", "is", "blue"]
    },

    {
        words: ["Trees", "give", "us", "fresh", "air"]
    },

    {
        words: ["Kindness", "makes", "everyone", "happy"]
    }

];


// ======================================
// GAME VARIABLES
// ======================================

let birdY = 250;

let velocity = 0;

let gravity = 0.5;

let flapPower = -9;

let score = 0;

let lives = 3;

let level = 1;

let currentSentence = 0;

let currentWord = 0;

let gameRunning = false;

let gameSpeed = 3;

let words = [];

let obstacles = [];

let gameLoop;


// ======================================
// START GAME
// ======================================

startButton.addEventListener(
    "click",
    startGame
);

restartButton.addEventListener(
    "click",
    startGame
);


function startGame() {

    startScreen.style.display = "none";

    gameOverScreen.style.display = "none";

    score = 0;

    lives = 3;

    level = 1;

    currentSentence = 0;

    currentWord = 0;

    gameSpeed = 3;

    birdY = 250;

    velocity = 0;

    gameRunning = true;

    scoreDisplay.textContent = score;

    livesDisplay.textContent = lives;

    levelDisplay.textContent = level;

    clearObjects();

    loadSentence();

    gameLoop = requestAnimationFrame(updateGame);

}


// ======================================
// LOAD SENTENCE
// ======================================

function loadSentence() {

    currentWord = 0;

    const sentence =
        sentences[currentSentence];

    let displayText = "";

    for (
        let i = 0;
        i < sentence.words.length;
        i++
    ) {

        if (i === 0) {

            displayText +=
                sentence.words[i];

        } else {

            displayText += " ___";

        }

    }

    displayText += ".";

    sentenceDisplay.textContent =
        displayText;


    createWords();

}


// ======================================
// CREATE FLOATING WORDS
// ======================================

function createWords() {

    clearWords();

    const sentence =
        sentences[currentSentence];

    let correctWords =
        sentence.words;


    // Create correct words

    correctWords.forEach(
        (word, index) => {

            createWord(
                word,
                index,
                true
            );

        }
    );


    // Add random wrong words

    const wrongWords = [

        "happy",
        "blue",
        "running",
        "school",
        "fast",
        "beautiful",
        "jump",
        "green"

    ];


    for (let i = 0; i < 3; i++) {

        const randomWord =
            wrongWords[
                Math.floor(
                    Math.random() *
                    wrongWords.length
                )
            ];

        createWord(
            randomWord,
            i + correctWords.length,
            false
        );

    }

}


// ======================================
// CREATE WORD
// ======================================

function createWord(
    word,
    index,
    isCorrect
) {

    const wordElement =
        document.createElement("div");

    wordElement.classList.add("word");

    wordElement.textContent =
        word;

    wordElement.dataset.correct =
        isCorrect;

    wordElement.dataset.index =
        index;

    // Random position

    const gameWidth =
        gameArea.clientWidth;

    const gameHeight =
        gameArea.clientHeight;


    wordElement.style.left =
        gameWidth +
        index * 150 +
        "px";


    wordElement.style.top =

        Math.random() *

        (gameHeight - 200)

        + "px";


    // Random color category

    if (
        word === "sun" ||
        word === "birds" ||
        word === "cat" ||
        word === "mouse"
    ) {

        wordElement.classList.add(
            "noun"
        );

    } else if (
        word === "is" ||
        word === "like" ||
        word === "fly" ||
        word === "chases"
    ) {

        wordElement.classList.add(
            "verb"
        );

    } else {

        wordElement.classList.add(
            "other"
        );

    }


    gameArea.appendChild(
        wordElement
    );


    words.push(
        wordElement
    );

}


// ======================================
// UPDATE GAME
// ======================================

function updateGame() {

    if (!gameRunning) {

        return;

    }


    // Bird physics

    velocity += gravity;

    birdY += velocity;

    bird.style.top =
        birdY + "px";


    // Rotate bird

    if (velocity < 0) {

        bird.style.transform =
            "rotate(-15deg)";

    } else {

        bird.style.transform =
            "rotate(15deg)";

    }


    // Move words

    words.forEach(
        word => {

            let currentLeft =
                parseFloat(
                    word.style.left
                );


            currentLeft -=
                gameSpeed;


            word.style.left =
                currentLeft + "px";


            // If word leaves screen

            if (
                currentLeft < -200
            ) {

                word.remove();

            }


            // Check collision

            if (
                checkCollision(
                    bird,
                    word
                )
            ) {

                collectWord(
                    word
                );

            }

        }
    );


    // Create obstacles

    if (
        Math.random() < 0.01
    ) {

        createObstacle();

    }


    // Move obstacles

    obstacles.forEach(
        obstacle => {

            let left =
                parseFloat(
                    obstacle.style.left
                );


            left -= gameSpeed;


            obstacle.style.left =
                left + "px";


            if (
                left < -150
            ) {

                obstacle.remove();

            }


            if (
                checkCollision(
                    bird,
                    obstacle
                )
            ) {

                loseLife();

                obstacle.remove();

            }

        }
    );


    // Check boundaries

    if (
        birdY < 0 ||
        birdY >
        gameArea.clientHeight - 80
    ) {

        loseLife();

    }


    gameLoop =
        requestAnimationFrame(
            updateGame
        );

}


// ======================================
// COLLECT WORD
// ======================================

function collectWord(
    word
) {

    const wordText =
        word.textContent;

    const sentence =
        sentences[currentSentence];


    const correctWord =
        sentence.words[
            currentWord
        ];


    // CORRECT WORD

    if (
        wordText ===
        correctWord
    ) {

        score += 10;

        currentWord++;


        scoreDisplay.textContent =
            score;


        showFeedback(
            "✅ Correct! +10",
            "green"
        );


        word.remove();


        // Check sentence completion

        if (
            currentWord >=
            sentence.words.length
        ) {

            completeSentence();

        } else {

            updateSentenceDisplay();

        }

    }


    // WRONG WORD

    else {

        lives--;

        livesDisplay.textContent =
            lives;


        showFeedback(
            "❌ Wrong word!",
            "red"
        );


        word.remove();


        if (
            lives <= 0
        ) {

            endGame();

        }

    }

}


// ======================================
// UPDATE SENTENCE
// ======================================

function updateSentenceDisplay() {

    const sentence =
        sentences[currentSentence];

    let text = "";


    for (
        let i = 0;
        i < sentence.words.length;
        i++
    ) {

        if (
            i < currentWord
        ) {

            text +=
                sentence.words[i];

        } else {

            text +=
                " ___";

        }

    }


    text += ".";


    sentenceDisplay.textContent =
        text;

}


// ======================================
// COMPLETE SENTENCE
// ======================================

function completeSentence() {

    score += 50;


    showFeedback(
        "🎉 Sentence Complete! +50",
        "green"
    );


    currentSentence++;


    // Increase difficulty

    level++;

    gameSpeed += 0.5;


    levelDisplay.textContent =
        level;


    // Restart sentences

    if (
        currentSentence >=
        sentences.length
    ) {

        currentSentence = 0;

    }


    setTimeout(
        loadSentence,
        1200
    );

}


// ======================================
// CREATE OBSTACLE
// ======================================

function createObstacle() {

    const obstacle =
        document.createElement("div");


    obstacle.classList.add(
        "obstacle"
    );


    const obstacleTypes = [

        "🌳",
        "🪨",
        "🌲",
        "☁️"

    ];


    obstacle.textContent =
        obstacleTypes[
            Math.floor(
                Math.random() *
                obstacleTypes.length
            )
        ];


    obstacle.style.left =
        gameArea.clientWidth +
        "px";


    obstacle.style.top =

        Math.random() *

        (gameArea.clientHeight - 200)

        + "px";


    gameArea.appendChild(
        obstacle
    );


    obstacles.push(
        obstacle
    );

}


// ======================================
// FLAP
// ======================================

function flap() {

    if (
        !gameRunning
    ) {

        return;

    }


    velocity =
        flapPower;

}


// CLICK

document.addEventListener(
    "click",
    function(event) {

        if (
            event.target.tagName !==
            "BUTTON"
        ) {

            flap();

        }

    }
);


// SPACEBAR

document.addEventListener(
    "keydown",
    function(event) {

        if (
            event.code ===
            "Space"
        ) {

            event.preventDefault();

            flap();

        }

    }
);


// ======================================
// COLLISION
// ======================================

function checkCollision(
    object1,
    object2
) {

    const rect1 =
        object1.getBoundingClientRect();

    const rect2 =
        object2.getBoundingClientRect();


    return !(
        rect1.right <
        rect2.left ||

        rect1.left >
        rect2.right ||

        rect1.bottom <
        rect2.top ||

        rect1.top >
        rect2.bottom
    );

}


// ======================================
// LOSE LIFE
// ======================================

function loseLife() {

    if (
        !gameRunning
    ) {

        return;

    }


    lives--;


    livesDisplay.textContent =
        lives;


    birdY -= 30;


    showFeedback(
        "💥 Ouch!",
        "red"
    );


    if (
        lives <= 0
    ) {

        endGame();

    }

}


// ======================================
// FEEDBACK
// ======================================

function showFeedback(
    message,
    color
) {

    feedback.textContent =
        message;

    feedback.style.color =
        color;


    setTimeout(
        () => {

            feedback.textContent =
                "";

        },
        1000
    );

}


// ======================================
// END GAME
// ======================================

function endGame() {

    gameRunning = false;


    cancelAnimationFrame(
        gameLoop
    );


    finalScore.textContent =
        score;


    gameOverScreen.style.display =
        "block";

}


// ======================================
// CLEAR WORDS
// ======================================

function clearWords() {

    words.forEach(
        word => word.remove()
    );


    words = [];

}


// ======================================
// CLEAR ALL OBJECTS
// ======================================

function clearObjects() {

    clearWords();


    obstacles.forEach(
        obstacle =>
            obstacle.remove()
    );


    obstacles = [];

}