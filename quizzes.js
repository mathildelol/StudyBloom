
// ======================================
// STUDYBLOOM QUIZ DATABASE
// ======================================

const quizDatabase = [];

function addQuizQuestion(
    grade, subject, difficulty,
    question, options, correct, explanation
) {
    quizDatabase.push({
        grade,
        subject,
        difficulty,
        question,
        options,
        correct,
        explanation
    });
}

// GRADE 3 — MATH

addQuizQuestion(
    3, "Math", "easy",
    "What is 7 + 8?",
    ["14", "15", "16", "17"],
    1,
    "7 + 8 = 15."
);

addQuizQuestion(
    3, "Math", "medium",
    "What is 6 × 7?",
    ["36", "48", "42", "49"],
    2,
    "Six groups of seven equal 42."
);

// GRADE 4 — MATH

addQuizQuestion(
    4, "Math", "easy",
    "What is 100 ÷ 4?",
    ["20", "40", "50", "25"],
    3,
    "25 × 4 = 100."
);

// GRADE 5 — MATH

addQuizQuestion(
    5, "Math", "medium",
    "What is 0.75 as a simplified fraction?",
    ["1/2", "3/4", "1/4", "2/3"],
    1,
    "75/100 simplifies to 3/4."
);

// GRADE 6 — MATH

addQuizQuestion(
    6, "Math", "medium",
    "What is 30% of 90?",
    ["27", "30", "18", "45"],
    0,
    "Multiply 90 by 0.30 to get 27."
);

// GRADE 7 — MATH — EASY

addQuizQuestion(
    7, "Math", "easy",
    "What is the origin?",
    ["(1, 1)", "(0, 1)", "(0, 0)", "(1, 0)"],
    2,
    "The origin is where both axes intersect."
);

addQuizQuestion(
    7, "Math", "easy",
    "A scale factor of 3 produces an enlargement.",
    ["True", "False"],
    0,
    "A positive scale factor greater than 1 enlarges a figure."
);

addQuizQuestion(
    7, "Math", "easy",
    "What is 25% of 40?",
    ["5", "10", "15", "20"],
    1,
    "40 × 0.25 = 10."
);

// GRADE 7 — MATH — MEDIUM

addQuizQuestion(
    7, "Math", "medium",
    "Dilate (4, 6) about the origin by a factor of 2.",
    ["(6, 8)", "(2, 3)", "(8, 12)", "(4, 12)"],
    2,
    "Multiply both coordinates by 2."
);

addQuizQuestion(
    7, "Math", "medium",
    "A side measuring 8 cm is dilated by 1.5. Find its new length.",
    ["10 cm", "12 cm", "16 cm", "9.5 cm"],
    1,
    "8 × 1.5 = 12 cm."
);

addQuizQuestion(
    7, "Math", "medium",
    "A dilation with scale factor 0.5 doubles the side lengths.",
    ["True", "False"],
    1,
    "A scale factor of 0.5 halves the side lengths."
);

// GRADE 7 — MATH — HARD

addQuizQuestion(
    7, "Math", "hard",
    "A point (12, -8) becomes (3, -2). What is the scale factor about the origin?",
    ["4", "1/2", "1/4", "3"],
    2,
    "Divide corresponding coordinates: 3/12 = 1/4."
);

addQuizQuestion(
    7, "Math", "hard",
    "Similar triangles have corresponding sides of 6 and 15. If another small side is 8, find its corresponding large side.",
    ["17", "20", "24", "18"],
    1,
    "The scale factor is 15/6 = 2.5. Multiply 8 by 2.5."
);

addQuizQuestion(
    7, "Math", "hard",
    "A figure has perimeter 24 cm. Its scale factor is 0.75. Find the new perimeter.",
    ["18 cm", "32 cm", "12 cm", "23.25 cm"],
    0,
    "Perimeter scales by the same factor: 24 × 0.75 = 18."
);

// GRADE 7 — MATH — CHALLENGE

addQuizQuestion(
    7, "Math", "challenge",
    "A rectangle has area 20 cm². It is dilated by a scale factor of 3. Find the new area.",
    ["60 cm²", "120 cm²", "180 cm²", "90 cm²"],
    2,
    "Area scales by the square of the scale factor: 20 × 9 = 180."
);

addQuizQuestion(
    7, "Math", "challenge",
    "A figure is dilated by 2 and then by 0.25 about the same center. What is the combined scale factor?",
    ["2.25", "0.5", "1.75", "8"],
    1,
    "Multiply the scale factors: 2 × 0.25 = 0.5."
);

addQuizQuestion(
    7, "Math", "challenge",
    "A square's area increases from 16 cm² to 100 cm². What is the positive scale factor?",
    ["6.25", "4", "2.5", "5"],
    2,
    "The square root of 100/16 is 2.5."
);

// GRADE 7 — SPANISH

addQuizQuestion(
    7, "Spanish", "easy",
    "What does el cuaderno mean?",
    ["The pencil", "The notebook", "The school", "The desk"],
    1,
    "El cuaderno means the notebook."
);

addQuizQuestion(
    7, "Spanish", "medium",
    "Which is the correct form of hablar for nosotros?",
    ["Hablan", "Hablas", "Hablamos", "Hablo"],
    2,
    "Regular -ar verbs use -amos with nosotros."
);

// GRADE 7 — MEDIEVAL HISTORY

addQuizQuestion(
    7, "Medieval History", "easy",
    "What was a medieval guild?",
    [
        "A royal palace",
        "An association of merchants or craftspeople",
        "A religious building",
        "A farming estate"
    ],
    1,
    "Guilds organized people working in particular trades."
);

// GRADE 8 — MATH

addQuizQuestion(
    8, "Math", "medium",
    "Solve 4x + 3 = 27.",
    ["5", "7", "6", "8"],
    2,
    "Subtract 3, then divide by 4."
);

// GRADE 9 — ALGEBRA 1

addQuizQuestion(
    9, "Algebra 1", "medium",
    "What is the slope of y = 5x - 3?",
    ["-3", "5", "3", "-5"],
    1,
    "The coefficient of x is the slope."
);

// GRADE 10 — GEOMETRY

addQuizQuestion(
    10, "Geometry", "medium",
    "A right triangle has legs of 9 and 12. Find the hypotenuse.",
    ["21", "13", "18", "15"],
    3,
    "9² + 12² = 225. The square root is 15."
);

// GRADE 11 — PRECALCULUS

addQuizQuestion(
    11, "Precalculus", "medium",
    "What is sin(30°)?",
    ["1", "0", "1/2", "√3/2"],
    2,
    "The sine of 30 degrees is 1/2."
);

// GRADE 12 — CALCULUS

addQuizQuestion(
    12, "Calculus", "medium",
    "What is the derivative of x³?",
    ["3x", "x²", "3x²", "x⁴/4"],
    2,
    "Apply the power rule: 3x raised to the second power."
);
