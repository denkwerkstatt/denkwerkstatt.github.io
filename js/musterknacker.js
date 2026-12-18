
// ========================================
// MUSTER-KNACKER – DENKWERKSTATT
// ========================================

"use strict";

// ========================================
// ÜBERSETZUNGEN
// ========================================

const texts = {
    de: {
        subtitle: "Entdecke Muster und erkenne Regeln!",
        back: "← Logik & Rätsel",
        difficulty: "Schwierigkeit",
        easy: "1 · Leicht",
        medium: "2 · Mittel",
        hard: "3 · Schwer",
        expert: "4 · Experte",
        taskType: "Aufgabentyp",
        patternType: "Musterart",
        mixed: "Gemischt",
        continuePattern: "Muster fortsetzen",
        findMissing: "Lücke finden",
        findError: "Fehler finden",
        numbers: "Zahlen",
        shapes: "Farben und Figuren",
        letters: "Buchstaben",
        fullscreen: "⛶ Vollbild",
        exitFullscreen: "⛶ Vollbild verlassen",
        solved: "Gelöst",
        streak: "Serie",
        bestStreak: "Beste Serie",
        chooseAnswer: "Wähle die richtige Antwort.",
        hintTitle: "💡 Hinweis",
        explanationTitle: "🧠 So funktioniert das Muster",
        newTask: "Neue Aufgabe",
        hint: "💡 Hinweis",
        solution: "Lösung anzeigen",
        resetStatistics: "Statistik zurücksetzen",

        nextInstruction: "Setze das Muster fort!",
        missingInstruction: "Welches Element fehlt?",
        errorInstruction: "Welches Element ist falsch?",

        nextDescription:
            "Erkenne die Regel und finde das nächste Element.",

        missingDescription:
            "Finde das passende Element für die Lücke.",

        errorDescription:
            "Tippe auf das Element, das nicht zur Regel passt.",

        correct: "🎉 Richtig! Gut gemacht!",
        wrong: "Noch nicht richtig. Versuche es erneut!",
        revealed: "Hier ist die Lösung.",
        confirmReset: "Möchtest du die Statistik zurücksetzen?",
        fullscreenError: "Vollbild ist nicht verfügbar.",

        arithmeticHint:
            "Vergleiche die Abstände zwischen den Zahlen.",

        arithmeticRule:
            "Die Differenz zwischen zwei Nachbarzahlen beträgt immer {a}.",

        geometricHint:
            "Überlege, mit welcher Zahl multipliziert wird.",

        geometricRule:
            "Jede Zahl wird mit {a} multipliziert.",

        growingHint:
            "Berechne die Differenzen. Wie verändern sie sich?",

        growingRule:
            "Die erste Differenz beträgt {a}. Danach wächst sie jedes Mal um {b}.",

        alternatingHint:
            "Es wechseln sich zwei Rechenoperationen ab.",

        alternatingRule:
            "Die Operationen {a} und {b} wechseln sich ab.",

        interleavedHint:
            "Betrachte die Elemente an geraden und ungeraden Positionen getrennt.",

        interleavedRule:
            "Zwei Zahlenfolgen wechseln sich ab. Die erste hat die Differenz {a}, die zweite die Differenz {b}.",

        squareHint:
            "Denke an Quadratzahlen.",

        squareRule:
            "Die Folge entsteht aus Quadratzahlen mit dem Zusatz {a}.",

        cubeHint:
            "Denke an die dritte Potenz einer Zahl.",

        cubeRule:
            "Die Zahlen entstehen durch n³ + {a}.",

        fibonacciHint:
            "Betrachte jeweils die beiden vorherigen Zahlen.",

        fibonacciRule:
            "Jede neue Zahl ist die Summe der beiden vorherigen Zahlen.",

        quadraticHint:
            "Untersuche die ersten und zweiten Differenzen.",

        quadraticRule:
            "Die Folge entsteht durch die Formel: {a}. Dabei beginnt n bei 1.",

        recursiveHint:
            "Jede Zahl entsteht durch zwei Rechenschritte aus der vorherigen Zahl.",

        recursiveRule:
            "Multipliziere die vorherige Zahl mit {a} und addiere anschließend {b}.",

        repeatHint:
            "Suche eine Gruppe von Elementen, die sich wiederholt.",

        repeatRule:
            "Das Muster wiederholt sich nach jeweils {a} Elementen.",

        letterHint:
            "Achte auf die Positionen der Buchstaben im Alphabet.",

        letterRule:
            "Gehe im Alphabet jeweils {a} Positionen weiter. Nach Z folgt wieder A.",

        letterGrowingRule:
            "Der erste Buchstabenabstand beträgt {a}. Danach wächst der Abstand jedes Mal um {b}. Nach Z folgt A.",

        letterAlternatingRule:
            "Die Buchstabenabstände {a} und {b} wechseln sich ab. Nach Z folgt A.",

        shapeCycleHint:
            "Untersuche Farben und Formen getrennt.",

        shapeCycleRule:
            "Die Formen wiederholen sich alle {a} Elemente, die Farben alle {b} Elemente.",

        errorCorrection:
            "An Position {a} gehört {b}."
    },

    en: {
        subtitle: "Discover patterns and recognise rules!",
        back: "← Logic & Puzzles",
        difficulty: "Difficulty",
        easy: "1 · Easy",
        medium: "2 · Medium",
        hard: "3 · Hard",
        expert: "4 · Expert",
        taskType: "Task type",
        patternType: "Pattern type",
        mixed: "Mixed",
        continuePattern: "Continue the pattern",
        findMissing: "Find the missing element",
        findError: "Find the mistake",
        numbers: "Numbers",
        shapes: "Colours and shapes",
        letters: "Letters",
        fullscreen: "⛶ Fullscreen",
        exitFullscreen: "⛶ Exit fullscreen",
        solved: "Solved",
        streak: "Streak",
        bestStreak: "Best streak",
        chooseAnswer: "Choose the correct answer.",
        hintTitle: "💡 Hint",
        explanationTitle: "🧠 How the pattern works",
        newTask: "New task",
        hint: "💡 Hint",
        solution: "Show solution",
        resetStatistics: "Reset statistics",

        nextInstruction: "Continue the pattern!",
        missingInstruction: "Which element is missing?",
        errorInstruction: "Which element is incorrect?",

        nextDescription:
            "Discover the rule and find the next element.",

        missingDescription:
            "Find the element that belongs in the gap.",

        errorDescription:
            "Tap the element that does not follow the rule.",

        correct: "🎉 Correct! Well done!",
        wrong: "Not quite right. Try again!",
        revealed: "Here is the solution.",
        confirmReset: "Do you want to reset the statistics?",
        fullscreenError: "Fullscreen is not available.",

        arithmeticHint:
            "Compare the differences between the numbers.",

        arithmeticRule:
            "The difference between neighbouring numbers is always {a}.",

        geometricHint:
            "Think about which number is used to multiply.",

        geometricRule:
            "Each number is multiplied by {a}.",

        growingHint:
            "Calculate the differences. How do they change?",

        growingRule:
            "The first difference is {a}. Each following difference increases by {b}.",

        alternatingHint:
            "Two mathematical operations alternate.",

        alternatingRule:
            "The operations {a} and {b} alternate.",

        interleavedHint:
            "Look at the odd and even positions separately.",

        interleavedRule:
            "Two sequences alternate. The first has a difference of {a}, the second a difference of {b}.",

        squareHint:
            "Think about square numbers.",

        squareRule:
            "The sequence consists of square numbers plus {a}.",

        cubeHint:
            "Think about numbers raised to the third power.",

        cubeRule:
            "The numbers follow the formula n³ + {a}.",

        fibonacciHint:
            "Look at the two previous numbers.",

        fibonacciRule:
            "Each new number is the sum of the two previous numbers.",

        quadraticHint:
            "Examine the first and second differences.",

        quadraticRule:
            "The sequence follows the formula: {a}, starting with n = 1.",

        recursiveHint:
            "Each number is generated from the previous one using two operations.",

        recursiveRule:
            "Multiply the previous number by {a}, then add {b}.",

        repeatHint:
            "Find a group of elements that repeats.",

        repeatRule:
            "The pattern repeats every {a} elements.",

        letterHint:
            "Look at the positions of the letters in the alphabet.",

        letterRule:
            "Move {a} positions forward in the alphabet each time. After Z, return to A.",

        letterGrowingRule:
            "The first letter step is {a}. Each following step increases by {b}. After Z comes A.",

        letterAlternatingRule:
            "The letter steps {a} and {b} alternate. After Z comes A.",

        shapeCycleHint:
            "Examine the colours and shapes separately.",

        shapeCycleRule:
            "Shapes repeat every {a} elements, colours every {b} elements.",

        errorCorrection:
            "Position {a} should contain {b}."
    },

    uk: {
        subtitle: "Знаходь закономірності та відкривай правила!",
        back: "← Логіка та головоломки",
        difficulty: "Складність",
        easy: "1 · Легкий",
        medium: "2 · Середній",
        hard: "3 · Складний",
        expert: "4 · Експерт",
        taskType: "Тип завдання",
        patternType: "Тип закономірності",
        mixed: "Змішаний",
        continuePattern: "Продовжити послідовність",
        findMissing: "Знайти пропущений елемент",
        findError: "Знайти помилку",
        numbers: "Числа",
        shapes: "Кольори та фігури",
        letters: "Літери",
        fullscreen: "⛶ На весь екран",
        exitFullscreen: "⛶ Вийти з повноекранного режиму",
        solved: "Розв'язано",
        streak: "Серія",
        bestStreak: "Найкраща серія",
        chooseAnswer: "Обери правильну відповідь.",
        hintTitle: "💡 Підказка",
        explanationTitle: "🧠 Як працює закономірність",
        newTask: "Нове завдання",
        hint: "💡 Підказка",
        solution: "Показати розв'язок",
        resetStatistics: "Скинути статистику",

        nextInstruction: "Продовж послідовність!",
        missingInstruction: "Якого елемента не вистачає?",
        errorInstruction: "Який елемент неправильний?",

        nextDescription:
            "Знайди правило та визнач наступний елемент.",

        missingDescription:
            "Знайди елемент, якого не вистачає.",

        errorDescription:
            "Натисни на елемент, який не відповідає правилу.",

        correct: "🎉 Правильно! Молодець!",
        wrong: "Ще не правильно. Спробуй ще раз!",
        revealed: "Ось правильний розв'язок.",
        confirmReset: "Ти хочеш скинути статистику?",
        fullscreenError: "Повноекранний режим недоступний.",

        arithmeticHint:
            "Порівняй різниці між сусідніми числами.",

        arithmeticRule:
            "Різниця між сусідніми числами завжди дорівнює {a}.",

        geometricHint:
            "Подумай, на яке число потрібно множити.",

        geometricRule:
            "Кожне число множиться на {a}.",

        growingHint:
            "Обчисли різниці. Як вони змінюються?",

        growingRule:
            "Перша різниця дорівнює {a}. Кожна наступна збільшується на {b}.",

        alternatingHint:
            "Дві математичні дії чергуються.",

        alternatingRule:
            "Дії {a} та {b} чергуються.",

        interleavedHint:
            "Розглянь парні та непарні позиції окремо.",

        interleavedRule:
            "Дві послідовності чергуються. Різниця першої дорівнює {a}, другої — {b}.",

        squareHint:
            "Згадай квадрати чисел.",

        squareRule:
            "Послідовність утворена квадратами чисел із додаванням {a}.",

        cubeHint:
            "Згадай третій степінь числа.",

        cubeRule:
            "Числа утворюються за формулою n³ + {a}.",

        fibonacciHint:
            "Розглянь два попередні числа.",

        fibonacciRule:
            "Кожне наступне число є сумою двох попередніх.",

        quadraticHint:
            "Досліди перші та другі різниці.",

        quadraticRule:
            "Послідовність утворюється за формулою: {a}, починаючи з n = 1.",

        recursiveHint:
            "Кожне число утворюється з попереднього за допомогою двох дій.",

        recursiveRule:
            "Помнож попереднє число на {a}, а потім додай {b}.",

        repeatHint:
            "Знайди групу елементів, яка повторюється.",

        repeatRule:
            "Закономірність повторюється через кожні {a} елементів.",

        letterHint:
            "Зверни увагу на позиції літер в алфавіті.",

        letterRule:
            "Щоразу рухайся на {a} позицій уперед в алфавіті. Після Z знову йде A.",

        letterGrowingRule:
            "Перший крок дорівнює {a}. Кожен наступний збільшується на {b}. Після Z йде A.",

        letterAlternatingRule:
            "Кроки {a} та {b} чергуються. Після Z йде A.",

        shapeCycleHint:
            "Розглянь кольори та форми окремо.",

        shapeCycleRule:
            "Форми повторюються через {a} елементів, кольори — через {b}.",

        errorCorrection:
            "На позиції {a} має бути {b}."
    }
};

// ========================================
// HTML-ELEMENTE
// ========================================

const $ = id => document.getElementById(id);

const elements = {
    game: $("game"),
    difficulty: $("difficulty"),
    taskType: $("task-type"),
    patternType: $("pattern-type"),
    fullscreen: $("fullscreen"),

    solved: $("solved-count"),
    streak: $("streak-count"),
    bestStreak: $("best-streak"),

    taskLabel: $("task-label"),
    instruction: $("instruction"),
    sequence: $("pattern-sequence"),
    description: $("task-description"),

    answerPanel: $("answer-panel"),
    answerOptions: $("answer-options"),

    feedback: $("feedback"),

    hintPanel: $("hint-panel"),
    hintText: $("hint-text"),

    explanationPanel: $("explanation-panel"),
    explanationText: $("explanation-text"),
    explanationVisual: $("explanation-visual"),

    newTask: $("new-task"),
    hint: $("hint"),
    solution: $("show-solution"),
    resetStatistics: $("reset-statistics")
};

// ========================================
// SPIELSTATUS
// ========================================

let language = "de";

try {
    const saved = localStorage.getItem(
        "denkwerkstatt-language"
    );

    if (texts[saved]) {
        language = saved;
    }
} catch (error) {}

let task = null;

let finished = false;
let revealed = false;
let hintVisible = false;

let wrongAnswers = new Set();

let solvedCount = 0;
let streakCount = 0;
let bestStreak = 0;

let feedbackKey = "";
let feedbackType = "";

let previousSignature = "";

// ========================================
// HILFSFUNKTIONEN
// ========================================

function random(min, max) {
    return Math.floor(
        Math.random() * (max - min + 1)
    ) + min;
}

function pick(array) {
    return array[random(0, array.length - 1)];
}

function shuffle(array) {

    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {

        const j = random(0, i);

        [result[i], result[j]] =
            [result[j], result[i]];
    }

    return result;
}

function range(length, callback) {
    return Array.from(
        { length },
        (_, index) => callback(index)
    );
}

function translate(key, values = {}) {

    let text = texts[language][key]
        || texts.de[key]
        || key;

    Object.entries(values).forEach(([name, value]) => {

        text = text.split(`{${name}}`)
            .join(String(value));
    });

    return text;
}

function signed(number) {

    return number >= 0
        ? `+${number}`
        : `−${Math.abs(number)}`;
}

function alphabetLetter(position) {

    const normalized =
        ((position % 26) + 26) % 26;

    return String.fromCharCode(
        65 + normalized
    );
}

// ========================================
// SPRACHE
// ========================================

function setLanguage(newLanguage) {

    if (!texts[newLanguage]) {
        return;
    }

    language = newLanguage;

    try {
        localStorage.setItem(
            "denkwerkstatt-language",
            language
        );
    } catch (error) {}

    document.documentElement.lang = language;

    document.querySelectorAll("[data-text]")
        .forEach(element => {

            element.textContent =
                translate(element.dataset.text);
        });

    document.querySelectorAll("[data-language]")
        .forEach(button => {

            const active =
                button.dataset.language === language;

            button.classList.toggle(
                "active",
                active
            );

            button.setAttribute(
                "aria-pressed",
                String(active)
            );
        });

    renderAll();
}

document.querySelectorAll("[data-language]")
    .forEach(button => {

        button.addEventListener("click", () => {

            setLanguage(button.dataset.language);
        });
    });

// ========================================
// MUSTER-OBJEKT
// ========================================

function makePattern(
    values,
    hint,
    rule,
    params = {},
    operations = []
) {
    return {
        values,
        hint,
        rule,
        params,
        operations
    };
}

// ========================================
// ZAHLEN: ARITHMETISCHE FOLGE
// ========================================

function arithmeticPattern(level) {

    const step = level === "easy"

        ? random(1, 5)

        : pick([
            -8, -5, -3, -2,
            2, 3, 4, 5, 6, 7, 8, 9
        ]);

    const start = step < 0

        ? random(30, 70)

        : random(1, 20);

    const values = range(
        7,
        i => start + i * step
    );

    return makePattern(
        values,
        "arithmeticHint",
        "arithmeticRule",
        { a: signed(step) },
        range(6, () => signed(step))
    );
}

// ========================================
// ZAHLEN: GEOMETRISCHE FOLGE
// ========================================

function geometricPattern(level) {

    const factor = level === "expert"

        ? pick([2, 3, -2])

        : pick([2, 3]);

    const start = random(1, 4);

    const values = range(
        6,
        i => start * factor ** i
    );

    return makePattern(
        values,
        "geometricHint",
        "geometricRule",
        { a: factor },
        range(5, () => `×${factor}`)
    );
}

// ========================================
// ZAHLEN: WACHSENDE DIFFERENZEN
// ========================================

function growingPattern(level) {

    const first = random(1, 5);

    const growth = level === "expert"

        ? pick([-3, -2, 2, 3, 4])

        : random(1, 3);

    const values = [random(1, 15)];

    const operations = [];

    for (let i = 0; i < 6; i++) {

        const difference = first + i * growth;

        values.push(
            values[values.length - 1]
            + difference
        );

        operations.push(
            signed(difference)
        );
    }

    return makePattern(
        values,
        "growingHint",
        "growingRule",
        {
            a: first,
            b: signed(growth)
        },
        operations
    );
}

// ========================================
// ZAHLEN: WECHSELNDE OPERATIONEN
// ========================================

function alternatingPattern() {

    const addition = random(2, 7);
    const factor = random(2, 3);

    const values = [random(1, 6)];
    const operations = [];

    for (let i = 0; i < 6; i++) {

        const previous =
            values[values.length - 1];

        if (i % 2 === 0) {

            values.push(
                previous + addition
            );

            operations.push(
                `+${addition}`
            );

        } else {

            values.push(
                previous * factor
            );

            operations.push(
                `×${factor}`
            );
        }
    }

    return makePattern(
        values,
        "alternatingHint",
        "alternatingRule",
        {
            a: `+${addition}`,
            b: `×${factor}`
        },
        operations
    );
}

// ========================================
// ZAHLEN: ZWEI VERSCHACHTELTE FOLGEN
// ========================================

function interleavedPattern() {

    const startA = random(1, 9);
    const startB = random(20, 40);

    const stepA = random(2, 5);

    const stepB = pick([
        -5, -3, 6, 8, 10
    ]);

    const values = range(8, i => {

        const position = Math.floor(i / 2);

        return i % 2 === 0

            ? startA + position * stepA

            : startB + position * stepB;
    });

    return makePattern(
        values,
        "interleavedHint",
        "interleavedRule",
        {
            a: signed(stepA),
            b: signed(stepB)
        }
    );
}

// ========================================
// ZAHLEN: QUADRATZAHLEN
// ========================================

function squarePattern() {

    const offset = random(0, 5);

    const values = range(
        7,
        i => (i + 1) ** 2 + offset
    );

    const operations = values
        .slice(1)
        .map((value, i) => {

            return signed(value - values[i]);
        });

    return makePattern(
        values,
        "squareHint",
        "squareRule",
        { a: offset },
        operations
    );
}

// ========================================
// ZAHLEN: KUBIKZAHLEN
// ========================================

function cubePattern() {

    const offset = random(0, 5);

    const values = range(
        6,
        i => (i + 1) ** 3 + offset
    );

    return makePattern(
        values,
        "cubeHint",
        "cubeRule",
        { a: offset }
    );
}

// ========================================
// ZAHLEN: FIBONACCI
// ========================================

function fibonacciPattern() {

    const values = [
        random(1, 5),
        random(2, 8)
    ];

    while (values.length < 8) {

        const length = values.length;

        values.push(
            values[length - 1]
            + values[length - 2]
        );
    }

    return makePattern(
        values,
        "fibonacciHint",
        "fibonacciRule"
    );
}

// ========================================
// ZAHLEN: QUADRATISCHE FOLGEN
// ========================================

function quadraticPattern() {

    const a = random(1, 3);
    const b = random(-4, 5);
    const c = random(-8, 8);

    const values = range(7, i => {

        const n = i + 1;

        return a * n ** 2 + b * n + c;
    });

    const formula =
        `${a}n² ${signed(b)}n ${signed(c)}`;

    const operations = values
        .slice(1)
        .map((value, i) => {

            return signed(value - values[i]);
        });

    return makePattern(
        values,
        "quadraticHint",
        "quadraticRule",
        { a: formula },
        operations
    );
}

// ========================================
// ZAHLEN: REKURSIVE FOLGEN
// ========================================

function recursivePattern() {

    const factor = random(2, 3);

    const addition = pick([
        -4, -2, 1, 2, 3, 5
    ]);

    const values = [random(5, 9)];

    const operations = [];

    for (let i = 0; i < 5; i++) {

        values.push(
            values[values.length - 1]
            * factor + addition
        );

        operations.push(
            `×${factor} ${signed(addition)}`
        );
    }

    return makePattern(
        values,
        "recursiveHint",
        "recursiveRule",
        {
            a: factor,
            b: addition
        },
        operations
    );
}

// ========================================
// ZAHLEN-GENERATOR
// ========================================

function generateNumbers(level) {

    const generators = {

        easy: [
            () => arithmeticPattern("easy")
        ],

        medium: [
            () => arithmeticPattern("medium"),
            () => geometricPattern("medium"),
            () => growingPattern("medium"),
            alternatingPattern
        ],

        hard: [
            () => growingPattern("hard"),
            alternatingPattern,
            interleavedPattern,
            squarePattern,
            fibonacciPattern
        ],

        expert: [
            quadraticPattern,
            cubePattern,
            recursivePattern,
            interleavedPattern,
            fibonacciPattern,
            () => growingPattern("expert"),
            () => geometricPattern("expert")
        ]
    };

    return pick(generators[level])();
}

// ========================================
// BUCHSTABEN-GENERATOR
// ========================================

function generateLetters(level) {

    const start = random(0, 10);

    let positions = [start];
    let operations = [];

    let hint = "letterHint";
    let rule;
    let params;

    if (level === "easy") {

        const step = random(1, 2);

        rule = "letterRule";

        params = { a: step };

        for (let i = 0; i < 6; i++) {

            positions.push(
                positions[i] + step
            );

            operations.push(`+${step}`);
        }

    } else if (level === "medium") {

        const step = random(2, 4);

        rule = "letterRule";

        params = { a: step };

        for (let i = 0; i < 6; i++) {

            positions.push(
                positions[i] + step
            );

            operations.push(`+${step}`);
        }

    } else if (level === "hard") {

        const first = random(1, 3);

        const growth = random(1, 2);

        rule = "letterGrowingRule";

        params = {
            a: first,
            b: growth
        };

        for (let i = 0; i < 6; i++) {

            const step = first + i * growth;

            positions.push(
                positions[i] + step
            );

            operations.push(`+${step}`);
        }

    } else {

        const a = random(1, 4);
        const b = random(5, 8);

        rule = "letterAlternatingRule";

        params = { a, b };

        for (let i = 0; i < 7; i++) {

            const step = i % 2 === 0
                ? a
                : b;

            positions.push(
                positions[i] + step
            );

            operations.push(`+${step}`);
        }
    }

    return makePattern(
        positions.map(alphabetLetter),
        hint,
        rule,
        params,
        operations
    );
}

// ========================================
// FARBEN UND FORMEN
// ========================================

const shapeTypes = [
    "circle",
    "square",
    "triangle",
    "diamond"
];

const shapeColors = [
    "#ef4444",
    "#60a5fa",
    "#4ade80",
    "#facc15",
    "#c084fc"
];

const allShapes = shapeTypes.flatMap(

    shape => shapeColors.map(

        color => `${shape}|${color}`
    )
);

// ========================================
// FIGURENMUSTER-GENERATOR
// ========================================

function generateShapes(level) {

    if (
        level === "easy" ||
        level === "medium"
    ) {

        const length = level === "easy"

            ? random(2, 3)

            : random(3, 4);

        const group = shuffle(allShapes)
            .slice(0, length);

        // Mindestens zwei vollständige Wiederholungen
        // und ein zusätzliches Element.

        const values = range(
            length * 2 + 1,
            i => group[i % length]
        );

        return makePattern(
            values,
            "repeatHint",
            "repeatRule",
            { a: length }
        );
    }

    const formCount = level === "hard"
        ? 2
        : 3;

    const colorCount = level === "hard"
        ? 3
        : 4;

    const forms = shuffle(shapeTypes)
        .slice(0, formCount);

    const colors = shuffle(shapeColors)
        .slice(0, colorCount);

    const length = level === "hard"
        ? 9
        : 13;

    const values = range(length, i => {

        const shape =
            forms[i % formCount];

        const color =
            colors[i % colorCount];

        return `${shape}|${color}`;
    });

    return makePattern(
        values,
        "shapeCycleHint",
        "shapeCycleRule",
        {
            a: formCount,
            b: colorCount
        }
    );
}

// ========================================
// FALSCHE ANTWORTEN GENERIEREN
// ========================================

function generateOptions(answer, type, values) {

    const options = new Set([answer]);

    if (type === "numbers") {

        const lastDifference = Math.abs(
            values[values.length - 1]
            - values[values.length - 2]
        );

        const distance = Math.max(
            2,
            Math.min(
                20,
                Math.round(lastDifference / 2)
            )
        );

        while (options.size < 4) {

            const delta = random(
                -distance,
                distance
            );

            if (delta !== 0) {

                options.add(answer + delta);
            }
        }

    } else if (type === "letters") {

        const position =
            answer.charCodeAt(0) - 65;

        while (options.size < 4) {

            options.add(
                alphabetLetter(
                    position + random(-5, 5)
                )
            );
        }

    } else {

        const [shape, color] =
            answer.split("|");

        const alternatives = shuffle(

            allShapes.filter(value => {

                const [s, c] = value.split("|");

                return value !== answer &&
                    (s === shape || c === color);
            })
        );

        alternatives.slice(0, 3)
            .forEach(value => options.add(value));
    }

    return shuffle([...options]);
}

// ========================================
// AUFGABE ERSTELLEN
// ========================================

function createTask() {

    const level = elements.difficulty.value;

    let type = elements.patternType.value;

    let mode = elements.taskType.value;

    if (type === "mixed") {

        type = pick([
            "numbers",
            "shapes",
            "letters"
        ]);
    }

    if (mode === "mixed") {

        mode = pick([
            "next",
            "missing",
            "error"
        ]);
    }

    let pattern;

    if (type === "numbers") {

        pattern = generateNumbers(level);

    } else if (type === "letters") {

        pattern = generateLetters(level);

    } else {

        pattern = generateShapes(level);
    }

    const values = [...pattern.values];

    const displayed = [...values];

    let target;

    if (mode === "next") {

        target = values.length - 1;

        displayed[target] = null;

    } else if (mode === "missing") {

        target = random(
            1,
            values.length - 2
        );

        displayed[target] = null;

    } else {

        target = random(
            1,
            values.length - 2
        );

        const alternatives = generateOptions(
            values[target],
            type,
            values
        ).filter(
            value => value !== values[target]
        );

        displayed[target] = pick(alternatives);
    }

    const answer = values[target];

    return {
        ...pattern,
        type,
        mode,
        target,
        answer,
        displayed,

        options: mode === "error"

            ? []

            : generateOptions(
                answer,
                type,
                values
            )
    };
}

// ========================================
// NEUE AUFGABE
// ========================================

function newTask() {

    if (task && !finished) {
        streakCount = 0;
    }

    let signature;

    for (let attempt = 0; attempt < 30; attempt++) {

        task = createTask();

        signature = JSON.stringify([
            task.type,
            task.mode,
            task.displayed
        ]);

        if (signature !== previousSignature) {
            break;
        }
    }

    previousSignature = signature;

    finished = false;
    revealed = false;
    hintVisible = false;

    wrongAnswers.clear();

    feedbackKey = "";
    feedbackType = "";

    renderAll();
}

// ========================================
// ELEMENT DARSTELLEN
// ========================================

function renderValue(container, value) {

    if (value === null) {

        container.textContent = "?";

        return;
    }

    if (
        typeof value === "string" &&
        value.includes("|")
    ) {

        const [shape, color] =
            value.split("|");

        const figure = document.createElement(
            "span"
        );

        figure.className =
            `pattern-shape shape-${shape}`;

        figure.style.setProperty(
            "--shape-color",
            color
        );

        container.appendChild(figure);

    } else {

        container.textContent = value;
    }
}

// ========================================
// MUSTER DARSTELLEN
// ========================================

function renderSequence() {

    elements.sequence.replaceChildren();

    task.displayed.forEach((value, index) => {

        const clickable =
            task.mode === "error";

        const cell = document.createElement(

            clickable ? "button" : "div"
        );

        cell.className = "pattern-cell";

        if (clickable) {

            cell.type = "button";

            cell.classList.add("clickable");

            cell.disabled =
                finished ||
                wrongAnswers.has(index);

            cell.addEventListener("click", () => {

                checkAnswer(index);
            });
        }

        let displayedValue = value;

        if (index === task.target) {

            if (finished) {

                displayedValue = task.answer;

                cell.classList.add(

                    revealed
                        ? "revealed"
                        : "correct"
                );

            } else if (task.mode !== "error") {

                cell.classList.add("missing");
            }
        }

        if (
            task.mode === "error" &&
            wrongAnswers.has(index)
        ) {

            cell.classList.add("wrong");
        }

        renderValue(cell, displayedValue);

        elements.sequence.appendChild(cell);
    });
}

// ========================================
// ANTWORTEN DARSTELLEN
// ========================================

function renderOptions() {

    elements.answerOptions.replaceChildren();

    elements.answerPanel.hidden =
        task.mode === "error";

    if (task.mode === "error") {
        return;
    }

    task.options.forEach(value => {

        const button = document.createElement(
            "button"
        );

        button.type = "button";

        button.className = "answer-option";

        renderValue(button, value);

        if (wrongAnswers.has(value)) {

            button.classList.add("wrong");
        }

        if (
            finished &&
            value === task.answer
        ) {

            button.classList.add(

                revealed
                    ? "revealed"
                    : "correct"
            );
        }

        button.disabled =
            finished ||
            wrongAnswers.has(value);

        button.addEventListener("click", () => {

            checkAnswer(value);
        });

        elements.answerOptions.appendChild(button);
    });
}

// ========================================
// ANTWORT ÜBERPRÜFEN
// ========================================

function checkAnswer(value) {

    if (
        finished ||
        wrongAnswers.has(value)
    ) {
        return;
    }

    const correctAnswer = task.mode === "error"

        ? task.target

        : task.answer;

    if (value === correctAnswer) {

        finished = true;

        solvedCount++;

        if (wrongAnswers.size === 0) {

            streakCount++;

            bestStreak = Math.max(
                bestStreak,
                streakCount
            );

        } else {

            streakCount = 0;
        }

        feedbackKey = "correct";

        feedbackType = "success";

    } else {

        wrongAnswers.add(value);

        streakCount = 0;

        feedbackKey = "wrong";

        feedbackType = "error";
    }

    renderAll();
}

// ========================================
// HINWEIS
// ========================================

function renderHint() {

    elements.hintPanel.hidden =
        !hintVisible || finished;

    elements.hintText.textContent =
        translate(task.hint);
}

function toggleHint() {

    if (finished) {
        return;
    }

    hintVisible = !hintVisible;

    renderHint();
}

// ========================================
// LÖSUNG
// ========================================

function showSolution() {

    if (finished) {
        return;
    }

    finished = true;

    revealed = true;

    streakCount = 0;

    feedbackKey = "revealed";

    feedbackType = "info";

    renderAll();
}

// ========================================
// ERKLÄRUNG
// ========================================

function renderExplanation() {

    elements.explanationPanel.hidden =
        !finished;

    elements.explanationVisual.replaceChildren();

    if (!finished) {
        return;
    }

    let explanation = translate(
        task.rule,
        task.params
    );

    if (
        task.mode === "error" &&
        task.type !== "shapes"
    ) {

        explanation += "\n" + translate(
            "errorCorrection",
            {
                a: task.target + 1,
                b: task.answer
            }
        );
    }

    elements.explanationText.textContent =
        explanation;

    task.values.forEach((value, index) => {

        const cell = document.createElement(
            "div"
        );

        cell.className = "explanation-cell";

        if (index === task.target) {

            cell.classList.add("highlight");
        }

        renderValue(cell, value);

        elements.explanationVisual
            .appendChild(cell);

        if (index < task.values.length - 1) {

            const arrow = document.createElement(
                "div"
            );

            arrow.className = "explanation-arrow";

            if (task.operations[index]) {

                const operation =
                    document.createElement("span");

                operation.className =
                    "explanation-operation";

                operation.textContent =
                    task.operations[index];

                arrow.appendChild(operation);
            }

            const symbol =
                document.createElement("span");

            symbol.textContent = "→";

            arrow.appendChild(symbol);

            elements.explanationVisual
                .appendChild(arrow);
        }
    });
}

// ========================================
// STATISTIK
// ========================================

function renderStatistics() {

    elements.solved.textContent = solvedCount;

    elements.streak.textContent = streakCount;

    elements.bestStreak.textContent = bestStreak;
}

function resetStatistics() {

    if (
        !window.confirm(
            translate("confirmReset")
        )
    ) {
        return;
    }

    solvedCount = 0;
    streakCount = 0;
    bestStreak = 0;

    renderStatistics();
}

// ========================================
// AUFGABENTEXT
// ========================================

function renderInstruction() {

    const labels = {
        next: "continuePattern",
        missing: "findMissing",
        error: "findError"
    };

    elements.taskLabel.textContent =
        translate(labels[task.mode])
        + " · "
        + translate(task.type);

    elements.instruction.textContent =
        translate(`${task.mode}Instruction`);

    elements.description.textContent =
        translate(`${task.mode}Description`);
}

// ========================================
// RÜCKMELDUNG
// ========================================

function renderFeedback() {

    elements.feedback.className =
        "pattern-feedback";

    if (feedbackType) {

        elements.feedback.classList.add(
            feedbackType
        );
    }

    elements.feedback.textContent =
        feedbackKey

            ? translate(feedbackKey)

            : "";
}

// ========================================
// BUTTONS
// ========================================

function renderButtons() {

    elements.hint.disabled = finished;

    elements.solution.disabled = finished;

    elements.hint.setAttribute(
        "aria-pressed",
        String(hintVisible && !finished)
    );
}

// ========================================
// VOLLBILD
// ========================================

async function toggleFullscreen() {

    try {

        if (document.fullscreenElement) {

            await document.exitFullscreen();

        } else {

            await elements.game.requestFullscreen();
        }

    } catch (error) {

        feedbackKey = "fullscreenError";

        feedbackType = "error";

        renderFeedback();
    }
}

function renderFullscreen() {

    elements.fullscreen.textContent = translate(

        document.fullscreenElement

            ? "exitFullscreen"

            : "fullscreen"
    );
}

document.addEventListener(
    "fullscreenchange",
    renderFullscreen
);

// ========================================
// SPIEL DARSTELLEN
// ========================================

function renderAll() {

    if (!task) {
        return;
    }

    renderInstruction();

    renderSequence();

    renderOptions();

    renderStatistics();

    renderFeedback();

    renderHint();

    renderExplanation();

    renderButtons();

    renderFullscreen();
}

// ========================================
// EVENTS
// ========================================

elements.newTask.addEventListener(
    "click",
    newTask
);

elements.hint.addEventListener(
    "click",
    toggleHint
);

elements.solution.addEventListener(
    "click",
    showSolution
);

elements.resetStatistics.addEventListener(
    "click",
    resetStatistics
);

elements.fullscreen.addEventListener(
    "click",
    toggleFullscreen
);

elements.difficulty.addEventListener(
    "change",
    newTask
);

elements.taskType.addEventListener(
    "change",
    newTask
);

elements.patternType.addEventListener(
    "change",
    newTask
);

// ========================================
// TASTATURSTEUERUNG
// ========================================

document.addEventListener("keydown", event => {

    if (
        !task ||
        finished ||
        event.ctrlKey ||
        event.altKey ||
        event.metaKey ||
        event.repeat
    ) {
        return;
    }

    const tag = event.target.tagName;

    if (
        ["INPUT", "SELECT", "TEXTAREA"].includes(tag)
        || event.target.isContentEditable
    ) {
        return;
    }

    if (
        task.mode !== "error" &&
        /^[1-4]$/.test(event.key)
    ) {

        const index = Number(event.key) - 1;

        if (index < task.options.length) {

            event.preventDefault();

            checkAnswer(task.options[index]);
        }
    }
});

// ========================================
// SPIEL STARTEN
// ========================================

newTask();

setLanguage(language);
