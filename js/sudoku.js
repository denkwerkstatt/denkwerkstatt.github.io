words({
    instructions:["Tippe auf ein leeres Feld und dann auf eine Zahl oder Form. Jedes Zeichen darf in jeder Zeile, Spalte und jedem dick umrandeten Block nur einmal vorkommen. Dunkle Vorgaben bleiben stehen.","Tap an empty cell, then a digit or shape. Use each symbol exactly once in each row, column and thick-bordered box. Dark clues are fixed.","Натисни порожню клітинку, потім цифру або фігуру. У кожному рядку, стовпчику й блоці з товстою рамкою кожен знак має бути рівно один раз. Темні підказки змінити не можна."],
    digits:["Zahlen","Digits","Цифри"],shapes:["Formen","Shapes","Фігури"],
    erase:["Löschen","Erase","Стерти"],check:["Prüfen","Check","Перевірити"],
    empty:["Freie Felder","Empty cells","Порожні клітинки"],
    error:["Prüfe die markierten Felder.","Check the highlighted cells.","Перевір позначені клітинки."],
    ok:["Bisher stimmt alles!","Correct so far!","Поки все правильно!"]
});
let n, height, width, answer, given, cells, selected, checked, past;
const range=k=>Array.from({length:k},(_,i)=>i);
const group=(i,j)=>Math.floor(i/height)*height+Math.floor(j/width);
function countSolutions(puzzle) {
    const rows=range(n).fill(0),cols=rows.slice(),boxes=rows.slice();
    function toggle(i,bit){
        const r=Math.floor(i/n),c=i%n;
        rows[r]^=bit;
        cols[c]^=bit;
        boxes[group(r,c)]^=bit;
    }
    puzzle.forEach((v,i)=>{if(v)toggle(i,1<<v)});
    function search(){
        let best=-1,mask=0,min=n+1;
        for(let i=0;i<puzzle.length;i++){
            if(puzzle[i])continue;
            const r=Math.floor(i/n),c=i%n;
            const choices=((2<<n)-2)&~(rows[r]|cols[c]|boxes[group(r,c)]);
            if(!choices)return 0;
            let size=0;
            for(let x=choices;x;x&=x-1)size++;
            if(size<min){best=i;mask=choices;min=size}
        }
        if(best<0)return 1;
        let total=0;
        puzzle[best]=-1;
        while(mask&&total<2){
            const bit=mask&-mask;
            toggle(best,bit);
            total+=search();
            toggle(best,bit);
            mask-=bit;
        }
        puzzle[best]=0;
        return total;
    }
    return search();
}
function start(){
    score.begin();
    n=Number($("size").value);
    height=n===9?3:2;
    width=n/height;
    const order=k=>shuffled(range(n/k)).flatMap(g=>shuffled(range(k)).map(x=>g*k+x));
    const cols=order(width), symbols=shuffled(range(n).map(i=>i+1));
    answer=order(height).flatMap(r=>cols.map(c=>symbols[(r*width+Math.floor(r/height)+c)%n]));
    given=answer.slice();
    let holes={4:8,6:19,9:43}[n];
    for(const i of shuffled(range(n*n))){
        given[i]=0;
        if(countSolutions(given)!==1)given[i]=answer[i];
        else if(!--holes)break;
    }
    reset();
}
function reset(){
    score.restart();
    cells=given.slice();past=[];checked=false;selected=cells.indexOf(0);
    render();
}
function enter(v){
    if(given[selected]||cells[selected]===v)return;
    score.move();
    past.push([selected,cells[selected]]);
    cells[selected]=v;checked=false;render();
}
function undo(){
    if(!past.length)return;
    const [i,v]=past.pop();selected=i;cells[i]=v;checked=false;render();
}
function render(){
    const symbol=v=>!v?"":$("style").value==="d"?String(v):"●▲■◆★♥✚☀☾"[v-1];
    const board=$("board");
    board.classList.toggle("large",n===9);
    board.style.setProperty("--n",n);
    board.replaceChildren();
    cells.forEach((v,i)=>{
        const b=document.createElement("button");
        b.textContent=symbol(v);
        b.setAttribute("aria-label",Math.floor(i/n)+1+" / "+(i%n+1)+" · "+(symbol(v)||"–"));
        b.className=given[i]?"fixed":"entry";
        if(i===selected)b.classList.add("selected");
        if(checked&&v&&v!==answer[i])b.classList.add("wrong");
        if(i%width===0)b.style.borderLeftWidth="3px";
        if(Math.floor(i/n)%height===0)b.style.borderTopWidth="3px";
        b.disabled=!!given[i];
        b.onclick=()=>{selected=i;render();board.children[i].focus({preventScroll:true})};
        board.append(b);
    });
    $("keys").replaceChildren();
    for(let i=1;i<=n;i++){
        const key=document.createElement("button");
        key.textContent=symbol(i);key.onclick=()=>enter(i);$("keys").append(key);
    }
    $("undo").disabled=!past.length;
    const errors=cells.some((v,i)=>v&&v!==answer[i]),left=cells.filter(v=>!v).length;
    if(!left&&!errors){score.finish();message("win")}
    else if(checked){if(errors)score.fail();message(errors?"error":"ok")}
    else message("empty"," · "+left);
}
$("size").onchange=start;
$("style").onchange=render;
$("check").onclick=()=>{checked=true;render()};
$("clear").onclick=()=>enter(0);
document.addEventListener("keydown",e=>{
    if(e.ctrlKey||e.altKey||e.metaKey||e.target.tagName==="SELECT")return;
    if(/^[1-9]$/.test(e.key)&&Number(e.key)<=n)enter(Number(e.key));
    if(["Backspace","Delete"].includes(e.key)){e.preventDefault();enter(0)}
});
setup(start,reset,undo,render);
