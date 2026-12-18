"use strict";
(()=>{
const {max,min,round,sqrt,sin,cos,PI}=Math;
const words={
 guide:"So geht’s|How to play|Як малювати",
 instructions:"Tippe mehrmals mit verschiedenen Farben auf dieselbe Stelle. Ziehe die Nadel vom Rand der Ringe zur Mitte, um Blütenblätter zu formen. Ziehe den Kamm durch die Farben oder halte den Wirbel gedrückt. Dein Bild bleibt in diesem Browser gespeichert. Mit PNG speicherst du es als Datei.|Tap the same spot in different colours. Drag the needle from the edge of the rings to the centre to make petals. Pull the comb through the paint or hold down the swirl. Your work stays in this browser. Use PNG to save a file.|Крапни різними кольорами в одне місце. Проведи голкою від краю кілець до центру, щоб створити пелюстки. Протягни гребінець крізь фарбу або утримуй вир. Малюнок зберігається в цьому браузері. Натисни PNG, щоб зберегти файл.",
 clearWater:"Neues Wasser|Clear water|Чиста вода",randomWater:"Zufallstropfen|Random drops|Випадкові краплі",
 backWater:"Zurück|Undo|Скасувати",forwardWater:"Vor|Redo|Повторити",fullWater:"Vollbild|Full screen|На весь екран",
 drop:"Tropfen|Drop|Крапля",needle:"Nadel|Needle|Голка",comb:"Kamm|Comb|Гребінець",spin:"Wirbel|Swirl|Вир",
 radius:"Größe|Size|Розмір",spacing:"Zinkenabstand|Tooth spacing|Крок зубців",
 dropTip:"Wähle eine Farbe und tippe aufs Wasser. Probier mehrere Farben an derselben Stelle!|Choose a colour and tap the water. Try several colours in the same spot!|Вибери колір і торкнися води. Спробуй різні кольори в одному місці!",
 needleTip:"Ziehe die Nadel durch die Farbe. Von außen nach innen entstehen Blütenblätter.|Drag through the paint. Pull inwards to make petals.|Веди голкою по фарбі. Рухайся до центру, щоб утворити пелюстки.",
 combTip:"Ziehe den Kamm hin und her durch die Farben.|Drag the comb back and forth through the colours.|Веди гребінцем по фарбі туди й назад.",
 spinTip:"Halte den Finger oder die Maustaste gedrückt, um die Farben zu drehen.|Press and hold to swirl the colours.|Натисни й утримуй, щоб закрутити фарби.",
 storageWarn:"Speichern im Browser nicht möglich. Nutze PNG.|Browser storage unavailable. Save as PNG.|Браузер не зберіг малюнок. Збережи PNG."
};
for(const [k,v] of Object.entries(words)) ["de","en","uk"].forEach((l,i)=>translations[l][k]=v.split("|")[i]);
const $=id=>document.getElementById(id),canvas=$("water"),ctx=canvas.getContext("2d"),
 W=canvas.width,H=canvas.height,frame=ctx.createImageData(W,H),pixels=new Uint32Array(frame.data.buffer);
const inks=["dff4f4","153664","315fd0","049baf","27c5aa","ffc743","ff803e","ed4867","ba3682","764dbc","452f77","fbdbbc","fffdf3"];
const names=["Marineblau|Navy|Темно-синій","Blau|Blue|Синій","Türkis|Turquoise|Бірюзовий","Mint|Mint|М’ятний","Gelb|Yellow|Жовтий","Orange|Orange|Помаранчевий","Rot|Red|Червоний","Pink|Pink|Рожевий","Violett|Violet|Фіолетовий","Purpur|Purple|Пурпуровий","Pfirsich|Peach|Персиковий","Weiß|White|Білий"];
const palette=new Uint32Array(Uint8Array.from(inks.flatMap(s=>s.match(/../g).map(x=>parseInt(x,16)).concat(255))).buffer);
const sizes={drop:5,needle:4,comb:5,spin:6},past=[],future=[],key="dw-marbling-1";
const scratch=new Uint8Array(W*H);
let field=new Uint8Array(W*H),tool="drop",ink=7,gesture=null,animation=null,timer,failed=false;
const tr=k=>translations[document.documentElement.lang][k];
function draw(){
 for(let i=0;i<field.length;i++)pixels[i]=palette[field[i]];
 ctx.putImageData(frame,0,0);
}
// Each cell holds a pigment index. Inverse mapping keeps adjacent paints separate.
function distort(src,x,y,r,kind,p,q=0,strength=1){
 const left=max(0,Math.floor(x-r)),right=min(W,Math.ceil(x+r));
 const top=max(0,Math.floor(y-r)),bottom=min(H,Math.ceil(y+r));
 const step=8+sizes.comb*6,dist=Math.hypot(p,q)||1;
 for(let j=top;j<bottom;j++)for(let i=left;i<right;i++){
  const a=i-x,b=j-y,d=a*a+b*b,u=1-d/(r*r),k=j*W+i;
  if(u<=0)continue;
  let sx=i,sy=j;
  if(kind==="drop"){
   if(d<=p*p){field[k]=q;continue}
   const f=sqrt(1-p*p*u*u/d);
   sx=x+a*f;sy=y+b*f;
  }else if(kind==="spin"){
   const angle=p*u*u,c=cos(angle),s=sin(angle);
   sx=x+a*c+b*s;sy=y+b*c-a*s;
  }else{
   const across=(a*q-b*p)/dist;
   const band=kind==="comb" ? (0.5+0.5*cos(2*PI*across/step))**2 : 1;
   const f=strength*band*u*u;
   sx-=p*f;sy-=q*f;
  }
  field[k]=src[max(0,min(H-1,round(sy)))*W+max(0,min(W-1,round(sx)))];
 }
}
function splash(src,x,y,r,color){distort(src,x,y,r*3.4,"drop",r,color)}
function pattern(random){
 field.fill(0);
 const colors=[1,3,4,12,5,7,8,10,9,2,11,6];
 for(let j=0;j<3;j++)for(let i=0;i<5;i++){
  const x=75+i*165+sin(j*3+i)*38,y=50+j*195+cos(i*3+j)*40;
  const offset=random?Math.floor(Math.random()*12):(i*3+j*5)%12;
  for(let n=0;n<5;n++){scratch.set(field);splash(scratch,x+6*n,y+3*n,86-15*n,colors[(offset+n)%12])}
 }
 for(const [x,y,a] of [[160,220,3.8],[590,140,-4],[450,450,3.2]]){
  distort(field.slice(),x,y,285,"spin",a);
 }
}
function store(){
 clearTimeout(timer);
 try{
  let data="";
  for(let i=0;i<field.length;i+=8000)data+=String.fromCharCode(...field.subarray(i,i+8000));
  localStorage.setItem(key,btoa(data));failed=false;
 }catch{failed=true;refresh()}
}
function refresh(){
 $("undo").disabled=!past.length;$("redo").disabled=!future.length;
 for(const b of $("tools").children)b.setAttribute("aria-pressed",b.dataset.tool===tool);
 [...$("colors").children].forEach((b,i)=>{
  b.setAttribute("aria-pressed",i+1===ink);
  b.title=names[i].split("|")[["de","en","uk"].indexOf(document.documentElement.lang)];
  b.setAttribute("aria-label",b.title);
 });
 $("size").value=$("value").textContent=sizes[tool];
 $("measure").textContent=tr(tool==="comb"?"spacing":"radius");
 $("tip").textContent=tr(failed?"storageWarn":tool+"Tip");
 canvas.setAttribute("aria-label",tr("waterTitle"));
 document.title=tr("waterTitle")+" · DenkWerkstatt";
}
function changed(){draw();refresh();clearTimeout(timer);timer=setTimeout(store,350)}
function remember(){
 past.push(field.slice());if(past.length>24)past.shift();future.length=0;
}
function finish(){
 if(!animation)return;
 cancelAnimationFrame(animation.id);animation.end();animation=null;changed();
}
function drop(x,y){
 const src=field.slice(),r=10+sizes.drop*8,color=ink,start=performance.now();
 const show=f=>{splash(src,x,y,r*f,color);draw()};
 animation={end:()=>show(1)};
 function tick(t){
  const u=min(1,max(0,(t-start)/420));
  if(u>=1)return finish();
  show(1-(1-u)**3);animation.id=requestAnimationFrame(tick);
 }
 if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)finish();
 else tick(start);
}
function point(e){
 const b=canvas.getBoundingClientRect();
 return [(e.clientX-b.left)*W/b.width,(e.clientY-b.top)*H/b.height];
}
function stop(){
 if(!gesture)return;
 cancelAnimationFrame(gesture.id);gesture=null;changed();
}
canvas.onpointerdown=e=>{
 if(gesture||e.button!==0)return;
 finish();const [x,y]=point(e);
 if(tool==="drop"){remember();refresh();drop(x,y);return}
 canvas.setPointerCapture(e.pointerId);
 const fine=tool==="needle" && (e.pointerType==="touch" || canvas.getBoundingClientRect().width<=540);
 gesture={pointer:e.pointerId,x,y,used:false,fine};
 if(tool==="spin"){
  remember();refresh();
  const start=performance.now(),src=field.slice(),radius=54+sizes.spin*24;
  function spin(t){
   distort(src,x,y,radius,"spin",min(16,.15+(t-start)*.003));draw();
   if(t-start<5300)gesture.id=requestAnimationFrame(spin);
  }
  spin(start);
 }
};
canvas.onpointermove=e=>{
 const g=gesture;if(!g||e.pointerId!==g.pointer||tool==="spin")return;
 const [x,y]=point(e),dx=x-g.x,dy=y-g.y,d=Math.hypot(dx,dy);
 // Accumulate short touch moves so integer sampling does not swallow slow strokes.
 if(d<(g.fine?4:1))return;
 if(!g.used){remember();g.used=true;refresh()}
 const r=tool==="comb"?110+sizes.comb*14:g.fine?5+sizes.needle*6:22+sizes.needle*11;
 const strength=g.fine ? 0.28+.05*sizes.needle:1;
 const n=min(48,Math.ceil(d/min(14,r*.22))),buf=scratch;
 for(let i=1;i<=n;i++){
  buf.set(field);distort(buf,g.x+dx*i/n,g.y+dy*i/n,r,tool,dx/n,dy/n,strength);
 }
 g.x=x;g.y=y;draw();
};
canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=e=>{if(gesture?.pointer===e.pointerId)stop()};
function action(fn){return ()=>{stop();finish();fn();changed()}}
$("undo").onclick=action(()=>{if(past.length){future.push(field);field=past.pop()}});
$("redo").onclick=action(()=>{if(future.length){past.push(field);field=future.pop()}});
$("empty").onclick=action(()=>{remember();field.fill(0);tool="drop"});
$("surprise").onclick=action(()=>{remember();pattern(true)});
for(const b of $("tools").children)b.onclick=()=>{stop();finish();tool=b.dataset.tool;refresh()};
inks.slice(1).forEach((c,i)=>{
 const b=document.createElement("button");b.style.setProperty("--ink","#"+c);
 b.onclick=()=>{stop();finish();tool="drop";ink=i+1;refresh()};$("colors").append(b);
});
$("size").oninput=e=>{sizes[tool]=+e.target.value;$("value").textContent=sizes[tool]};
$("save").onclick=()=>{
 stop();finish();const a=document.createElement("a");a.href=canvas.toDataURL("image/png");a.download="Wassermalerei.png";a.click();
};
$("full").onclick=async()=>{
 const studio=$("studio");
 if(document.fullscreenElement)return document.exitFullscreen();
 if(!studio.classList.contains("wide")&&studio.requestFullscreen){
  try{await studio.requestFullscreen();return}catch{}
 }
 studio.classList.toggle("wide");
};
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("studio").classList.remove("wide")});
window.addEventListener("pagehide",()=>{stop();finish();store()});
document.addEventListener("DOMContentLoaded",()=>{
 let restored=false;
 try{
  const s=atob(localStorage.getItem(key)||"");
  if(s.length===field.length){field=Uint8Array.from(s,c=>c.charCodeAt(0));restored=field.every(v=>v<inks.length)}
 }catch{}
 if(!restored)pattern(false);
 document.querySelectorAll("[data-language]").forEach(b=>b.addEventListener("click",refresh));
 draw();refresh();
});
})();
