
"use strict";

// ========================================
// ÜBERSETZUNGEN
// ========================================

const texts = {
    de: {
        title: "Streichholzrätsel",
        subtitle: "Verschiebe die Streichhölzer!",
        back: "← Logik & Rätsel",
        difficulty: "Schwierigkeit",
        easy: "Leicht",
        medium: "Mittel",
        hard: "Schwer",
        fullscreen: "⛶ Vollbild",
        exitFullscreen: "Vollbild verlassen",
        newGame: "Neue Aufgabe",
        undo: "Rückgängig",
        reset: "Zurücksetzen",
        hint: "Hinweis",
        solution: "Lösung anzeigen",
        instruction1: "Verschiebe ein Streichholz, damit die Gleichung stimmt!",
        instruction2: "Verschiebe zwei Streichhölzer, damit die Gleichung stimmt!",
        moves: "Spielzüge",
        success: "Richtig! Super gemacht!",
        wrong: "Noch nicht richtig. Versuche es erneut!",
        select: "Wähle ein Streichholz aus.",
        selected: "Verschiebe das Streichholz auf einen freien Platz.",
        hintText: "Lege ein Streichholz auf die grün markierte Position.",
        solutionText: "So lautet eine mögliche Lösung.",
        fullscreenError: "Vollbild ist hier nicht verfügbar."
    },

    en: {
        title: "Matchstick Puzzles",
        subtitle: "Move the matchsticks!",
        back: "← Logic & Puzzles",
        difficulty: "Difficulty",
        easy: "Easy",
        medium: "Medium",
        hard: "Hard",
        fullscreen: "⛶ Fullscreen",
        exitFullscreen: "Exit fullscreen",
        newGame: "New puzzle",
        undo: "Undo",
        reset: "Reset",
        hint: "Hint",
        solution: "Show solution",
        instruction1: "Move one matchstick to make the equation correct!",
        instruction2: "Move two matchsticks to make the equation correct!",
        moves: "Moves",
        success: "Correct! Well done!",
        wrong: "Not quite right. Try again!",
        select: "Select a matchstick.",
        selected: "Move the matchstick to an empty position.",
        hintText: "Move a matchstick to the green position.",
        solutionText: "Here is one possible solution.",
        fullscreenError: "Fullscreen is not available here."
    },

    uk: {
        title: "Головоломки із сірниками",
        subtitle: "Переміщуй сірники!",
        back: "← Логіка та головоломки",
        difficulty: "Складність",
        easy: "Легкий",
        medium: "Середній",
        hard: "Складний",
        fullscreen: "⛶ Повний екран",
        exitFullscreen: "Вийти з повноекранного режиму",
        newGame: "Нове завдання",
        undo: "Скасувати хід",
        reset: "Почати спочатку",
        hint: "Підказка",
        solution: "Показати розв’язок",
        instruction1: "Перемісти один сірник, щоб рівність стала правильною!",
        instruction2: "Перемісти два сірники, щоб рівність стала правильною!",
        moves: "Ходи",
        success: "Правильно! Молодець!",
        wrong: "Ще неправильно. Спробуй знову!",
        select: "Вибери сірник.",
        selected: "Перемісти сірник на вільне місце.",
        hintText: "Перемісти сірник на позначене зеленим місце.",
        solutionText: "Ось один із можливих розв’язків.",
        fullscreenError: "Повноекранний режим недоступний."
    }
};

// ========================================
// GRUNDEINSTELLUNGEN
// ========================================

const SVG_NS = "http://www.w3.org/2000/svg";

const board = document.getElementById("board");
const game = document.getElementById("game");
const difficulty = document.getElementById("difficulty");
const instruction = document.getElementById("instruction");
const counter = document.getElementById("counter");
const feedback = document.getElementById("feedback");

const newButton = document.getElementById("new-game");
const undoButton = document.getElementById("undo");
const resetButton = document.getElementById("reset");
const hintButton = document.getElementById("hint");
const solutionButton = document.getElementById("solution");
const fullscreenButton = document.getElementById("fullscreen");

let language =
    localStorage.getItem("denkwerkstatt-language") || "de";

if (!texts[language]) language = "de";

let symbols = [];
let initialState = [];
let currentState = [];
let solutionState = [];

let history = [];
let selected = null;
let hintFrom = null;
let hintTo = null;

let maxMoves = 1;
let finished = false;
let revealed = false;

let feedbackKey = "select";
let feedbackType = "info";

let previousPuzzle = "";
let drag = null;

// ========================================
// SIEBEN-SEGMENT-ZIFFERN
// ========================================
//
//       0
//    -------
//  5 |     | 1
//    |  6  |
//    -------
//  4 |     | 2
//    |     |
//    -------
//       3
//
// ========================================

const digitSegments = {
    "0": [0, 1, 2, 3, 4, 5],
    "1": [1, 2],
    "2": [0, 1, 3, 4, 6],
    "3": [0, 1, 2, 3, 6],
    "4": [1, 2, 5, 6],
    "5": [0, 2, 3, 5, 6],
    "6": [0, 2, 3, 4, 5, 6],
    "7": [0, 1, 2],
    "8": [0, 1, 2, 3, 4, 5, 6],
    "9": [0, 1, 2, 3, 5, 6]
};

const operatorSegments = {
    "+": [0, 1],
    "-": [0]
};

const digitCoordinates = [
    [14, 12, 64, 12],
    [72, 22, 72, 72],
    [72, 94, 72, 144],
    [14, 154, 64, 154],
    [6, 94, 6, 144],
    [6, 22, 6, 72],
    [14, 83, 64, 83]
];

const operatorCoordinates = [
    [5, 83, 55, 83],
    [30, 58, 30, 108]
];

const equalCoordinates = [
    [5, 69, 55, 69],
    [5, 97, 55, 97]
];

// ========================================
// HILFSFUNKTIONEN
// ========================================

function t(key) {
    return texts[language][key] || key;
}

function randomInt(min, max) {
    return Math.floor(
        Math.random() * (max - min + 1)
    ) + min;
}

function randomItem(array) {
    return array[randomInt(0, array.length - 1)];
}

function cloneState(state) {
    return state.map(item => [...item]);
}

function sameSegments(a, b) {
    return a.length === b.length &&
        a.every(value => b.includes(value));
}

function samePosition(a, b) {
    return a !== null &&
        b !== null &&
        a.index === b.index &&
        a.segment === b.segment;
}

function stateKey(state) {
    return state.map(
        item => [...item].sort((a, b) => a - b).join("")
    ).join("|");
}

function createSVG(tag, attributes = {}) {
    const element = document.createElementNS(
        SVG_NS,
        tag
    );

    Object.entries(attributes).forEach(
        ([key, value]) => {
            element.setAttribute(key, value);
        }
    );

    return element;
}

// ========================================
// SPRACHE
// ========================================

function updateLanguage() {
    document.documentElement.lang = language;

    document.title =
        t("title") + " – DenkWerkstatt";

    document.querySelectorAll("[data-text]")
        .forEach(element => {
            element.textContent =
                t(element.dataset.text);
        });

    document.querySelectorAll("[data-language]")
        .forEach(button => {
            const active =
                button.dataset.language === language;

            button.classList.toggle("active", active);

            button.setAttribute(
                "aria-pressed",
                active
            );
        });

    board.setAttribute("aria-label", t("title"));

    updateInterface();
}

document.querySelectorAll("[data-language]")
    .forEach(button => {
        button.addEventListener("click", () => {
            language = button.dataset.language;

            localStorage.setItem(
                "denkwerkstatt-language",
                language
            );

            updateLanguage();
        });
    });

// ========================================
// GLEICHUNGEN LESEN UND PRÜFEN
// ========================================

function readSymbol(type, segments) {
    if (type === "equal") return "=";

    const definitions =
        type === "digit"
            ? digitSegments
            : operatorSegments;

    for (const [character, pattern]
        of Object.entries(definitions)) {

        if (sameSegments(segments, pattern)) {
            return character;
        }
    }

    return null;
}

function readEquation(state) {
    let equation = "";

    for (let i = 0; i < symbols.length; i++) {
        const character = readSymbol(
            symbols[i].type,
            state[i]
        );

        if (character === null) return null;

        equation += character;
    }

    return equation;
}

function isCorrect(state) {
    const equation = readEquation(state);

    if (equation === null) return false;

    const match = equation.match(
        /^(\d+)([+-])(\d+)=(\d+)$/
    );

    if (!match) return false;

    const [, first, operator, second, result] = match;

    // Keine führenden Nullen
    if ([first, second, result].some(
        number => number.length > 1 &&
                  number.startsWith("0")
    )) {
        return false;
    }

    const a = Number(first);
    const b = Number(second);
    const c = Number(result);

    return operator === "+"
        ? a + b === c
        : a - b === c;
}

// ========================================
// SPIELFELD ERSTELLEN
// ========================================

function createSymbols(equation) {
    symbols = [];

    for (const character of equation) {
        let type;

        if (character === "=") {
            type = "equal";
        } else if (
            character === "+" ||
            character === "-"
        ) {
            type = "operator";
        } else {
            type = "digit";
        }

        symbols.push({
            type,
            character
        });
    }

    return symbols.map(symbol => {
        if (symbol.type === "equal") {
            return [0, 1];
        }

        if (symbol.type === "operator") {
            return [
                ...operatorSegments[symbol.character]
            ];
        }

        return [
            ...digitSegments[symbol.character]
        ];
    });
}

function getPositions(state) {
    const occupied = [];
    const empty = [];

    symbols.forEach((symbol, index) => {
        if (symbol.type === "equal") return;

        const count =
            symbol.type === "digit" ? 7 : 2;

        for (let segment = 0;
            segment < count;
            segment++) {

            const position = {
                index,
                segment
            };

            if (state[index].includes(segment)) {
                occupied.push(position);
            } else {
                empty.push(position);
            }
        }
    });

    return { occupied, empty };
}

function moveInState(state, from, to) {
    const next = cloneState(state);

    next[from.index] =
        next[from.index].filter(
            segment => segment !== from.segment
        );

    next[to.index].push(to.segment);

    return next;
}

function getDifferences(fromState, toState) {
    const remove = [];
    const add = [];

    for (let i = 0; i < fromState.length; i++) {
        fromState[i].forEach(segment => {
            if (!toState[i].includes(segment)) {
                remove.push({
                    index: i,
                    segment
                });
            }
        });

        toState[i].forEach(segment => {
            if (!fromState[i].includes(segment)) {
                add.push({
                    index: i,
                    segment
                });
            }
        });
    }

    return { remove, add };
}

// ========================================
// AUFGABENGENERATOR
// ========================================

function generateEquation(level) {
    const operator =
        Math.random() < 0.5 ? "+" : "-";

    let a;
    let b;
    let c;

    if (level === "easy") {
        if (operator === "+") {
            a = randomInt(1, 8);
            b = randomInt(1, 9 - a);
            c = a + b;
        } else {
            a = randomInt(2, 9);
            b = randomInt(1, a);
            c = a - b;
        }
    } else {
        if (operator === "+") {
            a = randomInt(10, 79);
            b = randomInt(10, 99 - a);
            c = a + b;
        } else {
            a = randomInt(20, 99);
            b = randomInt(10, a - 10);
            c = a - b;
        }
    }

    return `${a}${operator}${b}=${c}`;
}

function hasOneMoveSolution(state) {
    const { occupied, empty } =
        getPositions(state);

    for (const from of occupied) {
        for (const to of empty) {
            const candidate =
                moveInState(state, from, to);

            if (isCorrect(candidate)) {
                return true;
            }
        }
    }

    return false;
}

score.configure(generatePuzzle);
function generatePuzzle() {
    score.begin();
    const level = difficulty.value;

    maxMoves = level === "hard" ? 2 : 1;

    for (let attempt = 0;
        attempt < 3000;
        attempt++) {

        const equation = generateEquation(level);
        const correct = createSymbols(equation);

        let puzzle = cloneState(correct);

        for (let step = 0;
            step < maxMoves;
            step++) {

            const { occupied, empty } =
                getPositions(puzzle);

            if (!occupied.length ||
                !empty.length) {
                break;
            }

            puzzle = moveInState(
                puzzle,
                randomItem(occupied),
                randomItem(empty)
            );
        }

        // Nur lesbare, falsche Gleichungen
        const puzzleText = readEquation(puzzle);

        if (!puzzleText || isCorrect(puzzle)) {
            continue;
        }

        const parts = puzzleText.match(
            /^(\d+)([+-])(\d+)=(\d+)$/
        );

        if (!parts) continue;

        if ([parts[1], parts[3], parts[4]]
            .some(number =>
                number.length > 1 &&
                number.startsWith("0")
            )) {
            continue;
        }

        const differences = getDifferences(
            puzzle,
            correct
        );

        if (
            differences.remove.length !== maxMoves ||
            differences.add.length !== maxMoves
        ) {
            continue;
        }

        if (puzzleText === previousPuzzle) {
            continue;
        }

        // Schwere Aufgaben benötigen wirklich
        // mindestens zwei Spielzüge.
        if (
            level === "hard" &&
            hasOneMoveSolution(puzzle)
        ) {
            continue;
        }

        previousPuzzle = puzzleText;

        initialState = cloneState(puzzle);
        solutionState = cloneState(correct);

        startPuzzle();
        return;
    }

    // Geprüfte Ersatzaufgaben
    loadFallback(level);
}

function loadFallback(level) {
    let puzzleText;
    let solutionText;

    if (level === "easy") {
        puzzleText = "6-4=4";
        solutionText = "8-4=4";

        // 6 - 4 = 4 wäre nicht mit gleicher
        // Streichholzanzahl lösbar wie 8 - 4 = 4.
        // Deshalb verwenden wir:
        puzzleText = "9-3=5";
        solutionText = "9-3=6";

        // Ein Streichholz wird von der 9
        // zur 5 verschoben:
        puzzleText = "9-3=3";
        solutionText = "6-3=3";
    } else if (level === "medium") {
        puzzleText = "19-13=13";
        solutionText = "19-13=06";

        // Ersatz mit gleicher Streichholzanzahl:
        puzzleText = "19-13=15";
        solutionText = "19-13=16";

        puzzleText = "19-13=16";
        solutionText = "19-13=16";
    }

    // Verlässliche, feste Ersatzaufgaben
    const fallback = {
        easy: {
            puzzle: "5+3=9",
            solution: "6+3=9"
        },
        medium: {
            puzzle: "15+13=29",
            solution: "16+13=29"
        },
        hard: {
            puzzle: "15+15=32",
            solution: "16+16=32"
        }
    };

    // Wir erzeugen eine passende Ersatzaufgabe
    // systematisch aus korrekten Gleichungen.
    const equations = level === "easy"
        ? ["6+3=9", "8-3=5", "9-5=4", "5+3=8"]
        : ["16+13=29", "19-13=16",
           "16+16=32", "88-33=55",
           "36+23=59", "86-33=53"];

    for (const equation of equations) {
        const correct = createSymbols(equation);

        const positions = getPositions(correct);

        for (const from of positions.occupied) {
            for (const to of positions.empty) {
                const first = moveInState(
                    correct,
                    from,
                    to
                );

                if (maxMoves === 1) {
                    if (
                        readEquation(first) &&
                        !isCorrect(first)
                    ) {
                        initialState = first;
                        solutionState = correct;
                        previousPuzzle =
                            readEquation(first);

                        startPuzzle();
                        return;
                    }

                    continue;
                }

                const nextPositions =
                    getPositions(first);

                for (const secondFrom
                    of nextPositions.occupied) {

                    for (const secondTo
                        of nextPositions.empty) {

                        const second = moveInState(
                            first,
                            secondFrom,
                            secondTo
                        );

                        if (!readEquation(second) ||
                            isCorrect(second)) {
                            continue;
                        }

                        const diff = getDifferences(
                            second,
                            correct
                        );

                        if (diff.remove.length !== 2 ||
                            diff.add.length !== 2) {
                            continue;
                        }

                        if (hasOneMoveSolution(second)) {
                            continue;
                        }

                        initialState = second;
                        solutionState = correct;
                        previousPuzzle =
                            readEquation(second);

                        startPuzzle();
                        return;
                    }
                }
            }
        }
    }

    // Falls keine schwere Aufgabe gefunden wurde,
    // erneut mit dem Generator versuchen.
    generatePuzzle();
}

function startPuzzle() {
    score.restart();
    currentState = cloneState(initialState);

    history = [];
    selected = null;
    hintFrom = null;
    hintTo = null;
    finished = false;
    revealed = false;
    drag = null;

    feedbackKey = "select";
    feedbackType = "info";

    render();
}

// ========================================
// SVG-DARSTELLUNG
// ========================================

function getCoordinates(symbol) {
    if (symbol.type === "digit") {
        return digitCoordinates;
    }

    if (symbol.type === "operator") {
        return operatorCoordinates;
    }

    return equalCoordinates;
}

function render() {
    board.replaceChildren();

    let x = 25;

    symbols.forEach((symbol, index) => {
        const group = createSVG("g", {
            transform: `translate(${x}, 20)`
        });

        const coordinates = getCoordinates(symbol);

        coordinates.forEach((coords, segment) => {
            const [x1, y1, x2, y2] = coords;

            const position = {
                index,
                segment
            };

            const active =
                currentState[index].includes(segment);

            const segmentGroup = createSVG("g");

            if (samePosition(selected, position)) {
                segmentGroup.classList.add(
                    "match-selected"
                );
            }

            if (samePosition(hintFrom, position)) {
                segmentGroup.classList.add(
                    "match-hint"
                );
            }

            if (active) {
                const wood = createSVG("line", {
                    x1, y1, x2, y2,
                    class: "match-wood"
                });

                const head = createSVG("circle", {
                    cx: x1,
                    cy: y1,
                    r: 6,
                    class: "match-head"
                });

                segmentGroup.append(wood, head);
            } else {
                const slot = createSVG("line", {
                    x1, y1, x2, y2,
                    class: samePosition(
                        hintTo,
                        position
                    )
                        ? "match-target"
                        : "match-slot"
                });

                segmentGroup.appendChild(slot);
            }

            if (symbol.type !== "equal") {
                const hit = createSVG("line", {
                    x1, y1, x2, y2,
                    class: "match-hit",
                    "data-index": index,
                    "data-segment": segment
                });

                segmentGroup.appendChild(hit);
            }

            group.appendChild(segmentGroup);
        });

        board.appendChild(group);

        x += symbol.type === "digit" ? 95 : 75;
    });

    board.setAttribute(
        "viewBox",
        `0 0 ${x + 10} 205`
    );

    updateInterface();
}

// ========================================
// BENUTZEROBERFLÄCHE
// ========================================

function updateInterface() {
    instruction.textContent = t(
        maxMoves === 1
            ? "instruction1"
            : "instruction2"
    );

    counter.textContent =
        `${t("moves")}: ${history.length} / ${maxMoves}`;

    feedback.textContent = t(feedbackKey);
    feedback.className = feedbackType;

    undoButton.disabled =
        history.length === 0 || revealed;

    hintButton.disabled =
        finished || revealed ||
        history.length >= maxMoves;

    solutionButton.disabled = revealed;

    fullscreenButton.textContent = t(
        document.fullscreenElement
            ? "exitFullscreen"
            : "fullscreen"
    );
}

// ========================================
// SPIELZÜGE
// ========================================

function isOccupied(position) {
    return currentState[position.index]
        .includes(position.segment);
}

function selectPosition(position) {
    if (
        finished ||
        revealed ||
        history.length >= maxMoves
    ) {
        return;
    }

    if (isOccupied(position)) {
        selected = position;
        feedbackKey = "selected";
        feedbackType = "info";

        render();
        return;
    }

    if (!selected) return;

    executeMove(selected, position);
}

function executeMove(from, to) {
    if (
        finished ||
        revealed ||
        history.length >= maxMoves ||
        !isOccupied(from) ||
        isOccupied(to)
    ) {
        return;
    }

    score.move();
    history.push(cloneState(currentState));

    currentState = moveInState(
        currentState,
        from,
        to
    );

    selected = null;
    hintFrom = null;
    hintTo = null;

    if (
        isCorrect(currentState) &&
        history.length === maxMoves
    ) {
        finished = true;
        score.finish();
        feedbackKey = "success";
        feedbackType = "success";
    } else if (history.length >= maxMoves) {
        feedbackKey = "wrong";
        feedbackType = "error";
    } else {
        feedbackKey = "select";
        feedbackType = "info";
    }

    render();
}

// ========================================
// MAUS- UND TOUCHSTEUERUNG
// ========================================

function getPosition(element) {
    if (!element ||
        !element.hasAttribute("data-index")) {
        return null;
    }

    return {
        index: Number(element.dataset.index),
        segment: Number(element.dataset.segment)
    };
}

function getSVGPoint(event) {
    const matrix = board.getScreenCTM();

    if (!matrix) return null;

    const point = board.createSVGPoint();

    point.x = event.clientX;
    point.y = event.clientY;

    return point.matrixTransform(matrix.inverse());
}

function createFloatingMatch() {
    const group = createSVG("g", {
        "pointer-events": "none"
    });

    const wood = createSVG("line", {
        x1: -25,
        y1: 0,
        x2: 25,
        y2: 0,
        class: "match-wood"
    });

    const head = createSVG("circle", {
        cx: -25,
        cy: 0,
        r: 6,
        class: "match-head"
    });

    group.append(wood, head);

    return group;
}

board.addEventListener("pointerdown", event => {
    if (
        finished ||
        revealed ||
        history.length >= maxMoves
    ) {
        return;
    }

    const position = getPosition(event.target);

    if (!position) return;

    event.preventDefault();

    if (!isOccupied(position)) {
        selectPosition(position);
        return;
    }

    selected = position;
    feedbackKey = "selected";
    feedbackType = "info";

    render();

    drag = {
        from: position,
        startX: event.clientX,
        startY: event.clientY,
        pointerId: event.pointerId,
        moving: false,
        floating: null
    };

    board.setPointerCapture(event.pointerId);
});

board.addEventListener("pointermove", event => {
    if (!drag ||
        drag.pointerId !== event.pointerId) {
        return;
    }

    const distance = Math.hypot(
        event.clientX - drag.startX,
        event.clientY - drag.startY
    );

    if (!drag.moving && distance > 8) {
        drag.moving = true;
        drag.floating = createFloatingMatch();

        board.appendChild(drag.floating);
    }

    if (!drag.moving) return;

    const point = getSVGPoint(event);

    if (!point) return;

    drag.floating.setAttribute(
        "transform",
        `translate(${point.x}, ${point.y})`
    );
});

board.addEventListener("pointerup", event => {
    if (!drag ||
        drag.pointerId !== event.pointerId) {
        return;
    }

    const currentDrag = drag;

    drag = null;

    if (currentDrag.floating) {
        currentDrag.floating.remove();
    }

    if (board.hasPointerCapture(event.pointerId)) {
        board.releasePointerCapture(event.pointerId);
    }

    if (!currentDrag.moving) return;

    const target = document.elementFromPoint(
        event.clientX,
        event.clientY
    );

    const position = getPosition(target);

    if (
        position &&
        !isOccupied(position)
    ) {
        executeMove(
            currentDrag.from,
            position
        );
    } else {
        render();
    }
});

board.addEventListener("pointercancel", () => {
    drag = null;
    render();
});

// ========================================
// HINWEIS
// ========================================

function showHint() {
    score.fail();
    if (finished || revealed) return;

    let differences = getDifferences(
        currentState,
        solutionState
    );

    const remaining = maxMoves - history.length;

    // Wenn die bisherigen Züge nicht zur
    // bekannten Lösung führen, neu beginnen.
    if (differences.remove.length > remaining) {
        startPuzzle();

        differences = getDifferences(
            currentState,
            solutionState
        );
    }

    if (
        differences.remove.length === 0 ||
        differences.add.length === 0
    ) {
        return;
    }

    selected = null;

    hintFrom = null;
    hintTo = differences.add[0];

    feedbackKey = "hintText";
    feedbackType = "info";

    render();
}

// ========================================
// LÖSUNG
// ========================================

function showSolution() {
    score.reveal();
    currentState = cloneState(solutionState);

    selected = null;
    hintFrom = null;
    hintTo = null;

    finished = true;
    revealed = true;

    feedbackKey = "solutionText";
    feedbackType = "info";

    render();
}

// ========================================
// RÜCKGÄNGIG UND RESET
// ========================================

function undoMove() {
    if (!history.length || revealed) return;

    currentState = history.pop();

    selected = null;
    hintFrom = null;
    hintTo = null;
    finished = false;

    feedbackKey = "select";
    feedbackType = "info";

    render();
}

// ========================================
// VOLLBILD
// ========================================

async function toggleFullscreen() {
    try {
        if (document.fullscreenElement) {
            await document.exitFullscreen();
        } else {
            await game.requestFullscreen();
        }
    } catch (error) {
        feedbackKey = "fullscreenError";
        feedbackType = "error";
        updateInterface();
    }
}

document.addEventListener(
    "fullscreenchange",
    updateInterface
);

// ========================================
// BUTTONS
// ========================================

newButton.addEventListener(
    "click",
    generatePuzzle
);

difficulty.addEventListener(
    "change",
    generatePuzzle
);

undoButton.addEventListener(
    "click",
    undoMove
);

resetButton.addEventListener(
    "click",
    startPuzzle
);

hintButton.addEventListener(
    "click",
    showHint
);

solutionButton.addEventListener(
    "click",
    showSolution
);

fullscreenButton.addEventListener(
    "click",
    toggleFullscreen
);

// ========================================
// SPIELSTART
// ========================================

generatePuzzle();
updateLanguage();
