
// ========================================
// ZAHLENDETEKTIV 2.0 – DENKWERKSTATT
// ========================================

"use strict";

// ========================================
// ÜBERSETZUNGEN
// ========================================

const texts = {

    de: {
        title: "Zahlendetektiv",
        subtitle: "Welche Zahl suche ich?",
        back: "← Logik & Rätsel",
        numberRange: "Zahlenraum:",
        difficulty: "Schwierigkeit:",
        range25: "1 bis 25",
        range50: "1 bis 50",
        range100: "1 bis 100",
        easy: "Leicht",
        medium: "Mittel",
        hard: "Schwer",
        clues: "Hinweise",
        nextClue: "Nächster Hinweis",
        newTask: "Neue Aufgabe",
        showSolution: "Lösung anzeigen",
        resetNumbers: "Zahlen zurücksetzen",
        footer: "DenkWerkstatt – Mathematik und Informatik",

        correct: "🎉 Richtig! Die gesuchte Zahl ist {n}.",
        solution: "Die gesuchte Zahl ist {n}.",
        allClues: "Alle Hinweise wurden angezeigt.",
        reset: "Die Zahlen wurden zurückgesetzt.",
        generationError: "Es konnte keine Aufgabe erstellt werden.",

        even: "Meine Zahl ist gerade.",
        odd: "Meine Zahl ist ungerade.",
        greater: "Meine Zahl ist größer als {n}.",
        smaller: "Meine Zahl ist kleiner als {n}.",
        divisible: "Meine Zahl ist durch {n} teilbar.",
        notDivisible: "Meine Zahl ist nicht durch {n} teilbar.",
        digitSum: "Die Quersumme meiner Zahl ist {n}.",
        units: "Die Einerziffer meiner Zahl ist {n}.",
        tens: "Die Zehnerziffer meiner Zahl ist {n}.",
        oneDigit: "Meine Zahl ist einstellig.",
        twoDigits: "Meine Zahl ist zweistellig.",
        prime: "Meine Zahl ist eine Primzahl.",
        notPrime: "Meine Zahl ist keine Primzahl.",
        square: "Meine Zahl ist eine Quadratzahl.",
        notSquare: "Meine Zahl ist keine Quadratzahl.",
        remainder: "Bei der Division durch {d} bleibt der Rest {r}.",
        digitProduct: "Das Produkt der beiden Ziffern ist {n}.",
        digitDifference: "Die Differenz zwischen der größeren und der kleineren Ziffer ist {n}."
    },

    en: {
        title: "Number Detective",
        subtitle: "Which number am I looking for?",
        back: "← Logic & Puzzles",
        numberRange: "Number range:",
        difficulty: "Difficulty:",
        range25: "1 to 25",
        range50: "1 to 50",
        range100: "1 to 100",
        easy: "Easy",
        medium: "Medium",
        hard: "Hard",
        clues: "Clues",
        nextClue: "Next clue",
        newTask: "New task",
        showSolution: "Show solution",
        resetNumbers: "Reset numbers",
        footer: "DenkWerkstatt – Mathematics and Computer Science",

        correct: "🎉 Correct! The number is {n}.",
        solution: "The number is {n}.",
        allClues: "All clues have been revealed.",
        reset: "The numbers have been reset.",
        generationError: "A puzzle could not be generated.",

        even: "My number is even.",
        odd: "My number is odd.",
        greater: "My number is greater than {n}.",
        smaller: "My number is less than {n}.",
        divisible: "My number is divisible by {n}.",
        notDivisible: "My number is not divisible by {n}.",
        digitSum: "The sum of my digits is {n}.",
        units: "My units digit is {n}.",
        tens: "My tens digit is {n}.",
        oneDigit: "My number has one digit.",
        twoDigits: "My number has two digits.",
        prime: "My number is a prime number.",
        notPrime: "My number is not a prime number.",
        square: "My number is a square number.",
        notSquare: "My number is not a square number.",
        remainder: "When divided by {d}, the remainder is {r}.",
        digitProduct: "The product of my two digits is {n}.",
        digitDifference: "The difference between my larger and smaller digit is {n}."
    },

    uk: {
        title: "Числовий детектив",
        subtitle: "Яке число я шукаю?",
        back: "← Логіка та головоломки",
        numberRange: "Діапазон чисел:",
        difficulty: "Складність:",
        range25: "Від 1 до 25",
        range50: "Від 1 до 50",
        range100: "Від 1 до 100",
        easy: "Легкий",
        medium: "Середній",
        hard: "Складний",
        clues: "Підказки",
        nextClue: "Наступна підказка",
        newTask: "Нове завдання",
        showSolution: "Показати розв'язок",
        resetNumbers: "Скинути числа",
        footer: "DenkWerkstatt – Математика та інформатика",

        correct: "🎉 Правильно! Шукане число — {n}.",
        solution: "Шукане число — {n}.",
        allClues: "Усі підказки відкрито.",
        reset: "Числа скинуто.",
        generationError: "Не вдалося створити завдання.",

        even: "Моє число парне.",
        odd: "Моє число непарне.",
        greater: "Моє число більше за {n}.",
        smaller: "Моє число менше за {n}.",
        divisible: "Моє число ділиться на {n}.",
        notDivisible: "Моє число не ділиться на {n}.",
        digitSum: "Сума цифр мого числа дорівнює {n}.",
        units: "Цифра одиниць мого числа — {n}.",
        tens: "Цифра десятків мого числа — {n}.",
        oneDigit: "Моє число одноцифрове.",
        twoDigits: "Моє число двоцифрове.",
        prime: "Моє число просте.",
        notPrime: "Моє число не є простим.",
        square: "Моє число є квадратом цілого числа.",
        notSquare: "Моє число не є квадратом цілого числа.",
        remainder: "При діленні на {d} остача дорівнює {r}.",
        digitProduct: "Добуток двох цифр мого числа дорівнює {n}.",
        digitDifference: "Різниця між більшою та меншою цифрами дорівнює {n}."
    }
};

// ========================================
// HTML-ELEMENTE
// ========================================

const $ = id => document.getElementById(id);

const elements = {
    range: $("zahlenraum"),
    difficulty: $("schwierigkeit"),
    grid: $("zahlenfeld"),
    clues: $("hinweise"),
    message: $("meldung"),
    nextClue: $("hinweis"),
    newTask: $("neu"),
    solution: $("loesung"),
    reset: $("reset")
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

let puzzle = null;
let visibleClues = 0;
let excludedNumbers = new Set();

let finished = false;
let revealed = false;

let messageKey = "";
let messageType = "";
let messageParams = {};

let previousSignature = "";

// ========================================
// HILFSFUNKTIONEN
// ========================================

function random(min, max) {
    return Math.floor(
        Math.random() * (max - min + 1)
    ) + min;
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

function translate(key, params = {}) {

    let text = texts[language][key]
        || texts.de[key]
        || key;

    Object.entries(params).forEach(
        ([name, value]) => {

            text = text.split(`{${name}}`)
                .join(String(value));
        }
    );

    return text;
}

function numberList(max) {

    return Array.from(
        { length: max },
        (_, i) => i + 1
    );
}

function digitSum(number) {

    return String(number)
        .split("")
        .reduce(
            (sum, digit) => sum + Number(digit),
            0
        );
}

function units(number) {
    return number % 10;
}

function tens(number) {
    return Math.floor(number / 10) % 10;
}

function isTwoDigit(number) {
    return number >= 10 && number <= 99;
}

function isPrime(number) {

    if (number < 2) {
        return false;
    }

    for (
        let divisor = 2;
        divisor * divisor <= number;
        divisor++
    ) {

        if (number % divisor === 0) {
            return false;
        }
    }

    return true;
}

function isSquare(number) {

    return Number.isInteger(
        Math.sqrt(number)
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

    document.title =
        translate("title") + " – DenkWerkstatt";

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

    renderClues();
    renderMessage();
}

document.querySelectorAll("[data-language]")
    .forEach(button => {

        button.addEventListener("click", () => {

            setLanguage(button.dataset.language);
        });
    });

// ========================================
// HINWEIS-OBJEKT
// ========================================

function makeClue(key, params, test, family) {

    return {
        key,
        params,
        test,
        family
    };
}

// ========================================
// MÖGLICHE HINWEISE GENERIEREN
// ========================================

function createCluePool(answer, max, level) {

    const pool = [];

    function add(key, params, test, family) {

        if (test(answer)) {

            pool.push(
                makeClue(
                    key,
                    params,
                    test,
                    family
                )
            );
        }
    }

    // Gerade und ungerade Zahlen

    add(
        "even",
        {},
        n => n % 2 === 0,
        "parity"
    );

    add(
        "odd",
        {},
        n => n % 2 !== 0,
        "parity"
    );

    // Größer und kleiner
    // Keine Grenzen außerhalb des Zahlenraums

    for (
        let boundary = 1;
        boundary < max;
        boundary++
    ) {

        add(
            "greater",
            { n: boundary },
            n => n > boundary,
            "greater"
        );
    }

    for (
        let boundary = 2;
        boundary <= max;
        boundary++
    ) {

        add(
            "smaller",
            { n: boundary },
            n => n < boundary,
            "smaller"
        );
    }

    // Anzahl der Ziffern

    add(
        "oneDigit",
        {},
        n => n < 10,
        "digitCount"
    );

    add(
        "twoDigits",
        {},
        isTwoDigit,
        "digitCount"
    );

    // Teilbarkeit

    const divisors = level === "leicht"

        ? [2, 5, 10]

        : level === "mittel"

            ? [2, 3, 4, 5, 6, 9, 10]

            : [2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

    divisors.forEach(divisor => {

        add(
            "divisible",
            { n: divisor },
            n => n % divisor === 0,
            "divisibility"
        );

        if (level !== "leicht") {

            add(
                "notDivisible",
                { n: divisor },
                n => n % divisor !== 0,
                "divisibility"
            );
        }
    });

    // Einerziffer

    add(
        "units",
        { n: units(answer) },
        n => units(n) === units(answer),
        "units"
    );

    // Mittlere und schwere Aufgaben

    if (level !== "leicht") {

        add(
            "digitSum",
            { n: digitSum(answer) },
            n => digitSum(n) === digitSum(answer),
            "digitSum"
        );

        if (isTwoDigit(answer)) {

            add(
                "tens",
                { n: tens(answer) },

                n => isTwoDigit(n)
                    && tens(n) === tens(answer),

                "tens"
            );
        }
    }

    // Schwere Aufgaben

    if (level === "schwer") {

        add(
            "prime",
            {},
            isPrime,
            "prime"
        );

        add(
            "notPrime",
            {},
            n => !isPrime(n),
            "prime"
        );

        add(
            "square",
            {},
            isSquare,
            "square"
        );

        add(
            "notSquare",
            {},
            n => !isSquare(n),
            "square"
        );

        // Rest bei der Division

        [3, 4, 5, 6, 7, 8, 9]
            .forEach(divisor => {

                const remainder =
                    answer % divisor;

                if (remainder !== 0) {

                    add(
                        "remainder",
                        {
                            d: divisor,
                            r: remainder
                        },

                        n => n % divisor === remainder,

                        "remainder"
                    );
                }
            });

        // Eigenschaften zweistelliger Zahlen

        if (isTwoDigit(answer)) {

            const product =
                tens(answer) * units(answer);

            const difference = Math.abs(
                tens(answer) - units(answer)
            );

            add(
                "digitProduct",
                { n: product },

                n => isTwoDigit(n)
                    && tens(n) * units(n) === product,

                "digitProduct"
            );

            add(
                "digitDifference",
                { n: difference },

                n => isTwoDigit(n)
                    && Math.abs(
                        tens(n) - units(n)
                    ) === difference,

                "digitDifference"
            );
        }
    }

    // Hinweise entfernen, die im gesamten
    // Zahlenraum keine Zahl ausschließen.

    const numbers = numberList(max);

    return pool.filter(clue => {

        const remaining =
            numbers.filter(clue.test);

        return remaining.length > 0
            && remaining.length < numbers.length;
    });
}

// ========================================
// MATHEMATISCHE VALIDIERUNG
// ========================================

function validatePuzzle(candidate, max) {

    if (
        !candidate ||
        candidate.clues.length !== 4
    ) {
        return false;
    }

    let remaining = numberList(max);

    for (
        let i = 0;
        i < candidate.clues.length;
        i++
    ) {

        const clue = candidate.clues[i];

        const next =
            remaining.filter(clue.test);

        // Der Hinweis muss mindestens
        // eine weitere Zahl ausschließen.

        if (next.length >= remaining.length) {
            return false;
        }

        // Die richtige Zahl muss erhalten bleiben.

        if (!next.includes(candidate.answer)) {
            return false;
        }

        // Vor dem letzten Hinweis müssen
        // mindestens zwei Zahlen möglich sein.

        if (i < 3 && next.length < 2) {
            return false;
        }

        // Genügend Zahlen für die
        // verbleibenden Hinweise.

        if (next.length < 4 - i) {
            return false;
        }

        remaining = next;
    }

    // Genau eine richtige Lösung.

    return remaining.length === 1
        && remaining[0] === candidate.answer;
}

// ========================================
// HINWEISE SYSTEMATISCH AUSWÄHLEN
// ========================================

function findClueSequence(
    pool,
    candidates,
    selected = [],
    budget = { remaining: 1500 }
) {

    if (budget.remaining-- <= 0) {
        return null;
    }

    if (selected.length === 4) {

        return candidates.length === 1

            ? selected

            : null;
    }

    const remainingSteps =
        4 - selected.length;

    const usedFamilies = new Set(
        selected.map(clue => clue.family)
    );

    const possible = [];

    for (const clue of pool) {

        // Keine Wiederholung derselben
        // Hinweisfamilie.

        if (usedFamilies.has(clue.family)) {
            continue;
        }

        const filtered =
            candidates.filter(clue.test);

        // Nutzlose Hinweise ablehnen.

        if (
            filtered.length === 0 ||
            filtered.length >= candidates.length
        ) {
            continue;
        }

        if (remainingSteps === 1) {

            if (filtered.length !== 1) {
                continue;
            }

        } else {

            if (
                filtered.length < remainingSteps
            ) {
                continue;
            }
        }

        possible.push({
            clue,
            filtered
        });
    }

    const ordered = shuffle(possible);

    for (const option of ordered) {

        const result = findClueSequence(

            pool,

            option.filtered,

            [...selected, option.clue],

            budget
        );

        if (result) {
            return result;
        }

        if (budget.remaining <= 0) {
            break;
        }
    }

    return null;
}

// ========================================
// RESERVEAUFGABE
// ========================================

function createFallback(max) {

    // Auch die Reserveaufgabe erfüllt
    // alle mathematischen Anforderungen.

    const answer = 12;

    const candidate = {

        answer,

        clues: [

            makeClue(
                "even",
                {},
                n => n % 2 === 0,
                "parity"
            ),

            makeClue(
                "greater",
                { n: 10 },
                n => n > 10,
                "greater"
            ),

            makeClue(
                "smaller",
                { n: 20 },
                n => n < 20,
                "smaller"
            ),

            makeClue(
                "units",
                { n: 2 },
                n => n % 10 === 2,
                "units"
            )
        ]
    };

    return validatePuzzle(candidate, max)

        ? candidate

        : null;
}

// ========================================
// NEUE AUFGABE GENERIEREN
// ========================================

function generatePuzzle(max, level) {

    const numbers = numberList(max);

    for (
        let attempt = 0;
        attempt < 60;
        attempt++
    ) {

        const answer = random(1, max);

        const pool = createCluePool(
            answer,
            max,
            level
        );

        const clues = findClueSequence(
            pool,
            numbers
        );

        if (!clues) {
            continue;
        }

        const candidate = {
            answer,
            clues
        };

        if (!validatePuzzle(candidate, max)) {
            continue;
        }

        const signature = JSON.stringify([

            answer,

            clues.map(clue => [
                clue.key,
                clue.params
            ])
        ]);

        if (signature === previousSignature) {
            continue;
        }

        previousSignature = signature;

        return candidate;
    }

    return createFallback(max);
}

// ========================================
// NEUES SPIEL
// ========================================

function newTask() {

    const max = Number(elements.range.value);

    const level = elements.difficulty.value;

    puzzle = generatePuzzle(max, level);

    excludedNumbers.clear();

    visibleClues = puzzle ? 1 : 0;

    finished = false;
    revealed = false;

    messageKey = "";
    messageType = "";
    messageParams = {};

    if (!puzzle) {

        messageKey = "generationError";
        messageType = "error";
    }

    renderAll();
}

// ========================================
// ZAHLENFELD
// ========================================

function renderGrid() {

    elements.grid.replaceChildren();

    const max = Number(elements.range.value);

    // Kleine Zahlenräume: fünf Spalten.
    // Zahlenraum bis 100: zehn Spalten.

    const columns = max <= 50 ? 5 : 10;

    elements.grid.style.gridTemplateColumns =
        `repeat(${columns}, minmax(0, 1fr))`;

    for (
        let number = 1;
        number <= max;
        number++
    ) {

        const button =
            document.createElement("button");

        button.type = "button";

        button.className = "zahl";

        button.textContent = number;

        if (excludedNumbers.has(number)) {

            button.classList.add("excluded");
        }

        if (
            puzzle &&
            finished &&
            number === puzzle.answer
        ) {

            button.classList.remove("excluded");

            button.classList.add(

                revealed
                    ? "revealed"
                    : "correct"
            );
        }

        button.disabled =
            finished || !puzzle;

        button.setAttribute(
            "aria-pressed",
            String(excludedNumbers.has(number))
        );

        button.addEventListener("click", () => {

            selectNumber(number);
        });

        elements.grid.appendChild(button);
    }
}

// ========================================
// ZAHL AUSWÄHLEN
// ========================================

function selectNumber(number) {

    if (finished || !puzzle) {
        return;
    }

    if (number === puzzle.answer) {

        finished = true;

        revealed = false;

        visibleClues = puzzle.clues.length;

        messageKey = "correct";

        messageType = "success";

        messageParams = {
            n: number
        };

    } else {

        // Falsche Zahlen können manuell
        // ausgeschlossen und wieder aktiviert werden.

        if (excludedNumbers.has(number)) {

            excludedNumbers.delete(number);

        } else {

            excludedNumbers.add(number);
        }
    }

    renderAll();
}

// ========================================
// HINWEISE DARSTELLEN
// ========================================

function renderClues() {

    elements.clues.replaceChildren();

    if (!puzzle) {
        return;
    }

    puzzle.clues
        .slice(0, visibleClues)
        .forEach(clue => {

            const item =
                document.createElement("li");

            item.textContent = translate(
                clue.key,
                clue.params
            );

            elements.clues.appendChild(item);
        });
}

// ========================================
// NÄCHSTER HINWEIS
// ========================================

function nextClue() {

    if (finished || !puzzle) {
        return;
    }

    if (visibleClues < puzzle.clues.length) {

        visibleClues++;
    }

    if (visibleClues === puzzle.clues.length) {

        messageKey = "allClues";
        messageType = "info";
        messageParams = {};
    }

    renderAll();
}

// ========================================
// LÖSUNG ANZEIGEN
// ========================================

function showSolution() {

    if (finished || !puzzle) {
        return;
    }

    finished = true;

    revealed = true;

    visibleClues = puzzle.clues.length;

    messageKey = "solution";

    messageType = "info";

    messageParams = {
        n: puzzle.answer
    };

    renderAll();
}

// ========================================
// ZAHLEN ZURÜCKSETZEN
// ========================================

function resetNumbers() {

    if (finished || !puzzle) {
        return;
    }

    excludedNumbers.clear();

    messageKey = "reset";

    messageType = "info";

    messageParams = {};

    renderAll();
}

// ========================================
// MELDUNGEN
// ========================================

function renderMessage() {

    elements.message.className =
        messageType;

    elements.message.textContent = messageKey

        ? translate(messageKey, messageParams)

        : "";
}

// ========================================
// BUTTONS
// ========================================

function renderButtons() {

    elements.nextClue.disabled =
        !puzzle ||
        finished ||
        visibleClues >= puzzle.clues.length;

    elements.solution.disabled =
        !puzzle || finished;

    elements.reset.disabled =
        !puzzle || finished;
}

// ========================================
// SPIEL DARSTELLEN
// ========================================

function renderAll() {

    renderGrid();

    renderClues();

    renderMessage();

    renderButtons();
}

// ========================================
// EVENTS
// ========================================

elements.newTask.addEventListener(
    "click",
    newTask
);

elements.nextClue.addEventListener(
    "click",
    nextClue
);

elements.solution.addEventListener(
    "click",
    showSolution
);

elements.reset.addEventListener(
    "click",
    resetNumbers
);

elements.range.addEventListener(
    "change",
    newTask
);

elements.difficulty.addEventListener(
    "change",
    newTask
);

// ========================================
// SPIEL STARTEN
// ========================================

setLanguage(language);

newTask();
