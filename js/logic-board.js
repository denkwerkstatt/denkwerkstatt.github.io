"use strict";
const $ = id => document.getElementById(id);
function words(entries) {
    for (const [key, values] of Object.entries(entries)) {
        ["de", "en", "uk"].forEach((lang,i) => translations[lang][key] = values[i]);
    }
}
words({
    help:["Spielregeln","How to play","Правила гри"],
    full:["⛶ Vollbild","⛶ Fullscreen","⛶ На весь екран"],
    exit:["Vollbild beenden","Exit fullscreen","Вийти з повного екрана"],
    undo:["Rückgängig","Undo","Скасувати хід"],
    next:["Neue Aufgabe","New puzzle","Нове завдання"],
    reset:["Zurücksetzen","Reset","Спочатку"],
    win:["Geschafft!","You did it!","Вдалося!"],
    moves:["Züge","Moves","Ходи"]
});
function t(key) { return translations[document.documentElement.lang][key]; }
function message(key,extra="") {
    $("status").textContent = t(key) + extra;
    $("status").classList.toggle("win",key==="win");
}
function shuffled(a) {
    for(let i=a.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
}
function setup(start,reset,undo,render) {
    score.configure(start);
    $("next").onclick=start;
    $("reset").onclick=reset;
    $("undo").onclick=undo;
    if(!document.fullscreenEnabled) $("full").hidden=true;
    $("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():$("game").requestFullscreen();
    document.onfullscreenchange=()=>{
        const key=document.fullscreenElement?"exit":"full";
        $("full").dataset.i18n=key;
        $("full").textContent=t(key);
    };
    document.addEventListener("DOMContentLoaded",()=>{
        start();
        document.querySelectorAll("[data-language]").forEach(b=>b.addEventListener("click",render));
    });
}

words({
    rounds:["Runden","Rounds","Раунди"], solved:["Gelöst","Solved","Розв’язано"],
    streak:["Serie","Streak","Серія"], best:["Beste Serie","Best streak","Найкраща серія"],
    scoreHelp:["Eine Serie zählt Lösungen ohne Fehlprüfung, ungültige Fahrt, Hilfe oder Neustart. Rückgängig ist erlaubt. Ein Aufgabenwechsel nach dem ersten Zug beendet die Runde.",
    "Solve without a failed check, unsafe trip, help or restart to keep your streak. Undo is allowed. Switching puzzles after a move ends the round.",
    "Для серії розв’язуй без помилкових перевірок, небезпечних рейсів, допомоги й перезапуску. Хід можна скасувати. Зміна завдання після ходу завершує раунд."]
});
$("game").querySelector(".dw-rules-content").insertAdjacentHTML("beforeend",' <p data-i18n="scoreHelp"></p>');
