words({
    instructions:["Du ruderst immer mit und hast Platz für höchstens einen Gast oder den Kohl. Tippe auf die Fracht für die nächste Fahrt oder fahre allein. Ohne dich frisst der Wolf die Ziege oder die Ziege den Kohl. Eine unsichere Fahrt wird nicht ausgeführt.","You row the boat and can take one animal or the cabbage. Tap what you want to take or row alone. Without you the wolf eats the goat and the goat eats the cabbage. Unsafe trips are blocked.","Ти керуєш човном і можеш узяти одну тварину або капусту. Натисни на те, що хочеш перевезти, або пливи без вантажу. Без тебе вовк з’їсть козу, а коза — капусту. Небезпечний хід не виконується."],
    wolf:["Wolf","Wolf","Вовк"],goat:["Ziege","Goat","Коза"],cabbage:["Kohl","Cabbage","Капуста"],
    alone:["Allein fahren","Row alone","Без вантажу"],
    wolfRisk:["Der Wolf würde die Ziege fressen!","The wolf would eat the goat!","Вовк з’їсть козу!"],
    goatRisk:["Die Ziege würde den Kohl fressen!","The goat would eat the cabbage!","Коза з’їсть капусту!"],
    choose:["Wen oder was nimmst du mit?","Who or what will you take?","Кого або що візьмеш із собою?"]
});
const cargo=["wolf","goat","cabbage"],icons=["🐺","🐐","🥬"];
let bank,side,past,info;
function reset(){
    bank=[0,0,0];side=0;past=[];info="choose";render();
}
function cross(i){
    if(info==="win"||(i>=0&&bank[i]!==side))return;
    const after=bank.slice();
    if(i>=0)after[i]=1-side;
    if(after[1]===side&&(after[0]===side||after[2]===side)){
        info=after[0]===side?"wolfRisk":"goatRisk";
    }else{
        past.push(bank);bank=after;side=1-side;
        info=side&&bank.every(Boolean)?"win":"choose";
    }
    render();
}
function undo(){
    if(!past.length)return;
    bank=past.pop();side=1-side;info="choose";render();
}
function render(){
    const banks=[$("left"),$("right")];
    banks.forEach(b=>b.replaceChildren());
    $("trips").replaceChildren();
    $("boat").classList.toggle("across",!!side);
    function trip(i,label){
        const b=document.createElement("button");
        b.textContent=side?"← "+label:label+" →";
        b.onclick=()=>cross(i);
        $("trips").append(b);
    }
    bank.forEach((v,i)=>{
        const canMove=v===side&&info!=="win";
        const el=document.createElement(canMove?"button":"div");
        el.className="cargo";
        const image=document.createElement("span");
        image.textContent=icons[i];image.setAttribute("aria-hidden","true");
        el.append(image,t(cargo[i]));
        banks[v].append(el);
        if(canMove){
            el.onclick=()=>cross(i);
            trip(i,t(cargo[i]));
        }
    });
    if(info!=="win")trip(-1,t("alone"));
    $("counter").textContent=t("moves")+" · "+past.length;
    $("undo").disabled=!past.length;
    message(info);
}
$("next").hidden=true;
setup(reset,reset,undo,render);
