
function setLanguage(lang) {
    if (!translations[lang]) {
        lang = "de";
    }

    localStorage.setItem("denkwerkstatt-language", lang);

    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (translations[lang][key] !== undefined) {
            element.textContent = translations[lang][key];
        }
    });

    document.querySelectorAll("[data-language]").forEach(button => {
        const active = button.dataset.language === lang;

        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", active);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const savedLanguage =
        localStorage.getItem("denkwerkstatt-language") || "de";

    document.querySelectorAll("[data-language]").forEach(button => {
        button.addEventListener("click", () => {
            setLanguage(button.dataset.language);
        });
    });

    setLanguage(savedLanguage);
});
