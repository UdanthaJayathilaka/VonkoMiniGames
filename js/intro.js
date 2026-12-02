/* Vonko Mini Games - the logo animation plays, the logo flies to the header, then the page builds */
const body=document.body,logo=document.getElementById("logo"),slot=document.getElementById("slot");
const TAP=["pointerdown","keydown","touchend"];
let timers=[],flown=false,lateStart;
const at=(t,fn)=>timers.push(setTimeout(fn,t*1000));

/* put the logo into the header and show the page */
function dock(){
  slot.appendChild(logo);logo.removeAttribute("style");
  body.classList.add("docked");
}

/* move the logo from the middle of the screen to the header */
function fly(){
  if(flown)return;flown=true;timers.forEach(clearTimeout);
  TAP.forEach(n=>removeEventListener(n,lateStart));
  body.classList.add("still","flying");
  const l=logo.getBoundingClientRect(),s=slot.getBoundingClientRect();
  const dx=s.left+s.width/2-(l.left+l.width/2),dy=s.top+s.height/2-(l.top+l.height/2);
  logo.style.transition="transform .9s cubic-bezier(.6,0,.2,1)";
  void logo.offsetWidth;
  logo.style.transform="translate("+dx+"px,"+dy+"px) scale("+s.width/l.width+")";
  setTimeout(dock,950);
}

function play(){
  body.classList.add("play");
  const t0=performance.now();
  /* try to play sound now; if the browser blocks it, start it (in time) on the first tap or key press */
  lateStart=()=>{startSound((performance.now()-t0)/1000);TAP.forEach(n=>removeEventListener(n,lateStart))};
  startSound(0).then(ok=>{if(!ok&&!flown)TAP.forEach(n=>addEventListener(n,lateStart))});
  [[.25,18,28],[.7,82,22],[1.45,22,72],[2,80,68],[2.95,50,24]].forEach(([t,x,y],i)=>at(t+.1,()=>splash(x,y,COL[(i*2)%6])));
  at(3.6,confetti);
  at(5.3,fly);
}

if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){body.classList.add("still");dock()}
else{
  document.getElementById("skip").addEventListener("click",fly);
  window.addEventListener("load",play);
}
