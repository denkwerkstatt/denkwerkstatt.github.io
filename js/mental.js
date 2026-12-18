"use strict";
(() => {
const copy={
 erase:"Fortschritt zurücksetzen|Reset progress|Скинути прогрес",
 confirm:"Runden, Serie und beste Serie für dieses Spiel in diesem Browser löschen und eine neue Aufgabe starten? Das lässt sich nicht rückgängig machen.|Clear rounds, streak and best streak for this game in this browser and start a new round? This cannot be undone.|Скинути кількість раундів, серію та найкращу серію для цієї гри в цьому браузері й почати нове завдання? Цю дію неможливо скасувати.",
 rules:"Spielregeln|How to play|Правила гри",
 how0:"Tippe zuerst zwei Zahlen an, dann das Ergebnis. Achte auf das Rechenzeichen. Bei Minus und beim Teilen kommt die größere Zahl zuerst. Tippe erneut, um eine Zahl abzuwählen.|Tap two numbers, then the result. Check the sign. For subtraction and division, start with the larger number. Tap again to deselect.|Натисни два числа, а потім результат. Зважай на знак дії. При відніманні й діленні починай з більшого числа. Натисни ще раз, щоб скасувати вибір.",
 how1:"Tippe eine Rechnung und das passende Ergebnis an. Finde alle Paare. Du darfst auch mit dem Ergebnis beginnen.|Tap a calculation and its answer. Find all pairs. You can start with the answer too.|Натисни вираз і його значення. Знайди всі пари. Можна почати з відповіді.",
 how2:"Tippe Zahl, Zeichen und Zahl an. Das Ergebnis wird zu einer neuen Karte. Nutze alle Karten, bis nur die Zielzahl bleibt. Beispiel für 14 mit 3, 4 und 2: 3 + 4 = 7, dann 7 × 2 = 14. Nur ganze Zahlen ab 0 sind erlaubt.|Tap a number, a sign and another number. The result becomes a new card. Use all cards to reach the target. For 14 with 3, 4 and 2, try 3 + 4 = 7, then 7 × 2 = 14. Use only whole numbers from 0 up.|Натисни число, знак дії та інше число. Результат стане новою карткою. Використай всі картки. Наприклад, щоб отримати 14 із 3, 4 та 2, обчисли 3 + 4 = 7, а потім 7 × 2 = 14. Дозволені лише цілі числа від 0.",
 level:"Stufe|Level|Рівень",low:"Leicht|Easy|Легкий",mid:"Mittel|Medium|Середній",high:"Schwer|Hard|Складний",
 next:"Neue Aufgabe|New round|Нове завдання",undo:"Zurück|Undo|Скасувати хід",clear:"Neu versuchen|Try again|Спробувати знову",
 solve:"Lösung zeigen|Show solution|Показати розв’язання",target:"Ziel|Target|Мета",
 ok:"Geschafft!|Well done!|Вдалося!",bad:"Versuch es noch einmal.|Try again.|Спробуй ще раз.",
 invalid:"Nur ganze Zahlen ab 0. Wähle eine andere Rechnung.|Only whole numbers from 0 up. Try another operation.|Лише цілі числа від 0. Спробуй іншу дію.",
 rounds:"Runden|Rounds|Раунди",streak:"Serie|Streak|Серія",best:"Beste Serie|Best streak|Найкраща серія",
 choose:"Wähle zuerst eine Zahl.|Choose a number first.|Спочатку вибери число."
};
for(const [key,line] of Object.entries(copy)) ["de","en","uk"].forEach((lang,i)=>translations[lang]["m"+key]=line.split("|")[i]);
const levelSigns=[["+","−","× ÷"],["+","+ −","× ÷"]][Number(document.body.dataset.mode)];
if(levelSigns)for(const lang of ["de","en","uk"]){
 ["mlow","mmid","mhigh"].forEach((key,i)=>translations[lang][key]+=" · "+levelSigns[i]);
}
const $=id=>document.getElementById(id), mode=Number(document.body.dataset.mode);
const tr=k=>translations[document.documentElement.lang]["m"+k];
const rand=n=>Math.floor(Math.random()*n);
function shuffle(a){
 for(let i=a.length-1;i>0;i--){const j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}
 return a;
}
const calc=(a,o,b)=>({"+":a+b,"−":a-b,"×":a*b,"÷":a/b})[o];
const signs=[["+"],["+","−"],["+","−","×","÷"]];
let nextHard=rand(2)?"×":"÷";
function hunt(l){
 const op=["+","−",nextHard][l],max=[20,50,90][l];
 if(l===2)nextHard=op==="×"?"÷":"×";
 for(;;){
  const factor=()=>l===2?3+rand(7):2+rand(l===0?9:22);
  const a=factor(),b=factor();
  if(a===b)continue;
  const c=l===2?a*b:a+b, pool=new Set([a,b,c]);
  while(pool.size<5+2*l)pool.add(2+rand(max-1));
  const nums=shuffle([...pool]);
  let count=0;
  for(let x of nums)for(let y of nums)if(x<y&&pool.has(l===2?x*y:x+y))count++;
  if(count===1)return {nums,op,answer:op==="−"||op==="÷"?[c,a,b]:[a,b,c]};
 }
}
function pairs(l){
 const map=new Map();
 const ops=shuffle([["+","+","+"],["+","−","+","−"],["×","÷","×","÷",rand(2)?"×":"÷"]][l]);
 for(const op of ops){
  const pool=[];
  const min=l===2?3:1,max=[10,25,9][l];
  for(let x=min;x<=max;x++)for(let b=min;b<=max;b++){
   const a=op==="−"?x+b:op==="÷"?x*b:x;
   const result=calc(a,op,b);
   if(!map.has(result))pool.push([result,a+" "+op+" "+b]);
  }
  const [result,label]=pool[rand(pool.length)];
  map.set(result,label);
 }
 const left=[...map.keys()],right=shuffle([...left]);
 if(left.every((x,i)=>x===right[i]))right.reverse();
 return {map,left,right};
}
function goal(l){
 for(;;){
  const nums=Array.from({length:3+l},()=>1+rand(9)),steps=[];
  let v=nums[0];
  const ops=l===0?["+","−"]:l===1?["+","−","×"]:signs[2];
  for(let b of nums.slice(1)){
   const op=ops[rand(ops.length)],next=calc(v,op,b);
   if(!Number.isInteger(next)||next<=0||next>150||next===v)break;
   steps.push(v+" "+op+" "+b+" = "+next);v=next;
  }
  if(steps.length===nums.length-1&&v>3&&!nums.includes(v)&&(!l||steps.some(s=>s.includes("×")||s.includes("÷"))))
   return {nums:shuffle(nums),steps,target:v,ops};
 }
}
const key="dw-mental-"+mode;
let stats=[0,0,0];
try{stats=JSON.parse(localStorage.getItem(key))||stats}catch{}
let round,done,selected,matched,history,tiles,op,msg,started;
function save(){try{localStorage.setItem(key,JSON.stringify(stats))}catch{}}
function finish(success){
 if(done)return;
 done=true;stats[0]++;stats[1]=success?stats[1]+1:0;stats[2]=Math.max(stats[2],stats[1]);save();
 msg=success?"ok":"solve";
}
function reset(){
 selected=[];matched=new Set();history=[];tiles=(round.nums||[]).slice();op=msg="";render();
}
function start(){
 if(started&&!done)finish(false);
 round=[hunt,pairs,goal][mode]($("level").selectedIndex);
 started=done=false;reset();
}
function resetProgress(){
 if(!window.confirm(tr("confirm")))return;
 stats=[0,0,0];
 save();
 // Discard the unfinished attempt without counting it as a skipped round.
 started=false;
 start();
}
function pick(i){
 started=true;msg="";
 if(mode===0){
  if(selected.includes(i))selected=selected.filter(j=>j!==i);else selected.push(i);
  if(selected.length===3){
   const [a,b,c]=selected.map(j=>tiles[j]);
   if(calc(a,round.op,b)===c)finish(true);else{msg="bad";selected=[]}
  }
 }else if(mode===1){
  const [side,num]=i.split(":");
  if(!selected.length||selected[0].split(":")[0]===side)selected=selected[0]===i?[]:[i];
  else{
   if(selected[0].split(":")[1]===num)matched.add(+num);else msg="bad";
   selected=[];
   if(matched.size===round.map.size)finish(true);
  }
 }else{
  const j=selected[0];
  if(j===i){selected=[];op=""}
  else if(!op)selected=[i];
  else{
   const n=calc(tiles[j],op,tiles[i]);
   if(!Number.isInteger(n)||n<0)msg="invalid";
   else{
    history.push({tiles,line:tiles[j]+" "+op+" "+tiles[i]+" = "+n});
    tiles=tiles.filter((_,k)=>k!==i&&k!==j).concat(n);
    if(tiles.length===1){if(n===round.target)finish(true);else msg="bad"}
   }
   selected=[];op="";
  }
 }
 render();
}
function element(parent,tag,text,cls=""){
 const el=document.createElement(tag);el.className=cls;el.textContent=text;parent.appendChild(el);return el;
}
function button(parent,text,fn,cls="",disabled=false){
 const el=element(parent,"button",text,cls);el.disabled=disabled;el.onclick=fn;return el;
}
function render(){
 const board=$("board"),actions=$("actions");
 board.textContent=actions.textContent="";
 document.title=translations[document.documentElement.lang]["mathTitle"+(9+mode)]+" – DenkWerkstatt";
 if(mode===0){
  const [a,b,c]=selected.map(i=>tiles[i]);
  element(board,"div",[a||"?",round.op,b||"?","=",c||"?"].join(" "),"formula");
 }
 if(mode===2){
  element(board,"div",tr("target")+"  "+round.target,"formula");
  if(history.length)element(board,"div",history.map(x=>x.line).join("   ·   "),"history");
 }
 const grid=element(board,"div","",["hunt","pairs","tiles"][mode]);
 function tile(label,id,locked=false){
  const active=selected.includes(id);
  const el=button(grid,label,()=>pick(id),locked?"matched":active?"active":"",done||locked);
  el.setAttribute("aria-pressed",active);
 }
 if(mode===1)round.left.forEach((v,i)=>{
  const w=round.right[i];
  tile(round.map.get(v),"l:"+v,matched.has(v));tile(w,"r:"+w,matched.has(w));
 });
 else tiles.forEach((v,i)=>tile(v,i));
 if(mode===2&&!done){
  const row=element(board,"div","","ops");
  round.ops.forEach(o=>button(row,o,()=>{msg=selected.length?"":"choose";if(selected.length)op=o;render()},op===o?"active":"",tiles.length===1));
  button(actions,tr("undo"),()=>{tiles=history.pop().tiles;selected=[];op=msg="";render()},"",!history.length);
 }
 if(!done){
  button(actions,tr("clear"),reset);
  button(actions,tr("solve"),()=>{finish(false);render()});
 }else if(msg==="solve"){
  const r=round;
  const lines=mode===0?[r.answer[0]+" "+r.op+" "+r.answer[1]+" = "+r.answer[2]]:mode===1?r.left.map(v=>r.map.get(v)+" = "+v):r.steps;
  element(board,"div",lines.join("   ·   "),"answer");
 }
 $("msg").textContent=msg&&msg!=="solve"?tr(msg):"";
 $("msg").className=msg==="ok"?"good":"";
 stats.forEach((value,i)=>$("score"+i).textContent=value);
}
document.addEventListener("DOMContentLoaded",()=>{
 $("reset-progress").onclick=resetProgress;
 $("level").onchange=$("next").onclick=start;
 document.querySelectorAll("[data-language]").forEach(b=>b.addEventListener("click",render));
 start();
});
})();
