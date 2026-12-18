"use strict";
(()=>{
const words={
 guide:"So geht’s|How to play|Як грати",
 instructions:"Tippe auf „Leeres Blatt“ oder starte mit einem Zufallsklecks. Setze mit dem Finger bunte Kleckse auf eine Seite. „Blatt falten“ druckt die Farbe auf die andere Seite. Mit „Spiegel“ malst du sofort auf beiden Seiten. Schalte ihn aus und zeichne mit dem Stift Augen, Flügel oder etwas ganz anderes dazu. Speichere dein Bild als PNG.|Start with a blank sheet or a random blot. Tap to put colour on one side. Fold the sheet to print the colours on the other side. Turn on Mirror to paint on both sides at once. Turn it off and use the pencil to add eyes, wings or something of your own. Save your picture as a PNG.|Почни з чистого аркуша або випадкової плями. Торкнися однієї половини, щоб поставити кольорові плями. Склади аркуш, щоб відбити фарби на іншій половині. Увімкни дзеркало, щоб малювати з обох боків одночасно. Вимкни його й домалюй олівцем очі, крила чи щось своє. Збережи малюнок у форматі PNG.",
 emptySheet:"Leeres Blatt|Blank sheet|Чистий аркуш",randomArt:"Zufallsklecks|Random blot|Випадкова пляма",
 backStep:"Zurück|Undo|Скасувати",forwardStep:"Vor|Redo|Повторити",large:"Vollbild|Full screen|На весь екран",small:"Verkleinern|Exit full screen|Згорнути",
 klecksBrush:"Pinsel|Brush|Пензель",splash:"Klecks|Inkblot|Пляма",pen:"Stift|Pencil|Олівець",rub:"Radierer|Eraser|Гумка",size:"Größe|Size|Розмір",
 mirror:"Spiegel|Mirror|Дзеркало",fold:"Blatt falten & öffnen|Fold & open|Скласти й розгорнути",download:"Bild speichern|Save picture|Зберегти малюнок",
 savedArt:"Entwurf im Browser gespeichert|Draft saved in this browser|Чернетку збережено в браузері",
 noSave:"Bitte als PNG sichern.|Save as PNG to keep this picture.|Збережи малюнок у форматі PNG.",
 example:"Was könnte das sein?|What could it be?|На що це схоже?",
 sheet:"Zeichenblatt|Drawing paper|Аркуш для малювання"
};
for(const [k,v] of Object.entries(words))["de","en","uk"].forEach((l,i)=>translations[l][k]=v.split("|")[i]);
const $=id=>document.getElementById(id),canvas=$("sheet"),ctx=canvas.getContext("2d"),W=canvas.width,H=canvas.height;
const colours=["#182742","#8850c9","#2961db","#009ebc","#14955b","#93c640","#ffd034","#ff8428","#e63c47","#de298c","#8a502d","#fff3cd"];
const names=["Nachtblau|Midnight|Темно-синій","Violett|Purple|Фіолетовий","Blau|Blue|Синій","Türkis|Turquoise|Бірюзовий","Grün|Green|Зелений","Limette|Lime|Салатовий","Gelb|Yellow|Жовтий","Orange|Orange|Помаранчевий","Rot|Red|Червоний","Pink|Pink|Рожевий","Braun|Brown|Коричневий","Creme|Cream|Кремовий"];
const language=()=>({de:0,en:1,uk:2}[document.documentElement.lang]||0);
const selectedSize={splash:5,pen:3,brush:4,rub:5},key="dw-klecks-v1",past=[],future=[];
let tool="splash",colour=9,mirror=false,stroke=null,status="example",timer,changed=false;
function refresh(){
 document.title=translations[document.documentElement.lang].blot+" · DenkWerkstatt";
 $("paints").querySelectorAll("button").forEach((b,i)=>{
  b.title=names[i].split("|")[language()];b.setAttribute("aria-label",b.title);
  b.setAttribute("aria-pressed",i===colour);
 });
 document.querySelectorAll("[data-tool]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.tool===tool));
 $("mirror").setAttribute("aria-pressed",mirror);
 $("width").value=$("value").textContent=selectedSize[tool];
 $("undo").disabled=!past.length;$("redo").disabled=!future.length;
 $("status").textContent=status?translations[document.documentElement.lang][status]:"";
 canvas.setAttribute("aria-label",translations[document.documentElement.lang].sheet);
}
function copy(){
 const c=document.createElement("canvas");c.width=W;c.height=H;c.getContext("2d").drawImage(canvas,0,0);return c;
}
function remember(){
 past.push(copy());if(past.length>12)past.shift();future.length=0;
}
function saveDraft(){
 if(!changed)return;
 try{localStorage.setItem(key,canvas.toDataURL());status="savedArt";changed=false}
 catch{status="noSave"}
 refresh();
}
function update(){
 changed=true;status="";refresh();clearTimeout(timer);timer=setTimeout(saveDraft,450);
}
function restore(from,to){
 if(!from.length||stroke)return;
 to.push(copy());ctx.drawImage(from.pop(),0,0);update();
}
function blank(){ctx.fillStyle="white";ctx.fillRect(0,0,W,H)}
function foldSheet(){
 const flap=copy();
 reflect();
 if(!flap.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const box=canvas.parentElement;
 flap.className="flap";
 flap.setAttribute("aria-hidden","true");
 box.appendChild(flap);
 const turn=flap.animate([
  {transform:"perspective(1400px) rotateY(0deg)"},
  {transform:"perspective(1400px) rotateY(-180deg)",offset:.48},
  {transform:"perspective(1400px) rotateY(-180deg)",offset:.56},
  {transform:"perspective(1400px) rotateY(0deg)"}
 ],{duration:900,easing:"ease-in-out"});
 turn.onfinish=turn.oncancel=()=>flap.remove();
}
function reflect(){
 const c=copy();
 ctx.save();ctx.translate(W,0);ctx.scale(-1,1);ctx.globalCompositeOperation="darken";ctx.drawImage(c,0,0);ctx.restore();
}
const tau=2*Math.PI,random=Math.random;
function dot(x,y,r,ctx=canvas.getContext("2d")){
 ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill();
}
// Layer translucent, uneven washes, a fine drying rim and scattered droplets.
function blot(x,y,r,ink,aspect=1,angle=0,ctx=canvas.getContext("2d")){
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(aspect,1);
 ctx.fillStyle=ctx.strokeStyle=ink;
 const phases=Array.from({length:7},()=>random()*tau);
 const outline=Array.from({length:144},(_,i)=>{
  const t=i*tau/144;
  const radius=r*(1+phases.reduce((v,p,j)=>v+Math.sin(t*[3,5,8,13,22,37,55][j]+p)*.145*Math.pow(.68,j),0));
  return [Math.cos(t)*radius,Math.sin(t)*radius];
 });
 for(let i=0;i<8;i++){
  const scale=1-i*.048;
  ctx.beginPath();
  for(const [a,b] of outline){
   const f=scale+random()*.06;
   ctx.lineTo(a*f,b*f);
  }
  ctx.closePath();ctx.globalAlpha=i===0?.34:.145;ctx.fill();
  if(!i){ctx.globalAlpha=.54;ctx.lineWidth=1.6;ctx.stroke()}
 }
 for(let i=0;i<12;i++){
  const t=random()*tau,d=r*(.74+random()*.38),l=r*(.17+Math.pow(random(),3)*.65);
  ctx.save();ctx.rotate(t);ctx.globalAlpha=.36+random()*.35;
  ctx.beginPath();ctx.moveTo(d,-r*.09);ctx.quadraticCurveTo(d+l*.3,0,d+l,0);
  ctx.quadraticCurveTo(d+l*.32,r*.012,d,r*.06);ctx.fill();
  dot(d+l,0,r*(.012+random()*.042),ctx);ctx.restore();
 }
 for(let i=0;i<46;i++){
  const t=random()*tau,d=r*(1+random()*.89);
  ctx.globalAlpha=.28+random()*.68;
  dot(Math.cos(t)*d,Math.sin(t)*d,r*(.008+.06*Math.pow(random(),4)),ctx);
 }
 ctx.restore();
}
function surprise(first=false){
 blank();
 if(first){
  for(const [x,y,r,i,a,t] of [[506,308,139,3,1.35,.58],[603,389,121,2,1.23,.7],[470,253,84,6,1.2,.64],[573,596,124,1,.87,.45],[529,631,77,9,.91,.2],[642,496,75,7,1,0],[696,420,56,0,.62,0],[706,535,41,0,.56,0],[371,356,28,2,1,0],[441,563,32,8,1,0]])blot(x,y,r,colours[i],a,t);
 }else{
  const start=1+Math.floor(random()*9);
  for(let i=0;i<9;i++){
   const r=35+random()*84;
   blot(310+random()*408,195+random()*500,r,colours[1+(start+Math.floor(random()*4))%9],.65+random()*.76,random()*tau);
  }
  blot(696,275+random()*350,95,colours[start],.7);
 }
 reflect();
}
function point(e){
 const b=canvas.getBoundingClientRect();
 return [(e.clientX-b.left)*W/b.width,(e.clientY-b.top)*H/b.height];
}
function paint(p,initial=false){
 const s=stroke,[x,y]=p,[a,b]=s.last,r=s.radius;
 if(s.tool==="splash"){
  if(!initial&&Math.hypot(x-a,y-b)<r*.48)return;
  if(s.mirror){
   const radius=Math.ceil(r*2.15);
   const patch=document.createElement("canvas");
   patch.width=patch.height=2*radius;
   blot(radius,radius,r,s.ink,1,0,patch.getContext("2d"));
   const left=Math.round(x)-radius,top=Math.round(y)-radius;
   ctx.drawImage(patch,left,top);
   ctx.save();ctx.translate(W,0);ctx.scale(-1,1);
   ctx.drawImage(patch,left,top);ctx.restore();
  }else blot(x,y,r,s.ink);
 }else{
  ctx.save();ctx.lineCap="round";ctx.lineWidth=r*2;ctx.strokeStyle=ctx.fillStyle=s.ink;
  const line=()=>{ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(x,y);ctx.stroke();if(initial)dot(x,y,r)};
  line();if(s.mirror){ctx.translate(W,0);ctx.scale(-1,1);line()}ctx.restore();
 }
 s.last=p;
}
canvas.onpointerdown=e=>{
 if(stroke||e.button!==0)return;
 canvas.setPointerCapture(e.pointerId);remember();
 const p=point(e),n=selectedSize[tool];
 stroke={id:e.pointerId,tool,mirror,ink:tool==="rub"?"white":colours[colour],radius:tool==="pen"?n*1.6:tool==="brush"?n*5:tool==="rub"?n*8:12+n*12,last:p};
 paint(p,true);
};
canvas.onpointermove=e=>{if(stroke&&e.pointerId===stroke.id)paint(point(e))};
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
 if(stroke&&stroke.id===e.pointerId){stroke=null;update()}
};
colours.forEach((c,i)=>{
 const b=document.createElement("button");b.style.setProperty("--ink",c);
 b.onclick=()=>{colour=i;if(tool==="rub")tool="pen";refresh()};$("paints").appendChild(b);
});
document.querySelectorAll("[data-tool]").forEach(b=>b.onclick=()=>{tool=b.dataset.tool;refresh()});
$("width").oninput=e=>{selectedSize[tool]=+e.target.value;$("value").textContent=e.target.value};
$("mirror").onclick=()=>{mirror=!mirror;refresh()};
$("undo").onclick=()=>restore(past,future);
$("redo").onclick=()=>restore(future,past);
for(const [id,fn] of [["empty",blank],["surprise",()=>surprise()],["fold",foldSheet]]){
 $(id).onclick=()=>{if(stroke)return;remember();fn();if(id==="fold"||id==="surprise"){tool="pen";colour=0;mirror=false}if(id==="empty")tool="splash";update()};
}
$("save").onclick=()=>{
 const link=document.createElement("a");link.download="DenkWerkstatt-"+Date.now()+".png";link.href=canvas.toDataURL();link.click();
};
$("full").hidden=!document.fullscreenEnabled;
$("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():$("studio").requestFullscreen();
document.onfullscreenchange=()=>{
 const el=$("full").querySelector("span");
 el.dataset.i18n=document.fullscreenElement?"small":"large";
 el.textContent=translations[document.documentElement.lang][el.dataset.i18n];
};
window.addEventListener("pagehide",saveDraft);
document.addEventListener("DOMContentLoaded",()=>{
 document.querySelectorAll("[data-language]").forEach(b=>b.addEventListener("click",refresh));
 blank();surprise(true);refresh();
 try{
  const url=localStorage.getItem(key);
  if(url){
   const img=new Image();
   img.onload=()=>{if(!past.length&&!future.length&&!changed){ctx.drawImage(img,0,0);status="savedArt";refresh()}};
   img.src=url;
  }
 }catch{}
});
})();

document.getElementById("animateArt").onclick=()=>{
    try{
        sessionStorage.setItem("dw-film-transfer",document.getElementById("sheet").toDataURL("image/png"));
        location.href="trickfilmstudio.html?from=klecks";
    }catch{alert(translations[document.documentElement.lang].artError)}
};
