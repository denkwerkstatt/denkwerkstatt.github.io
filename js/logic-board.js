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
    "Для серії розв’язуй без помилкових перевірок, небезпечних рейсів, допомоги й перезапуску. Хід можна скасувати. Зміна завдання після ходу завершує раунд."],
    clearScore:["Statistik löschen","Clear scores","Скинути статистику"],
    clearPrompt:["Statistik für dieses Spiel löschen?","Clear scores for this game?","Скинути статистику цієї гри?"]
});
const score = (() => {
    const panel=document.createElement("div");
    panel.className="scores";
    const counters=["rounds","solved","streak","best"];
    panel.innerHTML=counters.map(k=>'<div><span data-i18n="'+k+'"></span><strong>0</strong></div>').join("");
    $("game").insertBefore(panel,$("game").querySelector(".tools"));
    $("game").querySelector(".dw-rules-content").insertAdjacentHTML("beforeend",
        '<p data-i18n="scoreHelp"></p><button id="clearScore" data-i18n="clearScore"></button>');
    let values=[0,0,0,0],active=false,done=false,clean=true;
    function draw(){
        panel.querySelectorAll("strong").forEach((el,i)=>el.textContent=values[i]);
    }
    $("clearScore").onclick=()=>{
        if(confirm(t("clearPrompt"))){values.fill(0);draw()}
    };
    function fail(){
        if(done)return;
        active=true;clean=false;values[2]=0;draw();
    }
    return {
        move(){if(!done)active=true},
        fail,
        restart(){if(active&&!done)fail()},
        begin(){
            if(active&&!done){values[0]++;values[2]=0}
            done=active=false;clean=true;draw();
        },
        finish(){
            if(done)return;
            done=true;values[0]++;values[1]++;
            values[2]=clean?values[2]+1:0;
            values[3]=Math.max(values[3],values[2]);draw();
        }
    };
})();
