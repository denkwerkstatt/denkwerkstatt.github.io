// Display locally hosted artwork, falling back to the matching SVG on load errors.
(() => {
    const folder = new URL("../icons/", document.currentScript.src);
    window.setDWIcon = (img, name) => {
        const svg = new URL(name + ".svg", folder).href;
        if (/^(fullscreen|backspace|move|house-\d+)$/.test(name)) {
            img.src = svg;
            return;
        }
        img.onerror = () => {
            img.onerror = null;
            img.src = svg;
        };
        img.src = new URL("3d/" + name + ".png", folder).href;
    };
    document.querySelectorAll("img.dw-symbol").forEach(img => {
        const match = img.src.match(/\/icons\/([a-z0-9-]+)\.svg$/);
        if (match) window.setDWIcon(img, match[1]);
    });
})();
