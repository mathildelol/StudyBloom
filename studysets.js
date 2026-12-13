
// ======================================
// STUDYBLOOM PERSONAL STUDY SETS
// ======================================

const ss = id => document.getElementById(id);

const studySetStorageKey = "studybloomPersonalSets";

let savedStudySets = [];

try {
    const stored = JSON.parse(
        localStorage.getItem(studySetStorageKey)
        || "[]"
    );

    if (Array.isArray(stored)) {
        savedStudySets = stored;
    }
} catch (error) {
    savedStudySets = [];
}

let customCards = [];
let editingSetId = null;
let editingCardIndex = -1;
let studySetDirty = false;

// DISPLAY A MESSAGE

function studySetMessage(message) {
    ss("study-set-message").textContent = message;
}

// SAVE TO THE BROWSER

function storeStudySets(sets) {
    try {
        localStorage.setItem(
            studySetStorageKey,
            JSON.stringify(sets)
        );

        savedStudySets = sets;
        return true;

    } catch (error) {
        studySetMessage(
            "Unable to save. Browser storage may be full or unavailable."
        );

        return false;
    }
}

// OPEN STUDY SETS

function openStudySets() {

    closeFlashcards();
    closeQuiz();
    closeMemory();

    ss("study-sets-panel").hidden = false;

    renderCustomCards();
    renderSavedStudySets();

    ss("study-sets-panel").scrollIntoView({
        block: "start"
    });
}

// ADD OR UPDATE A FLASHCARD

function addCustomCard() {

    const question =
        ss("set-question").value.trim();

    const answer =
        ss("set-answer").value.trim();

    if (!question || !answer) {

        studySetMessage(
            "🌸 Please enter a question and an answer."
        );

        return;
    }

    const card = {
        question,
        answer
    };

    if (editingCardIndex >= 0) {

        customCards[editingCardIndex] = card;

        studySetMessage("♡ Flashcard updated!");

    } else {

        customCards.push(card);

        studySetMessage("🌱 New flashcard added!");
    }

    studySetDirty = true;

    clearCardEditor();
    renderCustomCards();
}

function clearCardEditor() {

    editingCardIndex = -1;

    ss("set-question").value = "";
    ss("set-answer").value = "";

    ss("add-custom-card").textContent =
        "＋ Add flashcard";
}

// CREATE ACTION BUTTONS

function createSetButton(text, action, className) {

    const button = document.createElement("button");

    button.textContent = text;

    if (className) {
        button.className = className;
    }

    button.addEventListener("click", action);

    return button;
}

// DISPLAY CUSTOM FLASHCARDS

function renderCustomCards() {

    const container = ss("custom-card-list");

    container.replaceChildren();

    ss("custom-card-count").textContent =
        customCards.length + " card(s)";

    customCards.forEach((card, index) => {

        const item = document.createElement("div");

        item.className = "custom-card-item";

        const question = document.createElement("h4");

        question.textContent =
            (index + 1) + ". " + card.question;

        const answer = document.createElement("p");

        answer.textContent = card.answer;

        const actions = document.createElement("div");

        actions.className = "study-set-actions";

        actions.appendChild(
            createSetButton(
                "✏️ Edit",
                () => editCustomCard(index)
            )
        );

        actions.appendChild(
            createSetButton(
                "Delete",
                () => deleteCustomCard(index),
                "delete-custom-button"
            )
        );

        item.append(question, answer, actions);

        container.appendChild(item);
    });
}

// EDIT A FLASHCARD

function editCustomCard(index) {

    editingCardIndex = index;

    ss("set-question").value =
        customCards[index].question;

    ss("set-answer").value =
        customCards[index].answer;

    ss("add-custom-card").textContent =
        "✓ Update flashcard";

    ss("set-question").focus();
}

// DELETE A FLASHCARD

function deleteCustomCard(index) {

    if (!confirm("Delete this flashcard?")) {
        return;
    }

    customCards.splice(index, 1);

    studySetDirty = true;

    clearCardEditor();
    renderCustomCards();

    studySetMessage("Flashcard removed.");
}

// SAVE A COMPLETE STUDY SET

function saveCustomStudySet() {

    const name = ss("set-name").value.trim();

    if (!name || customCards.length === 0) {

        studySetMessage(
            "🌸 Add a name and at least one flashcard."
        );

        return;
    }

    if (ss("set-question").value.trim() ||
        ss("set-answer").value.trim()) {

        studySetMessage(
            "Please add or update your current flashcard first."
        );

        return;
    }

    const set = {
        id: editingSetId ||
            Date.now().toString() + "-" +
            Math.random().toString(36).slice(2),

        name: name,

        grade: selectedGrade,

        subject: selectedSubject || "Personal",

        cards: customCards.map(card => ({
            ...card
        }))
    };

    const updatedSets = [...savedStudySets];

    const existingIndex = updatedSets.findIndex(
        item => item.id === set.id
    );

    if (existingIndex >= 0) {

        updatedSets[existingIndex] = set;

    } else {

        updatedSets.push(set);
    }

    if (!storeStudySets(updatedSets)) return;

    editingSetId = set.id;
    studySetDirty = false;

    studySetMessage(
        "🌸 Your study set has been saved!"
    );

    renderSavedStudySets();
}

// CHECK FOR UNSAVED CHANGES

function canDiscardStudySet() {

    const unfinished =
        ss("set-question").value.trim() ||
        ss("set-answer").value.trim();

    return (!studySetDirty && !unfinished) ||
        confirm("Discard your unsaved changes?");
}

// START A NEW STUDY SET

function newCustomStudySet() {

    if (!canDiscardStudySet()) return;

    editingSetId = null;
    customCards = [];
    studySetDirty = false;

    ss("set-name").value = "";

    clearCardEditor();
    renderCustomCards();

    studySetMessage(
        "🌱 Ready to create a new study set!"
    );
}

// DISPLAY SAVED STUDY SETS

function renderSavedStudySets() {

    const container = ss("saved-set-list");

    container.replaceChildren();

    if (savedStudySets.length === 0) {

        const message = document.createElement("p");

        message.textContent =
            "Your study garden is empty. Create your first set!";

        container.appendChild(message);

        return;
    }

    savedStudySets.forEach(set => {

        const item = document.createElement("div");

        item.className = "saved-set-item";

        const title = document.createElement("h4");

        title.textContent = set.name;

        const details = document.createElement("p");

        details.textContent =
            (set.grade ? "Grade " + set.grade + " • " : "") +
            set.subject + " • " +
            set.cards.length + " flashcards";

        const actions = document.createElement("div");

        actions.className = "study-set-actions";

        actions.appendChild(
            createSetButton(
                "📚 Study",
                () => studyCustomSet(set.id),
                "study-custom-button"
            )
        );

        actions.appendChild(
            createSetButton(
                "✏️ Edit",
                () => loadCustomSet(set.id)
            )
        );

        actions.appendChild(
            createSetButton(
                "Delete",
                () => deleteCustomSet(set.id),
                "delete-custom-button"
            )
        );

        item.append(title, details, actions);

        container.appendChild(item);
    });
}

// LOAD A SAVED SET FOR EDITING

function loadCustomSet(id) {

    if (!canDiscardStudySet()) return;

    const set = savedStudySets.find(
        item => item.id === id
    );

    if (!set) return;

    editingSetId = set.id;

    ss("set-name").value = set.name;

    customCards = set.cards.map(card => ({
        ...card
    }));

    studySetDirty = false;

    clearCardEditor();
    renderCustomCards();

    studySetMessage("✏️ Editing " + set.name);

    ss("set-name").focus();
}

// DELETE A SAVED STUDY SET

function deleteCustomSet(id) {

    if (!confirm("Permanently delete this saved study set?")) {
        return;
    }

    const updatedSets = savedStudySets.filter(
        set => set.id !== id
    );

    if (!storeStudySets(updatedSets)) return;

    if (editingSetId === id) {

        editingSetId = null;
        studySetDirty = true;
    }

    renderSavedStudySets();

    studySetMessage("Study set deleted.");
}

// STUDY USING OUR EXISTING FLASHCARD ENGINE

function studyCustomSet(id) {

    const set = savedStudySets.find(
        item => item.id === id
    );

    if (!set || !set.cards.length) return;

    closeStudySets();
    closeQuiz();
    closeMemory();

    fullDeck = set.cards.map((card, index) => ({
        id: index,
        question: card.question,
        answer: card.answer
    }));

    overallRatings = {};

    ss("flashcard-topic").textContent = set.name;

    ss("flashcard-panel").hidden = false;

    startRound(fullDeck);

    ss("flashcard-panel").scrollIntoView({
        block: "start"
    });
}

// CLOSE STUDY SETS

function closeStudySets() {

    ss("study-sets-panel").hidden = true;
}

// CONNECT ALL BUTTONS

ss("open-study-sets").addEventListener(
    "click", openStudySets
);

ss("add-custom-card").addEventListener(
    "click", addCustomCard
);

ss("save-study-set").addEventListener(
    "click", saveCustomStudySet
);

ss("new-study-set").addEventListener(
    "click", newCustomStudySet
);

ss("set-name").addEventListener(
    "input", () => {
        studySetDirty = true;
    }
);

ss("close-study-sets").addEventListener(
    "click", () => {
        closeStudySets();
        ss("open-study-sets").focus();
    }
);

// SWITCH BETWEEN STUDY ACTIVITIES

ss("open-flashcards").addEventListener(
    "click", closeStudySets
);

ss("open-quiz").addEventListener(
    "click", closeStudySets
);

ss("open-memory").addEventListener(
    "click", closeStudySets
);

document.querySelector(".grades")
    .addEventListener("click", event => {

        if (event.target.closest("[data-grade]")) {
            closeStudySets();
        }
    });

document.querySelector(".subjects")
    .addEventListener("click", event => {

        if (event.target.closest("button")) {
            closeStudySets();
        }
    });

window.addEventListener("beforeunload", event => {

    if (studySetDirty ||
        ss("set-question").value.trim() ||
        ss("set-answer").value.trim()) {

        event.preventDefault();
        event.returnValue = "";
    }
});
