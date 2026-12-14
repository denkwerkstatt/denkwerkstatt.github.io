
// ========================================
// VERKEHRSCHAOS – DENKWERKSTATT
// ========================================

"use strict";

// ========================================
// ÜBERSETZUNGEN
// ========================================

const texts = {

    de: {
        title: "Verkehrschaos",
        subtitle: "Mach den Weg frei!",
        back: "← Logik & Rätsel",

        rulesTitle: "📖 Spielregeln",
        goalLabel: "Dein Ziel:",
        goal: "Bringe das rote Auto zum Ausgang.",

        rule1: "Fahrzeuge dürfen nur vorwärts und rückwärts bewegt werden.",
        rule2: "Fahrzeuge dürfen nicht gedreht werden.",
        rule3: "Andere Fahrzeuge dürfen nicht übersprungen werden.",
        rule4: "Versuche, das Rätsel mit möglichst wenigen Zügen zu lösen.",

        controls: "💡 Ziehe die Fahrzeuge mit der Maus oder dem Finger. Du kannst ein Fahrzeug auch auswählen und mit den Pfeiltasten bewegen.",

        difficulty: "Schwierigkeit:",
        easy: "Leicht",
        medium: "Mittel",
        hard: "Schwer",
        expert: "Experte",

        fullscreen: "⛶ Vollbild",
        exitFullscreen: "⛶ Vollbild verlassen",

        moves: "Züge",
        minimumMoves: "Minimale Züge",
        solved: "Gelöste Rätsel",

        actions: "Steuerung",
        selectedVehicle: "Ausgewähltes Fahrzeug",
        selectVehicle: "Wähle ein Fahrzeug aus.",

        horizontal: "Dieses Fahrzeug fährt nach links und rechts.",
        vertical: "Dieses Fahrzeug fährt nach oben und unten.",

        moveUp: "Nach oben",
        moveDown: "Nach unten",
        moveLeft: "Nach links",
        moveRight: "Nach rechts",

        newGame: "Neues Rätsel",
        undo: "↶ Rückgängig",
        reset: "Neu starten",
        hint: "💡 Tipp",
        solution: "Lösung anzeigen",
        hintTitle: "💡 Dein Tipp",

        hintMove: "Bewege Fahrzeug {id} um {n} Feld(er) {direction}.",

        exit: "ZIEL",
        board: "Verkehrschaos Spielfeld",
        vehicle: "Fahrzeug {id}",
        target: "Rotes Zielauto",

        generating: "Ein neues Rätsel wird vorbereitet …",
        generationError: "Kein passendes Rätsel gefunden. Versuche es erneut.",
        searching: "Die Lösung wird gesucht …",
        searchError: "Die Suche konnte nicht abgeschlossen werden.",

        won: "🎉 Geschafft! Du hast das Rätsel in {n} Zügen gelöst!",
        perfect: "🏆 Perfekt! Du hast die minimale Zugzahl erreicht!",
        solutionShown: "Die Lösung wurde gezeigt.",
        restarted: "Das Rätsel wurde neu gestartet.",

        confirmNew: "Möchtest du wirklich ein neues Rätsel starten?",
        confirmReset: "Möchtest du dieses Rätsel neu starten?",
        confirmSolution: "Möchtest du die vollständige Lösung sehen?",

        footer: "DenkWerkstatt – Mathematik und Informatik"
    },

    en: {
        title: "Traffic Jam",
        subtitle: "Clear the way!",
        back: "← Logic & Puzzles",

        rulesTitle: "📖 Rules",
        goalLabel: "Your goal:",
        goal: "Move the red car to the exit.",

        rule1: "Vehicles can only move forwards and backwards.",
        rule2: "Vehicles cannot be rotated.",
        rule3: "Vehicles cannot jump over other vehicles.",
        rule4: "Try to solve the puzzle in as few moves as possible.",

        controls: "💡 Drag vehicles with your mouse or finger. You can also select a vehicle and use the arrow keys.",

        difficulty: "Difficulty:",
        easy: "Easy",
        medium: "Medium",
        hard: "Hard",
        expert: "Expert",

        fullscreen: "⛶ Fullscreen",
        exitFullscreen: "⛶ Exit fullscreen",

        moves: "Moves",
        minimumMoves: "Minimum moves",
        solved: "Solved puzzles",

        actions: "Controls",
        selectedVehicle: "Selected vehicle",
        selectVehicle: "Select a vehicle.",

        horizontal: "This vehicle moves left and right.",
        vertical: "This vehicle moves up and down.",

        moveUp: "Up",
        moveDown: "Down",
        moveLeft: "Left",
        moveRight: "Right",

        newGame: "New puzzle",
        undo: "↶ Undo",
        reset: "Restart",
        hint: "💡 Hint",
        solution: "Show solution",
        hintTitle: "💡 Your hint",

        hintMove: "Move vehicle {id} {n} square(s) {direction}.",

        exit: "EXIT",
        board: "Traffic Jam game board",
        vehicle: "Vehicle {id}",
        target: "Red target car",

        generating: "Preparing a new puzzle …",
        generationError: "No suitable puzzle found. Please try again.",
        searching: "Searching for a solution …",
        searchError: "The search could not be completed.",

        won: "🎉 Well done! You solved the puzzle in {n} moves!",
        perfect: "🏆 Perfect! You reached the minimum number of moves!",
        solutionShown: "The solution has been shown.",
        restarted: "The puzzle has been restarted.",

        confirmNew: "Do you really want to start a new puzzle?",
        confirmReset: "Do you want to restart this puzzle?",
        confirmSolution: "Do you want to see the complete solution?",

        footer: "DenkWerkstatt – Mathematics and Computer Science"
    },

    uk: {
        title: "Транспортний затор",
        subtitle: "Звільни шлях!",
        back: "← Логіка та головоломки",

        rulesTitle: "📖 Правила гри",
        goalLabel: "Твоя мета:",
        goal: "Перемісти червоний автомобіль до виїзду.",

        rule1: "Транспорт можна рухати лише вперед і назад.",
        rule2: "Транспорт не можна повертати.",
        rule3: "Не можна перестрибувати через інші автомобілі.",
        rule4: "Спробуй розв'язати головоломку за найменшу кількість ходів.",

        controls: "💡 Перетягуй автомобілі мишею або пальцем. Також можна вибрати автомобіль і керувати ним клавішами зі стрілками.",

        difficulty: "Складність:",
        easy: "Легка",
        medium: "Середня",
        hard: "Складна",
        expert: "Експерт",

        fullscreen: "⛶ Повноекранний режим",
        exitFullscreen: "⛶ Вийти з повноекранного режиму",

        moves: "Ходи",
        minimumMoves: "Мінімум ходів",
        solved: "Розв'язані завдання",

        actions: "Керування",
        selectedVehicle: "Вибраний транспорт",
        selectVehicle: "Вибери автомобіль.",

        horizontal: "Цей автомобіль рухається ліворуч і праворуч.",
        vertical: "Цей автомобіль рухається вгору і вниз.",

        moveUp: "Вгору",
        moveDown: "Вниз",
        moveLeft: "Ліворуч",
        moveRight: "Праворуч",

        newGame: "Нове завдання",
        undo: "↶ Скасувати хід",
        reset: "Почати спочатку",
        hint: "💡 Підказка",
        solution: "Показати розв'язок",
        hintTitle: "💡 Твоя підказка",

        hintMove: "Перемісти автомобіль {id} на {n} кліт. у напрямку: {direction}.",

        exit: "ВИЇЗД",
        board: "Ігрове поле транспортної головоломки",
        vehicle: "Автомобіль {id}",
        target: "Червоний автомобіль",

        generating: "Готується нове завдання …",
        generationError: "Не вдалося знайти завдання. Спробуй ще раз.",
        searching: "Пошук розв'язку …",
        searchError: "Не вдалося завершити пошук.",

        won: "🎉 Чудово! Головоломку розв'язано за {n} ходів!",
        perfect: "🏆 Ідеально! Використано мінімальну кількість ходів!",
        solutionShown: "Розв'язок показано.",
        restarted: "Завдання розпочато спочатку.",

        confirmNew: "Розпочати нове завдання?",
        confirmReset: "Розпочати це завдання спочатку?",
        confirmSolution: "Показати повний розв'язок?",

        footer: "DenkWerkstatt – Математика та інформатика"
    }
};

// ========================================
// KONSTANTEN
// ========================================

const SIZE = 6;
const CELL = 100;
const OFFSET = 10;

const SVG_NS =
    "http://www.w3.org/2000/svg";

const COLORS = [
    "#4285d4",
    "#e8b83e",
    "#4a9b70",
    "#946ac5",
    "#e89243",
    "#45aeb9",
    "#bd79a6",
    "#82934e",
    "#7189b5",
    "#bf995d",
    "#64748b",
    "#369a8b",
    "#8975ad"
];

const LEVELS = {
    easy: {
        min: 2,
        max: 4,
        vehicles: 6
    },

    medium: {
        min: 5,
        max: 8,
        vehicles: 9
    },

    hard: {
        min: 9,
        max: 14,
        vehicles: 12
    },

    expert: {
        min: 15,
        max: Infinity,
        vehicles: 14
    }
};

// ========================================
// HTML-ELEMENTE
// ========================================

const $ = id => document.getElementById(id);

const elements = {
    game: $("game"),
    board: $("board"),
    difficulty: $("difficulty"),
    fullscreen: $("fullscreen"),

    moveCount: $("move-count"),
    minimumMoves: $("minimum-moves"),
    solvedCount: $("solved-count"),

    feedback: $("feedback"),
    preview: $("vehicle-preview"),
    vehicleInfo: $("vehicle-info"),

    up: $("move-up"),
    down: $("move-down"),
    left: $("move-left"),
    right: $("move-right"),

    newGame: $("new-game"),
    undo: $("undo"),
    reset: $("reset"),
    hint: $("hint"),
    solution: $("solution"),

    hintPanel: $("hint-panel"),
    hintText: $("hint-text")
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

let vehicles = [];
let initialVehicles = [];
let history = [];

let selectedId = null;
let hintMove = null;

let minimumMoves = 0;
let solvedCount = 0;

let won = false;
let busy = false;
let solutionUsed = false;
let countedCurrent = false;

let drag = null;

let feedbackKey = "";
let feedbackParams = {};
let feedbackType = "";

let activeDifficulty = "medium";
let previousPuzzle = "";

const puzzleCache = {
    easy: [],
    medium: [],
    hard: [],
    expert: []
};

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

function cloneVehicles(list) {

    return list.map(vehicle => ({
        ...vehicle
    }));
}

function translate(key, params = {}) {

    let value =
        texts[language][key]
        || texts.de[key]
        || key;

    for (const [name, replacement]
        of Object.entries(params)) {

        value = value
            .split(`{${name}}`)
            .join(String(replacement));
    }

    return value;
}

function wait(ms = 0) {

    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}

// ========================================
// SPRACHE
// ========================================

function setLanguage(lang) {

    if (!texts[lang]) {
        return;
    }

    language = lang;

    try {

        localStorage.setItem(
            "denkwerkstatt-language",
            lang
        );

    } catch (error) {}

    document.documentElement.lang = lang;

    document.title =
        translate("title") + " – DenkWerkstatt";

    document.querySelectorAll("[data-text]")
        .forEach(element => {

            element.textContent =
                translate(element.dataset.text);
        });

    document.querySelectorAll("[data-aria]")
        .forEach(element => {

            element.setAttribute(
                "aria-label",
                translate(element.dataset.aria)
            );
        });

    document.querySelectorAll("[data-language]")
        .forEach(button => {

            const active =
                button.dataset.language === lang;

            button.classList.toggle(
                "active",
                active
            );

            button.setAttribute(
                "aria-pressed",
                String(active)
            );
        });

    elements.board.setAttribute(
        "aria-label",
        translate("board")
    );

    updateFullscreenButton();

    renderAll();
}

document.querySelectorAll("[data-language]")
    .forEach(button => {

        button.addEventListener("click", () => {

            setLanguage(button.dataset.language);
        });
    });

// ========================================
// FAHRZEUGE
// ========================================

function createVehicle(
    id,
    x,
    y,
    length,
    orientation,
    color
) {

    return {
        id,
        x,
        y,
        length,
        orientation,
        color
    };
}

function vehicleWidth(vehicle) {

    return vehicle.orientation === "H"
        ? vehicle.length
        : 1;
}

function vehicleHeight(vehicle) {

    return vehicle.orientation === "V"
        ? vehicle.length
        : 1;
}

function insideBoard(vehicle) {

    return vehicle.x >= 0
        && vehicle.y >= 0

        && vehicle.x
            + vehicleWidth(vehicle) <= SIZE

        && vehicle.y
            + vehicleHeight(vehicle) <= SIZE;
}

function overlaps(a, b) {

    return a.x < b.x + vehicleWidth(b)

        && a.x + vehicleWidth(a) > b.x

        && a.y < b.y + vehicleHeight(b)

        && a.y + vehicleHeight(a) > b.y;
}

function canPlace(vehicle, list) {

    if (!insideBoard(vehicle)) {
        return false;
    }

    return !list.some(other => {

        return other.id !== vehicle.id
            && overlaps(vehicle, other);
    });
}

// ========================================
// BEWEGUNGEN
// ========================================

function canMove(list, id, distance) {

    if (!Number.isInteger(distance)
        || distance === 0) {

        return false;
    }

    const vehicle = list.find(
        item => item.id === id
    );

    if (!vehicle) {
        return false;
    }

    const direction = Math.sign(distance);

    // Jedes Zwischenfeld prüfen.
    // Fahrzeuge können nicht übersprungen werden.

    for (
        let step = direction;
        Math.abs(step) <= Math.abs(distance);
        step += direction
    ) {

        const moved = {
            ...vehicle
        };

        if (vehicle.orientation === "H") {
            moved.x += step;
        } else {
            moved.y += step;
        }

        if (!canPlace(moved, list)) {
            return false;
        }
    }

    return true;
}

function movedState(list, id, distance) {

    return list.map(vehicle => {

        if (vehicle.id !== id) {
            return vehicle;
        }

        return {
            ...vehicle,

            x: vehicle.x
                + (
                    vehicle.orientation === "H"
                        ? distance
                        : 0
                ),

            y: vehicle.y
                + (
                    vehicle.orientation === "V"
                        ? distance
                        : 0
                )
        };
    });
}

function isWinning(list) {

    const target = list.find(
        vehicle => vehicle.id === "X"
    );

    return Boolean(
        target && target.x === 4
    );
}

// ========================================
// BFS – KÜRZESTER LÖSUNGSWEG
// ========================================

function stateKey(list) {

    return list.map(vehicle => {

        return vehicle.orientation === "H"

            ? vehicle.x

            : vehicle.y;

    }).join("");
}

function getPossibleMoves(list) {

    const moves = [];

    for (const vehicle of list) {

        for (const direction of [-1, 1]) {

            for (
                let distance = 1;
                distance < SIZE;
                distance++
            ) {

                const delta =
                    direction * distance;

                if (!canMove(
                    list,
                    vehicle.id,
                    delta
                )) {

                    break;
                }

                moves.push({
                    id: vehicle.id,
                    distance: delta
                });
            }
        }
    }

    return moves;
}

async function solvePuzzle(
    start,
    maxStates = 40000
) {

    if (isWinning(start)) {
        return [];
    }

    const firstKey = stateKey(start);

    const queue = [{
        state: cloneVehicles(start),
        key: firstKey
    }];

    const visited = new Map();

    visited.set(firstKey, null);

    let index = 0;

    while (index < queue.length) {

        if (visited.size > maxStates) {
            return null;
        }

        const current = queue[index++];

        const moves = getPossibleMoves(
            current.state
        );

        for (const move of moves) {

            const next = movedState(
                current.state,
                move.id,
                move.distance
            );

            const key = stateKey(next);

            if (visited.has(key)) {
                continue;
            }

            visited.set(key, {
                previous: current.key,
                move
            });

            if (isWinning(next)) {

                const solution = [];

                let pathKey = key;

                while (visited.get(pathKey)) {

                    const entry =
                        visited.get(pathKey);

                    solution.push(entry.move);

                    pathKey = entry.previous;
                }

                return solution.reverse();
            }

            queue.push({
                state: next,
                key
            });
        }

        // Browser regelmäßig freigeben.

        if (index % 250 === 0) {
            await wait();
        }
    }

    return null;
}

// ========================================
// ZUFÄLLIGES SPIELFELD
// ========================================

function createRandomBoard(level) {

    const config = LEVELS[level];

    const list = [

        createVehicle(
            "X",
            random(0, 2),
            2,
            2,
            "H",
            "#e44747"
        )
    ];

    const positions = [];

    for (let y = 0; y < SIZE; y++) {

        for (let x = 0; x < SIZE; x++) {

            for (const orientation of ["H", "V"]) {

                for (const length of [2, 3]) {

                    // Keine horizontalen Fahrzeuge
                    // in der Ausfahrtsreihe.

                    if (
                        orientation === "H"
                        && y === 2
                    ) {
                        continue;
                    }

                    positions.push({
                        x,
                        y,
                        length,
                        orientation
                    });
                }
            }
        }
    }

    for (const position of shuffle(positions)) {

        if (list.length >= config.vehicles) {
            break;
        }

        const index = list.length - 1;

        const vehicle = createVehicle(

            String.fromCharCode(65 + index),

            position.x,
            position.y,
            position.length,
            position.orientation,

            COLORS[index % COLORS.length]
        );

        if (canPlace(vehicle, list)) {
            list.push(vehicle);
        }
    }

    return list;
}

// ========================================
// RESERVESPIELFELDER
// ========================================

function createReserveBoards() {

    const boards = [];

    // Einfaches Grundrätsel

    boards.push([

        createVehicle(
            "X", 0, 2, 2, "H", "#e44747"
        ),

        createVehicle(
            "A", 2, 1, 3, "V", COLORS[0]
        ),

        createVehicle(
            "B", 3, 0, 2, "V", COLORS[1]
        ),

        createVehicle(
            "C", 0, 4, 3, "H", COLORS[2]
        ),

        createVehicle(
            "D", 4, 3, 2, "V", COLORS[3]
        )
    ]);

    // Zusätzliche Blockaden

    boards.push([

        createVehicle(
            "X", 0, 2, 2, "H", "#e44747"
        ),

        createVehicle(
            "A", 2, 1, 3, "V", COLORS[0]
        ),

        createVehicle(
            "B", 0, 4, 3, "H", COLORS[1]
        ),

        createVehicle(
            "C", 3, 3, 2, "V", COLORS[2]
        ),

        createVehicle(
            "D", 4, 0, 2, "V", COLORS[3]
        ),

        createVehicle(
            "E", 0, 0, 2, "H", COLORS[4]
        )
    ]);

    return boards.filter(board => {

        return board.every(vehicle => {
            return canPlace(vehicle, board);
        });
    });
}

function puzzleSignature(list) {

    return JSON.stringify(
        list.map(vehicle => [

            vehicle.x,
            vehicle.y,
            vehicle.length,
            vehicle.orientation
        ])
    );
}

// ========================================
// RÄTSEL GENERIEREN UND VALIDIEREN
// ========================================

async function generatePuzzle(level) {

    const config = LEVELS[level];

    const cached = puzzleCache[level].filter(
        item => item.signature !== previousPuzzle
    );

    // Bereits geprüfte Rätsel wiederverwenden.

    if (cached.length >= 5) {

        return cached[
            random(0, cached.length - 1)
        ];
    }

    const attempts =
        level === "expert" ? 350 : 180;

    for (
        let attempt = 0;
        attempt < attempts;
        attempt++
    ) {

        const board = createRandomBoard(level);

        if (board.length < config.vehicles - 2) {
            continue;
        }

        const signature =
            puzzleSignature(board);

        if (signature === previousPuzzle) {
            continue;
        }

        const path = await solvePuzzle(
            board,
            18000
        );

        if (!path) {
            continue;
        }

        if (
            path.length < config.min
            || path.length > config.max
        ) {
            continue;
        }

        const puzzle = {
            vehicles: board,
            minimum: path.length,
            signature
        };

        puzzleCache[level].push(puzzle);

        return puzzle;
    }

    // Geprüfte Rätsel aus dem Speicher.

    if (cached.length) {

        return cached[
            random(0, cached.length - 1)
        ];
    }

    // Reserve nur verwenden, wenn die
    // Schwierigkeit tatsächlich stimmt.

    for (const board of createReserveBoards()) {

        const path = await solvePuzzle(board);

        if (
            path
            && path.length >= config.min
            && path.length <= config.max
        ) {

            return {
                vehicles: board,
                minimum: path.length,
                signature: puzzleSignature(board)
            };
        }
    }

    return null;
}

// ========================================
// NEUES SPIEL
// ========================================

async function newGame(force = false) {

    if (busy) {
        return;
    }

    if (
        !force
        && history.length
        && !won
        && !confirm(translate("confirmNew"))
    ) {

        elements.difficulty.value =
            activeDifficulty;

        return;
    }

    busy = true;

    hintMove = null;

    setFeedback(
        "generating",
        "info"
    );

    renderAll();

    const level = elements.difficulty.value;

    try {

        await wait(30);

        const puzzle =
            await generatePuzzle(level);

        if (!puzzle) {

            elements.difficulty.value =
                activeDifficulty;

            setFeedback(
                "generationError",
                "error"
            );

            return;
        }

        vehicles = cloneVehicles(
            puzzle.vehicles
        );

        initialVehicles = cloneVehicles(
            puzzle.vehicles
        );

        minimumMoves = puzzle.minimum;

        previousPuzzle = puzzle.signature;

        activeDifficulty = level;

        history = [];

        selectedId = "X";

        won = false;
        solutionUsed = false;
        countedCurrent = false;

        clearFeedback();

    } catch (error) {

        console.error(error);

        elements.difficulty.value =
            activeDifficulty;

        setFeedback(
            "generationError",
            "error"
        );

    } finally {

        busy = false;

        renderAll();
    }
}

// ========================================
// SVG-HILFSFUNKTIONEN
// ========================================

function svgElement(
    tag,
    attributes = {},
    content = ""
) {

    const element = document.createElementNS(
        SVG_NS,
        tag
    );

    for (const [name, value]
        of Object.entries(attributes)) {

        element.setAttribute(name, value);
    }

    if (content !== "") {
        element.textContent = content;
    }

    return element;
}

function addRect(
    parent,
    x,
    y,
    width,
    height,
    className,
    radius = 0,
    extra = {}
) {

    const rectangle = svgElement("rect", {

        x,
        y,
        width,
        height,

        rx: radius,

        class: className,

        ...extra
    });

    parent.appendChild(rectangle);

    return rectangle;
}

// ========================================
// FAHRZEUGGRAFIK
// ========================================

function drawVehicle(vehicle, preview = false) {

    const group = svgElement("g");

    const length =
        vehicle.length * CELL;

    const classes = ["vehicle"];

    if (vehicle.id === "X") {
        classes.push("target");
    }

    if (
        !preview
        && vehicle.id === selectedId
    ) {
        classes.push("selected");
    }

    if (
        !preview
        && hintMove
        && hintMove.id === vehicle.id
    ) {
        classes.push("hinted");
    }

    if (won && vehicle.id === "X") {
        classes.push("won");
    }

    group.setAttribute(
        "class",
        classes.join(" ")
    );

    const drawing = svgElement("g");

    if (vehicle.orientation === "V") {

        drawing.setAttribute(
            "transform",
            "translate(100 0) rotate(90)"
        );
    }

    // Schatten

    addRect(
        drawing,
        9, 12,
        length - 14, 80,
        "vehicle-shadow",
        18
    );

    // Räder

    for (const x of [25, length - 50]) {

        addRect(
            drawing,
            x, 3, 24, 94,
            "vehicle-wheel",
            6
        );
    }

    // Karosserie

    addRect(
        drawing,
        6, 8,
        length - 12, 84,
        "vehicle-body",
        vehicle.length === 3 ? 10 : 18,
        {
            fill: vehicle.color
        }
    );

    if (vehicle.length === 3) {

        // Ladefläche eines LKW

        addRect(
            drawing,
            17, 16,
            length - 112, 68,
            "vehicle-roof",
            6
        );

        addRect(
            drawing,
            length - 80, 16,
            42, 68,
            "vehicle-windshield",
            8
        );

        drawing.appendChild(
            svgElement("line", {
                x1: length - 95,
                y1: 12,
                x2: length - 95,
                y2: 88,
                stroke: "#263341",
                "stroke-width": 3
            })
        );

    } else {

        // Heckscheibe

        addRect(
            drawing,
            28, 17,
            26, 66,
            "vehicle-window",
            8
        );

        // Dach

        addRect(
            drawing,
            60, 19,
            length - 120, 62,
            "vehicle-roof",
            8
        );

        // Windschutzscheibe

        addRect(
            drawing,
            length - 59, 17,
            31, 66,
            "vehicle-windshield",
            8
        );
    }

    // Rücklichter und Scheinwerfer

    for (const y of [17, 66]) {

        addRect(
            drawing,
            9, y, 10, 17,
            "vehicle-taillight",
            3
        );

        addRect(
            drawing,
            length - 19, y, 10, 17,
            "vehicle-headlight",
            3
        );
    }

    // Fahrzeugkennung

    drawing.appendChild(

        svgElement("text", {

            x: vehicle.length === 3

                ? (length - 90) / 2

                : length / 2,

            y: 50,

            class: "vehicle-number"

        }, vehicle.id === "X" ? "★" : vehicle.id)
    );

    group.appendChild(drawing);

    return group;
}

// ========================================
// SPIELFELD DARSTELLEN
// ========================================

function renderBoard() {

    elements.board.replaceChildren();

    // Hintergrund und Raster

    addRect(
        elements.board,
        OFFSET,
        OFFSET,
        600,
        600,
        "board-background",
        5
    );

    for (let y = 0; y < SIZE; y++) {

        for (let x = 0; x < SIZE; x++) {

            addRect(
                elements.board,

                OFFSET + x * CELL,
                OFFSET + y * CELL,

                CELL,
                CELL,

                "board-cell"
            );
        }
    }

    addRect(
        elements.board,
        OFFSET,
        OFFSET,
        600,
        600,
        "board-border",
        4
    );

    // Grüner Ausgang

    addRect(
        elements.board,
        610, 210,
        45, 100,
        "exit-zone",
        4
    );

    elements.board.appendChild(

        svgElement("path", {

            d: "M618 260 H647 M636 248 L647 260 L636 272",

            class: "exit-arrow"
        })
    );

    elements.board.appendChild(

        svgElement("text", {

            x: 632,
            y: 292,

            class: "exit-label"

        }, translate("exit"))
    );

    // Fahrzeuge

    for (const vehicle of vehicles) {

        const group = drawVehicle(vehicle);

        group.setAttribute(

            "transform",

            `translate(
                ${OFFSET + vehicle.x * CELL}
                ${OFFSET + vehicle.y * CELL}
            )`
        );

        group.dataset.id = vehicle.id;

        group.setAttribute("role", "button");

        group.setAttribute(
            "tabindex",
            busy || won ? "-1" : "0"
        );

        group.setAttribute(

            "aria-label",

            vehicle.id === "X"

                ? translate("target")

                : translate("vehicle", {
                    id: vehicle.id
                })
        );

        group.addEventListener(
            "pointerdown",
            event => startDrag(event, vehicle.id)
        );

        group.addEventListener(
            "keydown",
            event => {

                if (
                    event.key === "Enter"
                    || event.key === " "
                ) {

                    event.preventDefault();

                    selectVehicle(vehicle.id);
                }
            }
        );

        elements.board.appendChild(group);
    }
}

// ========================================
// FAHRZEUG AUSWÄHLEN
// ========================================

function selectVehicle(id) {

    if (busy || won) {
        return;
    }

    selectedId = id;

    renderBoard();
    renderPanel();
    renderButtons();
}

function renderPanel() {

    elements.preview.replaceChildren();

    const vehicle = vehicles.find(
        item => item.id === selectedId
    );

    if (!vehicle) {

        elements.vehicleInfo.textContent =
            translate("selectVehicle");

        return;
    }

    const preview = svgElement("svg", {

        viewBox: `0 0
            ${vehicleWidth(vehicle) * CELL}
            ${vehicleHeight(vehicle) * CELL}`,

        "aria-hidden": "true"
    });

    preview.appendChild(
        drawVehicle(vehicle, true)
    );

    elements.preview.appendChild(preview);

    elements.vehicleInfo.textContent =

        vehicle.orientation === "H"

            ? translate("horizontal")

            : translate("vertical");
}

// ========================================
// FAHRZEUG BEWEGEN
// ========================================

function moveVehicle(
    id,
    distance,
    automatic = false
) {

    if (
        won
        || (busy && !automatic)
        || !canMove(vehicles, id, distance)
    ) {

        return false;
    }

    history.push(
        cloneVehicles(vehicles)
    );

    vehicles = movedState(
        vehicles,
        id,
        distance
    );

    selectedId = id;

    hintMove = null;

    clearFeedback();

    if (isWinning(vehicles)) {

        won = true;

        if (!solutionUsed) {

            if (!countedCurrent) {

                solvedCount++;

                countedCurrent = true;
            }

            if (history.length === minimumMoves) {

                setFeedback(
                    "perfect",
                    "success"
                );

            } else {

                setFeedback(
                    "won",
                    "success",
                    {
                        n: history.length
                    }
                );
            }

        } else {

            setFeedback(
                "solutionShown",
                "info"
            );
        }
    }

    renderAll();

    return true;
}

function moveSelected(direction) {

    if (!selectedId) {
        return;
    }

    const vehicle = vehicles.find(
        item => item.id === selectedId
    );

    if (!vehicle) {
        return;
    }

    if (vehicle.orientation === "H") {

        if (direction === "left") {
            moveVehicle(selectedId, -1);
        }

        if (direction === "right") {
            moveVehicle(selectedId, 1);
        }

    } else {

        if (direction === "up") {
            moveVehicle(selectedId, -1);
        }

        if (direction === "down") {
            moveVehicle(selectedId, 1);
        }
    }
}

// ========================================
// DRAG & DROP
// ========================================

function pointerPosition(event) {

    const point =
        elements.board.createSVGPoint();

    point.x = event.clientX;
    point.y = event.clientY;

    return point.matrixTransform(

        elements.board
            .getScreenCTM()
            .inverse()
    );
}

function startDrag(event, id) {

    if (
        busy
        || won
        || drag
        || event.button !== 0
    ) {
        return;
    }

    event.preventDefault();

    const vehicle = vehicles.find(
        item => item.id === id
    );

    if (!vehicle) {
        return;
    }

    selectedId = id;

    renderBoard();
    renderPanel();
    renderButtons();

    const group =
        elements.board.querySelector(
            `[data-id="${id}"]`
        );

    const point = pointerPosition(event);

    let min = 0;
    let max = 0;

    while (canMove(vehicles, id, min - 1)) {
        min--;
    }

    while (canMove(vehicles, id, max + 1)) {
        max++;
    }

    drag = {
        id,
        vehicle,
        group,

        pointerId: event.pointerId,

        startX: point.x,
        startY: point.y,

        min,
        max,

        offset: 0
    };

    group.classList.add("dragging");

    elements.board.setPointerCapture(
        event.pointerId
    );
}

elements.board.addEventListener(
    "pointermove",
    event => {

        if (
            !drag
            || event.pointerId !== drag.pointerId
        ) {
            return;
        }

        const point = pointerPosition(event);

        const horizontal =
            drag.vehicle.orientation === "H";

        const rawOffset = horizontal

            ? point.x - drag.startX

            : point.y - drag.startY;

        drag.offset = Math.max(

            drag.min * CELL,

            Math.min(
                drag.max * CELL,
                rawOffset
            )
        );

        const x =
            OFFSET
            + drag.vehicle.x * CELL
            + (horizontal ? drag.offset : 0);

        const y =
            OFFSET
            + drag.vehicle.y * CELL
            + (horizontal ? 0 : drag.offset);

        drag.group.setAttribute(
            "transform",
            `translate(${x} ${y})`
        );
    }
);

elements.board.addEventListener(
    "pointerup",
    event => {

        if (
            !drag
            || event.pointerId !== drag.pointerId
        ) {
            return;
        }

        const current = drag;

        drag = null;

        const distance = Math.round(
            current.offset / CELL
        );

        if (
            elements.board.hasPointerCapture(
                event.pointerId
            )
        ) {

            elements.board.releasePointerCapture(
                event.pointerId
            );
        }

        if (
            distance !== 0
            && moveVehicle(current.id, distance)
        ) {
            return;
        }

        renderAll();
    }
);

function cancelDrag() {

    if (!drag) {
        return;
    }

    drag = null;

    renderAll();
}

elements.board.addEventListener(
    "pointercancel",
    cancelDrag
);

elements.board.addEventListener(
    "lostpointercapture",
    cancelDrag
);

// ========================================
// RÜCKGÄNGIG
// ========================================

function undoMove() {

    if (
        busy
        || history.length === 0
    ) {
        return;
    }

    vehicles = history.pop();

    won = false;

    hintMove = null;

    clearFeedback();

    renderAll();
}

// ========================================
// NEU STARTEN
// ========================================

function resetGame() {

    if (
        busy
        || !initialVehicles.length
    ) {
        return;
    }

    if (
        history.length
        && !confirm(translate("confirmReset"))
    ) {
        return;
    }

    vehicles = cloneVehicles(
        initialVehicles
    );

    history = [];

    selectedId = "X";

    hintMove = null;

    won = false;
    solutionUsed = false;

    setFeedback(
        "restarted",
        "info"
    );

    renderAll();
}

// ========================================
// HINWEIS
// ========================================

function directionKey(vehicle, distance) {

    if (vehicle.orientation === "H") {

        return distance < 0

            ? "moveLeft"

            : "moveRight";
    }

    return distance < 0

        ? "moveUp"

        : "moveDown";
}

async function showHint() {

    if (
        busy
        || won
        || !vehicles.length
    ) {
        return;
    }

    busy = true;

    setFeedback(
        "searching",
        "info"
    );

    renderAll();

    try {

        const path = await solvePuzzle(
            vehicles
        );

        if (!path || !path.length) {

            setFeedback(
                "searchError",
                "error"
            );

            return;
        }

        hintMove = path[0];

        selectedId = hintMove.id;

        clearFeedback();

    } finally {

        busy = false;

        renderAll();
    }
}

function renderHint() {

    elements.hintPanel.hidden = !hintMove;

    if (!hintMove) {
        return;
    }

    const vehicle = vehicles.find(
        item => item.id === hintMove.id
    );

    if (!vehicle) {
        return;
    }

    elements.hintText.textContent = translate(

        "hintMove",

        {
            id: vehicle.id === "X"
                ? "★"
                : vehicle.id,

            n: Math.abs(hintMove.distance),

            direction: translate(

                directionKey(
                    vehicle,
                    hintMove.distance
                )
            ).toLowerCase()
        }
    );
}

// ========================================
// LÖSUNG ANIMIEREN
// ========================================

async function showSolution() {

    if (
        busy
        || won
        || !vehicles.length
    ) {
        return;
    }

    if (!confirm(
        translate("confirmSolution")
    )) {
        return;
    }

    busy = true;

    hintMove = null;

    setFeedback(
        "searching",
        "info"
    );

    renderAll();

    try {

        const path = await solvePuzzle(
            vehicles
        );

        if (!path) {

            setFeedback(
                "searchError",
                "error"
            );

            return;
        }

        solutionUsed = true;

        clearFeedback();

        for (const move of path) {

            selectedId = move.id;

            hintMove = move;

            renderAll();

            await wait(550);

            const success = moveVehicle(
                move.id,
                move.distance,
                true
            );

            if (!success) {

                setFeedback(
                    "searchError",
                    "error"
                );

                break;
            }

            await wait(250);
        }

    } finally {

        busy = false;

        hintMove = null;

        renderAll();
    }
}

// ========================================
// RÜCKMELDUNGEN
// ========================================

function setFeedback(
    key,
    type = "info",
    params = {}
) {

    feedbackKey = key;

    feedbackType = type;

    feedbackParams = params;

    renderFeedback();
}

function clearFeedback() {

    feedbackKey = "";
    feedbackType = "";
    feedbackParams = {};
}

function renderFeedback() {

    elements.feedback.className =
        "traffic-feedback";

    if (feedbackType) {

        elements.feedback.classList.add(
            feedbackType
        );
    }

    elements.feedback.textContent =

        feedbackKey

            ? translate(
                feedbackKey,
                feedbackParams
            )

            : "";
}

// ========================================
// STATISTIK
// ========================================

function renderStats() {

    elements.moveCount.textContent =
        history.length;

    elements.minimumMoves.textContent =
        minimumMoves || "–";

    elements.solvedCount.textContent =
        solvedCount;
}

// ========================================
// BUTTONS
// ========================================

function renderButtons() {

    const vehicle = vehicles.find(
        item => item.id === selectedId
    );

    const disabled =
        busy || won || !vehicle;

    elements.left.disabled =

        disabled
        || vehicle.orientation !== "H"
        || !canMove(vehicles, selectedId, -1);

    elements.right.disabled =

        disabled
        || vehicle.orientation !== "H"
        || !canMove(vehicles, selectedId, 1);

    elements.up.disabled =

        disabled
        || vehicle.orientation !== "V"
        || !canMove(vehicles, selectedId, -1);

    elements.down.disabled =

        disabled
        || vehicle.orientation !== "V"
        || !canMove(vehicles, selectedId, 1);

    elements.undo.disabled =
        busy || !history.length;

    elements.reset.disabled =
        busy || !initialVehicles.length;

    elements.hint.disabled =
        busy || won || !vehicles.length;

    elements.solution.disabled =
        busy || won || !vehicles.length;

    elements.newGame.disabled = busy;

    elements.difficulty.disabled = busy;
}

// ========================================
// VOLLBILD
// ========================================

function updateFullscreenButton() {

    const active =

        Boolean(document.fullscreenElement)

        || elements.game.classList.contains(
            "is-fullscreen"
        );

    elements.fullscreen.textContent =

        translate(

            active

                ? "exitFullscreen"

                : "fullscreen"
        );
}

async function toggleFullscreen() {

    if (document.fullscreenElement) {

        await document.exitFullscreen();

    } else if (

        elements.game.classList.contains(
            "is-fullscreen"
        )

    ) {

        elements.game.classList.remove(
            "is-fullscreen"
        );

    } else {

        try {

            if (elements.game.requestFullscreen) {

                await elements.game
                    .requestFullscreen();

            } else {

                throw new Error(
                    "Fullscreen unavailable"
                );
            }

        } catch (error) {

            elements.game.classList.add(
                "is-fullscreen"
            );
        }
    }

    updateFullscreenButton();
}

document.addEventListener(
    "fullscreenchange",
    updateFullscreenButton
);

// ========================================
// TASTATUR
// ========================================

document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape") {

            elements.game.classList.remove(
                "is-fullscreen"
            );

            updateFullscreenButton();

            return;
        }

        if (
            busy
            || won
            || drag
            || event.altKey
            || event.ctrlKey
            || event.metaKey
        ) {
            return;
        }

        if (
            event.target.matches(
                "select, input, textarea, summary"
            )
        ) {
            return;
        }

        const directions = {

            ArrowUp: "up",

            ArrowDown: "down",

            ArrowLeft: "left",

            ArrowRight: "right"
        };

        if (directions[event.key]) {

            event.preventDefault();

            moveSelected(
                directions[event.key]
            );
        }
    }
);

// ========================================
// ALLES DARSTELLEN
// ========================================

function renderAll() {

    renderBoard();

    renderPanel();

    renderStats();

    renderButtons();

    renderFeedback();

    renderHint();
}

// ========================================
// EVENTS
// ========================================

elements.up.addEventListener(
    "click",
    () => moveSelected("up")
);

elements.down.addEventListener(
    "click",
    () => moveSelected("down")
);

elements.left.addEventListener(
    "click",
    () => moveSelected("left")
);

elements.right.addEventListener(
    "click",
    () => moveSelected("right")
);

elements.newGame.addEventListener(
    "click",
    () => newGame()
);

elements.difficulty.addEventListener(
    "change",
    () => newGame()
);

elements.undo.addEventListener(
    "click",
    undoMove
);

elements.reset.addEventListener(
    "click",
    resetGame
);

elements.hint.addEventListener(
    "click",
    showHint
);

elements.solution.addEventListener(
    "click",
    showSolution
);

elements.fullscreen.addEventListener(
    "click",
    toggleFullscreen
);

// ========================================
// SPIEL STARTEN
// ========================================

setLanguage(language);

newGame(true);
