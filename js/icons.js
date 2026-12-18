// SVG equivalents for inline game symbols and translated strings.
(() => {
    "use strict";
    const folder = new URL("../icons/", document.currentScript.src);
    const files = {
        "🧩": "puzzle",
        "🔎": "search",
        "🔥": "fire",
        "🔐": "lock",
        "🚗": "car",
        "🔢": "digits",
        "💡": "bulb",
        "🛶": "canoe",
        "🎨": "palette",
        "🕵": "detective",
        "💻": "computer",
        "⚡": "lightning",
        "🔬": "microscope",
        "🚧": "construction",
        "📖": "book",
        "🎉": "confetti",
        "🧠": "brain",
        "🏆": "trophy",
        "🎯": "target",
        "🐐": "goat",
        "🐺": "wolf",
        "👦": "boy",
        "👧": "girl",
        "👨": "man",
        "👩": "woman",
        "👴": "grandfather",
        "👵": "grandmother",
        "🔦": "torch",
        "🥬": "cabbage",
        "🧑": "adult",
        "🧒": "child",
        "⚽": "football",
        "✂": "scissors",
        "✏": "pencil",
        "🍇": "grapes",
        "🍉": "watermelon",
        "🍎": "apple",
        "🍔": "burger",
        "🍕": "pizza",
        "🍦": "icecream",
        "🎒": "backpack",
        "🎾": "tennis",
        "🏀": "basketball",
        "🏊": "swimming",
        "🏓": "pingpong",
        "🏔": "mountains",
        "🏕": "camping",
        "🏜": "desert",
        "🏝": "island",
        "🐠": "fish",
        "🐢": "turtle",
        "🐰": "rabbit",
        "🐱": "cat",
        "🐶": "dog",
        "🐹": "hamster",
        "📏": "ruler",
        "📘": "notebook",
        "🖌": "brush",
        "🗼": "paris",
        "🗽": "liberty",
        "🚴": "cycling",
        "⛶": "fullscreen",
        "⌫": "backspace",
        "✥": "move",
        "①": "house-1",
        "②": "house-2",
        "③": "house-3",
        "④": "house-4",
        "⑤": "house-5",
        "⑥": "house-6"
    };
    const pattern = new RegExp("([" + Object.keys(files).join("") + "])\\uFE0F?", "u");

    function convert(node) {
        const text = node.nodeValue;
        if (!text || !pattern.test(text)) return;
        const el = node.parentElement;
        if (!el || el.closest("script,style,svg,select,textarea,canvas")) return;
        const fragment = document.createDocumentFragment();
        text.split(pattern).forEach((part, i) => {
            if (!(i % 2)) {
                if (part) fragment.appendChild(document.createTextNode(part));
                return;
            }
            const img = document.createElement("img");
            img.className = "dw-symbol";
            img.alt = "";
            img.src = new URL(files[part] + ".svg", folder).href;
            fragment.appendChild(img);
        });
        el.replaceChild(fragment, node);
    }

    function scan(root) {
        if (root.nodeType === Node.TEXT_NODE) return convert(root);
        if (root.nodeType !== Node.ELEMENT_NODE || !root.firstChild) return;
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(convert);
    }

    scan(document.body);
    // Only scan inserted fragments. Games rebuild labels after a move or language change.
    const observer = new MutationObserver(records => {
        for (const record of records) {
            for (const node of record.addedNodes) {
                if (node.isConnected) scan(node);
            }
        }
    });
    observer.observe(document.body, { childList:true, subtree:true });
})();
