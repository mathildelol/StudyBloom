
// ======================================
// STUDYBLOOM — INTERACTIVE SYSTEM
// Learn, play & bloom!
// ======================================

const subjectsByGrade = {
    3: [
        "Math", "Reading", "Grammar",
        "Science", "Social Studies"
    ],
    4: [
        "Math", "Reading", "Grammar",
        "Science", "Social Studies"
    ],
    5: [
        "Math", "English", "Grammar",
        "Science", "History", "Geography"
    ],
    6: [
        "Math", "English", "Grammar",
        "Earth Science", "Ancient History",
        "World Languages"
    ],
    7: [
        "Math", "Pre-Algebra", "English",
        "Grammar", "Life Science",
        "Medieval History", "Spanish", "French"
    ],
    8: [
        "Math", "Algebra", "English",
        "Physical Science", "US History",
        "Spanish", "French"
    ],
    9: [
        "Algebra 1", "Geometry", "English",
        "Biology", "World History",
        "Spanish", "French"
    ],
    10: [
        "Geometry", "Algebra 2", "English",
        "Chemistry", "World History",
        "Spanish", "French"
    ],
    11: [
        "Algebra 2", "Precalculus", "English",
        "Physics", "US History",
        "Spanish", "French"
    ],
    12: [
        "Precalculus", "Calculus", "Statistics",
        "English", "Physics", "Economics",
        "Government", "Spanish", "French"
    ]
};

// Load the student's saved preferences.

let selectedGrade = Number(
    localStorage.getItem("studybloomGrade")
) || null;

let selectedSubject =
    localStorage.getItem("studybloomSubject") || "";

// Find the homepage sections.

const gradeButtons =
    document.querySelectorAll("[data-grade]");

const subjectSection =
    document.querySelector(".subjects");

const gamesSection =
    document.querySelector(".games");

// Create a status message.

const statusMessage = document.createElement("p");

statusMessage.className = "study-status";
statusMessage.setAttribute("aria-live", "polite");

gamesSection.prepend(statusMessage);

// Select a grade.

function selectGrade(grade) {

    if (!subjectsByGrade[grade]) return;

    selectedGrade = grade;
    selectedSubject = "";

    localStorage.setItem(
        "studybloomGrade", grade
    );

    localStorage.removeItem(
        "studybloomSubject"
    );

    updateGradeButtons();
    displaySubjects();
    updateStatus();


// ======================================
// STUDYBLOOM IMPROVED FLASHCARD ENGINE
// ======================================

const fc = id => document.getElementById(id);

let fullDeck = [];
let roundDeck = [];
let roundRatings = {};
let overallRatings = {};
let currentCard = 0;
let isFlipped = false;

function openFlashcards() {

    if (!selectedGrade || !selectedSubject) {
        alert("🌸 Choose your grade and subject first!");
        return;
    }

    const deck =
        flashcardDatabase[selectedGrade]?.[selectedSubject];

    if (!deck || !deck.length) {
        alert("🌸 Flashcards for this subject are coming soon!");
        return;
    }

    fullDeck = deck.map((card, index) => ({
        id: index,
        question: card[0],
        answer: card[1]
    }));

    overallRatings = {};

    fc("flashcard-topic").textContent =
        "Grade " + selectedGrade +
        " • " + selectedSubject;

    fc("flashcard-panel").hidden = false;

    startRound(fullDeck);

    fc("flashcard-panel").scrollIntoView({
        block: "start"
    });
}

function startRound(deck) {

    roundDeck = [...deck];
    roundRatings = {};
    currentCard = 0;
    isFlipped = false;

    fc("flashcard-play").hidden = false;
    fc("flashcard-results").hidden = true;

    renderCard();
}

function renderCard() {

    const card = roundDeck[currentCard];

    if (!card) return;

    fc("card-content").textContent =
        isFlipped ? card.answer : card.question;

    fc("card-side").textContent =
        isFlipped ? "♡ ANSWER ♡" : "✧ QUESTION ✧";

    fc("flashcard").classList.toggle(
        "flipped", isFlipped
    );

    fc("flashcard-counter").textContent =
        "Card " + (currentCard + 1) +
        " of " + roundDeck.length;

    fc("known-card").disabled = !isFlipped;
    fc("review-card").disabled = !isFlipped;

    fc("previous-card").disabled = currentCard === 0;

    fc("next-card").disabled =
        currentCard === roundDeck.length - 1;

    updateCardStats();
}

fc("flashcard").addEventListener("click", () => {
    isFlipped = !isFlipped;
    renderCard();
});

function moveCard(direction) {

    const next = currentCard + direction;

    if (next < 0 || next >= roundDeck.length) return;

    currentCard = next;
    isFlipped = false;
    renderCard();
}

fc("previous-card").addEventListener("click", () => {
    moveCard(-1);
});

fc("next-card").addEventListener("click", () => {
    moveCard(1);
});

function rateCard(rating) {

    if (!isFlipped) return;

    const card = roundDeck[currentCard];

    roundRatings[card.id] = rating;
    overallRatings[card.id] = rating;

    updateCardStats();

    const remaining = roundDeck.filter(card =>
        !Object.hasOwn(roundRatings, card.id)
    );

    if (remaining.length === 0) {
        finishRound();
        return;
    }

    const nextCard = remaining[0];

    currentCard = roundDeck.findIndex(
        card => card.id === nextCard.id
    );

    isFlipped = false;
    renderCard();
}

fc("known-card").addEventListener("click", () => {
    rateCard("known");
});

fc("review-card").addEventListener("click", () => {
    rateCard("review");
});

function updateCardStats() {

    const ratings = Object.values(overallRatings);

    fc("known-count").textContent =
        ratings.filter(r => r === "known").length;

    fc("review-count").textContent =
        ratings.filter(r => r === "review").length;

    fc("flashcard-progress").max = roundDeck.length;

    fc("flashcard-progress").value =
        Object.keys(roundRatings).length;
}

function finishRound() {

    fc("flashcard-play").hidden = true;
    fc("flashcard-results").hidden = false;

    const missed = fullDeck.filter(card =>
        overallRatings[card.id] === "review"
    );

    fc("flashcard-counter").textContent =
        "Round complete!";

    fc("flashcard-message").textContent =
        missed.length === 0
        ? "🌸 Amazing! You learned every card!"
        : "Wonderful work! You have " +
          missed.length + " cards left to practice.";

    fc("retry-missed").hidden = missed.length === 0;
}

fc("retry-missed").addEventListener("click", () => {

    const missed = fullDeck.filter(card =>
        overallRatings[card.id] === "review"
    );

    if (missed.length) {
        startRound(missed);
    }
});

fc("restart-cards").addEventListener("click", () => {
    overallRatings = {};
    startRound(fullDeck);
});

fc("shuffle-cards").addEventListener("click", () => {

    for (let i = roundDeck.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [roundDeck[i], roundDeck[j]] =
            [roundDeck[j], roundDeck[i]];
    }

    currentCard = roundDeck.findIndex(card =>
        !Object.hasOwn(roundRatings, card.id)
    );

    if (currentCard < 0) {
        finishRound();
        return;
    }

    isFlipped = false;
    renderCard();
});

fc("open-flashcards").addEventListener(
    "click", openFlashcards
);

function closeFlashcards() {
    fc("flashcard-panel").hidden = true;
}

fc("close-flashcards").addEventListener("click", () => {
    closeFlashcards();
    fc("open-flashcards").focus();
});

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
