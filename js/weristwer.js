words({
    level:["Stufe","Level","Рівень"],
    easy:["Leicht · 3","Easy · 3","Легко · 3"],
    medium:["Mittel · 4","Medium · 4","Середньо · 4"],
    hard:["Schwer · 5","Hard · 5","Складно · 5"],
    expert:["Profi · 6","Expert · 6","Експерт · 6"],
    clues:["Hinweise","Clues","Підказки"],
    topic0:["Haustiere","Pets","Домашні тварини"],
    topic1:["Lieblingsessen","Favourite food","Улюблена їжа"],
    topic2:["Sportarten","Sports","Спорт"],
    topic3:["Schulsachen","School supplies","Шкільне приладдя"],
    topic4:["Reiseziele","Destinations","Подорожі"],
    topic5:["Wohnhäuser","Houses","Будинки"],
    instructions:["Lies alle Hinweise. Tippe auf ein Feld, um es zu ändern. Finde alle richtigen Paare. Du musst nicht alle Kreuze setzen. Erledigte Hinweise kannst du antippen und durchstreichen.",
    "Read all the clues and tap a cell to change it. Find every pair. You can leave out the crosses. Tap a clue to cross it off.",
    "Прочитай підказки. Натискай клітинку, щоб змінити позначку. Знайди всі пари. Ставити всі хрестики не обов’язково. Натисни підказку, щоб закреслити її."],
    cycle:["Tippen: ? offen → × nein → ✓ ja → ?","Tap: ? unknown → × no → ✓ yes → ?","Натискай: ? невідомо → × ні → ✓ так → ?"],
    hint:["Hinweis","Hint","Підказка"],check:["Prüfen","Check","Перевірити"],
    together:["Alle Hinweise gelten gleichzeitig. Beachte auch die Sätze zum selben Kind.","All clues apply at the same time. Combine clues about the same child.","Усі підказки правильні одночасно. Поєднуй підказки про ту саму дитину."],
    automatic:["Bei ✓ die übrige Zeile und Spalte ausschließen","With ✓, cross out the rest of the row and column","Після ✓ викреслювати решту рядка й стовпчика"],
    prompt:["Finde für jedes Kind die passende Antwort.","Find the right answer for each child.","Знайди відповідь для кожної дитини."],
    ok:["Bisher richtig!","Correct so far!","Поки все правильно!"],
    wrong:["Überprüfe die roten Felder.","Review the cells in red.","Перевір червоні клітинки."],
    shown:["Ein Feld ist markiert.","One cell has been revealed.","Відкрито одну клітинку."],
    scoreHelp:["Löse ohne Hilfe, Fehlprüfung oder Neustart für eine Serie.","Solve without help, a failed check or restart to build a streak.","Для серії розв’язуй без допомоги, помилкових перевірок і перезапуску."]
});
const topics=[
    ["🐶🐱🐰🐢🐹🐠","Hund|Katze|Kaninchen|Schildkröte|Hamster|Fisch","dog|cat|rabbit|turtle|hamster|fish","собака|кіт|кролик|черепаха|хом’як|рибка"],
    ["🍕🍎🍦🍔🍉🍇","Pizza|Apfel|Eis|Burger|Melone|Trauben","pizza|apple|ice cream|burger|melon|grapes","піца|яблуко|морозиво|бургер|кавун|виноград"],
    ["⚽🏀🎾🏓🏊🚴","Fußball|Basketball|Tennis|Tischtennis|Schwimmen|Radfahren","football|basketball|tennis|table tennis|swimming|cycling","футбол|баскетбол|теніс|настільний теніс|плавання|велоспорт"],
    ["🎒📏📘✂✏🖌","Rucksack|Lineal|Buch|Schere|Bleistift|Pinsel","backpack|ruler|book|scissors|pencil|brush","рюкзак|лінійка|книга|ножиці|олівець|пензлик"],
    ["🗼🗽🏝🏔🏜🏕","Paris|New York|Insel|Berge|Wüste|Campingplatz","Paris|New York|island|mountains|desert|campsite","Париж|Нью-Йорк|острів|гори|пустеля|кемпінг"],
    ["①②③④⑤⑥","Haus 1|Haus 2|Haus 3|Haus 4|Haus 5|Haus 6","house 1|house 2|house 3|house 4|house 5|house 6","будинок 1|будинок 2|будинок 3|будинок 4|будинок 5|будинок 6"]
];
const names=["Anna","Ben","Mia","Noah","Lina","Ali","Tim","Sofia","Leo","Emil","Mila","Luca"];
const range=n=>Array.from({length:n},(_,i)=>i);
function permutations(a){
    if(!a.length)return [[]];
    return a.flatMap(x=>permutations(a.filter(y=>y!==x)).map(rest=>[x,...rest]));
}
// Each clue filters the set of all one-to-one assignments.
function generate(n){
    const ids=range(n),answer=shuffled(ids.slice()),pool=[];
    for(const i of ids){
        const x=answer[i];
        if(n===3)pool.push({type:"yes",i,x,test:p=>p[i]===x});
        for(const j of ids){
            if(j===i)continue;
            const y=answer[j];
            pool.push({type:"no",i,x:y,test:p=>p[i]!==y});
            if(n>=4)pool.push({type:"either",i,x:Math.random()<.5?x:y,other:x+y,test:p=>p[i]===x||p[i]===y});
            if(n>=5)for(const z of ids){
                if(z===x||z===y)continue;
                pool.push({type:"xor",i,j,x,z,flip:Math.random()<.5,test:p=>(p[i]===x)!==(p[j]===z)});
            }
        }
    }
    const all=permutations(ids),clues=[];
    let remaining=all;
    shuffled(pool);
    if(n===3)pool.sort((a,b)=>Number(b.type==="yes")-Number(a.type==="yes"));
    for(const clue of pool){
        if(clue.type==="yes"&&clues.length)continue;
        const next=remaining.filter(clue.test);
        if(next.length===remaining.length)continue;
        clues.push(clue);remaining=next;
        if(next.length===1)break;
    }
    // Remove redundant clues, leaving exactly one valid assignment.
    for(let i=clues.length-1;i>=0;i--){
        if(!all.some(p=>!clues[i].test(p)&&clues.every((c,j)=>i===j||c.test(p))))clues.splice(i,1);
    }
    return {answer,clues:shuffled(clues)};
}
let n,people,items,task,cells,past,done,feedback,highlight;
const lang=()=>({de:1,en:2,uk:3})[document.documentElement.lang];
function item(x){
    const theme=topics[$("theme").value],index=items[x];
    return {icon:Array.from(theme[0])[index],name:theme[lang()].split("|")[index]};
}
const stories=[
    ["Jedes Kind hat genau ein Haustier. Jede Tierart kommt nur einmal vor. Wer hat welches Tier?",
     "Each child has exactly one pet. No two children have the same kind of pet. Who has which pet?",
     "У кожної дитини є лише одна домашня тварина. У всіх дітей тварини різні. У кого яка тварина?"],
    ["Jedes Kind hat genau ein Lieblingsessen. Alle mögen etwas anderes am liebsten. Wer mag was am liebsten?",
     "Each child has one favourite food. Everyone has a different favourite. Which food does each child like best?",
     "У кожної дитини є одна улюблена страва. У всіх дітей ці страви різні. Хто що любить найбільше?"],
    ["Jedes Kind hat genau eine Lieblingssportart. Alle haben verschiedene Lieblingssportarten. Welche gehört zu wem?",
     "Each child has one favourite sport. Everyone has a different favourite. Which sport does each child like best?",
     "У кожної дитини є один улюблений вид спорту. У всіх дітей вони різні. Хто який спорт любить найбільше?"],
    ["Jedes Kind bringt genau eine Schulsache mit. Alle bringen etwas anderes mit. Wer bringt was mit?",
     "Each child brings one school item. Everyone brings something different. Who brings what?",
     "Кожна дитина приносить одну річ до школи. Усі речі різні. Хто що приносить?"],
    ["Jedes Kind reist an genau einen Ort. Alle Reiseziele sind verschieden. Wer reist wohin?",
     "Each child visits one place. Everyone goes somewhere different. Who goes where?",
     "Кожна дитина їде в одне місце. Усі їдуть у різні місця. Хто куди їде?"],
    ["Jedes Kind wohnt in genau einem Haus. In jedem Haus wohnt nur eines dieser Kinder. Wer wohnt wo?",
     "Each child lives in one house. No two of these children share a house. Who lives where?",
     "Кожна дитина живе в одному будинку. У кожному будинку живе лише одна з цих дітей. Хто де живе?"]
];
// Inflected phrases in the same order as the icons in topics.
const phrases=[
    ["einen Hund|eine Katze|ein Kaninchen|eine Schildkröte|einen Hamster|einen Fisch",
     "a dog|a cat|a rabbit|a turtle|a hamster|a fish",
     null,
     "собаки|кота|кролика|черепахи|хом’яка|рибки"],
    [null,null,"піцу|яблуко|морозиво|бургер|кавун|виноград"],
    [null,null,null],
    ["einen Rucksack|ein Lineal|ein Buch|eine Schere|einen Bleistift|einen Pinsel",
     "a backpack|a ruler|a book|scissors|a pencil|a brush",
     "рюкзак|лінійку|книгу|ножиці|олівець|пензлик"],
    ["nach Paris|nach New York|auf eine Insel|in die Berge|in die Wüste|auf einen Campingplatz",
     "to Paris|to New York|to an island|to the mountains|to the desert|to a campsite",
     "до Парижа|до Нью-Йорка|на острів|у гори|у пустелю|до кемпінгу"],
    [null,null,"будинку 1|будинку 2|будинку 3|будинку 4|будинку 5|будинку 6"]
];
const ukrainianNames=["Анна","Бен","Мія","Ноа","Ліна","Алі","Тім","Софія","Лео","Еміль","Міла","Лука"];
function person(i){
    return lang()===3?ukrainianNames[names.indexOf(people[i])]:people[i];
}
function statement(i,x,negative=false,other=null){
    const k=Number($("theme").value),l=lang()-1,a=person(i);
    const word=j=>{
        const list=phrases[k][negative&&k===0&&l===2?3:l];
        const noun=list?list.split("|")[items[j]]:item(j).name;
        return item(j).icon+" "+noun;
    };
    const pair=other!==null;
    const v=word(x)+(pair?[" oder "," or "," або "][l]+word(other):"");
    const either=pair?["entweder ","either ",""][l]:"";
    if(l===0){
        const obj=negative?v.replace(/ ein/," kein"):either+v;
        return [
            a+" hat "+obj,
            "Das Lieblingsessen von "+a+" ist "+(negative?"nicht ":either)+v,
            "Die Lieblingssportart von "+a+" ist "+(negative?"nicht ":either)+v,
            a+" bringt "+obj+" mit",
            a+" reist "+(negative?"nicht ":either)+v,
            a+" wohnt "+(negative?"nicht ":"")+"in "+v
        ][k];
    }
    if(l===1){
        const verb=negative?" does not ":" ";
        return [
            a+verb+(negative?"have ":"has ")+either+v,
            a+"’s favourite food is "+(negative?"not ":either)+v,
            a+"’s favourite sport is "+(negative?"not ":either)+v,
            a+verb+(negative?"bring ":"brings ")+either+v,
            a+verb+(negative?"travel ":"travels ")+either+v,
            a+verb+(negative?"live in ":"lives in ")+v
        ][k];
    }
    const genitive=["Анни","Бена","Мії","Ноа","Ліни","Алі","Тіма","Софії","Лео","Еміля","Міли","Луки"][names.indexOf(people[i])];
    return [
        "У "+genitive+(negative?" немає ":" є ")+v,
        a+(negative?" любить найбільше не ":" найбільше любить ")+v,
        a+(negative?" любить найбільше не ":" найбільше любить ")+v,
        a+(negative?" не приносить ":" приносить ")+v,
        a+(negative?" не їде ":" їде ")+v,
        a+(negative?" не живе в ":" живе в ")+v
    ][k];
}
function clueText(c){
    if(c.type!=="xor")return statement(c.i,c.x,c.type==="no",c.type==="either"?c.other-c.x:null)+".";
    const pairs=[statement(c.i,c.x),statement(c.j,c.z)];
    if(c.flip)pairs.reverse();
    return ["Nur ein Satz stimmt.","Only one statement is true.","Лише одне твердження правильне."][lang()-1]+"\n"+pairs.join(".\n")+".";
}
function start(){
    score.begin();n=Number($("size").value);
    people=shuffled(names.slice()).slice(0,n);items=shuffled(range(6)).slice(0,n);
    task=generate(n);reset();
}
function reset(){
    score.restart();cells=Array(n*n).fill(0);past=[];done=new Set();
    feedback="prompt";highlight=-1;render();
}
function correct(i){return task.answer[Math.floor(i/n)]===i%n}
function wrong(i){return cells[i]!==0&&((cells[i]===1)!==correct(i))}
function won(){return cells.every((v,i)=>(v===1)===correct(i))}
function mark(i,v){
    if(won())return;
    score.move();past.push(cells.slice());cells[i]=v;
    highlight=-1;feedback="prompt";refresh();
}
function undo(){
    if(!past.length)return;
    cells=past.pop();feedback="prompt";highlight=-1;refresh();
}
$("check").onclick=()=>{
    feedback=cells.some((_,i)=>wrong(i))?"wrong":"ok";
    if(feedback==="wrong")score.fail();
    highlight=-1;refresh();
};
$("hint").onclick=()=>{
    let i=cells.findIndex((_,j)=>wrong(j));
    if(i<0)i=cells.findIndex((v,j)=>correct(j)&&!v);
    if(i<0)return;
    score.fail();mark(i,correct(i)?1:-1);highlight=i;feedback="shown";refresh();
};
function render(){
    $("story").textContent=stories[$("theme").value][lang()-1];
    $("choices").textContent=items.map((_,j)=>item(j).icon+" "+item(j).name).join("  ·  ");
    $("clues").replaceChildren();
    task.clues.forEach((c,i)=>{
        const li=document.createElement("li"),b=document.createElement("button");
        b.textContent=clueText(c);b.setAttribute("aria-pressed",done.has(i));
        b.onclick=()=>{
            if(done.has(i))done.delete(i);else done.add(i);
            b.setAttribute("aria-pressed",done.has(i));
        };
        li.append(b);$("clues").append(li);
    });
    const grid=$("matrix");grid.replaceChildren();
    const top=grid.insertRow();top.insertCell();
    for(let j=0;j<n;j++){
        const th=document.createElement("th");th.scope="col";th.textContent=item(j).icon;
        th.title=item(j).name;th.setAttribute("aria-label",item(j).name);top.append(th);
    }
    people.forEach((name,r)=>{
        const row=grid.insertRow(),th=document.createElement("th");
        th.scope="row";th.textContent=person(r);row.append(th);
        for(let j=0;j<n;j++){
            const i=r*n+j,b=document.createElement("button");
            b.onclick=()=>mark(i,cells[i]===0?-1:cells[i]===-1?1:0);
            row.insertCell().append(b);
        }
    });
    refresh();
}
// Derived marks never overwrite the child's own notes.
function excluded(i){
    return $("auto").checked && cells[i]===0 && cells.some((v,j)=>v===1&&
        (Math.floor(i/n)===Math.floor(j/n)||i%n===j%n));
}
$("auto").onchange=refresh;
function refresh(){
    const victory=won();
    $("matrix").querySelectorAll("button").forEach((b,i)=>{
        const automatic=excluded(i),v=automatic?-1:cells[i];
        b.textContent=v===1?"✓":v===-1?"×":"?";
        b.setAttribute("aria-label",person(Math.floor(i/n))+" · "+item(i%n).name+" "+b.textContent);
        b.className=v===1?"yes":v===-1?"no":"";
        if(feedback==="wrong"&&wrong(i))b.classList.add("error");
        if(i===highlight)b.classList.add("marked");
        b.disabled=victory||automatic;
    });
    $("matches").textContent=victory?people.map((p,i)=>person(i)+" "+item(task.answer[i]).icon).join(" · "):"";
    if(victory)score.finish();
    $("undo").disabled=victory||!past.length;
    $("check").disabled=$("hint").disabled=victory;
    message(victory?"win":feedback);
}
$("size").onchange=$("theme").onchange=start;
setup(start,reset,undo,render);
