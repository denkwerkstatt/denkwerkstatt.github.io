"use strict";
// A bit marks a passenger on the right. The extra high bit locates the boat.
function crossing(config){
    const {mode,items,capacity,limit,conflicts=[]}=config;
    const boat=1<<items.length, all=boat-1,goal=all|boat;
    const indices=items.map((_,i)=>i);
    const members=mask=>indices.filter(i=>mask&(1<<i));
    const trips=[];
    for(let mask=0;mask<=all;mask++){
        const ids=members(mask);
        if(ids.length>capacity)continue;
        if(!mask&&!config.driver)continue;
        const load=ids.reduce((sum,i)=>sum+items[i].value,0);
        const cost=mode==="bridge"?Math.max(...ids.map(i=>items[i].value)):1;
        trips.push({mask,cost,load});
    }
    function unsafe(bank){
        if(mode==="classic"){
            if((bank&3)===3)return "wolfRisk";
            if((bank&6)===6)return "goatRisk";
        }
        if(mode==="animals"){
            const wolves=members(bank).filter(i=>items[i].type==="wolf").length;
            const goats=members(bank).length-wolves;
            if(goats&&wolves>goats)return "outnumbered";
        }
        if(conflicts.some(pair=>(bank&pair)===pair))return "pairRisk";
        return "";
    }
    function check(state,trip){
        const {mask,load}=trip;
        if(mode==="weight"&&load>limit)return "heavy";
        const here=state&boat?state&all:all^state;
        if((here&mask)!==mask)return "choose";
        return unsafe(here^mask)||(!config.driver&&unsafe((all^here)|mask));
    }
    // Unit-cost puzzles use a queue. With times, settle the cheapest state first.
    function solve(start=0){
        const queue=[start],distance=new Map([[start,0]]),previous=new Map();
        while(queue.length){
            if(mode==="bridge")queue.sort((a,b)=>distance.get(a)-distance.get(b));
            const state=queue.shift();
            if(state===goal){
                const path=[];
                for(let k=goal;k!==start;){
                    const [from,trip]=previous.get(k);
                    path.unshift(trip);k=from;
                }
                return {cost:distance.get(goal),path};
            }
            for(const trip of trips){
                const next=state^trip.mask^boat, cost=distance.get(state)+trip.cost;
                if(cost>=(distance.get(next)??Infinity)||check(state,trip))continue;
                distance.set(next,cost);
                previous.set(next,[state,trip]);
                if(!queue.includes(next))queue.push(next);
            }
        }
        return null;
    }
    return {boat,goal,all,trips,solve,check,members};
}
function scenario(kind,changed=false){
    const pick=(min,max)=>min+Math.floor(Math.random()*(max-min+1));
    const make=(type,value=0)=>({type,value});
    const people=values=>values.map((v,i)=>make("person"+i,v));
    if(kind==="classic")return {mode:kind,driver:true,capacity:1,items:["wolf","goat","cabbage"].map(x=>make(x))};
    if(kind==="two"||kind==="three"){
        const half=kind==="two"?2:3;
        return {mode:"animals",driver:half===2,capacity:2,
            items:Array.from({length:half*2},(_,i)=>make(i<half?"wolf":"goat"))};
    }
    if(kind==="bridge"){
        const values=changed?shuffled(Array.from({length:16},(_,i)=>i+1)).slice(0,pick(4,6)).sort((a,b)=>a-b):[1,2,5,10];
        return {mode:kind,capacity:2,items:people(values)};
    }
    if(kind==="weight"&&!changed)return {mode:kind,capacity:2,limit:100,items:people([80,70,40,30])};
    for(let attempt=0;attempt<35;attempt++){
        const count=pick(3,8),capacity=pick(2,3);
        let cfg;
        if(kind==="weight"){
            const limit=pick(16,40)*5;
            const values=Array.from({length:count},()=>pick(4,Math.min(20,limit/5))*5);
            if(values.slice().sort((a,b)=>b-a).slice(0,capacity).reduce((a,b)=>a+b,0)<=limit)continue;
            cfg={mode:kind,capacity,limit,items:people(values)};
        }else{
            const pairs=new Set();
            for(let i=0;i<count;i++){
                const j=pick(0,count-1);
                if(i!==j)pairs.add((1<<i)|(1<<j));
            }
            if(!pairs.size)continue;
            cfg={mode:"pairs",capacity:pick(1,Math.min(count-1,3)),driver:true,
                items:people(Array(count).fill(0)),conflicts:[...pairs]};
        }
        const result=crossing(cfg).solve();
        if(result&&result.cost>=5)return cfg;
    }
    return kind==="weight"?scenario("weight"):{mode:"pairs",capacity:2,driver:true,
        items:people([0,0,0,0]),conflicts:[3,6,12]};
}

// Keep the challenge stable across new rounds, including the fallback puzzles.
function levelPuzzle(mode,level,randomize){
    const count={easy:3,medium:4,hard:6}[level];
    const sample=(values,limit)=>({
        mode,capacity:2,limit,
        items:values.map((value,i)=>({type:"person"+i,value}))
    });
    if(mode==="bridge"){
        const presets={easy:[1,2,5],medium:[1,2,5,10],hard:[1,3,6,9,13,16]};
        if(!randomize)return sample(presets[level]);
        const max={easy:6,medium:10,hard:18}[level];
        const times=shuffled(Array.from({length:max},(_,i)=>i+1)).slice(0,count);
        return sample(times.sort((a,b)=>a-b));
    }
    const presets={
        easy:sample([70,40,30],100),
        medium:sample([80,70,40,30],100),
        hard:sample([90,85,75,60,35,25],110)
    };
    if(!randomize)return presets[level];
    const pick=list=>list[Math.floor(Math.random()*list.length)];
    const step=level==="easy"?10:5;
    const limits=level==="easy"?[80,90,100]:[90,95,100,105,110,115,120];
    for(let attempt=0;attempt<60;attempt++){
        const limit=pick(limits);
        const weights=Array.from({length:count},()=>20+step*Math.floor(Math.random()*(1+(Math.min(95,limit)-20)/step)));
        const sorted=weights.slice().sort((a,b)=>b-a);
        if(sorted[0]+sorted[1]<=limit)continue;
        const puzzle=sample(weights,limit);
        const solution=crossing(puzzle).solve();
        if(!solution)continue;
        if(level==="easy"&&solution.cost!==3)continue;
        if(level==="hard"&&solution.cost<11)continue;
        return puzzle;
    }
    return presets[level];
}
