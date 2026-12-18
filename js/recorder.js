"use strict";
function setupRecorder(read,settle){
 const $=id=>document.getElementById(id);
 const words={
 start:"Aufnahme starten|Start recording|Почати запис",
 again:"Neu aufnehmen|Record again|Записати знову",
 replace:"Die letzte Aufnahme ersetzen?|Replace your last recording?|Замінити попередній запис?",
 live:"Aufnahme läuft|Recording|Триває запис",
 pause:"Pause|Pause|Пауза",paused:"Aufnahme pausiert|Recording paused|Запис призупинено",
 resume:"Weiter|Resume|Продовжити",stopRec:"Stopp|Stop|Стоп",
 review:"Vorschau|Preview|Перегляд",close:"Zurück zum Bild|Back to drawing|До малюнка",
 ready:"Aufnahme fertig|Recording ready|Запис готовий",
 sendFilm:"Zum Trickfilmstudio|Animation studio|До студії мультфільмів",
 downloadGif:"GIF herunterladen|Download GIF|Завантажити GIF",
 busy:"GIF entsteht …|Creating GIF …|Створення GIF …",
 transfer:"Film wird übertragen …|Sending film …|Передавання фільму …",
 fail:"Übertragung fehlgeschlagen. Speichere das GIF.|Transfer failed. Save the GIF.|Не вдалося передати. Збережи GIF.",
 gifError:"GIF konnte nicht erstellt werden.|GIF export failed.|Не вдалося створити GIF.",
 duration:"Aufnahmedauer|Recording time|Тривалість запису"
 };
 const t=k=>words[k].split("|")[["de","en","uk"].indexOf(document.documentElement.lang)];
 const fps=12,limit=()=>[3,5,10].includes(+$("duration").value)?+$("duration").value:5;
 const screen=$("preview"),g=screen.getContext("2d");
 let frames=[],mode="idle",seconds=5,start=0,elapsed=0,job,url="",status="";
 const stamp=n=>"00:"+String(n).padStart(2,"0");
 function clock(ms){
  const total=mode==="idle"&&!frames.length?limit():seconds;
  const left=total*1000-ms;
  $("elapsed").textContent=stamp(Math.floor(ms/1000))+" / "+stamp(total);
  $("progress").max=total*1000;$("progress").value=ms;
  $("clock").className=mode==="live"||mode==="paused"?(left<=1000?"end":left<=3000?"warn":""):"";
 }
 function ui(){
  const capture=mode==="live"||mode==="paused",busy=mode==="busy"||mode==="transfer",preview=mode==="review";
  $("record").hidden=capture;
  $("record").disabled=$("duration").disabled=busy||preview||capture;
  $("duration").setAttribute("aria-label",t("duration"));
  $("recordText").textContent=t(frames.length?"again":"start");
  $("pauseRec").hidden=$("stopRec").hidden=!capture;
  $("pauseRec").textContent=t(mode==="paused"?"resume":"pause");
  for(const k of ["stopRec","sendFilm","downloadGif"])$(k==="downloadGif"?"gifLink":k).textContent=t(k);
  $("clipActions").hidden=capture||!frames.length;
  $("review").textContent=t(preview?"close":"review");
  $("review").disabled=busy;
  $("gifSave").disabled=$("sendFilm").disabled=busy||preview;
  $("gifSave").hidden=!!url;$("gifLink").hidden=!url;
  screen.hidden=!preview;$("water").hidden=preview;
  for(const b of document.querySelectorAll(".desk aside button,.desk input,.bar button:not(#full)")) {
   if(preview){if(b.dataset.before!==undefined)continue;b.dataset.before=String(b.disabled);b.disabled=true}
   else if(b.dataset.before!==undefined){b.disabled=b.dataset.before==="true";delete b.dataset.before}
  }
  $("recStatus").textContent=status?t(status)+(status==="ready"?" · "+(frames.length/fps).toFixed(1)+" s":""):"";
  clock(elapsed);
 }
 function sample(now){
  elapsed=Math.min(seconds*1000,Math.max(elapsed,now-start));
  const target=Math.min(seconds*fps,Math.floor(elapsed*fps/1000)+1);
  if(frames.length<target){
   const data=waterFrames.encode(read());
   while(frames.length<target-1)frames.push(frames[frames.length-1]||data);
   frames.push(data);
  }
  clock(elapsed);
 }
 function stop(){
  clearInterval(job);mode="idle";status="ready";ui();
 }
 function tick(){
  sample(performance.now());
  if(elapsed>=seconds*1000)stop();
 }
 $("duration").onchange=()=>{if(!frames.length)clock(0)};
 $("record").onclick=()=>{
  if(mode!=="idle"||(frames.length&&!confirm(t("replace"))))return;
  if(url){URL.revokeObjectURL(url);url="";$("gifLink").removeAttribute("href")}
  frames=[];seconds=limit();elapsed=0;mode=status="live";start=performance.now();
  ui();tick();job=setInterval(tick,25);
 };
 function pause(){
  clearInterval(job);tick();
  if(mode==="live"){mode=status="paused";ui()}
 }
 $("pauseRec").onclick=()=>{
  if(mode==="live")pause();
  else if(mode==="paused"){start=performance.now()-elapsed;mode=status="live";ui();job=setInterval(tick,25)}
 };
 $("stopRec").onclick=()=>{if(mode==="live")sample(performance.now());stop()};
 document.addEventListener("visibilitychange",()=>{if(document.hidden&&mode==="live")pause()});
 $("review").onclick=()=>{
  if(mode==="review"){cancelAnimationFrame(job);mode="idle";status="ready";ui();return}
  settle();mode=status="review";ui();
  const begin=performance.now();let last=-1;
  function show(now){
   const i=Math.floor((now-begin)*fps/1000)%frames.length;
   if(i!==last){g.drawImage(waterFrames.render(frames[i]),0,0);last=i;clock(i*1000/fps)}
   job=requestAnimationFrame(show);
  }
  show(begin);
 };
 $("gifSave").onclick=async()=>{
  mode=status="busy";ui();
  try{
   const encoder=window.dwGif.GIFEncoder(),indices=new Uint8Array(800*500);
   const time=i=>Math.round(i*100/fps)*10;
   for(let i=0;i<frames.length;i++){
    if(i%3===0){
     $("recStatus").textContent=t("busy")+" "+(i+1)+" / "+frames.length;
     await new Promise(resolve=>setTimeout(resolve,0));
    }
    waterFrames.decode(frames[i],indices);
    encoder.writeFrame(indices,800,500,{palette:waterFrames.rgb,delay:time(i+1)-time(i),repeat:0});
   }
   encoder.finish();
   url=URL.createObjectURL(new Blob([encoder.bytes()],{type:"image/gif"}));
   $("gifLink").href=url;status="ready";
  }catch{status="gifError"}
  mode="idle";ui();
 };
 $("sendFilm").onclick=async()=>{
  mode=status="transfer";ui();
  try{
   await new Promise((resolve,reject)=>{
    const req=indexedDB.open("dw-film",1);
    req.onupgradeneeded=()=>req.result.createObjectStore("drafts");
    req.onblocked=req.onerror=reject;
    req.onsuccess=()=>{
     const db=req.result;
     try{
      const tx=db.transaction("drafts","readwrite");
      tx.oncomplete=resolve;tx.onabort=reject;
      tx.objectStore("drafts").put(frames,"waterClip");
     }catch(e){reject(e)}finally{db.close()}
    };
   });
   location.href="trickfilmstudio.html?from=water";
  }catch{mode="idle";status="fail";ui()}
 };
 window.addEventListener("pageshow",()=>{if(mode==="transfer"){mode="idle";status="ready";ui()}});
 document.querySelectorAll("[data-language]").forEach(b=>b.addEventListener("click",ui));
 ui();
}
