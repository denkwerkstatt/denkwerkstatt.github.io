
const categories = [
    {
        id: "logik",
        icon: "🧩",
        title: "logic",
        description: "logicDescription",
        color: "#6366f1",
        games: [
            {
                icon: "🔎",
                title: "numberDetective",
                description: "numberDetectiveDescription",
                url: "../aufgaben/zahlendetektiv.html"
            },
            {
                icon: "🔥",
                title: "matchsticks",
                description: "matchsticksDescription",
                url: "../aufgaben/streichholzraetsel.html"
            },
            {
                icon: "🔐",
                title: "codeBreaker",
                description: "codeBreakerDescription",
                url: "../aufgaben/codeknacker.html"
            },
            {
                icon: "🧩",
                title: "patternBreaker",
                description: "patternBreakerDescription",
                url: "../aufgaben/musterknacker.html"
            },
            {
                icon: "🚗",
                title: "trafficJam",
                description: "trafficJamDescription",
                url: "../aufgaben/verkehrschaos.html"
            },
            {
                "icon": "🔢",
                "title": "sudoku",
                "description": "sudokuDescription",
                "url": "../aufgaben/sudoku.html"
            },
            {
                "icon": "💡",
                "title": "lichter",
                "description": "lichterDescription",
                "url": "../aufgaben/lichter.html"
            },
            {
                "icon": "🛶",
                "title": "fluss",
                "description": "flussDescription",
                "url": "../aufgaben/fluss.html"
            },
            {
                icon: "🎨",
                title: "nonogramm",
                description: "nonogrammDescription",
                url: "../aufgaben/nonogramm.html"
            },
            {
                icon: "🕵️",
                title: "weristwer",
                description: "weristwerDescription",
                url: "../aufgaben/weristwer.html"
            }
        ]
    },
    {
        id: "mathematik",
        icon: "🔢",
        title: "mathematics",
        description: "mathematicsDescription",
        color: "#16a34a",
        games: []
    },
    {
        id: "informatik",
        icon: "💻",
        title: "computerScience",
        description: "computerScienceDescription",
        color: "#9333ea",
        games: []
    },
    {
        id: "brainbreaks",
        icon: "⚡",
        title: "brainBreaks",
        description: "brainBreaksDescription",
        color: "#ea9800",
        games: []
    },
    {
        id: "kreativ",
        icon: "🎨",
        title: "creative",
        description: "creativeDescription",
        color: "#db2777",
        games: []
    },
    {
        id: "forschen",
        icon: "🔬",
        title: "science",
        description: "scienceDescription",
        color: "#0891b2",
        games: []
    }
];

function createCard(item, color, url, action) {
    const card = document.createElement(url ? "a" : "div");

    card.className = "dw-card";

    if (!url) {
        card.classList.add("dw-inactive");
    }

    if (url) {
        card.href = url;
    }

    card.style.setProperty("--card-color", color);

    card.innerHTML = `
        <div class="dw-icon">${item.icon}</div>

        <h2 data-i18n="${item.title}">
            ${translations.de[item.title]}
        </h2>

        <p data-i18n="${item.description}">
            ${translations.de[item.description]}
        </p>

        <span class="dw-card-action"
              data-i18n="${action}">
            ${translations.de[action]}
        </span>
    `;

    return card;
}

function renderHome() {
    const container =
        document.getElementById("category-grid");

    if (!container) return;

    categories.forEach(category => {
        const card = createCard(
            category,
            category.color,
            `kategorien/${category.id}.html`,
            "explore"
        );

        container.appendChild(card);
    });
}

function renderCategory() {
    const container =
        document.getElementById("game-grid");

    if (!container) return;

    const filename =
        window.location.pathname.split("/").pop();

    const categoryId =
        filename.replace(".html", "");

    const category = categories.find(
        item => item.id === categoryId
    );

    if (!category) return;

    const title =
        document.getElementById("category-title");

    const description =
        document.getElementById("category-description");

    const icon =
        document.getElementById("category-icon");

    title.dataset.i18n = category.title;
    title.textContent = translations.de[category.title];

    description.dataset.i18n = category.description;
    description.textContent =
        translations.de[category.description];

    icon.textContent = category.icon;

    document.body.style.setProperty(
        "--category-color",
        category.color
    );

    if (category.games.length === 0) {
        container.innerHTML = `
            <div class="dw-empty">
                <div class="dw-empty-icon">🚧</div>

                <h2 data-i18n="comingSoon">
                    Demnächst
                </h2>

                <p data-i18n="empty">
                    Hier entstehen bald neue Aufgaben und Spiele!
                </p>
            </div>
        `;

        return;
    }

    category.games.forEach(game => {
        const card = createCard(
            game,
            category.color,
            game.url,
            game.url ? "play" : "comingSoon"
        );

        container.appendChild(card);
    });
}

renderHome();
renderCategory();
