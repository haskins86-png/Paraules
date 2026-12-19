'use strict';
/* =====================================================================
   Gini i Bitsi · Lletres i números (joc educatiu per a tauleta)
   Tot es genera per codi: no cal cap imatge ni àudio extern.
   ===================================================================== */
const $=s=>document.querySelector(s);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const pick=a=>a[Math.random()*a.length|0];
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- Dades ---------- */
const ALPHA='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LN={A:'a',B:'be',C:'ce',D:'de',E:'e',F:'efa',G:'ge',H:'hac',I:'i',J:'jota',K:'ca',L:'ela',M:'ema',N:'ena',O:'o',P:'pe',Q:'cu',R:'erra',S:'essa',T:'te',U:'u',V:'ve baixa',W:'ve doble',X:'ics',Y:'i grega',Z:'zeta',
 'À':'a','É':'e','È':'e','Í':'i','Ó':'o','Ò':'o','Ú':'u','Ç':'ce trencada','Ï':'i','Ü':'u'};
const NUMW=['zero','un','dos','tres','quatre','cinc','sis','set','vuit','nou','deu','onze','dotze','tretze','catorze','quinze','setze','disset','divuit','dinou','vint'];
function numw(n){if(n<=20)return NUMW[n];const t=n/10|0,u=n%10,T=['','','vint','trenta','quaranta','cinquanta','seixanta','setanta','vuitanta','noranta'][t];
 if(!u)return T;const U=u===1?'u':NUMW[u];return t===2?T+'-i-'+U:T+'-'+U}
/* Paraules separades per síl·labes amb guionets, i el seu dibuix.
   Pots afegir-ne de noves: en MAJÚSCULES i sense accents. */
const WRAW=`OU🥚 PA🍞 ULL👁️ SOL☀️ GAT🐱 GOS🐶 NAS👃 MAR🌊 NEU❄️ DAU🎲 XAI🐏 PEU🦶 COR❤️ FOC🔥 PI🌲 ALL🧄 BOU🐂
 PEIX🐟 PORC🐷 LLOP🐺 TREN🚂 FLOR🌸 DRAC🐉 CLAU🔑 LLUM💡 DENT🦷 SERP🐍 CRANC🦀 POP🐙 LLIT🛏️
 PO-MA🍎 VA-CA🐮 MI-CO🐵 CA-SA🏠 RO-SA🌹 RA-TA🐀 KI-WI🥝 LLU-NA🌙 TI-GRE🐯 ZE-BRA🦓 AR-BRE🌳 COT-XE🚗 PE-RA🍐 MO-TO🏍️ GO-TA💧 PIZ-ZA🍕
 CA-BRA🐐 PAN-DA🐼 FO-CA🦭 FA-DA🧚 GE-LAT🍨 BO-LET🍄 PO-LLET🐥 CO-NILL🐰 CAR-GOL🐌 CA-VALL🐴 LLI-BRE📚 CE-BA🧅 SO-PA🍲 BO-CA👄 BO-TA👢
 FU-LLA🍃 PLU-JA🌧️ O-NA🌊 TA-XI🚕 CO-ET🚀 RE-GAL🎁 CO-CO🥥 PI-NYA🍍 RO-BOT🤖 CAS-TELL🏰 NI-NOT⛄ GUI-NEU🦊 MUS-SOL🦉 LLO-RO🦜 CA-MELL🐫
 CAN-GUR🦘 BRUI-XA🧙 VAI-XELL⛵ TAM-BOR🥁 BA-RRET🎩 I-MANT🧲 TRAC-TOR🚜
 PI-LO-TA⚽ BA-LE-NA🐳 A-BE-LLA🐝 O-VE-LLA🐑 GA-LLI-NA🐔 GRA-NO-TA🐸 E-LE-FANT🐘 JI-RA-FA🦒 TOR-TU-GA🐢 FOR-MI-GA🐜 A-RA-NYA🕷️
 U-NI-CORN🦄 CO-CO-DRIL🐊 ES-QUI-ROL🐿️ CA-DI-RA🪑 CO-A-LA🐨 MA-DUI-XA🍓 FOR-MAT-GE🧀 CI-RE-RA🍒 LLI-MO-NA🍋 GA-LE-TA🍪 CA-RA-MEL🍬
 PA-NO-LLA🌽 PA-TA-TA🥔 LLA-PIS✏️ TI-SO-RES✂️ RE-LLOT-GE⏰ CAM-PA-NA🔔 PA-RAI-GUA☂️ ES-TRE-LLA⭐ SA-BA-TA👟 CO-RO-NA👑 GUI-TA-RRA🎸
 U-LLE-RES👓 MUN-TA-NYA⛰️ O-RE-LLA👂 PA-TI-NET🛴 PI-RA-TA🏴‍☠️ FAN-TAS-MA👻 SI-RE-NA🧜 ES-PEL-MA🕯️ ES-COM-BRA🧹 QUA-DERN📓
 PA-PA-LLO-NA🦋 MA-RI-E-TA🐞 XO-CO-LA-TA🍫 PAS-TA-NA-GA🥕 BI-CI-CLE-TA🚲 DI-NO-SAU-RE🦕 HAM-BUR-GUE-SA🍔 PA-LLAS-SO🤡`;
const WORDS=WRAW.trim().split(/\s+/).map(t=>{const m=t.match(/^([A-Z-]+)(.+)$/);return{w:m[1].replace(/-/g,''),syl:m[1].split('-'),pic:m[2]}});
const fem=o=>/(es|flors)$/.test(o[2]),qn=o=>fem(o)?'Quantes':'Quants';
const OBJS=[['🍎','poma','pomes'],['🐟','peix','peixos'],['🐭','ratolí','ratolins'],['🧶','cabdell','cabdells'],['🐥','pollet','pollets'],['🌸','flor','flors'],['🍪','galeta','galetes'],
 ['🍓','maduixa','maduixes'],['🎈','globus','globus'],['⭐','estrella','estrelles'],['🐞','marieta','marietes'],['🍌','plàtan','plàtans'],['🐠','peixet','peixets'],['🥕','pastanaga','pastanagues']];
const STICKERS=[['🐶','GOS'],['🐱','GAT'],['🐭','RATOLÍ'],['🐹','HÀMSTER'],['🐰','CONILL'],['🦊','GUINEU'],['🐻','ÓS'],['🐼','PANDA'],['🐨','COALA'],['🐯','TIGRE'],
 ['🦁','LLEÓ'],['🐮','VACA'],['🐷','PORC'],['🐸','GRANOTA'],['🐵','MICO'],['🐔','GALLINA'],['🐧','PINGÜÍ'],['🐤','POLLET'],['🦆','ÀNEC'],['🦉','MUSSOL'],
 ['🐴','CAVALL'],['🦄','UNICORN'],['🐝','ABELLA'],['🦋','PAPALLONA'],['🐌','CARGOL'],['🐞','MARIETA'],['🐢','TORTUGA'],['🐙','POP'],['🦀','CRANC'],['🐠','PEIX'],
 ['🐬','DOFÍ'],['🐳','BALENA'],['🦒','GIRAFA'],['🐘','ELEFANT'],['🦔','ERIÇÓ'],['🦓','ZEBRA'],['🐑','OVELLA'],['🦜','LLORO'],['🐿️','ESQUIROL'],['🐊','COCODRIL'],
 ['🦘','CANGUR'],['🐫','CAMELL'],['🦩','FLAMENC'],['🦭','FOCA'],['🐺','LLOP'],['🦛','HIPOPÒTAM'],['🦏','RINOCERONT'],['🦥','PEREÓS'],['🐉','DRAC'],['🦕','DINOSAURE']];
const TILE_COLORS=['#ffd96b','#ff9fbf','#8fd3ff','#9ff0c4','#c9a8ff','#ffb877'];
const MAXLV=8;

/* ---------- Desat ---------- */
const S=(()=>{let s={};try{s=JSON.parse(localStorage.getItem('gb1')||'{}')}catch(e){}return Object.assign({name:'',snd:1,veu:1,lv:{},stk:0,recent:[]},s)})();
if(!S.v2){Object.keys(S.lv).forEach(k=>S.lv[k]=Math.max(2,S.lv[k]+2));S.v2=1}
const store=()=>{try{localStorage.setItem('gb1',JSON.stringify(S))}catch(e){}};
/* Evita repeticions: recorda les últimes paraules i operacions que han sortit */
function fresh(list,key){let cand=list.filter(x=>!S.recent.includes(key(x)));if(!cand.length)cand=list.slice().sort((x,y)=>S.recent.lastIndexOf(key(x))-S.recent.lastIndexOf(key(y))).slice(0,Math.max(1,list.length>>1));const p=pick(cand);
 S.recent.push(key(p));if(S.recent.length>90)S.recent.splice(0,S.recent.length-90);return p}
function freshOp(gen,tries){let o;for(let i=0;i<(tries||25);i++){o=gen();if(!S.recent.includes(o.k))break}S.recent.push(o.k);if(S.recent.length>90)S.recent.shift();return o}

/* =====================================================================
   SO I VEU
   ===================================================================== */
let AC=null;
function audio(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume()}
function tone(f,d,type,vol,delay,f2){if(!AC||!S.snd)return;const t=AC.currentTime+(delay||0),o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);
 if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol||.15,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.02)}
const SFX={
 tap:()=>tone(700,.07,'sine',.1),
 pop:n=>tone(520*Math.pow(2,(n||0)/12),.12,'triangle',.13),
 good:()=>[0,4,7,12].forEach((n,i)=>tone(523*Math.pow(2,n/12),.22,'triangle',.12,i*.08)),
 bad:()=>{tone(300,.18,'sine',.12,0,200);tone(250,.22,'sine',.1,.12,170)},
 whoosh:()=>tone(900,.25,'sine',.06,0,300),
 meow:()=>{tone(700,.35,'sawtooth',.03,0,500);tone(560,.3,'sine',.08,0,900)},
 win:()=>[0,4,7,12,7,12,16,19].forEach((n,i)=>tone(523*Math.pow(2,n/12),.25,'triangle',.11,i*.1))};
let voices=[];const hasTTS='speechSynthesis'in window;
function loadV(){try{voices=speechSynthesis.getVoices()||[]}catch(e){}}
if(hasTTS){loadV();try{speechSynthesis.onvoiceschanged=loadV}catch(e){}}
let talkTimer=0;
function say(t){
 const who=document.querySelectorAll('#hosts .cat')[Math.random()<.5?0:1];
 document.querySelectorAll('.cat.talk').forEach(c=>c.classList.remove('talk'));
 if(who){who.classList.add('talk');clearTimeout(talkTimer);talkTimer=setTimeout(()=>who.classList.remove('talk'),Math.min(4000,600+t.length*55))}
 if(!S.veu||!hasTTS)return;
 try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.toLowerCase());
  const v=voices.find(v=>/^ca/i.test(v.lang))||voices.find(v=>/^es/i.test(v.lang));if(v){u.voice=v;u.lang=v.lang}else u.lang='ca-ES';
  u.rate=.9;u.pitch=1.25;u.onend=()=>{if(who)who.classList.remove('talk')};speechSynthesis.speak(u)}catch(e){}}

/* =====================================================================
   LES GATETES (dibuix vectorial)
   ===================================================================== */
const CATS={
 gini:{name:'Gini',fur:'#f7a94e',dark:'#d9771c',belly:'#fff4e2',eye:'#58c470',stripes:1,bow:'#ff6fa3'},
 bitsi:{name:'Bitsi',fur:'#a4adbd',dark:'#6c778a',belly:'#ffffff',eye:'#59a8ff',patch:1,collar:'#4aa3ff'}};
function catSVG(k){const c=CATS[k],O='#3a2a35';
 return `<svg class="cat" viewBox="0 0 200 232" xmlns="http://www.w3.org/2000/svg">
 <g class="tail"><path d="M138 204 C188 204 198 154 172 128" stroke="${O}" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M138 204 C188 204 198 154 172 128" stroke="${c.fur}" stroke-width="15" fill="none" stroke-linecap="round"/>
  ${c.stripes?`<path d="M178 150 l10 -3 M183 170 l10 2" stroke="${c.dark}" stroke-width="5" stroke-linecap="round"/>`:''}</g>
 <ellipse cx="100" cy="180" rx="54" ry="44" fill="${c.fur}" stroke="${O}" stroke-width="5"/>
 <ellipse cx="100" cy="190" rx="29" ry="29" fill="${c.belly}"/>
 ${c.stripes?`<path d="M56 168 l12 4 M54 186 l12 2 M144 168 l-12 4 M146 186 l-12 2" stroke="${c.dark}" stroke-width="5" stroke-linecap="round"/>`:''}
 <ellipse cx="80" cy="220" rx="17" ry="10" fill="${c.fur}" stroke="${O}" stroke-width="4.5"/><ellipse cx="120" cy="220" rx="17" ry="10" fill="${c.fur}" stroke="${O}" stroke-width="4.5"/>
 <path d="M76 216 v7 M84 216 v7 M116 216 v7 M124 216 v7" stroke="${O}" stroke-width="2.5" stroke-linecap="round" opacity=".55"/>
 ${c.collar?`<path d="M58 140 Q100 158 142 140" stroke="${O}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M58 140 Q100 158 142 140" stroke="${c.collar}" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="100" cy="154" r="9" fill="#ffd23f" stroke="${O}" stroke-width="3.5"/><path d="M96 156 h8" stroke="${O}" stroke-width="2.5"/>`:''}
 <g class="hd">
  <path d="M50 74 L56 16 L98 46 Z" fill="${c.fur}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M61 60 L63 32 L86 48 Z" fill="#ffb3c7"/>
  <path d="M150 74 L144 16 L102 46 Z" fill="${c.fur}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M139 60 L137 32 L114 48 Z" fill="#ffb3c7"/>
  <ellipse cx="100" cy="94" rx="64" ry="55" fill="${c.fur}" stroke="${O}" stroke-width="5"/>
  ${c.stripes?`<path d="M100 42 v15 M86 45 l4 13 M114 45 l-4 13 M38 92 l16 3 M40 106 l15 -2 M162 92 l-16 3 M160 106 l-15 -2" stroke="${c.dark}" stroke-width="5" stroke-linecap="round"/>`:''}
  ${c.patch?`<path d="M104 46 C140 40 160 62 158 92 C140 96 120 84 108 66 Z" fill="${c.dark}" opacity=".75"/>`:''}
  <ellipse cx="100" cy="116" rx="27" ry="19" fill="${c.belly}"/>
  <ellipse cx="57" cy="114" rx="11" ry="7" fill="#ff8fb0" opacity=".5"/><ellipse cx="143" cy="114" rx="11" ry="7" fill="#ff8fb0" opacity=".5"/>
  <g class="eo"><circle cx="74" cy="90" r="15" fill="${c.eye}" stroke="${O}" stroke-width="3.5"/><ellipse cx="74" cy="91" rx="8" ry="11" fill="${O}"/><circle cx="79" cy="85" r="5" fill="#fff"/><circle cx="70" cy="96" r="2.2" fill="#fff"/></g>
  <g class="eo"><circle cx="126" cy="90" r="15" fill="${c.eye}" stroke="${O}" stroke-width="3.5"/><ellipse cx="126" cy="91" rx="8" ry="11" fill="${O}"/><circle cx="131" cy="85" r="5" fill="#fff"/><circle cx="122" cy="96" r="2.2" fill="#fff"/></g>
  <g class="eh" stroke="${O}" stroke-width="5.5" fill="none" stroke-linecap="round"><path d="M61 94 Q74 78 87 94"/><path d="M113 94 Q126 78 139 94"/></g>
  <path d="M92 106 L108 106 L100 115 Z" fill="#ff7f9e" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M100 115 Q100 124 91 125 M100 115 Q100 124 109 125" stroke="${O}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <ellipse class="mo" cx="100" cy="127" rx="7" ry="6" fill="#c2405a" stroke="${O}" stroke-width="2.5"/>
  <g stroke="${O}" stroke-width="2.5" stroke-linecap="round" opacity=".7"><path d="M42 110 L12 104 M42 118 L12 122 M158 110 L188 104 M158 118 L188 122"/></g>
  ${c.bow?`<g transform="translate(132 40) rotate(15)"><path d="M0 0 L-20 -11 L-18 13 Z M0 0 L20 -11 L18 13 Z" fill="${c.bow}" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/><circle r="6.5" fill="${c.bow}" stroke="${O}" stroke-width="3.5"/></g>`:''}
 </g></svg><em>${c.name}</em>`}
function hostAnim(cls){document.querySelectorAll('#hosts .catbox').forEach((b,i)=>{b.classList.remove('jump','tilt');void b.offsetWidth;setTimeout(()=>b.classList.add(cls),i*120)});
 document.querySelectorAll('#hosts .cat').forEach(c=>c.classList.toggle('happy',cls==='jump'));
 if(cls==='jump')setTimeout(()=>document.querySelectorAll('#hosts .cat').forEach(c=>c.classList.remove('happy')),1500)}

/* =====================================================================
   CONFETI
   ===================================================================== */
const fx=$('#fx'),fg=fx.getContext('2d');let parts=[],fxOn=false;
function fxSize(){const d=Math.min(devicePixelRatio||1,2);fx.width=innerWidth*d;fx.height=innerHeight*d;fg.setTransform(d,0,0,d,0,0)}
addEventListener('resize',fxSize);fxSize();
function confetti(x,y,n,spread){const C=['#ffc94a','#ff7fa8','#6fdcab','#8fd3ff','#b48cff','#ffa552'];
 for(let i=0;i<n;i++){const a=-Math.PI/2+(Math.random()-.5)*(spread||2.2),s=300+Math.random()*500;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,r:Math.random()*6,vr:(Math.random()-.5)*12,c:C[i%C.length],l:1.6+Math.random(),w:6+Math.random()*6,star:Math.random()<.25})}
 if(!fxOn){fxOn=true;requestAnimationFrame(fxLoop)}}
let fxLast=0;
function fxLoop(ts){const dt=Math.min(.033,(ts-fxLast)/1000||.016);fxLast=ts;fg.clearRect(0,0,innerWidth,innerHeight);
 parts=parts.filter(p=>(p.l-=dt)>0);
 for(const p of parts){p.vy+=900*dt;p.vx*=.99;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;fg.save();fg.translate(p.x,p.y);fg.rotate(p.r);fg.globalAlpha=Math.min(1,p.l);fg.fillStyle=p.c;
  if(p.star){fg.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5,q=i%2?p.w*.45:p.w;fg.lineTo(Math.cos(a)*q,Math.sin(a)*q)}fg.fill()}else fg.fillRect(-p.w/2,-p.w/4,p.w,p.w/2);fg.restore()}
 if(parts.length)requestAnimationFrame(fxLoop);else{fxOn=false;fg.clearRect(0,0,innerWidth,innerHeight)}}
function burstAt(el,n){const r=el.getBoundingClientRect();confetti(r.left+r.width/2,r.top+r.height/2,n||40)}

/* =====================================================================
   ACTIVITATS
   ===================================================================== */
const ACTS={
 troba:{cat:'L',t:'Troba la lletra',ico:'🔍<b>A</b>',run:exTroba},
 inicial:{cat:'L',t:'Amb quina lletra comença?',ico:'<b>?</b>🐝',run:exInicial},
 completa:{cat:'L',t:'Completa la paraula',ico:'🧩',run:exCompleta},
 munta:{cat:'L',t:'Munta la paraula',ico:'🔤',run:exMunta},
 sil:{cat:'L',t:'Síl·labes',ico:'<b style="font-size:.5em">PO·MA</b>',run:exSil},
 llegeix:{cat:'L',t:'Llegeix i tria',ico:'📖',run:exLlegeix},
 abc:{cat:'L',t:'L\u2019abecedari',ico:'<b>ABC</b>',run:exAbc},
 nom:{cat:'L',t:'Munta els noms',ico:'🐱<b>N</b>',run:exNom},
 compta:{cat:'N',t:'Compta',ico:'🍎<b>3</b>',run:exCompta},
 trobaN:{cat:'N',t:'Troba el número',ico:'🔍<b>7</b>',run:exTrobaN},
 suma:{cat:'N',t:'Suma',ico:'🍎<b>+</b>🍎',run:exSuma},
 resta:{cat:'N',t:'Resta',ico:'🧺<b>−</b>',run:exResta},
 problema:{cat:'N',t:'Problemes de la Gini i la Bitsi',ico:'🐱<b>?</b>',run:exProblema},
 compara:{cat:'N',t:'On n\u2019hi ha més?',ico:'<b>&gt;</b>',run:exCompara},
 falta:{cat:'N',t:'Quin número falta?',ico:'<b style="font-size:.7em">2_4</b>',run:exFalta},
 ordena:{cat:'N',t:'Ordena els números',ico:'<b>123</b>',run:exOrdena},
 mixL:{cat:'L',t:'Barreja de lletres',ico:'🎲',mix:1},
 mixN:{cat:'N',t:'Barreja de números',ico:'🎲',mix:1}};
const lv=a=>S.lv[a]===undefined?2:S.lv[a];
const NEX=6;

let ses=null,prompt='';
function ask(text,speak){prompt=speak||text;const b=$('#bubble');$('#btxt').innerHTML=text;b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');say(prompt)}
function good(el,msg){if(!ses||ses.lock)return;ses.lock=true;if(!ses.exMiss)ses.stars++;ses.ok[ses.i]=1;ses.i++;dots();SFX.good();hostAnim('jump');
 if(el)burstAt(el,36);const p=msg||pick(['Molt bé!','Genial!','Fantàstic!','Bravo!','Ho has fet molt bé!','Perfecte!']);$('#btxt').textContent=p;say(p);
 setTimeout(()=>{ses.lock=false;next()},1900)}
function bad(el,msg){if(!ses)return;ses.miss++;ses.exMiss++;SFX.bad();hostAnim('tilt');if(el){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')}
 say(msg||'Gairebé! Torna-ho a provar.')}
function dots(){$('#dots').innerHTML=Array.from({length:ses.n},(_,i)=>'<i class="'+(ses.ok[i]?'ok':i===ses.i?'cur':'')+'">'+(ses.ok[i]?'★':'')+'</i>').join('')}
function startSession(act){const a=ACTS[act];ses={act,cat:a.cat,i:0,n:NEX,stars:0,miss:0,exMiss:0,ok:[],lock:false,last:[],missBy:{}};show('play');dots();next()}
function next(){
 if(ses.i>=ses.n)return finish();
 ses.exMiss=0;let a=ses.act;
 if(ACTS[a].mix){const pool=Object.keys(ACTS).filter(k=>ACTS[k].cat===ses.cat&&!ACTS[k].mix&&!ses.last.includes(k));a=pick(pool)}
 ses.last.push(a);if(ses.last.length>3)ses.last.shift();ses.cur=a;
 const st=$('#stage');st.innerHTML='';st.className='';st.style.opacity=0;ACTS[a].run(st,lv(a));requestAnimationFrame(()=>{st.style.transition='opacity .25s';st.style.opacity=1});dots()}
function finish(){
 SFX.win();const st=ses.stars;
 const upd=k=>{if(ses.miss<=1)S.lv[k]=Math.min(MAXLV,lv(k)+1);else if(ses.miss>=9)S.lv[k]=Math.max(0,lv(k)-1)};
 if(!ACTS[ses.act].mix)upd(ses.act);else if(ses.miss<=1)Object.keys(ACTS).filter(k=>ACTS[k].cat===ses.cat&&!ACTS[k].mix).forEach(k=>{if(Math.random()<.5)upd(k)});
 let stk='';if(S.stk<STICKERS.length){const s=STICKERS[S.stk];S.stk++;stk='<div class="stk"><i>'+s[0]+'</i><span>'+s[1]+'</span></div><p class="hint">Nou adhesiu per al teu àlbum!</p>';setTimeout(()=>say('Molt bé! Nou adhesiu: '+s[1].toLowerCase()+'!'),900)}
 else setTimeout(()=>say('Molt bé! Has completat tot l\u2019àlbum!'),900);
 store();
 $('#d-t').textContent=st>=NEX?'Perfecte!':st>=4?'Molt bé!':'Bona feina!';
 $('#d-s').innerHTML=Array.from({length:NEX},(_,i)=>'<span class="'+(i<st?'':'no')+'" style="animation-delay:'+(i*.15)+'s">★</span>').join('');
 $('#d-k').innerHTML=stk;show('done');setTimeout(()=>confetti(innerWidth/2,innerHeight*.4,120,3),500)}

/* ---------- Peces reutilitzables ---------- */
function tileBtn(ch,i,cls){return'<button class="tile '+(cls||'')+'" style="--c:'+TILE_COLORS[i%TILE_COLORS.length]+'" data-v="'+ch+'">'+ch+'</button>'}
function fly(from,to,html){return new Promise(res=>{const a=from.getBoundingClientRect(),b=to.getBoundingClientRect(),f=document.createElement('div');
 f.className='fly';f.innerHTML=html;Object.assign(f.style,{left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px',fontSize:getComputedStyle(from).fontSize});
 document.body.appendChild(f);requestAnimationFrame(()=>requestAnimationFrame(()=>{f.style.transform='translate('+(b.left+b.width/2-a.left-a.width/2)+'px,'+(b.top+b.height/2-a.top-a.height/2)+'px)'}));
 setTimeout(()=>{f.remove();res()},560)})}
function answers(st,correct,opts,onOk,sayBad){
 const row=document.createElement('div');row.className='ans';row.innerHTML=shuffle(opts).map((n,i)=>tileBtn(n,i)).join('');st.appendChild(row);
 row.querySelectorAll('.tile').forEach(b=>b.onclick=()=>{if(ses.lock)return;audio();const v=b.dataset.v;
  if(v==String(correct)){b.classList.add('ok');SFX.pop(4);onOk&&onOk(b);good(b)}else bad(b,sayBad?sayBad(v):null)});return row}
function numOpts(n,min,max,k){k=k||3;const s=new Set([n]);let t=0;while(s.size<k&&t++<80){const d=n+pick([-3,-2,-1,1,2,3,10,-10].slice(0,n>12?8:6));if(d>=min&&d<=max)s.add(d)}let x=min;while(s.size<k)s.add(x++);return[...s]}
function letterOpts(target,k,pool){const s=new Set([target]);const src=shuffle((pool||ALPHA).split('')).concat(shuffle(ALPHA.split('')));for(const c of src){if(s.size>=k)break;s.add(c)}return[...s]}
/* Paraules segons el nivell (nombre de lletres) */
const LENS=[[2,3],[3,4],[3,5],[4,6],[4,7],[5,8],[5,9],[6,10],[6,12]];
function wordsBy(l,f){const r=LENS[Math.min(MAXLV,l)];let ws=WORDS.filter(x=>x.w.length>=r[0]&&x.w.length<=r[1]&&(!f||f(x)));return ws.length?ws:WORDS.filter(f||(()=>1))}
function pickWord(l,f){return fresh(wordsBy(l,f),x=>'W:'+x.w)}
function objsHTML(n,e,cols){return'<div class="objs" style="grid-template-columns:repeat('+(cols||Math.min(5,n))+',auto)">'+Array.from({length:n},()=>'<button class="ob">'+e+'</button>').join('')+'</div>'}
function countable(box){let c=0;box.querySelectorAll('.ob').forEach(o=>o.onclick=()=>{if(o.querySelector('b')||o.classList.contains('ghost'))return;c++;o.insertAdjacentHTML('beforeend','<b>'+c+'</b>');SFX.pop(c%12);say(numw(c))})}
function seqTiles(st,items,guide,onDone,sayItem,label){/* omplir caselles en ordre tocant fitxes */
 const correct=items.map(String);let pos=0;
 st.insertAdjacentHTML('beforeend','<div class="row slots">'+correct.map((c,i)=>'<div class="slot'+(guide?' guide':'')+(i?'':' next')+'">'+(guide?c:'')+'</div>').join('')+'</div>');
 return{slots:st.querySelectorAll('.slots .slot'),tap:async(b)=>{if(ses.lock||b.classList.contains('gone'))return;const v=b.dataset.v,slots=st.querySelectorAll('.slots .slot');
  if(v===correct[pos]){const s=slots[pos];pos++;b.classList.add('gone');SFX.whoosh();sayItem&&say(sayItem(v));s.classList.remove('next');if(slots[pos])slots[pos].classList.add('next');
   await fly(b,s,v);s.textContent=v;s.className='slot fill';SFX.pop(pos);if(pos===correct.length)onDone(st.querySelector('.slots'))}
  else bad(b,label(v,correct[pos]))}}}

/* ---------- LLETRES ---------- */
const POOLS=['AEIOU','AEIOUMPSL','AEIOUMPSLTNR','AEIOUMPSLTNRGCBD',ALPHA];
function exTroba(st,l){
 const pool=POOLS[Math.min(4,l)],t=fresh(pool.split(''),c=>'L:'+c),k=Math.min(8,3+l);
 st.innerHTML='<div class="pic" style="animation:none">🔍</div><div class="hint">Escolta i toca la lletra</div>';
 const row=document.createElement('div');row.className='row';row.innerHTML=shuffle(letterOpts(t,k,l>=3?ALPHA:pool)).map((c,i)=>tileBtn(c,i)).join('');st.appendChild(row);
 ask(l<2?'On és la lletra <b>'+t+'</b>?':'On és la lletra… 🔊 ?','On és la lletra '+LN[t]+'?');
 row.querySelectorAll('.tile').forEach(b=>b.onclick=()=>{if(ses.lock)return;const v=b.dataset.v;if(v===t){b.classList.add('ok');good(b,'Molt bé! És la '+LN[t]+'!')}else bad(b,'Aquesta és la '+LN[v]+'. Busca la '+LN[t]+'!')})}
function exInicial(st,l){
 const x=pickWord(l+1),word=x.w,t=word[0],hide=l>=3;
 st.innerHTML='<div class="pic">'+x.pic+'</div><div class="row">'+(hide?'<div class="slot next"></div><div class="wordline">…</div>':word.split('').map((c,i)=>'<div class="slot '+(i?'fixed':'next')+'">'+(i?c:'')+'</div>').join(''))+'</div>';
 if(word.length>6)st.classList.add('long');
 ask(hide?'Amb quina lletra comença? 🔊':'Amb quina lletra comença <b>'+word+'</b>?','Amb quina lletra comença '+word+'?');
 answers(st,t,letterOpts(t,l>=4?4:3,'AEIOUMPSLTGCNRBDF'),()=>{const s=st.querySelector('.slot');s.textContent=t;s.className='slot fill';say(word)},v=>'Aquesta és la '+LN[v]+'. '+word+' comença amb la '+LN[t]+'!')}
function exCompleta(st,l){
 const x=pickWord(l+1,y=>y.w.length>=3),word=x.w,nm=l<3?1:l<6?2:3;
 const idx=shuffle([...word].map((_,i)=>i)).slice(0,Math.min(nm,word.length-1)).sort((a,b)=>a-b),miss=idx.map(i=>word[i]);
 st.innerHTML='<div class="pic">'+x.pic+'</div><div class="row slots">'+[...word].map((c,i)=>'<div class="slot '+(idx.includes(i)?(i===idx[0]?'next':''):'fixed')+'">'+(idx.includes(i)?'':c)+'</div>').join('')+'</div>';
 if(word.length>6)st.classList.add('long');
 const shown=[...word].map((c,i)=>idx.includes(i)?'_':c).join('');
 ask((nm>1?'Quines lletres falten a ':'Quina lletra falta a ')+'<b>'+shown+'</b>?',(nm>1?'Quines lletres falten a ':'Quina lletra falta a ')+word+'?');
 let letters=miss.slice();const extra=letterOpts(miss[0],8).filter(c=>!miss.includes(c)).slice(0,l<3?2:3);letters=shuffle(letters.concat(extra));
 const row=document.createElement('div');row.className='row';row.innerHTML=letters.map((c,i)=>tileBtn(c,i)).join('');st.appendChild(row);
 let k=0;const slots=st.querySelectorAll('.slots .slot');
 row.querySelectorAll('.tile').forEach(b=>b.onclick=async()=>{if(ses.lock||b.classList.contains('gone'))return;const v=b.dataset.v;
  if(v===miss[k]){const s=slots[idx[k]];k++;b.classList.add('gone');s.classList.remove('next');if(k<idx.length)slots[idx[k]].classList.add('next');await fly(b,s,v);s.textContent=v;s.className='slot fill';SFX.pop(k);
   if(k===idx.length){say(word);good(st.querySelector('.slots'),'Molt bé! '+word+'!')}}
  else bad(b,'Aquesta és la '+LN[v]+'. Torna-ho a provar!')})}
function buildWord(st,word,pic,guide,extra,label){
 if(word.length+extra>7)st.classList.add('long');
 st.innerHTML=(pic?'<div class="pic">'+pic+'</div>':'');
 const sq=seqTiles(st,[...word],guide,el=>good(el,'Molt bé! '+label+'!'),v=>LN[v]||v,(v,w)=>'Aquesta és la '+(LN[v]||v)+'. Busca la '+(LN[w]||w)+'!');
 let letters=[...word];for(let i=0;i<extra;i++)letters.push(pick(ALPHA.split('').filter(c=>!word.includes(c))));
 const row=document.createElement('div');row.className='row';row.innerHTML=shuffle(letters).map((c,i)=>tileBtn(c,i)).join('');st.appendChild(row);
 row.querySelectorAll('.tile').forEach(b=>b.onclick=()=>sq.tap(b))}
function exMunta(st,l){const x=pickWord(l);ask('Munta la paraula <b>'+x.w+'</b>!','Munta la paraula '+x.w+'!');if(l>=4)ask('Munta la paraula… 🔊','Munta la paraula '+x.w+'!');
 buildWord(st,x.w,x.pic,l<2,l<3?0:l<6?1:2,x.w)}
function exNom(st,l){
 const names=['GINI','BITSI','GINI','BITSI'];if(S.name)names.push(S.name,S.name,S.name);
 const n=fresh(names,x=>'N:'+x);const pic=n==='GINI'?catMini('gini'):n==='BITSI'?catMini('bitsi'):'🧒';
 ask('Munta el nom <b>'+n+'</b>!','Munta el nom '+n+'!');buildWord(st,n,pic,l<3,l<4?0:1,n)}
function catMini(k){return'<span style="display:inline-block;width:1.1em">'+catSVG(k).replace(/<em>.*<\/em>/,'')+'</span>'}
function exSil(st,l){
 const x=pickWord(Math.max(2,l),y=>y.syl.length>=2&&y.syl.length<=(l<4?3:5));
 st.innerHTML='<div class="pic">'+x.pic+'</div>';
 const sq=seqTiles(st,x.syl,l<3,el=>{say(x.w);good(el,'Molt bé! '+x.syl.join('-')+'!')},v=>v,(v,w)=>'Aquesta és '+v+'. Busca '+w+'!');
 st.querySelectorAll('.slots .slot').forEach(s=>s.classList.add('syl'));
 let parts=x.syl.slice();if(l>=4){const o=pick(WORDS.filter(y=>y.syl.length>1&&y.w!==x.w)).syl;parts.push(pick(o.filter(p=>!x.syl.includes(p))||o))}
 const row=document.createElement('div');row.className='row';row.innerHTML=shuffle(parts.filter(Boolean)).map((c,i)=>tileBtn(c,i,'syl')).join('');st.appendChild(row);
 row.querySelectorAll('.tile').forEach(b=>b.onclick=()=>sq.tap(b));
 ask('Munta <b>'+x.w+'</b> amb síl·labes!','Munta '+x.syl.join(', ')+'. '+x.w+'!')}
function exLlegeix(st,l){
 const x=pickWord(Math.max(1,l)),k=l<4?3:4;
 let others=WORDS.filter(y=>y.w!==x.w&&y.pic!==x.pic);
 if(l>=3){const sim=others.filter(y=>y.w[0]===x.w[0]||y.w.slice(-2)===x.w.slice(-2));if(sim.length>=k-1)others=sim}
 const opts=shuffle([x,...shuffle(others).slice(0,k-1)]);
 st.innerHTML='<div class="wordbig">'+x.w+'</div><div class="row pics">'+opts.map((y,i)=>'<button class="tile pict" style="--c:#fff" data-v="'+y.w+'">'+y.pic+'</button>').join('')+'</div>';
 if(x.w.length>7)st.classList.add('long');
 ask('Llegeix la paraula i toca el dibuix!','Llegeix la paraula i toca el dibuix!');
 st.querySelectorAll('.pict').forEach(b=>b.onclick=()=>{if(ses.lock)return;const v=b.dataset.v;if(v===x.w){b.classList.add('ok');say(x.w);good(b,'Molt bé! Diu '+x.w+'!')}else bad(b,'Això és '+v+'. Llegeix-la a poc a poc!')})}
function exAbc(st,l){
 const n=Math.min(10,4+l),s0=rnd(0,26-n),seq=ALPHA.slice(s0,s0+n).split('');
 if(n>7)st.classList.add('long');
 st.innerHTML='<div class="hint">A B C D E F G H I J K L M N O P Q R S T U V W X Y Z</div>';
 const sq=seqTiles(st,seq,l<3,el=>good(el,'Molt bé! Saps l\u2019abecedari!'),v=>LN[v],(v,w)=>'Aquesta és la '+LN[v]+'. Ara va la '+LN[w]+'!');
 const row=document.createElement('div');row.className='row';row.innerHTML=shuffle(seq).map((c,i)=>tileBtn(c,i)).join('');st.appendChild(row);
 row.querySelectorAll('.tile').forEach(b=>b.onclick=()=>sq.tap(b));
 if(l>=5)st.querySelector('.hint').style.visibility='hidden';
 ask('Posa les lletres en ordre: <b>'+seq[0]+', '+seq[1]+'…</b>','Posa les lletres en ordre de l\u2019abecedari. Comença per la '+LN[seq[0]]+'!')}

/* ---------- NÚMEROS ---------- */
const NMAX=[6,8,10,10,12,15,20,20,20];
const nmax=l=>NMAX[Math.min(MAXLV,l)];
function exCompta(st,l){
 const max=nmax(l),o=fresh(OBJS,x=>'O:'+x[0]),n=freshOp(()=>{const v=rnd(Math.max(3,Math.ceil(max/2)),max);return{v,k:'C:'+v}}).v;
 if(n>10)st.classList.add('many');
 st.innerHTML=objsHTML(n,o[0])+'<div class="hint">Toca\u2019ls per comptar</div>';countable(st);
 ask(qn(o)+' <b>'+o[2]+'</b> hi ha?',qn(o)+' '+o[2]+' hi ha?');
 answers(st,n,numOpts(n,1,20,l>=4?4:3),null,()=>'Gairebé! Compta-les tocant-les una a una.')}
function exTrobaN(st,l){
 const max=l<2?10:20,t=freshOp(()=>{const v=rnd(l<2?1:5,max);return{v,k:'T:'+v}}).v,k=l<3?4:6;
 const s=new Set([t]);if(l>=3){if(t>10&&t%10)s.add(t%10);if(t+10<=20)s.add(t+10);else if(t>10)s.add(t-10)}
 while(s.size<k)s.add(rnd(1,max));
 st.innerHTML='<div class="pic" style="animation:none">🔢</div>';
 const row=document.createElement('div');row.className='row';row.innerHTML=shuffle([...s]).map((c,i)=>tileBtn(c,i)).join('');st.appendChild(row);
 ask(l<2?'On és el número <b>'+t+'</b>?':'On és el número… 🔊 ?','On és el número '+numw(t)+'?');
 row.querySelectorAll('.tile').forEach(b=>b.onclick=()=>{if(ses.lock)return;const v=+b.dataset.v;if(v===t){b.classList.add('ok');good(b,'Molt bé! És el '+numw(t)+'!')}else bad(b,'Aquest és el '+numw(v)+'. Busca el '+numw(t)+'!')})}
function exSuma(st,l){
 const o=fresh(OBJS,x=>'O:'+x[0]),miss=l>=5&&Math.random()<.4;
 const {a,b}=freshOp(()=>{const tot=rnd(Math.max(3,Math.ceil(nmax(l)/2)),nmax(l)),a=rnd(1,tot-1);return{a,b:tot-a,k:'S:'+a+'+'+(tot-a)}});const tot=a+b;
 const cols=n=>n>6?5:3;if(tot>12)st.classList.add('many');
 if(!miss){
  st.innerHTML='<div class="plates"><div class="plate">'+objsHTML(a,o[0],cols(a))+'</div><div class="op">+</div><div class="plate">'+objsHTML(b,o[0],cols(b))+'</div></div>'+
   '<div class="eq"><span>'+a+'</span>+<span>'+b+'</span>=<span class="q">?</span></div>';countable(st);
  ask(a+' '+(a>1?o[2]:o[1])+' i '+b+' més.<br>'+qn(o)+' n\u2019hi ha en total?',numw(a)+' '+(a>1?o[2]:o[1])+' i '+numw(b)+' més. '+qn(o)+' n\u2019hi ha en total?');
  answers(st,tot,numOpts(tot,1,20,l>=4?4:3),()=>{const q=st.querySelector('.q');q.textContent=tot;q.classList.remove('q');const p=st.querySelectorAll('.plate');p[0].style.transform='translateX(25%)';p[1].style.transform='translateX(-25%)'},
   ()=>'Gairebé! Compta-les totes juntes.')}
 else{/* 3 + ? = 7 */
  st.innerHTML='<div class="plates"><div class="plate">'+objsHTML(a,o[0],cols(a))+'</div><div class="op">+</div><div class="plate"><div class="pic" style="font-size:clamp(40px,9vmin,80px)">❓</div></div></div>'+
   '<div class="eq"><span>'+a+'</span>+<span class="q">?</span>=<span>'+tot+'</span></div>';countable(st);
  ask('Tens '+a+'. Quant'+(fem(o)?'es':'s')+' en falten per fer <b>'+tot+'</b>?','Tens '+numw(a)+' '+(a>1?o[2]:o[1])+'. Quant'+(fem(o)?'es':'s')+' en falten per arribar a '+numw(tot)+'?');
  answers(st,b,numOpts(b,1,20,l>=6?4:3),()=>{const q=st.querySelector('.q');q.textContent=b;q.classList.remove('q');st.querySelectorAll('.plate')[1].innerHTML=objsHTML(b,o[0],cols(b))},
   ()=>'Gairebé! Compta a partir de '+numw(a)+' fins a '+numw(tot)+'.')}}
async function exResta(st,l){
 const {n,m}=freshOp(()=>{const n=rnd(Math.max(4,Math.ceil(nmax(l)/2)),nmax(l)),m=rnd(1,n-1);return{n,m,k:'R:'+n+'-'+m}}),left=n-m,who=pick(['Gini','Bitsi']),o=fresh(OBJS,x=>'O:'+x[0]);
 if(n>10)st.classList.add('many');
 st.innerHTML=objsHTML(n,o[0])+'<div class="eq" style="visibility:hidden"><span>'+n+'</span>−<span>'+m+'</span>=<span class="q">?</span></div>'+
  '<div class="basket"><div class="in"></div><div class="bk">🧺</div></div>';
 const myS=ses;ask('Hi ha <b>'+n+'</b> '+o[2]+'.','Hi ha '+numw(n)+' '+o[2]+'.');
 await sleep(2000);if(ses!==myS||!st.isConnected)return;
 ask('La '+who+' se n\u2019emporta <b>'+m+'</b>!','La '+who+' se n\u2019emporta '+numw(m)+'!');
 const obs=[...st.querySelectorAll('.ob')],bk=st.querySelector('.in'),idx=l>=4?shuffle(obs.map((_,i)=>i)).slice(0,m):obs.map((_,i)=>n-1-i).slice(0,m);
 for(const i of idx){const ob=obs[i];const tgt=document.createElement('span');tgt.textContent=o[0];tgt.style.opacity=0;bk.appendChild(tgt);SFX.whoosh();
  fly(ob,tgt,o[0]).then(()=>{tgt.style.opacity=1});ob.classList.add('ghost');await sleep(n>10?280:420);if(!st.isConnected)return}
 await sleep(500);if(ses!==myS||!st.isConnected)return;
 st.querySelector('.eq').style.visibility='visible';countable(st);
 ask(qn(o)+' en queden?',numw(n)+' menys '+numw(m)+'. '+qn(o)+' en queden?');
 answers(st,left,numOpts(left,0,20,l>=4?4:3),()=>{const q=st.querySelector('.q');q.textContent=left;q.classList.remove('q')},()=>'Gairebé! Compta les que queden de colors.')}
async function exProblema(st,l){
 const o=fresh(OBJS,x=>'O:'+x[0]),type=pick(['dona','menja','junts','dona','menja']),max=Math.min(15,nmax(l)),A=pick(['Gini','Bitsi']),B=A==='Gini'?'Bitsi':'Gini';
 let a,b,ans,story,speak,sign;
 const p=freshOp(()=>{const t=rnd(4,max),x=rnd(1,t-1);return{t,x,k:'P:'+type+t+'-'+x}});
 if(type==='menja'){a=p.t;b=p.x;ans=a-b;sign='−';story='La '+A+' té <b>'+a+'</b> '+o[2]+' i en regala <b>'+b+'</b> a la '+B+'.<br>'+qn(o)+' li\u2019n queden?';
  speak='La '+A+' té '+numw(a)+' '+o[2]+' i en regala '+numw(b)+' a la '+B+'. '+qn(o)+' li\u2019n queden?'}
 else{a=p.x;b=p.t-p.x;ans=p.t;sign='+';
  if(type==='dona'){story='La '+A+' té <b>'+a+'</b> '+(a>1?o[2]:o[1])+'. La '+B+' li\u2019n dona <b>'+b+'</b> més.<br>'+qn(o)+' en té ara?';speak='La '+A+' té '+numw(a)+' '+(a>1?o[2]:o[1])+'. La '+B+' li\u2019n dona '+numw(b)+' més. '+qn(o)+' en té ara?'}
  else{story='La '+A+' té <b>'+a+'</b> '+(a>1?o[2]:o[1])+' i la '+B+' en té <b>'+b+'</b>.<br>'+qn(o)+' en tenen entre les dues?';speak='La '+A+' té '+numw(a)+' '+(a>1?o[2]:o[1])+' i la '+B+' en té '+numw(b)+'. '+qn(o)+' en tenen entre les dues?'}}
 const k=A==='Gini'?'gini':'bitsi',k2=k==='gini'?'bitsi':'gini',cols=n=>n>6?5:3;
 if(Math.max(a,b)>8)st.classList.add('many');
 st.innerHTML='<div class="plates"><div class="plate who"><div class="cm">'+catMini(k)+'</div>'+objsHTML(a,o[0],cols(a))+'</div><div class="plate who"><div class="cm">'+catMini(k2)+'</div><div class="objs b2"></div></div></div>'+
  (l>=3?'':'<div class="eq"><span>'+a+'</span>'+sign+'<span>'+b+'</span>=<span class="q">?</span></div>');
 ask(story,speak);const myS=ses;await sleep(2600);if(ses!==myS||!st.isConnected)return;
 const pA=st.querySelectorAll('.plate')[0],pB=st.querySelector('.b2');
 if(type==='junts'){pB.style.gridTemplateColumns='repeat('+cols(b)+',auto)';for(let i=0;i<b;i++){pB.insertAdjacentHTML('beforeend','<button class="ob pop">'+o[0]+'</button>');await sleep(120)}}
 else if(type==='dona'){const obs=[];pB.style.gridTemplateColumns='repeat('+cols(b)+',auto)';for(let i=0;i<b;i++)pB.insertAdjacentHTML('beforeend','<button class="ob">'+o[0]+'</button>');
  await sleep(500);const box=pA.querySelector('.objs');box.style.gridTemplateColumns='repeat('+cols(a+b)+',auto)';
  for(const ob of [...pB.querySelectorAll('.ob')]){const t=document.createElement('button');t.className='ob';t.textContent=o[0];t.style.opacity=0;box.appendChild(t);SFX.whoosh();fly(ob,t,o[0]).then(()=>t.style.opacity=1);ob.remove();await sleep(300);if(!st.isConnected)return}}
 else{const obs=[...pA.querySelectorAll('.ob')];pB.style.gridTemplateColumns='repeat('+cols(b)+',auto)';
  for(let i=0;i<b;i++){const ob=obs[a-1-i],t=document.createElement('button');t.className='ob';t.textContent=o[0];t.style.opacity=0;pB.appendChild(t);SFX.whoosh();fly(ob,t,o[0]).then(()=>t.style.opacity=1);ob.classList.add('ghost');await sleep(300);if(!st.isConnected)return}}
 if(ses!==myS)return;countable(st);
 answers(st,ans,numOpts(ans,0,20,l>=4?4:3),()=>{const q=st.querySelector('.q');if(q){q.textContent=ans;q.classList.remove('q')}},()=>'Gairebé! Torna a mirar els dibuixos i compta.')}
function exCompara(st,l){
 const o=fresh(OBJS,x=>'O:'+x[0]),max=nmax(l);
 let a,b;do{a=rnd(1,max);b=rnd(1,max)}while(a===b||Math.abs(a-b)>(l<2?10:l<5?4:2));
 const less=l>=4&&Math.random()<.4;
 if(l<4){/* dos grups d'objectes; a nivells alts els del grup petit són més grossos per despistar */
  const big=l>=2?(a<b?0:1):-1,cols=n=>n>8?5:n>4?4:3;
  st.innerHTML='<div class="plates">'+[a,b].map((n,i)=>'<div class="plate tap" data-v="'+n+'"'+(big===i?' style="--big:1"':'')+'>'+objsHTML(n,o[0],cols(n))+'</div>').join('<div class="op">?</div>')+'</div>';
  if(Math.max(a,b)>10)st.classList.add('many');
  ask(less?'On n\u2019hi ha <b>menys</b>?':'On n\u2019hi ha <b>més</b>?',less?'On n\u2019hi ha menys '+o[2]+'?':'On n\u2019hi ha més '+o[2]+'?');
  st.querySelectorAll('.plate.tap').forEach(p=>{p.onclick=()=>{if(ses.lock)return;const v=+p.dataset.v,ok=less?v===Math.min(a,b):v===Math.max(a,b);
   if(ok){p.classList.add('ok');good(p,'Molt bé! '+numw(Math.max(a,b))+' és més que '+numw(Math.min(a,b))+'!')}else bad(p,'Compta-les bé!')}})}
 else{const nums=[a,b];if(l>=6){let c;do{c=rnd(1,max)}while(nums.includes(c));nums.push(c)}
  const t=less?Math.min(...nums):Math.max(...nums);st.innerHTML='<div class="pic" style="animation:none">⚖️</div>';
  ask(less?'Quin número és <b>més petit</b>?':'Quin número és <b>més gran</b>?',less?'Quin número és més petit?':'Quin número és més gran?');
  answers(st,t,nums,null,v=>less?numw(+v)+' no és el més petit. Torna-ho a provar!':numw(+v)+' no és el més gran. Torna-ho a provar!')}}
function exFalta(st,l){
 const mode=l<3?1:l<5?pick([1,2]):l<7?pick([1,2,-1]):pick([2,-1,5,10]),len=5;
 const g=freshOp(()=>{const step=mode;let s0;if(step===5||step===10)s0=step*rnd(0,2);else if(step===-1)s0=rnd(6,Math.min(20,nmax(l)));else s0=rnd(step===2?0:1,Math.max(1,(l<3?10:nmax(l))-step*(len-1)));
  const seq=Array.from({length:len},(_,i)=>s0+i*step),mi=rnd(1,len-1);return{seq,mi,k:'F:'+seq.join(',')+mi}});
 const seq=g.seq,mi=g.mi,ans=seq[mi];
 st.innerHTML='<div class="pic" style="animation:none">🐾</div><div class="row slots">'+seq.map((v,i)=>'<div class="slot '+(i===mi?'next':'fixed')+'">'+(i===mi?'':v)+'</div>').join('')+'</div>';
 ask('Quin número falta?',(mode===2?'Comptem de dos en dos. ':mode===-1?'Comptem cap enrere. ':mode===5?'Comptem de cinc en cinc. ':mode===10?'Comptem de deu en deu. ':'')+'Quin número falta?');
 answers(st,ans,numOpts(ans,0,50,l>=5?4:3),()=>{const s=st.querySelectorAll('.slots .slot')[mi];s.textContent=ans;s.className='slot fill';say(seq.map(numw).join(', '))},()=>'Gairebé! Mira el número d\u2019abans i el de després.')}
function exOrdena(st,l){
 let nums,desc=false,label;const n=Math.min(8,4+Math.floor(l/2));
 if(l<3){nums=Array.from({length:n},(_,i)=>i+1)}
 else if(l<5){const s0=rnd(2,11);nums=Array.from({length:n},(_,i)=>s0+i)}
 else{const s=new Set();while(s.size<n)s.add(rnd(1,20));nums=[...s].sort((a,b)=>a-b);desc=l>=7&&Math.random()<.5;if(desc)nums.reverse()}
 if(n>6)st.classList.add('long');
 st.innerHTML='';
 const sq=seqTiles(st,nums,l<2,el=>good(el,'Molt bé! Els has ordenat tots!'),v=>numw(+v),(v,w)=>'Aquest és el '+numw(+v)+'. '+(desc?'Busca el més gran que queda!':'Busca el més petit que queda!'));
 const row=document.createElement('div');row.className='row';row.innerHTML=shuffle(nums).map((x,i)=>tileBtn(x,i)).join('');st.appendChild(row);
 row.querySelectorAll('.tile').forEach(b=>b.onclick=()=>sq.tap(b));
 ask(desc?'Ordena del <b>més gran</b> al <b>més petit</b>!':'Ordena del <b>més petit</b> al <b>més gran</b>!',desc?'Posa els números en ordre, del més gran al més petit!':'Posa els números en ordre, del més petit al més gran!')}


/* =====================================================================
   PANTALLES
   ===================================================================== */
const SCR=['home','acts','play','done','album'];
function show(id){SCR.forEach(s=>$('#'+s).classList.toggle('on',s===id));if(hasTTS&&id!=='play'&&id!=='done')try{speechSynthesis.cancel()}catch(e){}}
let curCat='L';
function openActs(cat){curCat=cat;$('#a-t').textContent=cat==='L'?'Lletres':'Números';
 $('#cards').innerHTML=Object.keys(ACTS).filter(k=>ACTS[k].cat===cat).map(k=>{const a=ACTS[k],v=lv(k);
  return'<button class="card" data-a="'+k+'"><div class="ci">'+a.ico+'</div><span>'+a.t+'</span>'+(a.mix?'<small>&nbsp;</small>':'<small>Nivell '+(v+1)+'</small>')+'</button>'}).join('');
 $('#cards').querySelectorAll('.card').forEach(c=>c.onclick=()=>{audio();SFX.tap();startSession(c.dataset.a)});
 show('acts');say(cat==='L'?'Juguem amb les lletres! Tria un joc.':'Juguem amb els números! Tria un joc.')}
function openAlbum(){$('#albg').innerHTML=STICKERS.map((s,i)=>i<S.stk?'<div><i>'+s[0]+'</i>'+s[1]+'</div>':'<div class="lk"><i>'+s[0]+'</i>?</div>').join('');
 $('#al-n').textContent=S.stk+' de '+STICKERS.length+' adhesius. Cada joc acabat en dona un de nou!';show('album')}
function togUI(){$('#t-snd').textContent=S.snd?'🔊':'🔇';$('#t-snd').classList.toggle('off',!S.snd);$('#t-veu').classList.toggle('off',!S.veu)}

$('#c-gini').innerHTML=catSVG('gini');$('#c-bitsi').innerHTML=catSVG('bitsi');
$('#h-gini').innerHTML=catSVG('gini');$('#h-bitsi').innerHTML=catSVG('bitsi');
$('#home .hcats').onclick=e=>{const b=e.target.closest('.catbox');if(!b)return;audio();SFX.meow();b.classList.remove('jump');void b.offsetWidth;b.classList.add('jump');
 const c=b.querySelector('.cat');c.classList.add('happy');setTimeout(()=>c.classList.remove('happy'),1200);say('Hola! Sóc la '+(b.id==='c-gini'?'Gini':'Bitsi')+'!')};
$('#go-L').onclick=()=>{audio();SFX.tap();openActs('L')};
$('#go-N').onclick=()=>{audio();SFX.tap();openActs('N')};
$('#a-back').onclick=()=>{SFX.tap();show('home')};
$('#p-home').onclick=()=>{SFX.tap();ses=null;openActs(curCat)};
$('#p-rep').onclick=()=>{audio();say(prompt)};
$('#d-menu').onclick=()=>{SFX.tap();openActs(curCat)};
$('#d-again').onclick=()=>{SFX.tap();startSession(ses.act)};
$('#t-alb').onclick=()=>{audio();SFX.tap();openAlbum()};
$('#al-back').onclick=()=>{SFX.tap();show('home')};
$('#t-snd').onclick=()=>{S.snd=S.snd?0:1;store();togUI();audio();SFX.tap()};
$('#t-veu').onclick=()=>{S.veu=S.veu?0:1;store();togUI();if(S.veu)say('Hola!');else if(hasTTS)speechSynthesis.cancel()};
const nm=$('#nm');nm.value=S.name;
nm.oninput=()=>{const v=nm.value.toUpperCase().replace(/[^A-ZÀÁÈÉÍÏÒÓÚÜÇÑ]/g,'').slice(0,10);if(nm.value!==v)nm.value=v;S.name=v;store()};
nm.onkeydown=e=>{if(e.key==='Enter')nm.blur()};
document.addEventListener('gesturestart',e=>e.preventDefault());
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('pointerdown',()=>audio(),{once:true});
togUI();
