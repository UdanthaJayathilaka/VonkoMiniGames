/* Vonko Mini Games - Lucky Wheel. Change the list below to change the wheel. */
const SEGMENTS=[
  {icon:"gift",  label:"Gift",      color:"#f0629f",text:"A gift for you!"},
  {icon:"heart", label:"Truth",     color:"#19b7a3",text:"Say one true thing."},
  {icon:"bolt",  label:"Dare",      color:"#f2593a",text:"Do a fun dare!"},
  {icon:"music", label:"Sing",      color:"#b57cff",text:"Sing a little song."},
  {icon:"star",  label:"Free Pass", color:"#f5a000",text:"You can skip one turn."},
  {icon:"smile", label:"Joke",      color:"#2fa4ff",text:"Tell us a joke."},
  {icon:"flower",label:"Dance",     color:"#ff7eb6",text:"Show a dance move."},
  {icon:"cloud", label:"Try Again", color:"#7c83fd",text:"Spin one more time."}
];
const N=SEGMENTS.length,SEG=360/N;
const wheel=document.getElementById("wheel"),spinBtn=document.getElementById("spin"),
  result=document.getElementById("result"),okBtn=document.getElementById("ok");

/* a point on the wheel: angle in degrees, clockwise from the top */
const pt=(r,deg)=>[r*Math.sin(deg*Math.PI/180),-r*Math.cos(deg*Math.PI/180)];
const f=n=>n.toFixed(2);

function buildWheel(){
  let s='';
  SEGMENTS.forEach((g,i)=>{
    const a0=i*SEG,a1=(i+1)*SEG,mid=a0+SEG/2,p0=pt(92,a0),p1=pt(92,a1),ic=pt(56,mid),tx=pt(77,mid);
    s+='<path d="M0 0L'+f(p0[0])+' '+f(p0[1])+'A92 92 0 0 1 '+f(p1[0])+' '+f(p1[1])+'Z" fill="'+g.color+'" stroke="#fff" stroke-width="1.6"/>';
    s+=iconInGroup(g.icon,f(ic[0]),f(ic[1]),24,mid,"#fff");
    s+='<text transform="translate('+f(tx[0])+' '+f(tx[1])+') rotate('+mid+')" text-anchor="middle" font-size="8" dy=".35em">'+g.label+'</text>';
  });
  s+='<circle r="96" fill="none" stroke="#fff" stroke-width="8"/><circle r="100.5" fill="none" stroke="#f0629f" stroke-width="2"/>';
  for(let i=0;i<24;i++){const p=pt(96,i*15);
    s+='<circle class="'+(i%2?"light-a":"light-b")+'" cx="'+f(p[0])+'" cy="'+f(p[1])+'" r="2" fill="'+(i%2?"#ffc233":"#f0629f")+'"/>'}
  s+='<circle r="15" fill="#fff" stroke="#f0629f" stroke-width="3"/>'+iconInGroup("star",0,0,15,0,"#ffc233");
  wheel.innerHTML=s;
}

/* the wheel starts at a random place every time */
let rot=Math.random()*360,spinning=false;
function setRot(deg,animate){
  wheel.style.transition=animate?"transform 5s cubic-bezier(.15,.65,.1,1)":"none";
  wheel.style.transform="rotate("+deg+"deg)";
}

function finish(){
  /* the pointer is at the top, so find which part of the wheel is there */
  const idx=Math.floor(((360-(rot%360))%360)/SEG)%N,g=SEGMENTS[idx];
  document.getElementById("win-ico").style.background=g.color;
  document.getElementById("win-ico").innerHTML=iconSvg(g.icon,64,"#fff");
  document.getElementById("win-title").textContent=g.label;
  document.getElementById("win-text").textContent=g.text;
  result.hidden=false;okBtn.focus();
}

function spin(){
  if(spinning)return;
  spinning=true;spinBtn.disabled=true;spinBtn.textContent="Spinning...";
  rot+=360*5+Math.random()*360;
  setRot(rot,true);
  setTimeout(()=>{spinning=false;spinBtn.disabled=false;spinBtn.textContent="Spin!";finish()},5100);
}

buildWheel();setRot(rot,false);
spinBtn.addEventListener("click",spin);
okBtn.addEventListener("click",()=>{result.hidden=true;spinBtn.focus()});
