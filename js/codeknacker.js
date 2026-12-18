
// ========================================
// CODE-KNACKER – DENKWERKSTATT
// ========================================

"use strict";

// ========================================
// ÜBERSETZUNGEN
// ========================================

const texts = {

    de: {
        rulesTitle: "Spielregeln – So geht’s",
        rulesGoal: "Knacke den geheimen Code! Tippe auf 3, 4 oder 5 verschiedene Ziffern, bis alle Felder gefüllt sind.",
        rulesCheck: "Tippe auf „Code überprüfen“. Vergleiche deine Versuche und probiere es erneut.",
        rulesClassic: "Klassisch: Du siehst, wie viele Ziffern am richtigen Platz stehen.",
        rulesExtended: "Erweitert: Du siehst zusätzlich, wie viele Ziffern am falschen Platz stehen und wie viele im Code fehlen.",
        rulesCounts: "Die Punkte verraten nur die Anzahl. Welche Ziffern gemeint sind, findest du selbst heraus!",
        rulesExample: "Beispiel im erweiterten Modus",
        rulesExact: "2 am richtigen Platz (3 und 7)",
        rulesMisplaced: "1 am falschen Platz (2 gehört ans Ende)",
        rulesAbsent: "1 nicht im Code (9)",
        rulesTip: "Tipp: Wähle „Ziffern ausschließen“ und tippe auf eine Ziffer, um sie zu streichen. Tippe erneut, um sie zurückzuholen. Wähle dann „Ziffern eingeben“.",

        subtitle: "Knacke den geheimen Code!",
        back: "← Logik & Rätsel",
        difficulty: "Schwierigkeit",
        easy: "Leicht – 3 Ziffern",
        medium: "Mittel – 4 Ziffern",
        hard: "Schwer – 5 Ziffern",
        mode: "Spielmodus",
        classic: "Klassisch",
        extended: "Erweitert",
        fullscreen: "⛶ Vollbild",
        exitFullscreen: "⛶ Vollbild verlassen",
        secretCode: "Geheimer Code",
        history: "Bisherige Versuche",
        exact: "Richtige Position",
        misplaced: "Falsche Position",
        absent: "Nicht im Code",
        yourCode: "Deine Kombination",
        enterDigits: "Ziffern eingeben",
        excludeDigits: "Ziffern ausschließen",
        delete: "⌫ Löschen",
        clear: "Eingabe leeren",
        check: "Code überprüfen",
        newGame: "Neue Aufgabe",
        resetExcluded: "Ziffern zurücksetzen",
        solution: "Lösung anzeigen",

        classicRules:
            "Du erfährst, wie viele Ziffern an der richtigen Position stehen. Jede Ziffer kommt höchstens einmal vor.",

        extendedRules:
            "Du erfährst zusätzlich, wie viele richtige Ziffern an einer falschen Position stehen. Jede Ziffer kommt höchstens einmal vor.",

        emptyHistory:
            "Hier erscheinen deine bisherigen Versuche.",

        tryAgain:
            "Noch nicht richtig. Analysiere deine Versuche!",

        duplicate:
            "Diese Kombination hast du bereits ausprobiert.",

        success:
            "🎉 Code geknackt! Anzahl der Versuche: {n}",

        revealed:
            "Der geheime Code wurde aufgedeckt.",

        confirmSolution:
            "Möchtest du die Lösung wirklich anzeigen?",

        confirmNew:
            "Möchtest du eine neue Aufgabe starten?",

        fullscreenError:
            "Der Vollbildmodus ist nicht verfügbar."
    },

    en: {
        rulesTitle: "How to play",
        rulesGoal: "Crack the secret code! Tap 3, 4 or 5 different digits to fill all the boxes.",
        rulesCheck: "Tap “Check code”. Compare your guesses and try again.",
        rulesClassic: "Classic: See how many digits are in the right place.",
        rulesExtended: "Extended: Also see how many digits are in the wrong place and how many are missing from the code.",
        rulesCounts: "The dots only tell you how many. You work out which digits they mean!",
        rulesExample: "Example in extended mode",
        rulesExact: "2 in the right place (3 and 7)",
        rulesMisplaced: "1 in the wrong place (2 goes last)",
        rulesAbsent: "1 missing from the code (9)",
        rulesTip: "Tip: Choose “Exclude digits” and tap a digit to cross it out. Tap it again to bring it back. Then choose “Enter digits”.",

        subtitle: "Crack the secret code!",
        back: "← Logic & Puzzles",
        difficulty: "Difficulty",
        easy: "Easy – 3 digits",
        medium: "Medium – 4 digits",
        hard: "Hard – 5 digits",
        mode: "Game mode",
        classic: "Classic",
        extended: "Extended",
        fullscreen: "⛶ Fullscreen",
        exitFullscreen: "⛶ Exit fullscreen",
        secretCode: "Secret code",
        history: "Previous attempts",
        exact: "Correct position",
        misplaced: "Wrong position",
        absent: "Not in the code",
        yourCode: "Your combination",
        enterDigits: "Enter digits",
        excludeDigits: "Exclude digits",
        delete: "⌫ Delete",
        clear: "Clear input",
        check: "Check code",
        newGame: "New game",
        resetExcluded: "Reset digits",
        solution: "Show solution",

        classicRules:
            "Find out how many digits are in the correct position. Each digit appears at most once.",

        extendedRules:
            "Also find out how many correct digits are in the wrong position. Each digit appears at most once.",

        emptyHistory:
            "Your previous attempts will appear here.",

        tryAgain:
            "Not quite right. Analyse your attempts!",

        duplicate:
            "You have already tried this combination.",

        success:
            "🎉 Code cracked! Number of attempts: {n}",

        revealed:
            "The secret code has been revealed.",

        confirmSolution:
            "Do you really want to reveal the solution?",

        confirmNew:
            "Do you want to start a new game?",

        fullscreenError:
            "Fullscreen mode is not available."
    },

    uk: {
        rulesTitle: "Правила гри",
        rulesGoal: "Розгадай секретний код! Натисни на 3, 4 або 5 різних цифр, щоб заповнити всі клітинки.",
        rulesCheck: "Натисни «Перевірити код». Порівняй свої спроби та спробуй ще раз.",
        rulesClassic: "Класичний режим показує, скільки цифр стоять на своїх місцях.",
        rulesExtended: "Розширений режим також показує, скільки цифр стоять не на своїх місцях і скількох у коді немає.",
        rulesCounts: "Крапки показують лише кількість. З’ясуй, про які саме цифри йдеться!",
        rulesExample: "Приклад у розширеному режимі",
        rulesExact: "2 на своїх місцях (3 і 7)",
        rulesMisplaced: "1 не на своєму місці (2 має стояти в кінці)",
        rulesAbsent: "1 немає в коді (9)",
        rulesTip: "Порада. Вибери «Виключити цифри» й натисни на цифру, щоб закреслити її. Натисни ще раз, щоб повернути її. Потім вибери «Ввести цифри».",

        subtitle: "Розгадай секретний код!",
        back: "← Логіка та головоломки",
        difficulty: "Складність",
        easy: "Легкий – 3 цифри",
        medium: "Середній – 4 цифри",
        hard: "Складний – 5 цифр",
        mode: "Режим гри",
        classic: "Класичний",
        extended: "Розширений",
        fullscreen: "⛶ На весь екран",
        exitFullscreen: "⛶ Вийти з повноекранного режиму",
        secretCode: "Секретний код",
        history: "Попередні спроби",
        exact: "Правильна позиція",
        misplaced: "Неправильна позиція",
        absent: "Немає в коді",
        yourCode: "Твоя комбінація",
        enterDigits: "Ввести цифри",
        excludeDigits: "Виключити цифри",
        delete: "⌫ Видалити",
        clear: "Очистити",
        check: "Перевірити код",
        newGame: "Нове завдання",
        resetExcluded: "Відновити цифри",
        solution: "Показати розв'язок",

        classicRules:
            "Дізнайся, скільки цифр стоять на правильних позиціях. Кожна цифра зустрічається не більше одного разу.",

        extendedRules:
            "Додатково дізнайся, скільки правильних цифр стоять на неправильних позиціях. Цифри не повторюються.",

        emptyHistory:
            "Тут з'являтимуться твої попередні спроби.",

        tryAgain:
            "Ще не правильно. Проаналізуй свої спроби!",

        duplicate:
            "Ти вже перевіряв цю комбінацію.",

        success:
            "🎉 Код розгадано! Кількість спроб: {n}",

        revealed:
            "Секретний код відкрито.",

        confirmSolution:
            "Ти справді хочеш побачити розв'язок?",

        confirmNew:
            "Ти хочеш почати нову гру?",

        fullscreenError:
            "Повноекранний режим недоступний."
    }
};

// ========================================
// HTML-ELEMENTE
// ========================================

const elements = {

    game: document.getElementById("game"),
    difficulty: document.getElementById("difficulty"),
    mode: document.getElementById("mode"),

    secretCode: document.getElementById("secret-code"),
    currentCode: document.getElementById("current-code"),

    rules: document.getElementById("rules"),

    history: document.getElementById("attempt-history"),
    counter: document.getElementById("attempt-counter"),

    keyboard: document.getElementById("number-keyboard"),

    enterMode: document.getElementById("enter-mode"),
    excludeMode: document.getElementById("exclude-mode"),

    deleteDigit: document.getElementById("delete-digit"),
    clearCode: document.getElementById("clear-code"),
    checkCode: document.getElementById("check-code"),

    newGame: document.getElementById("new-game"),
    resetExcluded: document.getElementById("reset-excluded"),
    showSolution: document.getElementById("show-solution"),

    fullscreen: document.getElementById("fullscreen"),
    feedback: document.getElementById("feedback"),

    misplacedLegend:
        document.getElementById("misplaced-legend"),

    absentLegend:
        document.getElementById("absent-legend")
};

// ========================================
// SPIELSTATUS
// ========================================

let language = "de";

try {
    const savedLanguage =
        localStorage.getItem("denkwerkstatt-language");

    if (texts[savedLanguage]) {
        language = savedLanguage;
    }
} catch (error) {
    // Spiel funktioniert auch ohne LocalStorage.
}

let codeLength = 3;
let gameMode = "classic";

let secretCode = [];
let currentCode = [];
let attempts = [];

let excludedDigits = new Set();

let keyboardMode = "enter";

let gameFinished = false;
let gameSolved = false;

let feedbackKey = "";
let feedbackType = "";

// ========================================
// SPRACHE
// ========================================

function translate(key) {

    return texts[language][key]
        || texts.de[key]
        || key;
}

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
    } catch (error) {
        // Sprache bleibt für die aktuelle Seite erhalten.
    }

    document.documentElement.lang = language;

    document.querySelectorAll("[data-text]")
        .forEach(element => {

            const key = element.dataset.text;

            element.textContent = translate(key);
        });

    document.querySelectorAll("[data-language]")
        .forEach(button => {

            const active =
                button.dataset.language === language;

            button.classList.toggle("active", active);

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
// CODE GENERIEREN
// ========================================

function generateSecretCode(length) {

    const digits = [
        0, 1, 2, 3, 4,
        5, 6, 7, 8, 9
    ];

    // Fisher-Yates Shuffle

    for (let i = digits.length - 1; i > 0; i--) {

        const j = Math.floor(
            Math.random() * (i + 1)
        );

        [digits[i], digits[j]] =
            [digits[j], digits[i]];
    }

    return digits.slice(0, length);
}

// ========================================
// NEUES SPIEL
// ========================================

score.configure(startNewGame);
function startNewGame() {
    score.begin();

    codeLength = Number(elements.difficulty.value);

    gameMode = elements.mode.value;

    secretCode = generateSecretCode(codeLength);

    currentCode = [];

    attempts = [];

    excludedDigits.clear();

    keyboardMode = "enter";

    gameFinished = false;
    gameSolved = false;

    feedbackKey = "";
    feedbackType = "";

    renderAll();
}

function confirmNewGame() {

    const gameInProgress =
        !gameFinished &&
        (
            attempts.length > 0 ||
            currentCode.length > 0 ||
            excludedDigits.size > 0
        );

    if (gameInProgress) {

        return window.confirm(
            translate("confirmNew")
        );
    }

    return true;
}

// ========================================
// GEHEIMER CODE
// ========================================

function renderSecretCode() {

    elements.secretCode.replaceChildren();

    secretCode.forEach(digit => {

        const box = document.createElement("div");

        box.className = "secret-digit";

        box.textContent = gameFinished
            ? digit
            : "?";

        if (gameSolved) {

            box.classList.add("solved");

        } else if (gameFinished) {

            box.classList.add("revealed");
        }

        elements.secretCode.appendChild(box);
    });
}

// ========================================
// AKTUELLE KOMBINATION
// ========================================

function renderCurrentCode() {

    elements.currentCode.replaceChildren();

    for (let i = 0; i < codeLength; i++) {

        const box = document.createElement("button");

        box.type = "button";
        box.className = "current-digit";

        const digit = currentCode[i];

        if (digit !== undefined) {

            box.textContent = digit;

            box.classList.add("filled");

        } else {

            box.textContent = "–";
        }

        if (
            i === currentCode.length &&
            !gameFinished
        ) {

            box.classList.add("next");
        }

        box.disabled =
            gameFinished ||
            digit === undefined;

        box.addEventListener("click", () => {

            if (gameFinished) {
                return;
            }

            currentCode.splice(i, 1);

            clearFeedback();

            renderInput();
        });

        elements.currentCode.appendChild(box);
    }
}

// ========================================
// ZIFFERNTASTATUR
// ========================================

function renderKeyboard() {

    elements.keyboard.replaceChildren();

    for (let digit = 0; digit <= 9; digit++) {

        const button = document.createElement("button");

        button.type = "button";

        button.className = "number-key";

        button.textContent = digit;

        const isExcluded =
            excludedDigits.has(digit);

        const isUsed =
            currentCode.includes(digit);

        if (isExcluded) {

            button.classList.add("excluded");
        }

        if (isUsed) {

            button.classList.add("used");
        }

        if (gameFinished) {

            button.disabled = true;

        } else if (keyboardMode === "enter") {

            button.disabled =
                isExcluded ||
                isUsed ||
                currentCode.length >= codeLength;
        }

        button.addEventListener("click", () => {

            handleDigit(digit);
        });

        elements.keyboard.appendChild(button);
    }
}

function handleDigit(digit) {

    if (gameFinished) {
        return;
    }

    if (keyboardMode === "exclude") {

        if (excludedDigits.has(digit)) {

            excludedDigits.delete(digit);

        } else {

            excludedDigits.add(digit);

            currentCode = currentCode.filter(
                value => value !== digit
            );
        }

    } else {

        if (
            currentCode.length >= codeLength ||
            currentCode.includes(digit) ||
            excludedDigits.has(digit)
        ) {
            return;
        }

        score.move();
        currentCode.push(digit);
    }

    clearFeedback();

    renderInput();
}

// ========================================
// TASTATURMODUS
// ========================================

function setKeyboardMode(mode) {

    if (gameFinished) {
        return;
    }

    keyboardMode = mode;

    renderInput();
}

function renderKeyboardMode() {

    elements.enterMode.classList.toggle(
        "active",
        keyboardMode === "enter"
    );

    elements.excludeMode.classList.toggle(
        "active",
        keyboardMode === "exclude"
    );

    elements.enterMode.setAttribute(
        "aria-pressed",
        String(keyboardMode === "enter")
    );

    elements.excludeMode.setAttribute(
        "aria-pressed",
        String(keyboardMode === "exclude")
    );

    elements.enterMode.disabled = gameFinished;

    elements.excludeMode.disabled = gameFinished;
}

// ========================================
// CODE AUSWERTEN
// ========================================

function evaluateCode(guess) {

    let exact = 0;
    let misplaced = 0;

    guess.forEach((digit, index) => {

        if (digit === secretCode[index]) {

            exact++;

        } else if (secretCode.includes(digit)) {

            misplaced++;
        }
    });

    return {

        exact: exact,

        misplaced: misplaced,

        absent: codeLength - exact - misplaced
    };
}

function checkCode() {

    if (
        gameFinished ||
        currentCode.length !== codeLength
    ) {
        return;
    }

    const combination = currentCode.join("");

    const alreadyTried = attempts.some(
        attempt =>
            attempt.digits.join("") === combination
    );

    if (alreadyTried) {

        setFeedback("duplicate", "error");

        return;
    }

    const result = evaluateCode(currentCode);

    attempts.push({

        digits: [...currentCode],

        exact: result.exact,

        misplaced: result.misplaced,

        absent: result.absent
    });

    if (result.exact === codeLength) {

        gameFinished = true;
        score.finish();
        gameSolved = true;

        setFeedback("success", "success");

    } else {

        currentCode = [];

        keyboardMode = "enter";

        setFeedback("tryAgain", "info");
    }

    renderAll();

    elements.history.scrollTop =
        elements.history.scrollHeight;
}

// ========================================
// ERGEBNISANZEIGE
// ========================================

function createResultItem(type, count) {

    const item = document.createElement("div");

    item.className = `result-item ${type}`;

    const dot = document.createElement("span");

    dot.className = `result-dot ${type}`;

    const number = document.createElement("span");

    number.textContent = count;

    item.title = `${translate(type)}: ${count}`;

    item.setAttribute(
        "aria-label",
        `${translate(type)}: ${count}`
    );

    item.append(dot, number);

    return item;
}

// ========================================
// VERSUCHSHISTORIE
// ========================================

function renderHistory() {

    const previousScroll = elements.history.scrollTop;

    elements.history.replaceChildren();

    elements.counter.textContent = attempts.length;

    if (attempts.length === 0) {

        const empty = document.createElement("div");

        empty.className = "empty-history";

        empty.textContent = translate("emptyHistory");

        elements.history.appendChild(empty);

        return;
    }

    attempts.forEach((attempt, index) => {

        const row = document.createElement("div");

        row.className = "attempt-row";

        if (attempt.exact === codeLength) {

            row.classList.add("success");
        }

        // Nummer des Versuchs

        const number = document.createElement("span");

        number.className = "attempt-number";

        number.textContent = `${index + 1}.`;

        // Eingegebene Ziffern

        const digits = document.createElement("div");

        digits.className = "attempt-digits";

        attempt.digits.forEach(digit => {

            const box = document.createElement("div");

            box.className = "attempt-digit";

            box.textContent = digit;

            digits.appendChild(box);
        });

        // Ergebnis

        const results = document.createElement("div");

        results.className = "attempt-results";

        results.appendChild(
            createResultItem("exact", attempt.exact)
        );

        // Nur im erweiterten Modus sichtbar

        if (gameMode === "extended") {

            results.appendChild(
                createResultItem(
                    "misplaced",
                    attempt.misplaced
                )
            );

            results.appendChild(
                createResultItem(
                    "absent",
                    attempt.absent
                )
            );
        }

        row.append(number, digits, results);

        elements.history.appendChild(row);
    });

    elements.history.scrollTop = previousScroll;
}

// ========================================
// REGELN UND LEGENDE
// ========================================

function renderRules() {

    elements.rules.textContent = translate(

        gameMode === "classic"

            ? "classicRules"

            : "extendedRules"
    );

    elements.misplacedLegend.hidden =
        gameMode === "classic";

    elements.absentLegend.hidden =
        gameMode === "classic";
}

// ========================================
// RÜCKMELDUNGEN
// ========================================

function setFeedback(key, type = "") {

    feedbackKey = key;

    feedbackType = type;

    renderFeedback();
}

function clearFeedback() {

    feedbackKey = "";

    feedbackType = "";

    renderFeedback();
}

function renderFeedback() {

    elements.feedback.className = "code-feedback";

    if (feedbackType) {

        elements.feedback.classList.add(feedbackType);
    }

    elements.feedback.textContent = feedbackKey

        ? translate(feedbackKey).replace(
            "{n}",
            attempts.length
        )

        : "";
}

// ========================================
// BUTTONS AKTUALISIEREN
// ========================================

function renderButtons() {

    elements.checkCode.disabled =
        gameFinished ||
        currentCode.length !== codeLength;

    elements.deleteDigit.disabled =
        gameFinished ||
        currentCode.length === 0;

    elements.clearCode.disabled =
        gameFinished ||
        currentCode.length === 0;

    elements.showSolution.disabled =
        gameFinished;

    elements.resetExcluded.disabled =
        gameFinished ||
        excludedDigits.size === 0;
}

// ========================================
// EINGABE AKTUALISIEREN
// ========================================

function renderInput() {

    renderCurrentCode();

    renderKeyboard();

    renderKeyboardMode();

    renderButtons();
}

// ========================================
// GESAMTES SPIEL AKTUALISIEREN
// ========================================

function renderAll() {

    renderSecretCode();

    renderHistory();

    renderRules();

    renderInput();

    renderFeedback();

    renderFullscreenButton();
}

// ========================================
// LÖSUNG ANZEIGEN
// ========================================

function showSolution() {

    if (gameFinished) {
        return;
    }

    if (
        !window.confirm(
            translate("confirmSolution")
        )
    ) {
        return;
    }

    score.reveal();
    gameFinished = true;

    gameSolved = false;

    currentCode = [];

    setFeedback("revealed", "info");

    renderAll();
}

// ========================================
// VOLLBILDMODUS
// ========================================

async function toggleFullscreen() {

    try {

        if (document.fullscreenElement) {

            await document.exitFullscreen();

        } else {

            await elements.game.requestFullscreen();
        }

    } catch (error) {

        setFeedback("fullscreenError", "error");
    }
}

function renderFullscreenButton() {

    elements.fullscreen.textContent = translate(

        document.fullscreenElement

            ? "exitFullscreen"

            : "fullscreen"
    );
}

document.addEventListener(
    "fullscreenchange",
    renderFullscreenButton
);

// ========================================
// BUTTON EVENTS
// ========================================

elements.enterMode.addEventListener(
    "click",
    () => setKeyboardMode("enter")
);

elements.excludeMode.addEventListener(
    "click",
    () => setKeyboardMode("exclude")
);

elements.deleteDigit.addEventListener("click", () => {

    if (gameFinished) {
        return;
    }

    currentCode.pop();

    clearFeedback();

    renderInput();
});

elements.clearCode.addEventListener("click", () => {

    if (gameFinished) {
        return;
    }

    currentCode = [];

    clearFeedback();

    renderInput();
});

elements.checkCode.addEventListener(
    "click",
    checkCode
);

elements.newGame.addEventListener("click", () => {

    if (confirmNewGame()) {

        startNewGame();
    }
});

elements.resetExcluded.addEventListener("click", () => {

    if (gameFinished) {
        return;
    }

    excludedDigits.clear();

    keyboardMode = "enter";

    renderInput();
});

elements.showSolution.addEventListener(
    "click",
    showSolution
);

elements.fullscreen.addEventListener(
    "click",
    toggleFullscreen
);

// ========================================
// EINSTELLUNGEN ÄNDERN
// ========================================

elements.difficulty.addEventListener("change", () => {

    if (confirmNewGame()) {

        startNewGame();

    } else {

        elements.difficulty.value = String(codeLength);
    }
});

elements.mode.addEventListener("change", () => {

    if (confirmNewGame()) {

        startNewGame();

    } else {

        elements.mode.value = gameMode;
    }
});

// ========================================
// PHYSISCHE TASTATUR
// ========================================

document.addEventListener("keydown", event => {

    if (
        gameFinished ||
        event.ctrlKey ||
        event.altKey ||
        event.metaKey ||
        event.repeat
    ) {
        return;
    }

    const tag = event.target.tagName;

    if (
        ["INPUT", "SELECT", "TEXTAREA"].includes(tag) ||
        event.target.isContentEditable
    ) {
        return;
    }

    if (/^[0-9]$/.test(event.key)) {

        event.preventDefault();

        handleDigit(Number(event.key));

    } else if (event.key === "Backspace") {

        event.preventDefault();

        currentCode.pop();

        clearFeedback();

        renderInput();

    } else if (event.key === "Delete") {

        event.preventDefault();

        currentCode = [];

        clearFeedback();

        renderInput();

    } else if (
        event.key === "Enter" &&
        tag !== "BUTTON" &&
        tag !== "SUMMARY"
    ) {

        event.preventDefault();

        checkCode();
    }
});

// ========================================
// SPIEL STARTEN
// ========================================

startNewGame();

setLanguage(language);
