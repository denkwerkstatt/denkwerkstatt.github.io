"use strict";
(()=>{
const labels={
 segment:"Linie|Line|Лінія",rect:"Rechteck|Rectangle|Прямокутник",square:"Quadrat|Square|Квадрат",
 circle:"Kreis|Circle|Коло",oval:"Ellipse|Ellipse|Еліпс",triangle:"Dreieck|Triangle|Трикутник",
 bucket:"Füllen|Fill|Заливка",Outline:"Umriss|Outline|Контур",Solid:"Gefüllt|Solid|Суцільна",
 DrawHelp:"Wähle eine Form und ziehe sie auf dem Blatt auf. Lass los, wenn die Größe stimmt. Mit „Füllen“ färbst du eine geschlossene Fläche oder den Hintergrund. Läuft Farbe aus, tippe auf „Zurück“ und schließe die Lücke. Ein importierter Klecks bleibt vor der Zeichnung.|Choose a shape and drag on the canvas. Release when the size is right. Use Fill inside a closed outline or on the background. If paint escapes, undo and close the gap. An imported blot stays in front of your drawing.|Вибери фігуру й проведи по полотну. Відпусти, коли розмір підійде. Заливка зафарбовує замкнену область або тло. Якщо фарба витекла, скасуй дію й закрий розрив. Імпортована пляма залишається поверх малюнка.",
 Share:"GIF teilen|Share GIF|Поділитися GIF",
 OpenGif:"GIF in neuem Tab öffnen|Open GIF in a new tab|Відкрити GIF у новій вкладці",
 CheckDownload:"Schau in den Downloads nach. Fehlt die Datei? Öffne das GIF in einem neuen Tab und halte das Bild gedrückt.|Check Downloads. If the file is missing, open the GIF in a new tab and press and hold the image.|Перевір завантаження. Якщо файлу немає, відкрий GIF у новій вкладці й утримуй зображення.",
 ShareError:"Teilen nicht möglich. Halte das Bild gedrückt oder öffne es im Browser.|Sharing is unavailable. Press and hold the image or open it in your browser.|Не вдалося поділитися. Натисни й утримуй малюнок або відкрий його в браузері.",
 Format:"Wie möchtest du speichern?|How would you like to save?|Як зберегти?",
 Project:"Projekt zum Weiterbearbeiten|Project to edit later|Проєкт для редагування",
 Movie:"Film zum Anschauen und Teilen|Movie to watch and share|Мультфільм для перегляду й поширення",
 Again:"GIF herunterladen|Download GIF|Завантажити GIF",
 Alternative:"Falls der Download nicht startet, speichere das Bild über das Kontextmenü oder halte es gedrückt.|If the download does not start, right-click or press and hold the image to save it.|Якщо завантаження не почалося, натисни на зображення правою кнопкою або утримуй його, щоб зберегти.",
 Close:"Schließen|Close|Закрити",Cancel:"Abbrechen|Cancel|Скасувати",
 Single:"Ein Bild ergibt ein unbewegtes GIF.|A single frame makes a still GIF.|З одного кадру вийде нерухомий GIF.",
 Busy:"GIF entsteht …|Creating GIF …|Створення GIF …",
 ReadyGif:"GIF ist fertig!|GIF is ready!|GIF готовий!",
 GifError:"GIF konnte nicht erstellt werden. Sichere dein Projekt als JSON.|GIF export failed. Save your project as JSON.|Не вдалося створити GIF. Збережи проєкт у форматі JSON.",
 Previous:"Voriger Film|Previous film|Попередній фільм",
 Pending:"Der neue Film konnte nicht gespeichert werden. Der bisherige Film bleibt erhalten. Bitte Speicherplatz freigeben und neu laden.|Could not save the new film. Your old film is safe. Free up space and reload.|Не вдалося зберегти новий мультфільм. Попередній збережено. Звільни місце й онови сторінку.",
 Help:"So geht’s|How to play|Як працювати",
 How:"Probiere zuerst „Abspielen“. Für deinen Film wähle „Neu“ oder in der Kleckskunst „Zum Leben erwecken“. Zeichne ein Bild, dupliziere es und ziehe es mit „Bewegen“ ein Stück weiter. Bei einem importierten Klecks bewegt sich nur die Figur. Stift, Pinsel und Radierer bearbeiten die Zeichnung dahinter. Das Geisterbild zeigt das vorige Bild nur beim Zeichnen. Wähle „Speichern“ und dann JSON zum Weiterarbeiten oder GIF zum Anschauen. Nur JSON lässt sich als Projekt wieder öffnen.|Try Play first. Choose New or use Bring to life in the inkblot studio. Draw a frame, duplicate it and use Move to drag it a little further. When you import a blot, only the character moves. The pencil, brush and eraser work on the drawing behind it. The previous frame is a faint guide while editing. Choose Save, then JSON to edit later or GIF to watch. Only JSON reopens as a project.|Спершу натисни «Відтворити». Вибери «Новий» або «Оживити» в майстерні плям. Намалюй кадр, скопіюй його й пересунь малюнок. Якщо ти додав пляму, рухається лише персонаж. Олівець, пензель і гумка змінюють тло позаду нього. Тінь попереднього кадру видно лише під час малювання. Натисни «Зберегти». Вибери JSON для подальшого редагування або GIF для перегляду. Лише JSON можна знову відкрити як проєкт.",
 New:"Neu|New|Новий",Open:"Öffnen|Open|Відкрити",Save:"Speichern|Save|Зберегти",
 Undo:"Zurück|Undo|Скасувати",Redo:"Vor|Redo|Повторити",Full:"Vollbild|Full screen|На весь екран",Exit:"Verkleinern|Exit full screen|Згорнути",
 Pen:"Stift|Pencil|Олівець",Brush:"Pinsel|Brush|Пензель",Erase:"Radierer|Eraser|Гумка",Move:"Bewegen|Move|Пересунути",
 Size:"Strichstärke|Line width|Товщина",Scale:"Größe|Size|Розмір",Angle:"Drehen|Rotate|Поворот",Center:"Zentrieren|Centre|По центру",
 Ghost:"Geisterbild|Onion skin|Тінь кадру",Loop:"Schleife|Loop|Цикл",Play:"Abspielen|Play|Відтворити",Pause:"Pause|Pause|Пауза",
 Add:"Leeres Bild|Blank frame|Порожній кадр",Copy:"Duplizieren|Duplicate|Копіювати",Left:"Nach links|Move left|Ліворуч",Right:"Nach rechts|Move right|Праворуч",Delete:"Bild löschen|Delete frame|Видалити кадр",
 Frame:"Bild|Frame|Кадр",Ready:"Beispiel · Drücke auf Abspielen|Example · Press Play|Приклад · Натисни «Відтворити»",
 Saved:"Im Browser gespeichert|Saved in this browser|Збережено в браузері",
 Fail:"Bitte Projekt als Datei sichern.|Save your project as a file.|Збережи проєкт у файл.",
 Error:"Datei nicht lesbar. Wähle ein Studioprojekt oder PNG.|Choose a valid studio project or PNG.|Вибери файл проєкту студії або PNG.",
 Empty:"Das Blatt ist leer. Male zuerst einen Klecks!|The sheet is blank. Paint a blot first!|Аркуш порожній. Спершу намалюй пляму!",
 Speed:"Bilder pro Sekunde|Frames per second|Кадрів за секунду",
 Opacity:"Deckkraft des Geisterbilds|Onion skin opacity|Непрозорість тіні",
 Import:"Figur ziehen, dann duplizieren|Drag the character, then duplicate|Пересунь персонажа й скопіюй кадр"
};
Object.entries(labels).forEach(([key,line])=>["de","en","uk"].forEach((lang,i)=>translations[lang]["f"+key]=line.split("|")[i]));
const $=id=>document.getElementById(id),t=key=>translations[document.documentElement.lang]["f"+key];
const stage=$("stage"),W=stage.width,H=stage.height,ctx=stage.getContext("2d");
const sheet=document.createElement("canvas");sheet.width=W;sheet.height=H;
const layer=sheet.getContext("2d");
const palette=["#182742","#7651cc","#2364ce","#09a4b7","#138050","#85c634","#ffca27","#ff862b","#e3414d","#d72b89","#945331","#ffffff"];
const names=["Nachtblau|Navy|Темно-синій","Violett|Purple|Фіолетовий","Blau|Blue|Синій","Türkis|Turquoise|Бірюзовий","Grün|Green|Зелений","Limette|Lime|Салатовий","Gelb|Yellow|Жовтий","Orange|Orange|Помаранчевий","Rot|Red|Червоний","Pink|Pink|Рожевий","Braun|Brown|Коричневий","Weiß|White|Білий"];
const frame=()=>({lines:[],x:480,y:270,scale:100,angle:0,actor:false});
const empty=()=>({version:1,frames:[frame()],fps:6,loop:true,index:0,png:null});
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
let project=empty(),image=null,tool="pen",ink=0,gesture=null,playing=false,stamp=0,raf,notice="",demo=false,loading=true;
const shapes=["segment","rect","square","circle","oval","triangle"];
let solid=false;
const widths={shape:5,pen:6,brush:25,erase:36},past=[],future=[];
const current=()=>project.frames[project.index];
const cloneFrame=f=>({...f,lines:f.lines.slice()});
function snapshot(){return {png:project.png,index:project.index,frames:project.frames.map(cloneFrame)}}
function checkpoint(){
 past.push(snapshot());if(past.length>40)past.shift();future.length=0;
}
function restore(from,to){
 if(!from.length)return;
 to.push(snapshot());Object.assign(project,from.pop());commit();
}
// A transparent paint layer and an independent character transform for each frame.
function shapePath(g,s){
 const [x,y,a,b]=s.points;
 let w=a-x,h=b-y;
 if(s.kind==="square"||s.kind==="circle"){
  const side=Math.max(Math.abs(w),Math.abs(h));
  w=w<0?-side:side;h=h<0?-side:side;
 }
 if(s.kind==="segment"){g.moveTo(x,y);g.lineTo(a,b)}
 else if(s.kind==="circle"||s.kind==="oval"){
  g.ellipse(x+w/2,y+h/2,Math.abs(w)/2,Math.abs(h)/2,0,0,Math.PI*2);
 }else if(s.kind==="triangle"){
  g.moveTo(x+w/2,y);g.lineTo(x+w,y+h);g.lineTo(x,y+h);g.closePath();
 }else g.rect(x,y,w,h);
 if(s.solid&&s.kind!=="segment")g.fill();else g.stroke();
}
// Store horizontal runs once. Replaying a frame never reruns a flood fill.
function fillRegion(f,x,y){
 const start=clamp(Math.floor(y),0,H-1)*W+clamp(Math.floor(x),0,W-1);
 drawBase(f);
 const rgba=layer.getImageData(0,0,W,H).data;
 const rgb=(p,k)=>255+(rgba[4*p+k]-255)*rgba[4*p+3]/255;
 const target=[0,1,2].map(k=>rgb(start,k));
 const color=parseInt(palette[ink].slice(1),16);
 if(target.every((v,k)=>Math.abs(v-((color>>((2-k)*8))&255))<1))return;
 const mask=new Uint8Array(W*H),queue=new Int32Array(W*H);
 let head=0,tail=0;
 function visit(p){
  if(mask[p])return;
  mask[p]=1;
  if(Math.abs(rgb(p,0)-target[0])>28||Math.abs(rgb(p,1)-target[1])>28||Math.abs(rgb(p,2)-target[2])>28)return;
  mask[p]=2;queue[tail++]=p;
 }
 visit(start);
 while(head<tail){
  const p=queue[head++];
  if(p%W)visit(p-1);
  if(p%W<W-1)visit(p+1);
  if(p>=W)visit(p-W);
  if(p<W*(H-1))visit(p+W);
 }
 const runs=[];
 for(let i=0;i<mask.length;){
  if(mask[i]!==2){i++;continue}
  const a=i++;
  while(i%W&&mask[i]===2)i++;
  runs.push(a,i-a);
 }
 const pose=f.actor?[480,270,100,0]:[f.x,f.y,f.scale,f.angle];
 checkpoint();f.lines.push({kind:"bucket",ink,width:1,points:runs,pose});commit(false);
}
function drawFill(g,s){
 const [x,y,scale,angle]=s.pose;
 g.translate(480,270);g.scale(100/scale,100/scale);g.rotate(-angle*Math.PI/180);g.translate(-x,-y);
 for(let i=0;i<s.points.length;i+=2){
  const p=s.points[i];g.rect(p%W,Math.floor(p/W),s.points[i+1],1);
 }
 g.fill();
}
function line(g,s){
 g.save();g.globalCompositeOperation=s.kind==="erase"?"destination-out":"source-over";
 g.lineJoin=g.lineCap="round";g.strokeStyle=g.fillStyle=palette[s.ink];g.lineWidth=s.width;
 if(s.kind==="brush")g.globalAlpha=.48;
 const p=s.points;g.beginPath();
 if(s.kind==="bucket")drawFill(g,s);
 else if(shapes.includes(s.kind))shapePath(g,s);
 else if(p.length===2){g.arc(p[0],p[1],s.width/2,0,Math.PI*2);g.fill()}
 else{g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()}
 g.restore();
}
function transform(g,f){
 g.translate(f.x,f.y);g.rotate(f.angle*Math.PI/180);g.scale(f.scale/100,f.scale/100);g.translate(-W/2,-H/2);
}
function drawBase(f){
 layer.clearRect(0,0,W,H);layer.save();
 if(!f.actor)transform(layer,f);
 for(const s of f.lines)line(layer,s);
 layer.restore();
}
function paint(g,f){
 if(f.water){
  const w=g.canvas.width,h=g.canvas.height,fit=Math.min(w/800,h/500);
  g.drawImage(waterFrames.render(f.water),(w-800*fit)/2,(h-500*fit)/2,800*fit,500*fit);
 }
 drawBase(f);
 if(f.actor&&image){
  layer.save();transform(layer,f);
  const k=Math.min(680/image.width,390/image.height),w=image.width*k,h=image.height*k;
  layer.drawImage(image,(W-w)/2,(H-h)/2,w,h);layer.restore();
 }
 g.drawImage(sheet,0,0,g.canvas.width,g.canvas.height);
}
function render(){
 ctx.fillStyle="#fff";ctx.fillRect(0,0,W,H);
 if(!playing&&$("ghost").checked&&project.index>0){
  ctx.save();ctx.globalAlpha=+$("opacity").value/100;paint(ctx,project.frames[project.index-1]);ctx.restore();
 }
 paint(ctx,current());
}
function mark(scroll=true){
 $("counter").textContent=t("Frame")+" "+(project.index+1)+" / "+project.frames.length;
 const strip=$("strip"),btn=strip.children[project.index];
 const old=strip.querySelector('[aria-current="true"]');
 if(old)old.removeAttribute("aria-current");
 if(!btn)return;
 btn.setAttribute("aria-current","true");
 if(scroll){
  const a=btn.getBoundingClientRect(),b=strip.getBoundingClientRect();
  if(a.right>b.right||a.left<b.left)strip.scrollLeft+=a.left-b.left-8;
 }
}
function thumb(i){
 const g=$("strip").children[i].querySelector("canvas").getContext("2d");
 g.fillStyle="white";g.fillRect(0,0,160,90);paint(g,project.frames[i]);
}
function filmstrip(){
 const strip=$("strip"),x=strip.scrollLeft;strip.textContent="";
 project.frames.forEach((f,i)=>{
  const b=document.createElement("button"),c=document.createElement("canvas");c.width=160;c.height=90;
  b.append(c,document.createTextNode(i+1));b.setAttribute("aria-label",t("Frame")+" "+(i+1));
  b.onclick=()=>{if(gesture||loading)return;stop();project.index=i;sync()};
  strip.appendChild(b);thumb(i);
 });strip.scrollLeft=x;
}
function sync(){
 const f=current();
 $("undo").disabled=!past.length;$("redo").disabled=!future.length;
 $("left").disabled=project.index===0;$("right").disabled=project.index===project.frames.length-1;
 $("scale").value=f.scale;$("angle").value=f.angle;
 $("paint").hidden=tool==="move";$("transform").hidden=tool!=="move";
 const shape=shapes.includes(tool),closed=shape&&tool!=="segment";
 $("modes").hidden=!closed;
 $("solid").setAttribute("aria-pressed",solid);
 $("outline").setAttribute("aria-pressed",!solid);
 $("widthControl").hidden=tool==="bucket"||(closed&&solid);
 $("size").value=widths[shape?"shape":tool]||6;
 stage.style.cursor=tool==="move"?"move":"crosshair";
 document.querySelectorAll("[data-tool]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.tool===tool));
 $("palette").querySelectorAll("button").forEach((b,i)=>{
  b.setAttribute("aria-pressed",i===ink);b.title=names[i].split("|")[["de","en","uk"].indexOf(document.documentElement.lang)];b.setAttribute("aria-label",b.title);
 });
 $("loop").setAttribute("aria-pressed",project.loop);
 $("fps").value=project.fps;$("rate").textContent=project.fps+" fps";
 $("opacity").disabled=!$("ghost").checked;
 $("play").textContent=playing?"Ⅱ "+t("Pause"):"▶ "+t("Play");
 $("notice").textContent=notice?t(notice):"";
 $("fps").setAttribute("aria-label",t("Speed"));$("opacity").setAttribute("aria-label",t("Opacity"));
 stage.setAttribute("aria-label",translations[document.documentElement.lang].filmTitle);
 document.title=translations[document.documentElement.lang].filmTitle+" · DenkWerkstatt";
 mark();render();
}
function commit(rebuild=true){
 demo=false;if(rebuild)filmstrip();else thumb(project.index);
 persist();sync();
}
function insert(copy){
 const f=copy?cloneFrame(current()):frame();
 checkpoint();project.frames.splice(++project.index,0,f);
 if(!copy&&tool==="move")tool="pen";
 commit();
}
function reorder(d){
 const i=project.index;
 if(!project.frames[i+d])return;
 checkpoint();const [f]=project.frames.splice(i,1);project.frames.splice(i+d,0,f);project.index+=d;commit();
}
function stop(){if(playing){playing=false;cancelAnimationFrame(raf);sync()}}
function tick(now){
 if(!playing)return;
 const step=1000/project.fps;
 if(now-stamp>=step){
  stamp=now-(now-stamp)%step;
  if(project.index===project.frames.length-1&&!project.loop){stop();return}
  project.index=(project.index+1)%project.frames.length;mark();render();
 }
 raf=requestAnimationFrame(tick);
}
$("play").onclick=()=>{
 if(gesture||loading)return;
 if(playing){stop();return}
 if(project.index===project.frames.length-1)project.index=0;
 playing=true;sync();stamp=performance.now();raf=requestAnimationFrame(tick);
};
document.addEventListener("visibilitychange",()=>{if(document.hidden)stop()});
function point(e){
 const r=stage.getBoundingClientRect();
 return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height];
}
function local(x,y,f){
 if(f.actor)return [Math.round(x),Math.round(y)];
 const a=-f.angle*Math.PI/180,dx=(x-f.x)*100/f.scale,dy=(y-f.y)*100/f.scale;
 return [Math.round(480+dx*Math.cos(a)-dy*Math.sin(a)),Math.round(270+dx*Math.sin(a)+dy*Math.cos(a))];
}
stage.onpointerdown=e=>{
 if(loading||gesture||e.button!==0)return;
 stop();
 const [x,y]=point(e),f=current();
 if(tool==="bucket"){fillRegion(f,x,y);return}
 stage.setPointerCapture(e.pointerId);
 checkpoint();gesture={id:e.pointerId,x,y,ox:f.x,oy:f.y};
 if(tool!=="move"){
  const shape=shapes.includes(tool),p=local(x,y,f);
  gesture.s={kind:tool,width:widths[shape?"shape":tool],ink,points:shape?[...p,...p]:p};
  if(shape)gesture.s.solid=solid&&tool!=="segment";
  f.lines.push(gesture.s);
 }
 render();
};
stage.onpointermove=e=>{
 if(!gesture||gesture.id!==e.pointerId)return;
 const [x,y]=point(e),f=current(),s=gesture.s;
 if(s){
  const [a,b]=local(x,y,f),n=s.points.length;
  if(s.points[n-2]===a&&s.points[n-1]===b)return;
  if(shapes.includes(s.kind)){s.points[2]=a;s.points[3]=b}else s.points.push(a,b);
 }else{
  f.x=clamp(Math.round(gesture.ox+x-gesture.x),0,W);
  f.y=clamp(Math.round(gesture.oy+y-gesture.y),0,H);
 }
 render();
};
stage.onpointerup=stage.onpointercancel=stage.onlostpointercapture=e=>{
 if(!gesture||e.pointerId!==gesture.id)return;
 if(gesture.s&&shapes.includes(gesture.s.kind)&&e.type==="pointerup")stage.onpointermove(e);
 const s=gesture.s;gesture=null;
 if(s&&shapes.includes(s.kind)){
  const [x,y,a,b]=s.points;
  if(e.type==="pointercancel"||(x===a&&y===b)){current().lines.pop();past.pop();sync();return}
 }
 commit(false);
};
function action(b,fn){b.onclick=()=>{if(gesture||loading)return;stop();fn()}}
document.querySelectorAll("[data-tool]").forEach(b=>action(b,()=>{tool=b.dataset.tool;sync()}));
palette.forEach((c,i)=>{
 const b=document.createElement("button");b.style.setProperty("--ink",c);
 action(b,()=>{ink=i;if(tool==="erase")tool="pen";sync()});$("palette").appendChild(b);
});
$("size").oninput=e=>widths[shapes.includes(tool)?"shape":tool]=+e.target.value;
action($("outline"),()=>{solid=false;sync()});
action($("solid"),()=>{solid=true;sync()});
for(const k of ["scale","angle"]){
 let changing=false;
 $(k).oninput=e=>{
  if(loading||gesture)return;
  const v=+e.target.value;stop();
  if(!changing){checkpoint();changing=true}
  current()[k]=v;render();
 };
 $(k).onchange=()=>{if(changing){changing=false;commit(false)}};
}
action($("center"),()=>{checkpoint();Object.assign(current(),{x:480,y:270,angle:0,scale:100});commit(false)});
$("ghost").onchange=sync;$("opacity").oninput=render;
$("fps").oninput=e=>{project.fps=+e.target.value;sync()};
$("fps").onchange=()=>{if(!demo)persist()};
$("loop").onclick=()=>{project.loop=!project.loop;sync();if(!demo)persist()};
action($("plus"),()=>insert(false));action($("dup"),()=>insert(true));
action($("del"),()=>{
 checkpoint();project.frames.splice(project.index,1);
 if(!project.frames.length)project.frames.push(frame());
 if(!project.frames.some(f=>f.actor))project.png=null;
 project.index=Math.min(project.index,project.frames.length-1);commit();
});
action($("left"),()=>reorder(-1));action($("right"),()=>reorder(1));
action($("undo"),()=>restore(past,future));action($("redo"),()=>restore(future,past));
$("full").hidden=!document.fullscreenEnabled;
$("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():$("editor").requestFullscreen();
document.onfullscreenchange=()=>{
 const el=$("full").querySelector("span");
 el.dataset.i18n=document.fullscreenElement?"fExit":"fFull";
 el.textContent=translations[document.documentElement.lang][el.dataset.i18n];
};

// Store a single editable draft. PNG data is shared across the frames.
let db=null,revision=0;
function database(){
 return new Promise((resolve,reject)=>{
  const request=indexedDB.open("dw-film",1);
  request.onupgradeneeded=()=>request.result.createObjectStore("drafts");
  request.onerror=request.onblocked=()=>reject();
  request.onsuccess=()=>resolve(request.result);
 });
}
function readDraft(key="current"){
 return new Promise((resolve,reject)=>{
  const r=db.transaction("drafts").objectStore("drafts").get(key);
  r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject();
 });
}
// Keep the last nonempty project in a separate slot. Both writes succeed or neither does.
function storeFilm(p,backup){
 return new Promise((resolve,reject)=>{
  const tx=db.transaction("drafts","readwrite");
  tx.oncomplete=resolve;
  tx.onabort=()=>reject(Error("Pending"));
  const drafts=tx.objectStore("drafts");
  drafts.put(p,"current");
  if(backup)drafts.put(backup,"previous");
 });
}
async function loadFilm(p){
 validate(p);
 const obj=p.png?await decode(p.png):null;
 const backup=hasWork()?project:null;
 ++revision;
 if(db){
  await storeFilm(p,backup);
  if(backup)$("previous").hidden=false;
 }
 install(p,obj);
 notice=db?"Saved":"Fail";sync();
}
action($("previous"),async()=>{
 loading=true;
 try{
  const prev=await readDraft("previous");
  if(prev)await loadFilm(prev);
 }catch(e){error(e)}finally{loading=false}
});
function persist(){
 const version=++revision;
 notice="";
 function result(key){
  if(version!==revision)return;
  notice=key;$("notice").textContent=t(key);
 }
 try{
  const tx=db.transaction("drafts","readwrite");
  tx.objectStore("drafts").put(project,"current");
  tx.oncomplete=()=>result("Saved");
  tx.onabort=()=>result("Fail");
 }catch{result("Fail")}
}
function check(v){if(!v)throw Error("Error")}
function validate(p){
 const int=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max;
 check(p.version===1&&Array.isArray(p.frames)&&p.frames.length&&int(p.index,0,p.frames.length-1));
 check(int(p.fps,1,24)&&typeof p.loop==="boolean"&&(p.png===null||typeof p.png==="string"));
 for(const f of p.frames){
  check(int(f.x,0,W)&&int(f.y,0,H)&&int(f.scale,10,160)&&int(f.angle,-180,180));
  if(f.water!==undefined)waterFrames.decode(f.water);
  check(typeof f.actor==="boolean"&&(!f.actor||p.png)&&Array.isArray(f.lines));
  for(const s of f.lines){
   check(["pen","brush","erase","bucket",...shapes].includes(s.kind)&&int(s.width,1,60)&&int(s.ink,0,palette.length-1));
   if(shapes.includes(s.kind))check(s.points.length===4&&typeof s.solid==="boolean");
   if(s.kind==="bucket"){
    check(Array.isArray(s.pose)&&s.pose.length===4&&int(s.pose[0],0,W)&&int(s.pose[1],0,H)&&int(s.pose[2],10,160)&&int(s.pose[3],-180,180));
    check(Array.isArray(s.points)&&s.points.length<=W*H*2);
    for(let i=0;i<s.points.length;i+=2)check(int(s.points[i],0,W*H-1)&&int(s.points[i+1],1,W-s.points[i]%W));
   }
   check(Array.isArray(s.points)&&s.points.length>=2&&s.points.length%2===0&&s.points.every(Number.isFinite));
  }
 }
}
function decode(url){
 check(/^data:image\/png;base64,iVBORw0KGgo/.test(url));
 return new Promise((resolve,reject)=>{
  const img=new Image();
  img.onload=()=>resolve(img);img.onerror=()=>reject(Error("Error"));img.src=url;
 });
}
async function fromPNG(url,blot){
 const src=await decode(url);
 const c=document.createElement("canvas");
 const factor=Math.min(1,1440/src.width,1440/src.height);
 const w=c.width=Math.max(1,Math.round(src.width*factor)),h=c.height=Math.max(1,Math.round(src.height*factor));
 const g=c.getContext("2d",{willReadFrequently:true});
 g.drawImage(src,0,0,w,h);
 const pixels=g.getImageData(0,0,w,h),a=pixels.data;
 let left=w,right=-1,top=h,bottom=-1;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=4*(y*w+x);
  if(blot&&Math.min(a[i],a[i+1],a[i+2])>250)a[i+3]=0;
  if(!a[i+3])continue;
  left=Math.min(x,left);right=Math.max(x,right);top=Math.min(y,top);bottom=Math.max(y,bottom);
 }
 if(right<left)throw Error("Empty");
 g.putImageData(pixels,0,0);
 const cut=document.createElement("canvas");
 cut.width=right-left+1;cut.height=bottom-top+1;
 cut.getContext("2d").drawImage(c,-left,-top);
 const p=empty();p.png=cut.toDataURL();p.frames[0].actor=true;
 return p;
}
function install(p,img,example=false){
 stop();project=p;image=img;demo=example;past.length=future.length=0;
 tool=current().actor?"move":"pen";notice=demo?"Ready":"";
 filmstrip();sync();
}
function hasWork(){
 return !demo&&(project.frames.length>1||current().water||current().actor||current().lines.length);
}
function error(e){
 notice=["Empty","Pending"].includes(e.message)?e.message:"Error";
 $("notice").textContent=t(notice);
}
action($("fresh"),async()=>{
 loading=true;
 try{await loadFilm(empty())}catch(e){error(e)}finally{loading=false}
});
const formats=$("formats"),link=$("downloadAgain");
let exportRun=0,shareFile=null;
function offerGif(blob){
 $("openGif").href=link.href;
 $("openGif").hidden=false;
 try{
  if(!navigator.share||!navigator.canShare)return;
  const file=new File([blob],link.download,{type:"image/gif"});
  if(!navigator.canShare({files:[file]}))return;
  shareFile=file;
  $("shareGif").hidden=false;
 }catch{} // File sharing is optional in embedded browsers.
}
$("shareGif").onclick=async()=>{
 if(!shareFile)return;
 const run=exportRun;
 try{
  await navigator.share({files:[shareFile]});
 }catch(e){
  if(e.name!=="AbortError"&&run===exportRun)$("alternative").textContent=t("ShareError");
 }
};
link.onclick=()=>{
 if(!link.hidden)$("alternative").textContent=t("CheckDownload");
};
function closeFormats(){
 ++exportRun;
 shareFile=null;
 $("shareGif").hidden=$("openGif").hidden=true;
 $("openGif").removeAttribute("href");
 $("gifPreview").removeAttribute("src");
 $("gifPreview").hidden=$("alternative").hidden=true;
 if(formats.close)formats.close();else formats.removeAttribute("open");
 if(link.hasAttribute("href")){
  const url=link.href;
  link.removeAttribute("href");
  setTimeout(()=>URL.revokeObjectURL(url),30000);
 }
 link.hidden=true;
 $("save").focus();
}
function prepareFile(blob,extension){
 link.href=URL.createObjectURL(blob);
 link.download="DenkWerkstatt-"+Date.now()+"."+extension;
}
action($("save"),()=>{
 $("formatTitle").textContent=t("Format");
 $("options").hidden=false;
 $("dismiss").textContent=t("Close");
 $("exportInfo").textContent=project.frames.length===1?t("Single"):project.frames.length+" · "+project.fps+" fps · "+W+" × "+H;
 if(formats.showModal)formats.showModal();else formats.setAttribute("open","");
});
$("dismiss").onclick=closeFormats;
formats.oncancel=e=>{e.preventDefault();closeFormats()};
$("json").onclick=()=>{
 prepareFile(new Blob([JSON.stringify(project)],{type:"application/json"}),"json");
 link.click();
 closeFormats();
};
$("gif").onclick=async()=>{
 const run=++exportRun;
 const {frames,fps,loop}=project;
 $("formatTitle").textContent=t("Busy");
 $("options").hidden=true;
 $("dismiss").textContent=t("Cancel");
 try{
  const {GIFEncoder,quantize,applyPalette}=window.dwGif;
  const encoder=GIFEncoder();
  const out=document.createElement("canvas");
  out.width=W;out.height=H;
  const g=out.getContext("2d",{willReadFrequently:true});
  for(let i=0;i<frames.length;i++){
   $("exportInfo").textContent=t("Frame")+" "+(i+1)+" / "+frames.length;
   await new Promise(resolve=>setTimeout(resolve,10));
   if(run!==exportRun)return;
   // Render a clean frame, independent of the selected frame and onion skin.
   g.fillStyle="#fff";g.fillRect(0,0,W,H);paint(g,frames[i]);
   const pixels=new Uint8Array(g.getImageData(0,0,W,H).data.buffer);
   const colors=quantize(pixels,256);
   if(colors.length===1)colors.push([0,0,0]);
   // Round absolute times to GIF centiseconds to prevent cumulative drift.
   const delay=10*(Math.round((i+1)*100/fps)-Math.round(i*100/fps));
   encoder.writeFrame(applyPalette(pixels,colors),W,H,{palette:colors,delay,repeat:loop?0:-1});
  }
  encoder.finish();
  const file=new Blob([encoder.bytes()],{type:"image/gif"});
  prepareFile(file,"gif");
  $("formatTitle").textContent=t("ReadyGif");
  $("exportInfo").textContent=W+" × "+H+" · "+fps+" fps · "+Math.ceil(file.size/1024)+" KB";
  const preview=$("gifPreview");
  preview.alt=t("ReadyGif");
  preview.src=link.href;
  $("alternative").textContent=t("Alternative");
  offerGif(file);
  preview.hidden=link.hidden=$("alternative").hidden=false;
  link.focus();
 }catch(err){
  $("formatTitle").textContent=t("Format");
  console.error(err);
  $("options").hidden=false;
  $("exportInfo").textContent=t("GifError");
 }finally{
  if(run===exportRun)$("dismiss").textContent=t("Close");
 }
};
action($("open"),()=>$("file").click());
$("file").onchange=async e=>{
 const file=e.target.files[0];e.target.value="";
 if(!file)return;
 loading=true;
 try{
  const png=/\.png$/i.test(file.name)||file.type==="image/png";
  const data=await new Promise((resolve,reject)=>{
   const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(Error("Error"));
   if(png)r.readAsDataURL(file);else r.readAsText(file);
  });
  await loadFilm(png?await fromPNG(data,false):JSON.parse(data));
 }catch(e){error(e)}finally{loading=false}
};
// Each frame is drawn from editable strokes. The vertical position follows a parabola.
function example(){
 const p=empty();p.fps=10;p.frames=[];
 for(let i=0;i<16;i++){
  const f=frame(),u=i/16,y=421-303*4*u*(1-u),x=480;
  const stroke=(ink,width,...points)=>f.lines.push({ink,width,points,kind:"pen"});
  const arc=(ink,width,cx,cy,rx,ry,a=0,b=2*Math.PI)=>{
   const pts=[];
   for(let j=0;j<=48;j++){
    const angle=a+(b-a)*j/48;pts.push(cx+rx*Math.cos(angle),cy+ry*Math.sin(angle));
   }
   stroke(ink,width,...pts);
  };
  stroke(3,6,175,474,785,474);
  const half=36+43*Math.pow(2*u-1,2);
  stroke(2,12,x-half,465,x+half,465);
  const rx=i===0?78:60,ry=i===0?43:62;
  for(let k=1;k>=0;k-=.14)arc(k===1?0:7,14,x,y,rx*k,ry*k);
  stroke(7,22,x,y);
  arc(6,7,x,y,rx-8,ry-8,3.54,4.52);
  for(const dx of [-20,20])stroke(0,11,x+dx,y-6);
  arc(0,6,x,y+7,17,12,0,Math.PI);
  if(i===0)for(const d of [-1,1])stroke(7,7,x+100*d,446,x+123*d,425);
  p.frames.push(f);
 }
 return p;
}
document.addEventListener("DOMContentLoaded",async()=>{
 document.querySelectorAll("[data-language]").forEach(b=>b.addEventListener("click",()=>{filmstrip();sync()}));
 let saved;
 try{
  db=await database();saved=await readDraft();
  $("previous").hidden=!(await readDraft("previous"));
 }catch{}
 try{
  if(saved){validate(saved);install(saved,saved.png?await decode(saved.png):null)}
  else install(example(),null,true);
 }catch{install(example(),null,true);notice="Fail";sync()}
 if(new URLSearchParams(location.search).get("from")==="water"){
  try{
   const frames=await readDraft("waterClip");
   check(Array.isArray(frames)&&frames.length>0&&frames.length<=120);
   await loadFilm({...empty(),fps:12,frames:frames.map(water=>({...frame(),water}))});
   history.replaceState(null,"",location.pathname);
  }catch(e){error(e)}
 }
 if(new URLSearchParams(location.search).get("from")==="klecks"){
  try{
   const url=sessionStorage.getItem("dw-film-transfer");
   check(url);
   await loadFilm(await fromPNG(url,true));
   sessionStorage.removeItem("dw-film-transfer");
   history.replaceState(null,"",location.pathname);
  }catch(e){error(e)}
 }
 loading=false;
});
})();
