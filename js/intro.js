/* Vonko Mini Games - intro page: plays by itself, then opens the home page */
const HOME_URL="home.html";
let timers=[],gone=false;
const at=(t,fn)=>timers.push(setTimeout(fn,t*1000));

function goHome(){
  if(gone)return;gone=true;timers.forEach(clearTimeout);
  stage.classList.add("leaving");
  setTimeout(()=>location.replace(HOME_URL),450);
}

function play(){
  stage.classList.add("play");
  const t0=performance.now();
  /* try to play sound now; if the browser blocks it, start it (in time) on the first tap or key press */
  startSound(0).then(ok=>{
    if(ok)return;
    const late=()=>{startSound((performance.now()-t0)/1000);
      ["pointerdown","keydown","touchend"].forEach(n=>removeEventListener(n,late))};
    ["pointerdown","keydown","touchend"].forEach(n=>addEventListener(n,late))
  });
  [[.25,18,28],[.7,82,22],[1.45,22,72],[2,80,68],[2.95,50,24]].forEach(([t,x,y],i)=>at(t+.1,()=>splash(x,y,COL[(i*2)%6])));
  at(3.6,confetti);
  at(6,goHome);
}

/* people who turn animations off go straight to the home page */
if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){location.replace(HOME_URL)}
else{
  document.getElementById("skip").addEventListener("click",e=>{e.preventDefault();goHome()});
  window.addEventListener("load",play);
}
