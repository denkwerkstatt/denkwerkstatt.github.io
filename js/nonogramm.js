words({
    sizeLabel:["Feld","Grid","Поле"],
    ink:["■ Malen","■ Fill","■ Зафарбувати"],
    cross:["× Leer","× Empty","× Порожня"],
    erase:["Radieren","Erase","Стерти"],
    check:["Prüfen","Check","Перевірити"],
    hint:["Hinweis","Hint","Підказка"],
    save:["Bild speichern","Save picture","Зберегти малюнок"],
    instructions:[
        "Die Zahlen links gelten für die Zeilen, die oben für die Spalten. 2 1 bedeutet: zwei Felder malen, mindestens eins frei lassen, dann eins malen. 0 bedeutet ganz leer. Tippe auf ein Feld, um es zu malen. Mit × kannst du leere Felder markieren. Das ist freiwillig.",
        "Read rows from the left and columns from the top. 2 1 means fill two squares, leave at least one blank, then fill one. 0 means the whole line is empty. Tap a square to fill it. You can mark empty squares with × if you like.",
        "Числа ліворуч стосуються рядків, угорі — стовпчиків. 2 1 означає зафарбувати дві клітинки, пропустити щонайменше одну й зафарбувати ще одну. 0 означає, що весь рядок або стовпчик порожній. Натискай клітинки, щоб зафарбувати їх. Порожні можна позначати ×."],
    scoreHelp:["Löse ohne Hilfe, Fehlprüfung oder Neustart für eine Serie.","Solve without help, a failed check or restart to build a streak.","Для серії розв’язуй без допомоги, помилкових перевірок і перезапуску."],
    prompt:["Welche Figur entsteht?","What picture is hidden here?","Який малюнок тут заховано?"],
    ok:["Bisher richtig!","Correct so far!","Поки все правильно!"],
    wrong:["Prüfe die rot markierten Felder.","Review the cells marked in red.","Перевір клітинки, позначені червоним."],
    shown:["Ein Feld ist markiert.","One cell has been revealed.","Відкрито одну клітинку."]
});
// Each letter is a filled square. Colours are revealed only at the end.
const pictures=[
    ["Herz","Heart","Серце","_r_r_/rprrr/rrrrr/_rrr_/__r__"],
    ["Haus","House","Будинок","__r__/_rrr_/rrrrr/_yyy_/_yby_"],
    ["Baum","Tree","Дерево","__g__/_ggg_/ggggg/_ggg_/__o__"],
    ["Krone","Crown","Корона","y_y_y/yyyyy/yryry/yyyyy/_____"],
    ["Tasse","Cup","Чашка","bbbb_/btttb/btttb/bbbb_/_bb__"],
    ["Pilz","Mushroom","Гриб","_rrr_/rwrrr/rrrwr/_oyo_/_oyo_"],
    ["Schirm","Umbrella","Парасоля","__b__/_bttt/bbttb/__b__/_bb__"],
    ["Rakete","Rocket","Ракета","___rr___/__rrrr__/_bwwwwb_/_bwttwb_/_bwwwwb_/rrbbbbrr/rryooyrr/__yyyy__"],
    ["Apfel","Apple","Яблуко","____ogg_/____og__/_rrr_rr_/rrprrrrr/rprrrrrr/rrrrrrrr/_rrrrrr_/__rr_rr_"],
    ["Ente","Duck","Качка","__yyy___/_ybyyy__/ooyyyy__/__yyy___/__yyyy_y/_yyoooyy/_yyyyyy_/__oooo__"],
    ["Geist","Ghost","Привид","__vvvv__/_vvvvvv_/vvbvvbvv/vvbvvbvv/vvvvvvvv/vvbbbbvv/vvvvvvvv/vv_vv_vv"],
    ["Segelboot","Sailboat","Вітрильник","___b____/__wbw___/_wwbww__/wwwbwww_/___b____/rrrrrrrr/_oooooo_/__bbbb__"],
    ["Blume","Flower","Квітка","___pp___/__pppp__/_ppyypp_/__pppp__/___pg___/_gg_g___/__ggggg_/____g___"],
    ["Katze","Cat","Кіт","oo______oo/ooo____ooo/_opoooopo_/oooooooooo/oobboobboo/oobboobboo/ooooppoooo/_oowwwwoo_/__oooooo__/___oooo___"],
    ["Fisch","Fish","Риба","____tt____/___tttt___/__bbbboo_b/_btwbbboob/bbtbbbbooo/bbbbbbbooo/_bbttbboob/__bbbbbo_b/___tttt___/____tt____"],
    ["Burg","Castle","Замок","b_b____b_b/bbb_rr_bbb/bbb_b__bbb/_bb_b_bbb_/_bbbbbbbb_/_bwwbbwwb_/_bbbbbbbb_/_bbbooobb_/_bbbooobb_/gggggggggg"],
    ["Eis","Ice cream","Морозиво","___pppp___/__ppprpp__/_ppprpppp_/pppppppppp/wwwwwwwwww/_oooooooo_/__oyoyoo__/___ooyo___/____oo____/____oo____"],
    ["Roboter","Robot","Робот","____rr____/____bb____/_bbbbbbbb_/_bttttttb_/_btwttwtb_/_bbbbbbbb_/___bbbb___/bbbyyyybbb/b_bbbbbb_b/__bb__bb__"],
    ["Tannenbaum","Fir tree","Ялинка","____yy____/___gyyg___/__gggrgg__/___gggg___/__grgggg__/_ggggyggg_/__gggggg__/_ggygggrg_/gggggggggg/____oo____"]
];
function groups(line){
    return (line.join("").match(/1+/g)||[]).map(s=>s.length).join(" ")||"0";
}
function expand(pic,n){
    const rows=pic[3].split("/");
    const at=i=>Math.floor(i*rows.length/n);
    return Array.from({length:n*n},(_,i)=>rows[at(Math.floor(i/n))][at(i%n)]);
}
let n,artwork,solution,cells,historyStack,pen=1,clues,feedback,focusCell,won;
const palette={r:"#dd3654",b:"#254b81",o:"#b66128",g:"#118564",v:"#9266d7",p:"#ff8bac",w:"#c6e7ff",y:"#ffbf25",t:"#26b3c6"};
const line=(i,vertical)=>Array.from({length:n},(_,k)=>vertical?k*n+i:i*n+k);
const runs=(a,indices)=>groups(indices.map(i=>Number(a[i]===1)));
function start(){
    score.begin();
    n=Number($("size").value);
    const pool=pictures.filter(p=>p!==artwork&&p[3].split("/").length===(n>=15?10:n));
    artwork=shuffled(pool)[0];
    solution=expand(artwork,n).map(c=>Number(c!=="_"));
    const grid=$("puzzle");
    grid.replaceChildren();
    const lines=Array.from({length:2*n},(_,i)=>line(i%n,i<n));
    const sizes=lines.map(indices=>runs(solution,indices));
    const span=h=>Math.max(...h.map(x=>x.split(" ").length));
    const left=span(sizes.slice(n)),top=span(sizes.slice(0,n));
    grid.style.setProperty("--n",n);
    grid.style.setProperty("--left",left*16+10+"px");
    grid.style.setProperty("--top",top*17+10+"px");
    grid.style.maxWidth=(n*57+left*16+10)+"px";
    clues=lines.map((indices,i)=>{
        const el=document.createElement("div");
        el.className=i<n?"column":"row";
        el.style.gridColumn=i<n?i+2:1;
        el.style.gridRow=i<n?1:i-n+2;
        el.textContent=i<n?sizes[i].replaceAll(" ","\n"):sizes[i];
        grid.append(el);
        return {el,indices,target:sizes[i]};
    });
    solution.forEach((v,i)=>{
        const b=document.createElement("button");
        const x=i%n,y=Math.floor(i/n);
        b.style.gridColumn=x+2;b.style.gridRow=y+2;
        if(x%5===0)b.style.borderLeftWidth="2px";
        if(y%5===0)b.style.borderTopWidth="2px";
        b.onclick=()=>mark(i,pen);
        b.oncontextmenu=e=>{e.preventDefault();mark(i,-1)};
        grid.append(b);
    });
    reset();
}
function reset(){
    score.restart();cells=solution.map(()=>0);historyStack=[];feedback="prompt";focusCell=-1;won=false;pen=1;render();
}
function mark(i,v){
    if(won)return;
    const next=cells[i]===v?0:v;
    if(next===cells[i])return;
    historyStack.push([i,cells[i]]);cells[i]=next;
    score.move();focusCell=-1;feedback="prompt";render();
}
function undo(){
    if(!historyStack.length||won)return;
    const [i,v]=historyStack.pop();cells[i]=v;feedback="prompt";focusCell=-1;render();
}
function wrong(i){return cells[i]!==0&&Number(cells[i]===1)!==solution[i]}
$("check").onclick=()=>{
    feedback=cells.some((_,i)=>wrong(i))?"wrong":"ok";
    if(feedback==="wrong")score.fail();
    render();
};
$("hint").onclick=()=>{
    const i=solution.findIndex((v,i)=>wrong(i)||(v&&!cells[i]));
    if(i<0)return;
    score.fail();historyStack.push([i,cells[i]]);cells[i]=solution[i]?1:-1;
    feedback="shown";focusCell=i;render();
};
const pens={ink:1,cross:-1,erase:0};
for(const [id,value] of Object.entries(pens))$(id).onclick=()=>{pen=value;render()};
function reveal(){
    const canvas=$("picture"),ctx=canvas.getContext("2d");
    canvas.width=canvas.height=(n+2)*32;
    ctx.fillStyle="#ffffff";ctx.fillRect(0,0,canvas.width,canvas.height);
    expand(artwork,n).forEach((c,i)=>{
        if(c==="_")return;
        ctx.fillStyle=palette[c];ctx.fillRect((1+i%n)*32,(1+Math.floor(i/n))*32,32,32);
    });
    $("caption").textContent=artwork[{de:0,en:1,uk:2}[document.documentElement.lang]];
    canvas.setAttribute("aria-label",$("caption").textContent);
}
$("save").onclick=()=>{
    const a=document.createElement("a");
    a.download=$("caption").textContent+".png";a.href=$("picture").toDataURL();a.click();
};
function render(){
    won=cells.every((v,i)=>Number(v===1)===solution[i]);
    if(won){score.finish();reveal()}
    $("art").hidden=$("save").hidden=!won;
    for(const id of ["scroll","pens","check","hint"])$(id).hidden=won;
    $("undo").disabled=won||!historyStack.length;
    for(const [id,value] of Object.entries(pens))$(id).setAttribute("aria-pressed",pen===value);
    clues.forEach(({el,indices,target})=>el.classList.toggle("complete",runs(cells,indices)===target));
    $("puzzle").querySelectorAll("button").forEach((b,i)=>{
        const v=cells[i];
        b.textContent=v===-1?"×":"";
        b.className=v===1?"paint":"";
        if(feedback==="wrong"&&wrong(i))b.classList.add("error");
        if(focusCell===i)b.classList.add("shown");
        b.setAttribute("aria-label",(1+Math.floor(i/n))+" / "+(1+i%n)+" "+(v?t(v===1?"ink":"cross"):""));
    });
    message(won?"win":feedback);
}
$("size").onchange=start;
setup(start,reset,undo,render);
