"use strict";
// One score per game in this browser. The current puzzle is never serialized.
const score = (() => {
    const key="dw-logic-"+location.pathname.split("/").pop();
    const labels=[
        ["Runden","Rounds","Раунди"],
        ["Gelöst","Solved","Розв’язано"],
        ["Serie","Streak","Серія"],
        ["Beste Serie","Best streak","Найкраща серія"],
        ["Fortschritt zurücksetzen","Reset progress","Скинути прогрес"],
        ["Statistik und Rekord für dieses Spiel in diesem Browser löschen und eine neue Aufgabe starten? Das lässt sich nicht rückgängig machen.",
         "Clear the scores and record for this game in this browser and start a new puzzle? This cannot be undone.",
         "Скинути статистику й рекорд цієї гри в цьому браузері та почати нове завдання? Цю дію неможливо скасувати."]
    ];
    let values=[0,0,0,0],active=false,done=false,clean=true;
    let panel,clear,next,blocked=()=>false;
    try {
        const saved=JSON.parse(localStorage.getItem(key));
        if(Array.isArray(saved)&&saved.length===4&&saved.every(v=>Number.isSafeInteger(v)&&v>=0))values=saved;
    } catch {}
    const text=i=>labels[i][{de:0,en:1,uk:2}[document.documentElement.lang]||0];
    function draw(){
        if(!panel)return;
        panel.querySelectorAll("strong").forEach((el,i)=>el.textContent=values[i]);
        panel.querySelectorAll("span").forEach((el,i)=>el.textContent=text(i));
        clear.textContent=text(4);
    }
    function save(){
        try{localStorage.setItem(key,JSON.stringify(values))}catch{}
        draw();
    }
    function fail(){
        if(done)return;
        active=true;clean=false;values[2]=0;save();
    }
    function finish(solved=true){
        if(done)return;
        done=true;values[0]++;
        if(solved)values[1]++;
        values[2]=solved&&clean?values[2]+1:0;
        values[3]=Math.max(values[3],values[2]);save();
    }
    document.addEventListener("DOMContentLoaded",()=>{
        panel=document.createElement("div");
        panel.className="dw-progress";
        panel.innerHTML=["target","trophy","lightning","fire"].map(name=>
            '<div><img alt="" src="../icons/'+name+'.svg"><span></span><strong></strong></div>'
        ).join("")+'<button type="button" id="clearScore"></button>';
        panel.querySelectorAll("img").forEach((img,i)=>window.setDWIcon(img,["target","trophy","lightning","fire"][i]));
        clear=panel.querySelector("button");
        clear.onkeydown=e=>e.stopPropagation();
        clear.onclick=()=>{
            if(blocked()||!confirm(text(5)))return;
            values.fill(0);active=done=false;clean=true;save();next();
        };
        const tools=document.querySelector("#game > .tools");
        if(tools)tools.before(panel);
        else document.querySelector(".dw-back").after(panel);
        draw();
        new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
    });
    return {
        configure(fn,busy){next=fn;if(busy)blocked=busy},
        move(){if(!done)active=true},
        fail,
        restart(){if(active&&!done)fail()},
        begin(){
            if(active&&!done)finish(false);
            done=active=false;clean=true;
        },
        finish,
        reveal(){finish(false)}
    };
})();
