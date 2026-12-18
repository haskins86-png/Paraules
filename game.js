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
const NUMW=['zero','un','dos','tres','quatre','cinc','sis','set','vuit','nou','deu'];
/* Paraules: [paraula, dibuix]. Afegeix-ne de noves aquí (en majúscules). */
const WORDS=[['OU','🥚'],['PA','🍞'],['ULL','👁️'],['SOL','☀️'],['GAT','🐱'],['GOS','🐶'],['NAS','👃'],['MAR','🌊'],['NEU','❄️'],['DAU','🎲'],['XAI','🐏'],
 ['POMA','🍎'],['VACA','🐮'],['PORC','🐷'],['PEIX','🐟'],['MICO','🐵'],['LLOP','🐺'],['CASA','🏠'],['FLOR','🌸'],['TREN','🚂'],['ROSA','🌹'],['RATA','🐀'],['KIWI','🥝'],['DRAC','🐉'],
 ['LLUNA','🌙'],['TIGRE','🐯'],['ZEBRA','🦓'],['ARBRE','🌳'],['COTXE','🚗'],
 ['OVELLA','🐑'],['CAVALL','🐴'],['CONILL','🐰'],['ABELLA','🐝'],['CARGOL','🐌'],['BALENA','🐳'],['PILOTA','⚽'],['POLLET','🐥'],['JIRAFA','🦒'],
 ['GRANOTA','🐸'],['GALLINA','🐔'],['ELEFANT','🐘'],['VAIXELL','⛵'],['ULLERES','👓'],['ESTRELLA','⭐']];
const fem=o=>/(es|flors)$/.test(o[2]),qn=o=>fem(o)?'Quantes':'Quants';
const OBJS=[['🍎','poma','pomes'],['🐟','peix','peixos'],['🐭','ratolí','ratolins'],['🧶','cabdell','cabdells'],['🐥','pollet','pollets'],['🌸','flor','flors'],['🍪','galeta','galetes']];
const STICKERS=[['🐶','GOS'],['🐱','GAT'],['🐭','RATOLÍ'],['🐹','HÀMSTER'],['🐰','CONILL'],['🦊','GUINEU'],['🐻','ÓS'],['🐼','PANDA'],['🐨','COALA'],['🐯','TIGRE'],
 ['🦁','LLEÓ'],['🐮','VACA'],['🐷','PORC'],['🐸','GRANOTA'],['🐵','MICO'],['🐔','GALLINA'],['🐧','PINGÜÍ'],['🐤','POLLET'],['🦆','ÀNEC'],['🦉','MUSSOL'],
 ['🐴','CAVALL'],['🦄','UNICORN'],['🐝','ABELLA'],['🦋','PAPALLONA'],['🐌','CARGOL'],['🐞','MARIETA'],['🐢','TORTUGA'],['🐙','POP'],['🦀','CRANC'],['🐠','PEIX'],
 ['🐬','DOFÍ'],['🐳','BALENA'],['🦒','GIRAFA'],['🐘','ELEFANT'],['🦔','ERIÇÓ'],['🦓','ZEBRA'],['🐑','OVELLA'],['🦜','LLORO'],['🐿️','ESQUIROL'],['🐊','COCODRIL']];
const TILE_COLORS=['#ffd96b','#ff9fbf','#8fd3ff','#9ff0c4','#c9a8ff','#ffb877'];

/* ---------- Desat ---------- */
const S=(()=>{let s={};try{s=JSON.parse(localStorage.getItem('gb1')||'{}')}catch(e){}return Object.assign({name:'',snd:1,veu:1,lv:{},stk:0},s)})();
const store=()=>{try{localStorage.setItem('gb1',JSON.stringify(S))}catch(e){}};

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
 nom:{cat:'L',t:'Munta els noms',ico:'🐱<b>N</b>',run:exNom},
 compta:{cat:'N',t:'Compta',ico:'🍎<b>3</b>',run:exCompta},
 suma:{cat:'N',t:'Suma',ico:'🍎<b>+</b>🍎',run:exSuma},
 resta:{cat:'N',t:'Resta',ico:'🧺<b>−</b>',run:exResta},
 ordena:{cat:'N',t:'Ordena els números',ico:'<b>123</b>',run:exOrdena},
 mixL:{cat:'L',t:'Barreja de lletres',ico:'🎲',mix:1},
 mixN:{cat:'N',t:'Barreja de números',ico:'🎲',mix:1}};
const lv=a=>S.lv[a]||0;

let ses=null,prompt='';
function ask(text,speak){prompt=speak||text;const b=$('#bubble');$('#btxt').innerHTML=text;b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');say(prompt)}
function good(el,msg){if(!ses||ses.lock)return;ses.lock=true;if(!ses.exMiss)ses.stars++;ses.ok[ses.i]=1;ses.i++;dots();SFX.good();hostAnim('jump');
 if(el)burstAt(el,36);const p=msg||pick(['Molt bé!','Genial!','Fantàstic!','Bravo!','Ho has fet molt bé!','Perfecte!']);$('#btxt').textContent=p;say(p);
 setTimeout(()=>{ses.lock=false;next()},1900)}
function bad(el,msg){if(!ses)return;ses.miss++;ses.exMiss++;SFX.bad();hostAnim('tilt');if(el){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')}
 const m=msg||'Gairebé! Torna-ho a provar.';say(m)}
function dots(){$('#dots').innerHTML=Array.from({length:ses.n},(_,i)=>'<i class="'+(ses.ok[i]?'ok':i===ses.i?'cur':'')+'">'+(ses.ok[i]?'★':'')+'</i>').join('')}
function startSession(act){
 const a=ACTS[act];ses={act,cat:a.cat,i:0,n:5,stars:0,miss:0,exMiss:0,ok:[],lock:false,last:null};show('play');dots();next()}
function next(){
 if(ses.i>=ses.n)return finish();
 ses.exMiss=0;let a=ses.act;
 if(ACTS[a].mix){const pool=Object.keys(ACTS).filter(k=>ACTS[k].cat===ses.cat&&!ACTS[k].mix);do{a=pick(pool)}while(a===ses.last&&pool.length>1)}
 ses.last=a;ses.cur=a;const st=$('#stage');st.innerHTML='';st.classList.remove('long');st.style.opacity=0;ACTS[a].run(st,lv(a));requestAnimationFrame(()=>{st.style.transition='opacity .25s';st.style.opacity=1});dots()}
function finish(){
 SFX.win();const st=ses.stars;
 if(!ACTS[ses.act].mix){if(ses.miss<=1)S.lv[ses.act]=Math.min(5,lv(ses.act)+1);else if(ses.miss>=8)S.lv[ses.act]=Math.max(0,lv(ses.act)-1)}
 else{const pool=Object.keys(ACTS).filter(k=>ACTS[k].cat===ses.cat&&!ACTS[k].mix);if(ses.miss<=1)pool.forEach(k=>S.lv[k]=Math.min(5,Math.max(lv(k),1)))}
 let stk='';if(S.stk<STICKERS.length){const s=STICKERS[S.stk];S.stk++;stk='<div class="stk"><i>'+s[0]+'</i><span>'+s[1]+'</span></div><p class="hint">Nou adhesiu per al teu àlbum!</p>';setTimeout(()=>say('Molt bé! Nou adhesiu: '+s[1].toLowerCase()+'!'),900)}
 else setTimeout(()=>say('Molt bé! Has completat tot l\u2019àlbum!'),900);
 store();
 $('#d-t').textContent=st>=5?'Perfecte!':st>=3?'Molt bé!':'Bona feina!';
 $('#d-s').innerHTML=Array.from({length:5},(_,i)=>'<span class="'+(i<st?'':'no')+'" style="animation-delay:'+(i*.15)+'s">★</span>').join('');
 $('#d-k').innerHTML=stk;show('done');setTimeout(()=>confetti(innerWidth/2,innerHeight*.4,120,3),500)}

/* ---------- Peces reutilitzables ---------- */
function tileBtn(ch,i,cls){return'<button class="tile '+(cls||'')+'" style="--c:'+TILE_COLORS[i%TILE_COLORS.length]+'" data-v="'+ch+'">'+ch+'</button>'}
function fly(from,to,html){return new Promise(res=>{const a=from.getBoundingClientRect(),b=to.getBoundingClientRect(),f=document.createElement('div');
 f.className='fly';f.innerHTML=html;Object.assign(f.style,{left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px',fontSize:getComputedStyle(from).fontSize});
 document.body.appendChild(f);requestAnimationFrame(()=>requestAnimationFrame(()=>{f.style.transform='translate('+(b.left+b.width/2-a.left-a.width/2)+'px,'+(b.top+b.height/2-a.top-a.height/2)+'px) scale('+Math.min(1.2,b.width/a.width)+')'}));
 setTimeout(()=>{f.remove();res()},560)})}
function answers(st,correct,opts,onOk,say0){
 const row=document.createElement('div');row.className='ans';row.innerHTML=shuffle(opts).map((n,i)=>tileBtn(n,i)).join('');st.appendChild(row);
 row.querySelectorAll('.tile').forEach(b=>b.onclick=()=>{if(ses.lock)return;audio();const v=b.dataset.v;
  if(v==String(correct)){b.classList.add('ok');SFX.pop(4);onOk&&onOk(b);good(b)}else{bad(b,say0?say0(v):null)}})}
function numOpts(n,min,max){const s=new Set([n]);let tries=0;while(s.size<3&&tries++<50){const d=n+pick([-2,-1,1,2]);if(d>=min&&d<=max)s.add(d)}while(s.size<3)s.add(s.size+n+1);return[...s]}
function letterOpts(target,k,pool){const s=new Set([target]);const src=shuffle((pool||ALPHA).split('')).concat(shuffle(ALPHA.split('')));for(const c of src){if(s.size>=k)break;s.add(c)}return[...s]}
function wordsBy(l){const max=[3,4,5,6,7,8][Math.min(5,l)],min=l>=3?4:1;return WORDS.filter(w=>w[0].length<=max&&w[0].length>=min)}
/* Objectes per comptar, col·locats de 5 en 5 (com un marc de deu) */
function objsHTML(n,e,cols){return'<div class="objs" style="grid-template-columns:repeat('+(cols||Math.min(5,n))+',auto)">'+Array.from({length:n},()=>'<button class="ob">'+e+'</button>').join('')+'</div>'}
function countable(box){let c=0;box.querySelectorAll('.ob').forEach(o=>o.onclick=()=>{if(o.querySelector('b')||o.classList.contains('ghost'))return;c++;o.insertAdjacentHTML('beforeend','<b>'+c+'</b>');SFX.pop(c);say(NUMW[c]||String(c))})}

/* ---------- LLETRES ---------- */
function exTroba(st,l){
 const pool=l<1?'AEIOU':l<2?'AEIOUMPSLT':l<3?'AEIOUMPSLTGCNRBD':ALPHA,t=pick(pool),k=Math.min(6,3+l);
 st.innerHTML='<div class="pic" style="animation:none">🔍</div><div class="hint">Escolta i toca la lletra</div>';
 const row=document.createElement('div');row.className='row';row.innerHTML=shuffle(letterOpts(t,k,pool)).map((c,i)=>tileBtn(c,i)).join('');st.appendChild(row);
 ask(l<2?'On és la lletra <b>'+t+'</b>?':'On és la lletra… 🔊 ?','On és la lletra '+LN[t]+'?');
 row.querySelectorAll('.tile').forEach(b=>b.onclick=()=>{if(ses.lock)return;const v=b.dataset.v;if(v===t){b.classList.add('ok');good(b,'Molt bé! És la '+LN[t]+'!')}else bad(b,'Aquesta és la '+LN[v]+'. Busca la '+LN[t]+'!')})}
function exInicial(st,l){
 const w=pick(wordsBy(l+1)),word=w[0],t=word[0];
 st.innerHTML='<div class="pic">'+w[1]+'</div>'+(l<3?'<div class="row">'+word.split('').map((c,i)=>'<div class="slot '+(i?'fixed':'next')+'">'+(i?c:'')+'</div>').join('')+'</div>':'<div class="row"><div class="slot next"></div><div class="wordline">…</div></div>');
 ask('Amb quina lletra comença <b>'+word+'</b>?','Amb quina lletra comença '+word+'?');
 const opts=letterOpts(t,3,'AEIOUMPSLTGCNRBD');
 answers(st,t,opts,()=>{const s=st.querySelector('.slot');s.textContent=t;s.className='slot fill';say(word)},v=>'Aquesta és la '+LN[v]+'. '+word+' comença amb la '+LN[t]+'!')}
function exCompleta(st,l){
 const w=pick(wordsBy(l+1).filter(x=>x[0].length>=2)),word=w[0];let mi=rnd(0,word.length-1);
 st.innerHTML='<div class="pic">'+w[1]+'</div><div class="row">'+word.split('').map((c,i)=>'<div class="slot '+(i===mi?'next':'fixed')+'">'+(i===mi?'':c)+'</div>').join('')+'</div>';
 ask('Quina lletra falta a <b>'+word.split('').map((c,i)=>i===mi?'_':c).join('')+'</b>?','Quina lletra falta a '+word+'?');
 answers(st,word[mi],letterOpts(word[mi],3+(l>=3?1:0)),()=>{const s=st.querySelectorAll('.slot')[mi];s.textContent=word[mi];s.className='slot fill';setTimeout(()=>say(word),300)},v=>'Aquesta és la '+LN[v]+'. Torna-ho a provar!')}
function buildWord(st,word,pic,guide,extra,label){
 if(word.length+(extra?1:0)>6)st.classList.add('long');
 st.innerHTML=(pic?'<div class="pic">'+pic+'</div>':'')+'<div class="row slots">'+word.split('').map((c,i)=>'<div class="slot'+(guide?' guide':'')+(i?'':' next')+'">'+(guide?c:'')+'</div>').join('')+'</div>';
 let letters=word.split('');if(extra)letters.push(pick(ALPHA.split('').filter(c=>!word.includes(c))));
 const row=document.createElement('div');row.className='row';row.innerHTML=shuffle(letters).map((c,i)=>tileBtn(c,i)).join('');st.appendChild(row);
 let pos=0;const slots=st.querySelectorAll('.slot');
 row.querySelectorAll('.tile').forEach(b=>b.onclick=async()=>{if(ses.lock||b.classList.contains('gone'))return;const v=b.dataset.v;
  if(v===word[pos]){const s=slots[pos];pos++;b.classList.add('gone');SFX.whoosh();say(LN[v]||v);if(slots[pos])slots[pos].classList.add('next');s.classList.remove('next');
   await fly(b,s,v);s.textContent=v;s.className='slot fill';SFX.pop(pos);
   if(pos===word.length){good(st.querySelector('.slots'),'Molt bé! '+label+'!')}}
  else bad(b,'Aquesta és la '+(LN[v]||v)+'. Busca la '+(LN[word[pos]]||word[pos])+'!')})}
function exMunta(st,l){const w=pick(wordsBy(l));ask('Munta la paraula <b>'+w[0]+'</b>!','Munta la paraula '+w[0]+'!');buildWord(st,w[0],w[1],l<2,l>=2,w[0])}
function exNom(st,l){
 const names=['GINI','BITSI'];if(S.name)names.push(S.name,S.name);
 let n=pick(names);if(ses&&ses.lastName===n)n=pick(names);if(ses)ses.lastName=n;
 const pic=n==='GINI'?catMini('gini'):n==='BITSI'?catMini('bitsi'):'🧒';
 ask('Munta el nom <b>'+n+'</b>!','Munta el nom '+n+'!');buildWord(st,n,pic,l<3,l>=3,n)}
function catMini(k){return'<span style="display:inline-block;width:1.1em">'+catSVG(k).replace(/<em>.*<\/em>/,'')+'</span>'}

/* ---------- NÚMEROS ---------- */
function exCompta(st,l){
 const max=Math.min(10,5+l),n=rnd(Math.min(2,max),max),o=pick(OBJS);
 st.innerHTML=objsHTML(n,o[0])+'<div class="hint">Toca\u2019ls per comptar</div>';countable(st);
 ask(qn(o)+' <b>'+o[2]+'</b> hi ha?',qn(o)+' '+o[2]+' hi ha?');
 answers(st,n,numOpts(n,1,10),null,v=>'Gairebé! Compta-les tocant-les una a una.')}
function exSuma(st,l){
 const tot=rnd(2,Math.min(10,4+l)),a=rnd(1,tot-1),b=tot-a,o=pick(OBJS);
 st.innerHTML='<div class="plates"><div class="plate">'+objsHTML(a,o[0],3)+'</div><div class="op">+</div><div class="plate">'+objsHTML(b,o[0],3)+'</div></div>'+
  '<div class="eq"><span>'+a+'</span>+<span>'+b+'</span>=<span class="q">?</span></div>';countable(st);
 ask(a+' '+(a>1?o[2]:o[1])+' i '+b+' més.<br>Quant'+(o[2].endsWith('es')||o[2]==='flors'?'es':'s')+' n\u2019hi ha en total?',NUMW[a]+' '+(a>1?o[2]:o[1])+' i '+NUMW[b]+' més. Quantes n\u2019hi ha en total?');
 answers(st,tot,numOpts(tot,1,10),()=>{st.querySelector('.q').textContent=tot;st.querySelector('.q').classList.remove('q');const p=st.querySelectorAll('.plate');p[0].style.transform='translateX(30%)';p[1].style.transform='translateX(-30%)'},
  ()=>'Gairebé! Compta-les totes juntes.')}
async function exResta(st,l){
 const n=rnd(3,Math.min(10,5+l)),m=rnd(1,n-1),left=n-m,who=pick(['Gini','Bitsi']),o=l<2?OBJS[0]:pick(OBJS.slice(0,3));
 st.innerHTML=objsHTML(n,o[0])+'<div class="eq" style="visibility:hidden"><span>'+n+'</span>−<span>'+m+'</span>=<span class="q">?</span></div>'+
  '<div class="basket"><div class="in"></div><div class="bk">🧺</div></div>';
 const myS=ses;ask('Hi ha <b>'+n+'</b> '+o[2]+'.','Hi ha '+NUMW[n]+' '+o[2]+'.');
 await sleep(2000);if(ses!==myS||!st.isConnected)return;
 ask('La '+who+' se n\u2019emporta <b>'+m+'</b>!','La '+who+' se n\u2019emporta '+NUMW[m]+'!');
 const obs=[...st.querySelectorAll('.ob')],bk=st.querySelector('.in');
 for(let i=0;i<m;i++){const ob=obs[n-1-i];const tgt=document.createElement('span');tgt.textContent=o[0];tgt.style.opacity=0;bk.appendChild(tgt);SFX.whoosh();
  fly(ob,tgt,o[0]).then(()=>{tgt.style.opacity=1});ob.classList.add('ghost');await sleep(450);if(!st.isConnected)return}
 await sleep(500);if(ses!==myS||!st.isConnected)return;
 st.querySelector('.eq').style.visibility='visible';countable(st);
 ask(qn(o)+' en queden?',NUMW[n]+' menys '+NUMW[m]+'. '+qn(o)+' en queden?');
 answers(st,left,numOpts(left,0,10),()=>{const q=st.querySelector('.q');q.textContent=left;q.classList.remove('q')},()=>'Gairebé! Compta les que queden de colors.')}
function exOrdena(st,l){
 const n=Math.min(10,4+l),nums=Array.from({length:n},(_,i)=>i+1);
 if(n>6)st.classList.add('long');
 st.innerHTML='<div class="row slots">'+nums.map((x,i)=>'<div class="slot'+(l<2?' guide':'')+(i?'':' next')+'">'+(l<2?x:'')+'</div>').join('')+'</div>';
 const row=document.createElement('div');row.className='row';row.innerHTML=shuffle(nums).map((x,i)=>tileBtn(x,i)).join('');st.appendChild(row);
 ask('Posa els números en ordre: <b>1, 2, 3…</b>','Posa els números en ordre. Comença per l\u2019u!');
 let pos=0;const slots=st.querySelectorAll('.slot');
 row.querySelectorAll('.tile').forEach(b=>b.onclick=async()=>{if(ses.lock||b.classList.contains('gone'))return;const v=+b.dataset.v;
  if(v===pos+1){const s=slots[pos];pos++;b.classList.add('gone');say(NUMW[v]);s.classList.remove('next');if(slots[pos])slots[pos].classList.add('next');
   await fly(b,s,v);s.textContent=v;s.className='slot fill';SFX.pop(pos);if(pos===n)good(st.querySelector('.slots'),'Molt bé! Has comptat fins al '+NUMW[n]+'!')}
  else bad(b,'Aquest és el '+NUMW[v]+'. Busca el '+NUMW[pos+1]+'!')})}

/* =====================================================================
   PANTALLES
   ===================================================================== */
const SCR=['home','acts','play','done','album'];
function show(id){SCR.forEach(s=>$('#'+s).classList.toggle('on',s===id));if(hasTTS&&id!=='play'&&id!=='done')try{speechSynthesis.cancel()}catch(e){}}
let curCat='L';
function openActs(cat){curCat=cat;$('#a-t').textContent=cat==='L'?'Lletres':'Números';
 $('#cards').innerHTML=Object.keys(ACTS).filter(k=>ACTS[k].cat===cat).map(k=>{const a=ACTS[k],v=lv(k);
  return'<button class="card" data-a="'+k+'"><div class="ci">'+a.ico+'</div><span>'+a.t+'</span>'+(a.mix?'<small>&nbsp;</small>':'<small>'+'●'.repeat(v)+'○'.repeat(5-v)+'</small>')+'</button>'}).join('');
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
