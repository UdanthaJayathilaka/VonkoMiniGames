/* Vonko Mini Games - intro sound (made with the browser, no sound files) */
const T=t=>Math.max(T0+t,ctx.currentTime);   /* never schedule in the past (late start) */
let ctx, master, T0, nbuf, SKIP=0, soundOn=false;   /* SKIP = seconds already played (for a late start) */

function tone(t,f,d,type,v,to){if(t+d<SKIP)return;const o=ctx.createOscillator(),g=ctx.createGain();o.type=type||"sine";
  o.frequency.setValueAtTime(f,T(t));if(to)o.frequency.exponentialRampToValueAtTime(to,T(t)+d);
  g.gain.setValueAtTime(0,T(t));g.gain.linearRampToValueAtTime(v,T(t)+.012);g.gain.exponentialRampToValueAtTime(.001,T(t)+d);
  o.connect(g);g.connect(master);o.start(T(t));o.stop(T(t)+d+.05)}
function noise(t,d,f,v,to){if(t+d<SKIP)return;const s=ctx.createBufferSource(),b=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=nbuf;
  b.type="bandpass";b.Q.value=1.2;b.frequency.setValueAtTime(f,T(t));b.frequency.exponentialRampToValueAtTime(to||f*2,T(t)+d);
  g.gain.setValueAtTime(0,T(t));g.gain.linearRampToValueAtTime(v,T(t)+d*.3);g.gain.exponentialRampToValueAtTime(.001,T(t)+d);
  s.connect(b);b.connect(g);g.connect(master);s.start(T(t));s.stop(T(t)+d+.05)}
function sound(){
  [[0,659],[.5,784],[1,880],[1.5,784],[2,988],[2.5,880],[3,1047],[3.25,1319],[3.5,1568],[4,1047]]
    .forEach(([t,f])=>{tone(t,f,.45,"triangle",.13);tone(t,f*2,.25,"sine",.04)});
  [[0,131],[1,175],[2,196],[3,131],[4,131]].forEach(([t,f])=>tone(t,f,.9,"triangle",.2));
  noise(0,1,300,.22,1400);
  [.7,.95,1.2,1.45,2.2,2.45,2.7,2.95].forEach((t,i)=>tone(t,230+(i%4)*40,.2,"sine",.32,560+(i%4)*60));
  [.4,1.6,1.8].forEach(t=>tone(t,500,.12,"sine",.28,1200));
  for(let i=0;i<6;i++)tone(3+i*.07,1200+i*160,.08,"sine",.13);
  [.25,.7,1.45,2,2.95,3.5].forEach(t=>noise(t,.4,1500,.3,3500));
  noise(3.4,.9,500,.25,1800);
  [3.5,3.62,3.74,3.9].forEach((t,i)=>tone(t,[1047,1319,1568,2093][i],.4,"triangle",.18));
  [3.62,4.22].forEach(t=>{tone(t,1900,.05,"square",.05);tone(t+.1,2300,.05,"square",.05)});
  tone(4.6,2400,.35,"sine",.1,3300);
}

/* start the sound; "late" = seconds the animation has already run. Returns true if the browser allowed it */
async function startSound(late){
  if(soundOn)return true;
  try{
    ctx=new (window.AudioContext||window.webkitAudioContext)();
    if(ctx.state==="suspended"&&late)await ctx.resume();   /* inside a tap, resume works at once */
    if(ctx.state!=="running"){ctx.close();return false}    /* browser blocked sound until the first tap */
    master=ctx.createGain();master.gain.value=.7;master.connect(ctx.destination);
    nbuf=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);
    const d=nbuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    SKIP=late||0;T0=ctx.currentTime+.1-SKIP;sound();soundOn=true;return true;
  }catch(e){return false}
}
