/* Vonko Mini Games - What's Missing? */
const $=id=>document.getElementById(id);
const msg=$("msg"),grid=$("grid"),bar=$("bar"),answer=$("answer"),actions=$("actions"),roundEl=$("round"),pointsEl=$("points");
const QUESTION='<svg viewBox="0 0 24 24" width="48" height="48" aria-hidden="true"><path d="M8.5 9a3.5 3.5 0 1 1 5.2 3c-1.2.7-1.7 1.3-1.7 2.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><circle cx="12" cy="19" r="1.6" fill="#fff"/></svg>';
let round=1,points=0,count=4,items=[],missing=null,timers=[];

const rnd=n=>Math.floor(Math.random()*n);
const later=(ms,fn)=>timers.push(setTimeout(fn,ms));
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const countFor=r=>Math.min(4+Math.floor((r-1)/2),10);   /* more pictures as the rounds go up */
const colsFor=n=>n<=4?2:n<=9?3:4;

function button(text,cls,fn){const b=document.createElement("button");b.type="button";b.className="btn "+(cls||"");b.textContent=text;b.addEventListener("click",fn);return b}
function setActions(...b){actions.replaceChildren(...b)}
function setStats(){roundEl.textContent="Round "+round;pointsEl.textContent="Points: "+points}

function showTiles(list){
  grid.style.setProperty("--cols",colsFor(count));
  grid.innerHTML=list.map((k,i)=>'<div class="tile" style="--i:'+i+'">'+iconSvg(k,56)+'<span class="tile-name">'+ICONS[k].name+'</span></div>').join("");
}
function showCovers(n){
  grid.innerHTML=Array.from({length:n},(_,i)=>'<div class="tile cover" style="--i:'+i+'">'+QUESTION+'</div>').join("");
}
function runBar(ms){
  bar.style.transition="none";bar.style.width="100%";void bar.offsetWidth;
  bar.style.transition="width "+ms+"ms linear";bar.style.width="0";
}

function idle(){
  timers.forEach(clearTimeout);timers=[];setStats();
  count=countFor(round);answer.hidden=true;bar.style.transition="none";bar.style.width="100%";
  grid.innerHTML="";msg.textContent=round===1?"Look at the pictures. Remember them!":"Ready for the next round?";
  setActions(button("Start","",startRound));
}

function startRound(){
  setStats();answer.hidden=true;setActions();
  count=countFor(round);
  items=shuffle(Object.keys(ICONS)).slice(0,count);
  const ms=2000+700*count;
  msg.textContent="Remember these!";showTiles(items);runBar(ms);
  later(ms,()=>{msg.textContent="Close your eyes!";showCovers(count);bar.style.transition="none";bar.style.width="0";later(1700,guess)});
}

function guess(){
  const m=rnd(items.length);missing=items[m];
  const rest=items.filter((_,i)=>i!==m);
  if(round>=3)shuffle(rest);        /* from round 3 the pictures move around */
  msg.textContent="What is missing?";showTiles(rest);
  setActions(button("Show answer","teal",reveal));
}

function reveal(){
  msg.textContent="The answer is...";
  answer.hidden=false;
  answer.innerHTML='<span class="ans-ico">'+iconSvg(missing,56)+'</span><span>'+ICONS[missing].name+'!</span>';
  setActions(button("Got it","",()=>next(true)),button("Missed","ghost",()=>next(false)));
}

function next(won){
  if(won)points++;
  round++;setStats();answer.hidden=true;grid.innerHTML="";setActions();
  msg.textContent="Get ready!";later(1000,startRound);
}

$("again").addEventListener("click",()=>{round=1;points=0;idle()});
idle();
