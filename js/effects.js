/* Vonko Mini Games - paint splashes and confetti */
const stage=document.getElementById("stage");
const COL=["#f0629f","#f2593a","#ffc233","#19b7a3","#5ac8fa","#b57cff"];
const R=(a,b)=>a+Math.random()*(b-a);

function add(el,css){el.className+=" fx";Object.assign(el.style,css);stage.appendChild(el);return el}
function splash(x,y,c){
  const s=R(90,170),b=add(Object.assign(document.createElement("div"),{className:"blob"}),
    {left:x+"%",top:y+"%",width:s+"px",height:s+"px",marginLeft:-s/2+"px",marginTop:-s/2+"px",background:c,
     borderRadius:[R(46,54),R(46,54),R(46,54),R(46,54)].map(n=>n+"%").join(" ")+"/"+[R(46,54),R(46,54),R(46,54),R(46,54)].map(n=>n+"%").join(" ")});
  for(let i=0;i<9;i++){const a=i/9*6.28+R(-.3,.3),d=R(s*.7,s*1.5),z=R(8,20);
    add(Object.assign(document.createElement("div"),{className:"drop"}),{left:x+"%",top:y+"%",width:z+"px",height:z+"px",borderRadius:"50%",background:c,
      "--dx":Math.cos(a)*d+"px","--dy":Math.sin(a)*d+"px"})}}
function confetti(){for(let i=0;i<60;i++){const w=R(8,14);
  add(Object.assign(document.createElement("div"),{className:"conf"}),{left:R(6,94)+"%",top:"-2%",zIndex:3,width:w+"px",height:w+"px",
    borderRadius:"50%",background:COL[i%6],"--dx":R(-70,70)+"px","--dy":R(380,720)+"px","--r":"0deg","--t":R(1.2,2)+"s"})}}
