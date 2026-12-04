const $ = id => document.getElementById(id);
const phone=$("phone"), view=$("view"), sub=$("sub"), ts=$("ts"), chap=$("chap");
const flash=$("flash"), blood=$("blood"), bar=$("bar"), card=$("card");
const ctx=$("fx").getContext("2d");

const seg = t => (window.Intl && Intl.Segmenter)
  ? [...new Intl.Segmenter("gu",{granularity:"grapheme"}).segment(t)].map(x=>x.segment)
  : Array.from(t);
const kick = (el,c)=>{ el.classList.remove(c); void el.offsetWidth; el.classList.add(c); };

const S = STORY.scenes;
let els=[], i=-1, t=0, d=1, chars=[];
let paused=false, voice=false, rain=false, running=false, bgm=null;

/* ---------- સીન બનાવવા ---------- */
function ph(n,s){
  const c=document.createElement("div"); c.className="cam ph";
  c.textContent=(n+1)+". "+(s.shot||""); return c;
}
els = S.map((s,n)=>{
  const sc=document.createElement("div"); sc.className="scene";
  sc.style.setProperty("--cam", s.cam||"zoomIn");
  let c;
  if(s.img){
    c=new Image(); c.src=s.img; c.className="cam";
    c.onerror=()=>c.replaceWith(ph(n,s));
  } else c=ph(n,s);
  sc.appendChild(c); view.appendChild(sc); return sc;
});

/* ---------- કાર્ડ ---------- */
function showCard(html){
  running=false; if("speechSynthesis" in window) speechSynthesis.cancel();
  card.innerHTML=html; card.classList.add("show");
}
function intro(){
  showCard(`<small>${STORY.tag||""}</small><h1>${STORY.title}</h1><h2>${STORY.sub||""}</h2>
            <button onclick="start()">▶ શરૂ કરો</button>`);
}
function start(){
  card.classList.remove("show");
  view.classList.remove("fadeout");
  if(STORY.music){
    if(!bgm){ bgm=new Audio(STORY.music); bgm.loop=true; bgm.volume=.35; }
    bgm.currentTime=0; bgm.play().catch(()=>{});
  }
  running=true; paused=false; go(0);
}
function end(){
  if(bgm) bgm.pause();
  showCard(`<small>સમાપ્ત</small><h2>${STORY.end||""}</h2>
            <button onclick="start()">↻ ફરી જુઓ</button>`);
}

/* ---------- સીન ચલાવવું ---------- */
function go(n){
  if(n>=S.length) return end();
  n=Math.max(0,n); const s=S[n]; i=n; t=0;
  chars=seg(s.text||""); d=Math.max(3, chars.length*0.085+1.5);

  els.forEach(e=>e.classList.remove("on"));
  void els[n].offsetWidth;
  els[n].style.setProperty("--dur",(d+1)+"s");
  els[n].classList.add("on");

  const fx=s.fx||[];
  view.classList.toggle("dark",fx.includes("dark"));
  view.classList.remove("glitch");
  if(fx.includes("glitch")) kick(view,"glitch");
  if(fx.includes("flash"))  kick(flash,"hit");
  view.classList.toggle("fadeout",fx.includes("fade"));
  blood.classList.toggle("beat",fx.includes("beat"));
  rain=fx.includes("rain");

  ts.textContent=s.time||"";
  if(s.ch){ chap.textContent=s.ch; kick(chap,"show"); }
  if(s.sfx){ new Audio(s.sfx).play().catch(()=>{}); }

  if("speechSynthesis" in window){
    speechSynthesis.cancel();
    if(voice){ const u=new SpeechSynthesisUtterance(s.text); u.lang="gu-IN"; u.rate=.9; speechSynthesis.speak(u); }
  }
}

/* ---------- વરસાદ ---------- */
const drops=Array.from({length:120},()=>({x:Math.random()*360,y:Math.random()*640,v:10+Math.random()*8}));
function drawRain(){
  ctx.clearRect(0,0,360,640); if(!rain) return;
  ctx.strokeStyle="rgba(180,200,255,.35)"; ctx.beginPath();
  drops.forEach(r=>{ ctx.moveTo(r.x,r.y); ctx.lineTo(r.x-2,r.y+14); r.y+=r.v; if(r.y>640){r.y=-20;r.x=Math.random()*360;} });
  ctx.stroke();
}

/* ---------- લૂપ ---------- */
let last=performance.now();
function tick(now){
  const dt=Math.min((now-last)/1000,.1); last=now;
  if(running && !paused && i>=0){
    t+=dt;
    const p=Math.min(1,t/(d*.75));
    sub.textContent=chars.slice(0,Math.ceil(p*chars.length)).join("");
    bar.style.width=((i+t/d)/S.length*100)+"%";
    if(t>=d) go(i+1);
  }
  drawRain(); requestAnimationFrame(tick);
}

/* ---------- બટન ---------- */
$("prev").onclick=()=>running&&go(i-1);
$("next").onclick=()=>running&&go(i+1);
$("pp").onclick=e=>{
  paused=!paused; phone.classList.toggle("paused",paused);
  e.target.textContent=paused?"▶":"⏸";
  if(bgm) paused?bgm.pause():bgm.play().catch(()=>{});
  if("speechSynthesis" in window) paused?speechSynthesis.pause():speechSynthesis.resume();
};
$("vo").onclick=e=>{ voice=!voice; e.target.textContent=voice?"🔊 અવાજ":"🔇 અવાજ"; if(running) go(i); };

intro();
requestAnimationFrame(tick);
