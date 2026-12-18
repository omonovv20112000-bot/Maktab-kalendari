const $=id=>document.getElementById(id);
const TYPES={dars:['Dars va imtihon','#2f6fb3'],sport:['Sport','#c2571a'],bayram:['Bayram','#a13d7c'],majlis:['Majlis','#57707a']};
const MONTHS='Yanvar Fevral Mart Aprel May Iyun Iyul Avgust Sentabr Oktabr Noyabr Dekabr'.split(' ');
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const today=new Date();let view=new Date(today.getFullYear(),today.getMonth(),1),filter='all',editing=null,events;
try{events=JSON.parse(localStorage.getItem('events'))}catch(e){}
if(!Array.isArray(events)){const d=n=>iso(new Date(today.getFullYear(),today.getMonth(),n));
events=[{id:1,name:'Namuna: ota-onalar majlisi',date:d(18),time:'17:00',type:'majlis',note:'Majlislar zali'},{id:2,name:'Namuna: voleybol musobaqasi',date:d(22),time:'14:00',type:'sport',note:'Sport zali'},{id:3,name:'Namuna: Yangi yil bayrami',date:d(28),time:'11:00',type:'bayram',note:''}]}
const save=()=>{try{localStorage.setItem('events',JSON.stringify(events))}catch(e){}};
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function open(ev,date){editing=ev;$('form').reset();$('name').value=ev?ev.name:'';$('date').value=ev?ev.date:date||iso(today);$('time').value=ev?ev.time:'';$('type').value=ev?ev.type:'dars';$('note').value=ev?ev.note:'';$('del').hidden=!ev;$('del').textContent='O‘chirish';$('dlg').showModal()}
function render(){
const y=view.getFullYear(),m=view.getMonth();$('title').textContent=MONTHS[m]+' '+y;
const shown=events.filter(e=>filter==='all'||e.type===filter).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
$('filters').replaceChildren(...[['all',['Hammasi']],...Object.entries(TYPES)].map(([k,[n]])=>{const b=el('button','',n);b.setAttribute('aria-pressed',k===filter);b.onclick=()=>{filter=k;render()};return b}));
const g=$('grid');g.replaceChildren(...'Du Se Ch Pa Ju Sh Ya'.split(' ').map(x=>el('div','dow',x)));
const start=(new Date(y,m,1).getDay()+6)%7,total=Math.ceil((start+new Date(y,m+1,0).getDate())/7)*7;
for(let i=0;i<total;i++){const d=new Date(y,m,i-start+1),k=iso(d),list=shown.filter(e=>e.date===k);
const c=el('button','day'+(d.getMonth()!==m?' other':'')+(k===iso(today)?' today':''));c.append(el('span','',d.getDate()));
list.forEach(e=>{const t=el('span','ev',e.name);t.style.background=TYPES[e.type][1];c.append(t)});
c.setAttribute('aria-label',`${k}, ${list.length} ta tadbir`);c.onclick=()=>list.length===1?open(list[0]):list.length?$('list').scrollIntoView():open(null,k);g.append(c)}
const month=shown.filter(e=>e.date.startsWith(iso(view).slice(0,7)));
$('list').replaceChildren(...month.map(e=>{const b=el('button','item');b.style.borderLeftColor=TYPES[e.type][1];const t=el('div','',e.name);t.append(el('small','',[TYPES[e.type][0],e.time,e.note].filter(Boolean).join(', ')));b.append(el('strong','',Number(e.date.slice(8))+'-'+MONTHS[m].toLowerCase()),t);b.onclick=()=>open(e);return b}));
if(!month.length)$('list').textContent='Bu oyda tadbir yo‘q. «Tadbir qo‘shish» tugmasini bosing.'}
for(const [k,[n]] of Object.entries(TYPES))$('type').add(new Option(n,k));
$('prev').onclick=()=>{view.setMonth(view.getMonth()-1);render()};
$('next').onclick=()=>{view.setMonth(view.getMonth()+1);render()};
$('now').onclick=()=>{view=new Date(today.getFullYear(),today.getMonth(),1);render()};
$('add').onclick=()=>open(null);
const show=cal=>{$('menu').hidden=cal;$('app').hidden=!cal;scrollTo(0,0)};
$('enter').onclick=()=>show(true);
$('home').onclick=()=>show(false);
$('quick').onclick=()=>{show(true);open(null)};
const cv=$('bg'),cx=cv.getContext('2d'),SIGNS=['A','B','π','∑','+','×','÷','√','△','○','23'],COL=['#ffd95a','#6ee7b7','#7cc4ff','#ff9ecb'];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,P=[],mx=-999,my=-999;
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;P=Array.from({length:Math.min(110,Math.round(W*H/9000))},(_,i)=>({x:Math.random()*W,y:Math.random()*H,vx:still?0:Math.random()-.5,vy:still?0:Math.random()-.5,px:0,py:0,s:14+Math.random()*22,t:SIGNS[i%SIGNS.length],c:COL[i%4]}))}
addEventListener('resize',size);size();
const move=e=>{mx=e.clientX;my=e.clientY};
$('menu').addEventListener('pointermove',move);$('menu').addEventListener('pointerdown',move);
$('menu').addEventListener('pointerleave',()=>{mx=my=-999});
(function draw(){requestAnimationFrame(draw);cx.clearRect(0,0,W,H);if($('menu').hidden||window.noAnim)return;
if(mx>-999){const g=cx.createRadialGradient(mx,my,0,mx,my,220);g.addColorStop(0,'#4f7dff66');g.addColorStop(1,'#4f7dff00');cx.fillStyle=g;cx.fillRect(0,0,W,H)}
for(const p of P){p.x=(p.x+p.vx+W)%W;p.y=(p.y+p.vy+H)%H;
const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy)||1,f=d<160?(160-d)*.6:0;
p.px+=(dx/d*f-p.px)*.1;p.py+=(dy/d*f-p.py)*.1;
const x=p.x+p.px,y=p.y+p.py;
if(d<220){cx.globalAlpha=(220-d)/300;cx.strokeStyle=p.c;cx.beginPath();cx.moveTo(mx,my);cx.lineTo(x,y);cx.stroke()}
cx.globalAlpha=d<220?1:.35;cx.fillStyle=p.c;cx.font=`800 ${p.s}px Nunito,sans-serif`;cx.fillText(p.t,x,y)}
cx.globalAlpha=1})();
let cfg={lname:'',lurl:'',anim:'1',dark:matchMedia('(prefers-color-scheme:dark)').matches};
try{Object.assign(cfg,JSON.parse(localStorage.getItem('cfg')))}catch(e){}
const keep=()=>{try{localStorage.setItem('cfg',JSON.stringify(cfg))}catch(e){}};
function apply(){document.documentElement.dataset.theme=cfg.dark?'dark':'light';$('dark').textContent=cfg.dark?'Yorug‘ rejim':'Qorong‘u rejim';window.noAnim=cfg.anim==='0';$('link').textContent=cfg.lname||'Havola';if(cfg.lurl)$('link').href=cfg.lurl;else $('link').removeAttribute('href')}
const openSet=()=>{for(const k of ['lname','lurl','anim'])$(k).value=cfg[k];$('set').showModal()};
$('dark').onclick=()=>{cfg.dark=!cfg.dark;keep();apply()};
$('setbtn').onclick=openSet;
$('link').onclick=()=>{if(!cfg.lurl)openSet()};
$('setclose').onclick=()=>$('set').close();
$('setform').onsubmit=()=>{for(const k of ['lname','lurl','anim'])cfg[k]=$(k).value.trim();keep();apply()};
apply();
$('cancel').onclick=()=>$('dlg').close();
$('del').onclick=()=>{if($('del').textContent==='O‘chirish'){$('del').textContent='Rostdan o‘chirilsinmi?';return}events=events.filter(e=>e!==editing);save();$('dlg').close();render()};
$('form').onsubmit=()=>{const data={id:editing?editing.id:Date.now(),name:$('name').value.trim()||'Nomsiz tadbir',date:$('date').value,time:$('time').value,type:$('type').value,note:$('note').value.trim()};
if(editing)Object.assign(editing,data);else events.push(data);save();view=new Date(data.date+'T00:00');view.setDate(1);render()};
render();