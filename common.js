// Languages and the Shoreline demo.
const app={redraw(){},onLang(){}};
{
const $=i=>document.getElementById(i);
// Languages. English lives in the page; each page's PT table maps its text to Portuguese.
let lang='en';try{lang=localStorage.getItem('lang')||(/^pt/i.test(navigator.language)?'pt':'en')}catch{}
const tr=(en,...v)=>(lang==='pt'?PT[en]??en:en).replace(/\{\}/g,()=>v.shift());app.tr=tr;
const put=(id,en,...v)=>{const e=$(id);e._msg=[en,...v];e.textContent=tr(en,...v)};
const texts=[],attrs=[],skip='script,style,#log,#code,#list,#typed,#lang,#branch,#pct,kbd';
{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode,v=n.nodeValue.trim();if(v&&!n.parentElement.closest(skip))texts.push([n,v,n.nodeValue])}
for(const a of ['aria-label','placeholder'])document.querySelectorAll(`[${a}]`).forEach(e=>{if(!e.closest('#lang button'))attrs.push([e,a,e.getAttribute(a)])})}
const speak=l=>{lang=l;try{localStorage.setItem('lang',l)}catch{}document.documentElement.lang=l==='pt'?'pt-BR':'en';
texts.forEach(([n,v,raw])=>{if(n.isConnected)n.nodeValue=raw.replace(v,()=>tr(v))});attrs.forEach(([e,a,v])=>e.setAttribute(a,tr(v)));
document.querySelectorAll('*').forEach(e=>{if(e._msg)e.textContent=tr(...e._msg)});
[...$('lang').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));app.onLang();app.redraw()};
$('lang').addEventListener('click',e=>{const l=e.target.dataset.l;if(l)speak(l)});
Object.assign(app,{tr,put,speak,lang:()=>lang});

// Shoreline demo: what the finger is doing, and what the Mac's screen shows
const said=['Slide on the left edge to dim the screen.','Slide on the right edge to set the volume.','Slide on the top edge to light the keyboard.','Slide on the bottom edge to change the song.','Open the island to give each app its own volume.','On a call, the island keeps the time, the mute button and the camera.'];
app.macSaid=said;const mac=app.mac={mode:0,since:0,auto:true,man:null,u:0,bright:1,vol:.55,keys:.15,song:0,swap:false,w:340,h:56,t:0};
const mode=(n,t)=>{mac.mode=n;mac.since=t;mac.swap=false;[...$('mac')?.children??[]].forEach((b,i)=>b.setAttribute('aria-pressed',i===n));if($('macsay'))put('macsay',said[n])};app.macMode=mode;
$('mac')?.addEventListener('click',e=>{const i=[...$('mac').children].indexOf(e.target.closest('button'));if(i>=0){mac.auto=false;mac.man=null;mode(i,mac.t);app.redraw()}});
app.macStep=t=>{const still=t===null;if(!still){mac.t=t;if(!mac.man&&(t<mac.since||t-mac.since>4.8))mode(mac.auto?(mac.mode+1)%6:mac.mode,t)}
const p=still?.5:Math.min(1,(t-mac.since)/4.2),m=mac.mode,s=p*p*(3-2*p);let u=.5-.5*Math.cos(p*Math.PI*2);if(m===3)u=Math.min(1,s*1.5);
if(mac.man!==null&&m<4)u=m===0?1-mac.man:mac.man;mac.u=u;
if(m===0)mac.bright=1-u*.85;else mac.bright+=(1-mac.bright)*.1;
if(m===1)mac.vol=mac.man??.25+u*.75;if(m===2)mac.keys=u;else mac.keys+=(.12-mac.keys)*.08;
if(m===3){const past=u>.55;if(past&&!mac.swap)mac.song^=1;mac.swap=past||(mac.swap&&u>.4)}
const [w,h]=m<3?[620,64]:m===3?[600,262]:m===4?[620,318]:[620,112];const k=still?1:.16;mac.w+=(w-mac.w)*k;mac.h+=(h-mac.h)*k;return mac};
const songs=[['Low Tide','The Harbour Lights','#ff9d5c','#e8486a','#6d6df0'],['Night Ferry','Paper Lanterns','#5cd0b3','#2b67bd','#231f5c']];
app.macPaint=(x,t)=>{const W=960,H=600,R=(a,b,w,h,r,c)=>{x.fillStyle=c;x.beginPath();x.roundRect(a,b,Math.max(0,w),h,r);x.fill()},T=(s,a,b,z,c='#fff',al='left',wt=600)=>{x.font=`${wt} ${z}px "Rethink Sans",sans-serif`;x.textAlign=al;x.textBaseline='middle';x.fillStyle=c;x.fillText(s,a,b)},O=(a,b,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(a,b,r,0,7);x.fill()};
let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#ffdf8e');g.addColorStop(1,'#ff8f5c');x.fillStyle=g;x.fillRect(0,0,W,H);O(700,300,78,'#fff3c9');
['#7db8ff','#3f7fd0','#2458ac'].forEach((c,i)=>{x.fillStyle=c;x.beginPath();x.moveTo(0,H);for(let a=0;a<=W;a+=24)x.lineTo(a,360+i*62+Math.sin(a/130+t*(.7+i*.3)+i*2)*(16-i*2));x.lineTo(W,H);x.fill()});
R(290,512,380,68,20,'#ffffff66');['#ff6b35','#5cd0b3','#ffd166','#ff9d8a','#0b3640'].forEach((c,i)=>R(306+i*71,522,54,48,13,c));
x.fillStyle=`rgba(0,0,0,${(1-mac.bright)*.86})`;x.fillRect(0,0,W,H);
const w=mac.w,h=mac.h,l=(W-w)/2,m=mac.mode,rt=l+w;x.save();x.beginPath();x.roundRect(l,-30,w,h+30,h>90?44:26);x.fillStyle='#000';x.fill();x.clip();
const s=songs[mac.song],art=(a,b,z)=>{g=x.createLinearGradient(a+z,b,a,b+z);s.slice(2).forEach((c,i)=>g.addColorStop(i/2,c));R(a,b,z,z,z*.2,g)},wave=(a,b,z)=>{for(let i=0;i<5;i++){const q=z*(.3+.7*Math.abs(Math.sin(t*4+i*1.3)));R(a+i*11,b-q/2,6,q,3,s[2])}};
if(m<3){const c=['#ffd94a','#fff','#6cc7ff'][m],v=[mac.bright,mac.vol,mac.keys][m],a=l+44;
if(m===0){O(a,31,8,c);for(let i=0;i<8;i++){x.save();x.translate(a,31);x.rotate(i*Math.PI/4);R(12,-2,6,4,2,c);x.restore()}}
if(m===1){x.fillStyle=c;x.beginPath();x.moveTo(a-14,25);x.lineTo(a-6,25);x.lineTo(a+3,17);x.lineTo(a+3,45);x.lineTo(a-6,37);x.lineTo(a-14,37);x.fill();x.strokeStyle=c;x.lineWidth=3.5;for(let i=0;i<2;i++)if(v>.1+i*.45){x.beginPath();x.arc(a+4,31,9+i*7,-.8,.8);x.stroke()}}
if(m===2){for(let i=0;i<6;i++)R(a-15+(i%3)*11,20+(i/3|0)*9,7,5,2,c);R(a-9,39,18,5,2,c)}
T(tr(['Brightness','Volume','Keyboard'][m]),l+80,33,29);R(rt-232,24,200,14,7,'#ffffff40');R(rt-232,24,200*v,14,7,c)}
if(m===3){g=x.createLinearGradient(l,h*.3,rt,h);g.addColorStop(0,s[4]+'00');g.addColorStop(1,s[3]+'88');x.fillStyle=g;x.fillRect(l,0,w,h);art(l+36,30,92);T(s[0],l+152,60,33);T(s[1],l+152,98,25,'#ffffffa8','left',400);wave(rt-96,76,34);R(l+36,150,w-72,10,5,'#ffffff40');R(l+36,150,(w-72)*(mac.swap?.06:.62),10,5,'#fff');
x.fillStyle='#fff';const y=210,tri=(a,d)=>{x.beginPath();x.moveTo(a,y-17);x.lineTo(a+d*23,y);x.lineTo(a,y+17);x.fill()};tri(W/2-100,-1);tri(W/2-78,-1);R(W/2-15,y-20,10,40,3,'#fff');R(W/2+6,y-20,10,40,3,'#fff');if(mac.u>.35&&mac.u<.98)x.fillStyle=s[2];tri(W/2+78,1);tri(W/2+100,1)}
if(m===4)[['Volume',.7,'#fff3dd'],['Music',.25+.6*(.5+.5*Math.sin(t*1.7)),'#ff5a6b'],['Browser',1-.7*mac.u,'#4aa3ff'],['Podcasts',.12+.3*mac.u,'#a565e8']].forEach(([n,v,c],i)=>{const y=54+i*70;R(l+22,y-29,w-44,60,18,'#ffffff1c');R(l+38,y-17,34,34,9,c);T(tr(n),l+92,y+2,27);R(rt-262,y-6,212,12,6,'#ffffff40');R(rt-262,y-6,212*v,12,6,'#fff')});
if(m===5){const q=757+Math.max(0,t-mac.since)|0;R(l+34,28,54,54,14,'#4cd471');R(l+46,44,20,22,5,'#fff');x.beginPath();x.moveTo(l+69,55);x.lineTo(l+79,47);x.lineTo(l+79,63);x.fill();T('Alex Rivera',l+110,42,29);T((q/60|0)+':'+String(q%60).padStart(2,'0'),l+110,75,26,'#4cd471');const mute=mac.u>.6;O(rt-150,55,34,mute?'#e8486a':'#ffffff30');R(rt-157,35,14,26,7,'#fff');x.strokeStyle='#fff';x.lineWidth=3.5;x.beginPath();x.arc(rt-150,52,14,0,Math.PI);x.moveTo(rt-150,66);x.lineTo(rt-150,74);if(mute){x.moveTo(rt-168,37);x.lineTo(rt-132,73)}x.stroke();O(rt-66,55,34,'#ffffff30');R(rt-84,44,24,22,5,'#fff');x.beginPath();x.moveTo(rt-57,55);x.lineTo(rt-46,46);x.lineTo(rt-46,64);x.fillStyle='#fff';x.fill()}
x.restore()};
mode(0,0);
}
