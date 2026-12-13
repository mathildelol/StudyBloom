
// STUDYBLOOM FLASHCARD DATABASE
// Starter content for grades 3–12.

const flashcardDatabase = {

    3: {
        "Math": [
            ["What is 6 × 4?", "24"],
            ["What is 36 ÷ 6?", "6"],
            ["How many sides does a triangle have?", "3"],
            ["What is half of 18?", "9"]
        ]
    },

    4: {
        "Math": [
            ["What is 12 × 8?", "96"],
            ["What is 1/2 + 1/4?", "3/4"],
            ["What is the value of 7 in 7,432?", "7,000"],
            ["What is a right angle?", "An angle of 90 degrees."]
        ]
    },

    5: {
        "Math": [
            ["What is 0.5 as a fraction?", "1/2"],
            ["What is 3/4 × 2?", "1 1/2"],
            ["What is 2.5 + 3.7?", "6.2"],
            ["What is the volume of a 3 × 4 × 5 prism?",
             "60 cubic units."]
        ]
    },

    6: {
        "Math": [
            ["What is the absolute value of -8?", "8"],
            ["Simplify 12:18.", "2:3"],
            ["What is 25% of 80?", "20"],
            ["Solve x + 7 = 15.", "x = 8"]
        ]
    },

    7: {
        "Math": [
            ["What is a dilation?",
             "A transformation that changes size proportionally."],
            ["What does a scale factor of 2 do?",
             "Doubles the dimensions."],
            ["What does a scale factor of 0.5 do?",
             "Reduces the dimensions by half."],
            ["What are similar figures?",
             "Figures with the same shape and proportional sides."],
            ["What is the origin?", "(0, 0)"]
        ],

        "Spanish": [
            ["What does la escuela mean?", "The school."],
            ["What does aprender mean?", "To learn."],
            ["What does nosotros mean?", "We."],
            ["What does el cuaderno mean?", "The notebook."]
        ],

        "Medieval History": [
            ["What was feudalism?",
             "A system of landholding and obligations."],
            ["What was a manor?",
             "A landed estate and its associated community."],
            ["What was a guild?",
             "An association of merchants or craftspeople."],
            ["What was a monastery?",
             "A religious community where monks lived."]
        ]
    },

    8: {
        "Math": [
            ["Solve 3x + 4 = 19.", "x = 5"],
            ["What is the slope formula?", "(y2 - y1) / (x2 - x1)"],
            ["What is the square root of 144?", "12"],
            ["What is 2 raised to the fifth power?", "32"]
        ]
    },

    9: {
        "Algebra 1": [
            ["Solve 2x - 6 = 14.", "x = 10"],
            ["Factor x² + 5x + 6.", "(x + 2)(x + 3)"],
            ["What is the slope-intercept form?", "y = mx + b"],
            ["What is the slope of y = 4x + 7?", "4"]
        ]
    },

    10: {
        "Geometry": [
            ["What is the Pythagorean theorem?", "a² + b² = c²"],
            ["What is the area of a circle?", "πr²"],
            ["What is the sum of a triangle's interior angles?",
             "180 degrees."],
            ["What are congruent figures?",
             "Figures with the same shape and size."]
        ]
    },

    11: {
        "Precalculus": [
            ["What is sin(30°)?", "1/2"],
            ["What is cos(60°)?", "1/2"],
            ["What is log base 10 of 100?", "2"],
            ["What is the period of sin(x)?", "2π"]
        ]
    },

    12: {
        "Calculus": [
            ["What is the derivative of x²?", "2x"],
            ["What is the derivative of sin(x)?", "cos(x)"],
            ["What is the derivative of a constant?", "0"],
            ["What is the indefinite integral of 2x?",
             "x² + C"]
        ]
    }
};

// ======================================
// STUDYBLOOM FLASHCARD GAME ENGINE
// ======================================

const fcPanel =
    document.getElementById("flashcard-panel");

const fcCard =
    document.getElementById("flashcard");

let activeCards = [];
let cardIndex = 0;
let cardFlipped = false;
let cardRatings = {};

function openFlashcards() {

    if (!selectedGrade || !selectedSubject) {
        alert("🌸 Please choose your grade and subject first!");
        return;
    }

    const deck =
        flashcardDatabase[selectedGrade]?.[selectedSubject];

    if (!deck || deck.length === 0) {
        alert("🌸 Flashcards for this subject are coming soon!");
        return;
    }

    activeCards = deck.map((card, index) => ({
        id: index,
        question: card[0],
        answer: card[1]
    }));

    cardIndex = 0;
    cardFlipped = false;
    cardRatings = {};

    document.getElementById(
        "flashcard-topic"
    ).textContent =
        "Grade " + selectedGrade +
        " • " + selectedSubject;

    fcPanel.hidden = false;

    renderFlashcard();

    fcPanel.scrollIntoView({
        behavior: "auto",
        block: "start"
    });

    fcCard.focus({ preventScroll: true });
}

// Display the current card.

function renderFlashcard() {

    if (!activeCards.length) return;

    const card = activeCards[cardIndex];

    document.getElementById(
        "card-content"
    ).textContent =
        cardFlipped ? card.answer : card.question;

    document.getElementById(
        "card-side"
    ).textContent =
        cardFlipped ? "♡ ANSWER ♡" : "✧ QUESTION ✧";

    fcCard.classList.toggle(
        "flipped", cardFlipped
    );

    document.getElementById(
        "flashcard-counter"
    ).textContent =
        "Card " + (cardIndex + 1) +
        " of " + activeCards.length;

    document.getElementById(
        "known-card"
    ).disabled = !cardFlipped;

    document.getElementById(
        "review-card"
    ).disabled = !cardFlipped;

    updateFlashcardStats();
}

// Flip the card.

fcCard.addEventListener("click", () => {

    cardFlipped = !cardFlipped;
    renderFlashcard();
});

// Move between cards.

function moveFlashcard(direction) {

    if (!activeCards.length) return;

    cardIndex =
        (cardIndex + direction + activeCards.length)
        % activeCards.length;

    cardFlipped = false;

    renderFlashcard();
}

document.getElementById(
    "previous-card"
).addEventListener("click", () => {
    moveFlashcard(-1);
});

document.getElementById(
    "next-card"
).addEventListener("click", () => {
    moveFlashcard(1);
});

// Shuffle the deck.

document.getElementById(
    "shuffle-cards"
).addEventListener("click", () => {

    for (let i = activeCards.length - 1; i > 0; i--) {

        const j = Math.floor(
            Math.random() * (i + 1)
        );

        [activeCards[i], activeCards[j]] =
            [activeCards[j], activeCards[i]];
    }

    cardIndex = 0;
    cardFlipped = false;

    renderFlashcard();
});

// Record the student's answer.

function rateFlashcard(rating) {

    if (!activeCards.length || !cardFlipped) return;

    const card = activeCards[cardIndex];

    cardRatings[card.id] = rating;

    moveFlashcard(1);
}

document.getElementById(
    "known-card"
).addEventListener("click", () => {
    rateFlashcard("known");
});

document.getElementById(
    "review-card"
).addEventListener("click", () => {
    rateFlashcard("review");
});

// Update progress.

function updateFlashcardStats() {

    const ratings = Object.values(cardRatings);

    const known = ratings.filter(
        rating => rating === "known"
    ).length;

    const review = ratings.filter(
        rating => rating === "review"
    ).length;

    document.getElementById(
        "known-count"
    ).textContent = known;

    document.getElementById(
        "review-count"
    ).textContent = review;

    const progress = document.getElementById(
        "flashcard-progress"
    );

    progress.max = activeCards.length;
    progress.value = known + review;

    document.getElementById(
        "flashcard-message"
    ).textContent =
        known === activeCards.length
        ? "🌸 Wonderful! You've learned every card!"
        : known + review === activeCards.length
        ? "♡ All cards reviewed! Keep practicing!"
        : "Every little step helps you bloom!";
}

// Open and close the game.

document.getElementById(
    "open-flashcards"
).addEventListener("click", openFlashcards);

function closeFlashcards() {
    fcPanel.hidden = true;
}

document.getElementById(
    "close-flashcards"
).addEventListener("click", () => {

    closeFlashcards();

    document.getElementById(
        "open-flashcards"
    ).focus();
});

// Close the old deck when changing subjects.

document.querySelector(".grades")
    .addEventListener("click", event => {
        if (event.target.closest("[data-grade]")) {
            closeFlashcards();
        }
    });

document.querySelector(".subjects")
    .addEventListener("click", event => {
        if (event.target.closest("button")) {
            closeFlashcards();
        }
    });
