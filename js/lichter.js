words({
    instructions:["Tippe eine Lampe an. Sie und ihre direkten Nachbarn oben, unten, links und rechts wechseln ihren Zustand. Diagonale Nachbarn bleiben gleich. Schalte alle Lampen aus!","Tap a light to switch it and its neighbours above, below, left and right. Diagonal neighbours stay the same. Turn every light off!","Натисни лампочку. Вона та її сусіди згори, знизу, ліворуч і праворуч змінять стан. По діагоналі нічого не зміниться. Загаси всі лампочки!"],
    on:["An","On","Увімкнено"],off:["Aus","Off","Вимкнено"]
});
let n, lamps, initial, past;
function toggle(i){
    const row=Math.floor(i/n),col=i%n;
    for(const j of [i,i-1,i+1,i-n,i+n]){
        if(j>=0&&j<n*n&&Math.abs(Math.floor(j/n)-row)+Math.abs(j%n-col)<=1)lamps[j]=!lamps[j];
    }
}
function start(){
    score.begin();
    n=Number($("size").value);
    const indices=Array.from({length:n*n},(_,i)=>i);
    do{
        lamps=indices.map(()=>false);
        shuffled(indices).slice(0,Math.floor(n*n/3)).forEach(toggle);
    }while(!lamps.some(Boolean)||String(lamps)===String(initial));
    initial=lamps.slice();
    const board=$("board");
    board.style.setProperty("--n",n);
    board.replaceChildren();
    for(let i=0;i<n*n;i++){
        const b=document.createElement("button");
        b.onclick=()=>{score.move();past.push(i);toggle(i);render()};
        board.append(b);
    }
    reset();
}
function reset(){score.restart();lamps=initial.slice();past=[];render()}
function undo(){if(past.length)toggle(past.pop());render()}
function render(){
    const won=!lamps.some(Boolean);
    if(won)score.finish();
    lamps.forEach((v,i)=>{
        const b=$("board").children[i];
        b.setAttribute("aria-label",(Math.floor(i/n)+1)+" / "+(i%n+1)+" · "+t(v?"on":"off"));
        b.setAttribute("aria-pressed",v);
        b.disabled=won;
    });
    $("undo").disabled=!past.length;
    message(won?"win":"moves",(won?" · "+t("moves"):"")+" · "+past.length);
}
$("size").onchange=start;
setup(start,reset,undo,render);
