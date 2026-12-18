words({
    difficulty:["Schwierigkeit","Difficulty","Складність"],
    easy:["Leicht · 3","Easy · 3","Легко · 3"],
    medium:["Mittel · 4","Medium · 4","Середньо · 4"],
    hard:["Schwer · 6","Hard · 6","Складно · 6"],
    scenario:["Szenario","Scenario","Сценарій"],
    classic:["Wolf, Ziege und Kohl","Wolf, goat and cabbage","Вовк, коза й капуста"],
    two:["2 Wölfe und 2 Ziegen","2 wolves and 2 goats","2 вовки та 2 кози"],
    three:["3 Wölfe und 3 Ziegen","3 wolves and 3 goats","3 вовки та 3 кози"],
    weight:["Das Familienboot","Family boat","Сімейний човен"],
    bridge:["Die Nachtbrücke","Night bridge","Нічний міст"],
    random:["Zufallsaufgabe","Random puzzle","Випадкова задача"],
    pro:["Profi-Modus","Expert mode","Режим профі"],
    instructions:["Tippe links oder rechts auf die Mitreisenden. Tippe erneut, um sie abzuwählen. Bringe alle nach rechts. Im Profi-Modus zählt nur der kürzeste Weg. Bei der Brücke zählt die Zeit.",
    "Tap travellers on the departure side to select or deselect them. Get everyone to the right. Expert mode requires the shortest route. On the bridge, minimise time.",
    "Натискай на учасників із боку відправлення, щоб вибрати їх або скасувати вибір. Переправ усіх праворуч. У режимі профі потрібен найкоротший шлях. На мосту враховується час."],
    classicRule:["Du ruderst mit. Nimm höchstens einen mit. Lass die Ziege nie allein mit Wolf oder Kohl.","You row. Take at most one. Never leave the goat with the wolf or cabbage unattended.","Ти веслуєш. Бери не більше одного. Не залишай козу без нагляду з вовком чи капустою."],
    twoRule:["Du ruderst mit. Nimm 0–2 Tiere mit. Ohne dich dürfen Wölfe die Ziegen am Ufer nicht überzählen. Wölfe allein sind sicher.","You row with 0–2 animals. On the unattended bank, wolves may not outnumber goats unless there are no goats.","Ти веслуєш. Бери 0–2 тварин. На березі без тебе, якщо є кози, вовків має бути не більше, ніж кіз."],
    threeRule:["1–2 Tiere rudern selbst. An beiden Ufern gilt: Wo Ziegen sind, dürfen nicht mehr Wölfe als Ziegen sein.","1–2 animals row themselves. On both banks with goats, wolves must not outnumber them.","1–2 тварини пливуть самі. На обох берегах, де є кози, вовків має бути не більше, ніж кіз."],
    weightRule:["Alle können rudern. Das Boot darf nie leer oder überladen fahren.","Anyone can row. Never sail empty or exceed the weight limit.","Усі вміють веслувати. Човен не може пливти порожнім або перевантаженим."],
    bridgeRule:["1–2 Personen mit einer Lampe. Die langsamere Person bestimmt die Zeit. Jemand muss die Lampe zurückbringen.","1–2 people share a torch. The slower person sets the time. Someone must carry the torch back.","1–2 людини йдуть із ліхтариком у темпі повільнішої. Хтось має повернути ліхтарик."],
    pairsRule:["Du ruderst mit, auch allein. Lass diese Paare nie ohne dich am Ufer:","You row, even alone. Never leave these pairs together on an unattended bank:","Ти веслуєш, можна без пасажирів. Не залишай ці пари разом на березі без нагляду:"],
    pairRisk:["Dieses Paar braucht Aufsicht.","This pair needs supervision.","Цю пару не можна залишати без нагляду."],
    wolfRisk:["Der Wolf würde die Ziege fressen!","The wolf would eat the goat!","Вовк з’їсть козу!"],
    goatRisk:["Die Ziege würde den Kohl fressen!","The goat would eat the cabbage!","Коза з’їсть капусту!"],
    outnumbered:["Zu viele Wölfe bei den Ziegen!","Too many wolves with the goats!","Забагато вовків поруч із козами!"],
    heavy:["Das Boot ist zu schwer beladen.","The boat is overloaded.","Човен перевантажено."],
    capacity:["Plätze","Seats","Місця"],target:["Ziel","Target","Мета"],
    minute:["Min.","min","хв"],kg:["kg","kg","кг"],
    choose:["Wähle die Reisenden.","Choose who travels.","Вибери учасників."],
    depart:["Los!","Go!","Рушай!"],alone:["Allein fahren","Row alone","Без вантажу"],
    demo:["Lösung zeigen","Show solution","Показати розв’язання"],
    stop:["Stopp","Stop","Стоп"],hint:["Hinweis","Hint","Підказка"],
    take:["Nächster Zug","Next move","Наступний хід"],
    retry:["Ziel überschritten. Nimm Züge zurück oder starte neu.","Over target. Undo moves or restart.","Ліміт перевищено. Скасуй ходи або почни знову."],
    example:["Lösungsweg","Walkthrough","Приклад розв’язання"],
    wolf:["Wolf","Wolf","Вовк"],goat:["Ziege","Goat","Коза"],cabbage:["Kohl","Cabbage","Капуста"]
});
const faces=["👨","👩","👦","👧","🧑","👵","👴","🧒"];
const animals={wolf:"🐺",goat:"🐐",cabbage:"🥬"};
let config,engine,optimal,state,selected,past,spent,info,timer,showing=false;
function nameOf(i){
    const type=config.items[i].type;
    if(!animals[type])return String.fromCharCode(65+i);
    return t(type)+(config.mode==="animals"?" "+(i%(config.items.length/2)+1):"");
}
function timed(){return config.mode==="bridge"}
function strict(){return timed()||$("pro").checked}
function amount(value){return value+(timed()?" "+t("minute"):"")}
const levels={weight:"easy",bridge:"easy"};
function start(change=true){
    stopDemo();
    const kind=$("scenario").value;
    const adjustable=Object.prototype.hasOwnProperty.call(levels,kind);
    $("levelControl").hidden=!adjustable;
    if(adjustable)$("level").value=levels[kind];
    const options=["weight","bridge","pairs"];
    const previous=JSON.stringify(config);
    for(let i=0;i<8;i++){
        const mode=kind==="random"?options[Math.floor(Math.random()*options.length)]:kind;
        config=adjustable
            ? levelPuzzle(kind,levels[kind],change)
            : scenario(mode,kind==="random"||change);
        if(previous!==JSON.stringify(config)||!["weight","bridge","random"].includes(kind))break;
    }
    engine=crossing(config);
    optimal=engine.solve();
    score.begin();
    reset();
}
function stopDemo(){
    clearInterval(timer);showing=false;
}
function reset(){
    stopDemo();score.restart();
    state=selected=spent=0;past=[];info="choose";render();
}
function undo(){
    if(!past.length||showing)return;
    score.move();
    [state,spent]=past.pop();selected=0;info="choose";render();
}
function select(i){
    const next=selected^(1<<i);
    if(engine.members(next).length>config.capacity){
        if(config.capacity===1)selected=1<<i;
        else{info="capacity";render();return}
    }else selected=next;
    info="choose";render();
}
function go(){
    const trip=engine.trips.find(x=>x.mask===selected);
    if(!trip||state===engine.goal||showing)return;
    const warning=engine.check(state,trip);
    if(warning){score.fail();info=warning;render();return}
    score.move();
    past.push([state,spent]);
    state^=engine.boat|selected;spent+=trip.cost;selected=0;
    info="choose";
    if(strict()&&spent>optimal.cost){info="retry";score.fail()}
    else if(state===engine.goal){info="win";score.finish()}
    render();
}
function hint(){
    score.fail();
    const route=engine.solve(state);
    info=!route||(strict()&&spent+route.cost>optimal.cost)?"retry":"take";
    render();
}
function demo(){
    if(showing){stopDemo();render();return}
    score.fail();
    showing=true;
    let step=0,elapsed=0;
    function advance(){
        if(step===optimal.path.length){
            stopDemo();render();return;
        }
        const trip=optimal.path[step++];
        elapsed+=trip.cost; $("counter").textContent=t("moves")+" · "+step+(timed()?" · "+amount(elapsed):""); $("load").textContent=passengers(trip.mask);
        const arrow=step%2?" →":" ←";
        $("boat").classList.toggle("across",step%2===1);
        drawBanks(optimal.path.slice(0,step).reduce((s,x)=>s^x.mask^engine.boat,0));
        message("example"," "+step+"/"+optimal.path.length+" · "+passengers(trip.mask)+arrow+(timed()?" "+amount(trip.cost):""));
    }
    render();advance();timer=setInterval(advance,2200);
}
function passengers(mask){return engine.members(mask).map(nameOf).join(" + ")||t("alone")}
function drawBanks(position){
    const banks=[$("left"),$("right")];
    banks.forEach(b=>b.replaceChildren());
    config.items.forEach(({type,value},i)=>{
        const bit=1<<i,right=!!(position&bit);
        const b=document.createElement("button");
        b.className="cargo";
        b.disabled=showing||position===engine.goal||right!==!!(position&engine.boat);
        b.setAttribute("aria-pressed",!showing&&!!(selected&bit));
        const icon=document.createElement("span");
        icon.setAttribute("aria-hidden","true");icon.textContent=animals[type]||faces[i];
        b.append(icon,nameOf(i)+(value?" · "+value+" "+t(timed()?"minute":"kg"):""));
        b.onclick=()=>select(i);
        banks[Number(right)].append(b);
    });
}
function render(){
    const kind=$("scenario").value;
    const rule=config.mode==="animals"?kind:config.mode;
    const end=state===engine.goal;
    const right=!!(state&engine.boat);
    const arrow=right?"← ":"→ ";
    const trip=engine.trips.find(x=>x.mask===selected);
    $("next").hidden=!["weight","bridge","random"].includes(kind);
    $("river").classList.toggle("bridge",timed());
    $("boat").textContent=timed()?"🔦":"🛶";
    $("boat").classList.toggle("across",right);
    $("brief").textContent=t(rule+"Rule")+(config.conflicts?" "+config.conflicts.map(passengers).join(", "):"");
    drawBanks(state);
    $("load").textContent=t("capacity")+" "+engine.members(selected).length+"/"+config.capacity+
        (config.limit?" · "+(trip?.load||0)+" / "+config.limit+" "+t("kg"):"")+
        (timed()&&trip?" · +"+amount(trip.cost):"");
    $("go").disabled=showing||end||!trip;
    $("go").textContent=arrow+t(!selected&&config.driver?"alone":"depart");
    $("hint").disabled=showing||end;
    $("undo").disabled=showing||!past.length;
    $("demo").dataset.i18n=showing?"stop":"demo";
    $("demo").textContent=t($("demo").dataset.i18n);
    $("counter").textContent=t("moves")+" · "+past.length+(timed()?" · "+amount(spent):"")+
        (strict()?" · "+t("target")+" "+amount(optimal.cost):"");
    if(info==="take")message(info," · "+arrow+passengers(engine.solve(state).path[0].mask));
    else message(info,info==="capacity"?" · "+config.capacity:"");
}
$("level").onchange=()=>{
    levels[$("scenario").value]=$("level").value;
    start(false);
};
$("scenario").onchange=()=>start(false);
$("pro").onchange=reset;
$("go").onclick=go;
$("hint").onclick=hint;
$("demo").onclick=demo;
setup(()=>start(true),reset,undo,()=>{stopDemo();render()});
