const canvas=document.querySelector('canvas'), c=canvas.getContext('2d');
const counter=document.querySelector('output');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const ink='#070f18', mint='#5effd6', white='#e6fffc';
c.scale(2,2);
function fill(d,color){
 c.fillStyle=color;c.fill(new Path2D(d));
}
function stroke(d,color,width=1){
 c.lineWidth=width;c.strokeStyle=color;c.stroke(new Path2D(d));
}
function disk(x,y,r,color){
 c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill();
}
function gradient(x,y,u,v,...colors){
 const g=c.createLinearGradient(x,y,u,v);
 colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g;
}
const scale=gradient(100,385,330,120,'#3674ff','#00b9ed','#53f6d2');
const fin=gradient(90,60,300,210,'#2568e9','#0fa6de','#53ffd9');
function dragon(t,strike,bite,aim){
 c.save();
 c.translate(5+strike*70,12+6*Math.sin(t*2)+strike*4);
 c.translate(288,173);c.rotate(aim);c.translate(-288,-173);
 // A coiled neck sweeping down to a forked tail
 c.save();c.translate(217,340);c.rotate(.055*Math.sin(t*2));c.translate(-217,-340);
 fill('M100 306 C123 439 347 456 350 322 Q354 262 282 263 L305 250 Q250 246 230 306 L252 293 C231 344 303 361 311 308 C301 332 268 328 275 304 Q285 281 309 299 C363 362 199 436 100 306Z',scale);
 stroke('M173 398 C261 439 367 388 362 313','#3077e5',1.2);
 c.restore();
 fill('M284 143 C138 151 43 245 106 348 L79 330 Q121 416 233 411 C130 380 147 275 257 231 L228 260 L309 215Z',scale);
 fill('M266 177 C179 197 99 259 141 351 Q108 234 278 199Z',ink);
 fill('M239 210 Q128 255 157 344 Q144 274 239 210',ink);
 fill('M208 186 Q107 197 53 273 L112 237 L62 304 Q101 267 154 250Z',fin);
 fill('M250 153 Q168 144 47 202 L139 185 L86 218 L219 188Z',fin);
 // Swept horns, crest and jaw
 fill('M324 150 Q224 56 85 48 Q203 72 251 134 L197 111 L235 153 L111 115 L237 187Z',fin);
 fill('M294 144 Q213 109 40 95 Q147 125 205 151 L171 149 L258 188Z',scale);
 fill('M334 149 L255 46 L281 111 L249 87 L294 159Z',scale);
 fill('M294 151 Q214 107 109 76 Q241 125 240 158Z',ink);
 c.save();c.translate(322,193);c.rotate(.13+.055*Math.sin(t*3)-bite*.33);
 fill('M-42 14 L5 3 L61 19 L80 7 L73 28 L9 26 L-17 42 L-5 24 L-49 38Z',scale);
 fill('M39 18 L46 9 L48 19 L59 18 L64 8 L67 21Z',mint);c.restore();
 fill('M210 130 L278 147 L259 112 L327 139 L348 161 L393 163 L407 177 L398 199 L388 186 L380 207 L373 186 L361 196 L361 187 L331 190 L306 209 L249 228 L273 199 L208 211 L247 182 L158 157 L263 166Z',scale);
 fill('M235 144 L326 165 L344 179 L306 173 L278 188 L292 170Z',ink);
 fill('M303 151 L335 170 L322 151Z',ink);
 fill('M300 190 L239 205 L267 183 L258 196Z',ink);
 fill('M381 171 L397 174 L388 179Z',ink);
 c.shadowColor=mint;c.shadowBlur=15;
 fill('M291 161 L326 170 L305 172Z',white);c.shadowBlur=0;
 stroke('M351 164 L389 166 L400 175',white,1.4);
 c.restore();
}
function bug(x,y,t,target){
 c.save();c.translate(x,y);
 if(target){
  c.save();c.rotate(t*.7);
  for(let i=0;i<4;i++){stroke('M-22 -11V-22H-11','#fcae68',1.4);c.rotate(Math.PI/2)}
  c.restore();
 }
 c.rotate(-.8+.28*Math.sin(t*6));
 const orange='#ffb066';
 for(let i of [-1,1]){
  c.save();c.scale(i,1);
  stroke('M2 -8L6 -13 M5 -3L10 -5L11 -9 M6 1L12 1 M5 5L10 7L11 11',orange,1.8);
  c.restore();
 }
 disk(0,-6,4.5,orange);fill('M-7 -2 Q0 -6 7 -2 L7 4 A7 7 0 0 1 -7 4Z',orange);
 stroke('M0 -3V11 M-7 -4H7',ink,1.5);c.restore();
}
const clamp=v=>Math.min(1,Math.max(0,v));
function smooth(v){v=clamp(v);return v*v*(3-2*v)}
function frame(t){
 c.clearRect(0,0,560,470);
 for(const x of [10,550])for(const y of [10,450])
  stroke('M'+(x-6)+' '+y+'h12m-6 -6v12','#466376');
 const cycle=Math.floor(t/4),p=t%4;
 const strike=smooth((p-2.45)/.45)-smooth((p-3.1)/.85);
 const bite=smooth((p-2.72)/.18)-smooth((p-3.15)/.55);
 const wobble=(1-smooth((p-1.6)/1.1))*Math.cos(cycle*3.1);
 const x=464+44*wobble*Math.sin(p*3.1),y=211+95*wobble*Math.cos(p*2.7);
 dragon(t,strike,bite,.20*wobble*Math.cos(p*2.7));
 if(p<2.86){c.globalAlpha=smooth(p/.24);bug(x,y,t,p>1.3&&p<2.65);c.globalAlpha=1}
 else{
  const f=clamp((p-2.86)/.65);
  c.globalAlpha=1-f;
  for(let k=0;k<12;k++)disk(x+(15+f*42)*Math.cos(k*2.4),y+(15+f*42)*Math.sin(k*2.4),2,mint);
  c.globalAlpha=1;
 }
 const count=String(cycle+Number(p>=2.86)).padStart(2,'0');
 if(counter.value!==count)counter.value=count;
}
let last=0,start,request,elapsed=0;
function animate(ms){
 start??=ms-elapsed;
 if(ms-last>=32){elapsed=ms-start;frame(elapsed/1000+2);last=ms}
 request=requestAnimationFrame(animate);
}
const heading=document.querySelector('#name'), full=heading.textContent;
const pause=document.querySelector('#pause');
let timer,paused=motion.matches;
function typeName(n=0,deleting=false){
 heading.textContent=full.slice(0,n);
 heading.classList.toggle('glow',n===full.length && !deleting);
 if(n===full.length && !deleting){
  timer=setTimeout(()=>typeName(n-1,true),6300);
 }else if(n===0 && deleting){
  timer=setTimeout(()=>typeName(1),450);
 }else{
  timer=setTimeout(()=>typeName(n+(deleting?-1:1),deleting),deleting?62:90+Math.random()*88);
 }
}
const compact=matchMedia("(max-width:780px)");
function syncDragon(){
 cancelAnimationFrame(request);
 if(compact.matches)return;
 if(paused){if(start===undefined)frame(2);return}
 start=undefined;
 request=requestAnimationFrame(animate);
}
compact.addEventListener("change",syncDragon);
function play(){
 clearTimeout(timer);
 syncDragon();
 document.body.classList.toggle('still',paused);
 pause.textContent=paused?'▶':'Ⅱ';
 pause.title=paused?'Play animations':'Pause animations';
 pause.setAttribute('aria-label',pause.title);
 if(paused){
  heading.textContent=full;
  heading.classList.remove('glow');
 }else{
  typeName();
 }
}
pause.onclick=()=>{paused=!paused;play()};
motion.addEventListener('change',()=>{paused=motion.matches;play()});
play();
