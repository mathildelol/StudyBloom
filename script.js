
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

