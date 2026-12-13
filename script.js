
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
}

// Highlight the selected grade.

function updateGradeButtons() {

    gradeButtons.forEach(button => {

        const active =
            Number(button.dataset.grade) ===
            selectedGrade;

        button.classList.toggle(
            "selected-grade", active
        );

        button.setAttribute(
            "aria-pressed", String(active)
        );
    });
}

// Display subjects for the selected grade.

function displaySubjects() {

    subjectSection.replaceChildren();

    const heading = document.createElement("h2");

    heading.textContent = selectedGrade
        ? "Grade " + selectedGrade + " Subjects"
        : "Choose a Subject";

    subjectSection.appendChild(heading);

    if (!selectedGrade) {

        const message = document.createElement("p");

        message.textContent =
            "Choose your grade to begin!";

        subjectSection.appendChild(message);
        return;
    }

    subjectsByGrade[selectedGrade].forEach(subject => {

        const button = document.createElement("button");

        button.textContent = subject;

        const active = subject === selectedSubject;

        button.classList.toggle(
            "selected-subject", active
        );

        button.setAttribute(
            "aria-pressed", String(active)
        );

        button.addEventListener("click", () => {
            selectSubject(subject);
        });

        subjectSection.appendChild(button);
    });
}

// Select a subject.

function selectSubject(subject) {

    selectedSubject = subject;

    localStorage.setItem(
        "studybloomSubject", subject
    );

    displaySubjects();
    updateStatus();
}

// Update the study dashboard.

function updateStatus() {

    if (!selectedGrade) {
        statusMessage.textContent =
            "🌸 Choose your grade to get started!";
    } else if (!selectedSubject) {
        statusMessage.textContent =
            "🌸 Grade " + selectedGrade +
            " — Choose a subject!";
    } else {
        statusMessage.textContent =
            "🌸 Grade " + selectedGrade +
            " • " + selectedSubject;
    }
}

// Connect the grade buttons.

gradeButtons.forEach(button => {

    button.addEventListener("click", () => {

        selectGrade(
            Number(button.dataset.grade)
        );
    });
});

// Restore preferences when the website opens.

if (!subjectsByGrade[selectedGrade]) {
    selectedGrade = null;
}

if (
    !selectedGrade ||
    !subjectsByGrade[selectedGrade].includes(
        selectedSubject
    )
) {
    selectedSubject = "";
}

updateGradeButtons();
displaySubjects();
updateStatus();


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
