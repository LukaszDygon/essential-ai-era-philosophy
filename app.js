{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const tick=(at,on,t)=>`<button class="tick" ${at} aria-pressed="${!!on}"><i></i><span>${t}</span></button>`;
const gbp=n=>'£'+Math.round(n).toLocaleString('en-GB');
const KEY='hours-unlanded-3';
const week0=()=>Array.from({length:112},(_,i)=>{const h=i/7|0;return h<1?'rest':h<2||h===5||h===11?'care':h>12?'feed':h%3===0?'rest':'feed'});
const fresh=()=>({light:[8,6,5,5,6,7],only:[1,0,0,0,0,0],snuffed:false,costs:COSTS.map(c=>[c[1],c[2]]),store:100000,earn:0,ret:0,crash:0,fam:3,others:0,lab:LABOURS.map(l=>[l[7],l[3],l[4]]),first:5,week:week0(),
 acts:[{n:'Fixing things',g:[1,1,1]},{n:'Cooking for people',g:[1,1,1]},{n:'Posting online',g:[1,1,0]}],practice:null,
 holds:[{n:'Employer',v:[1,1,1]},{n:'Landlord or lender',v:[0,1,1]},{n:'Cloud and email account',v:[1,1,1]},{n:'Phone company',v:[0,0,1]}],me:['','',''],x:{pick:[],go:0,out:[],cost:{},q:0,own:'',ans:{}},seats:['','',''],edits:{},seen:{}});
let S=fresh(); try{const o=JSON.parse(localStorage.getItem(KEY)); if(o&&o.week&&o.week.length===112) S={...S,...o}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};

/* ---------- page ---------- */
const rev='<h3>Revision</h3><p>Try to answer each question before you open it. You’ll remember far more that way than by reading the chapters again.</p><div class="recipes rev"></div>';
const SELF=[['Long before any of this, I was somebody who…','I’ve always been somebody who'],['People come to me when…','People come to me when'],['Even if there’s a quicker way, I’ll go on…','Even if there’s a quicker way, I’ll go on']];
const FIELD={
matins:`<h3>The candles</h3><p>Slide each one to match how much of it you get from work. If there’s one you could only ever get from an employer, put a cross in the box under it.</p><div id="candles"></div><div class="row" style="margin-top:24px"><button id="snuff" class="go"></button></div><p class="out" id="mOut" aria-live="polite"></p>`,
lauds:rev,
prime:`<div class="two"><div><h3>What a month costs</h3><p>Put your own figures in, and take the cross off anything you could do without.</p><ul class="list" id="ledger"></ul></div><div class="barn"><h3>How long it would last</h3><span class="big" id="yrs"></span><div class="sacks" id="sacks" aria-hidden="true"></div><p id="pOut" aria-live="polite"></p><div id="psl"></div></div></div><p class="small" style="margin-top:24px">This is a rough sum, so don’t treat it as financial advice. It’s in today’s prices. For sharing, it assumes a home for four costs about twice as much as a home for one, which is the usual rough rule. Anything you save in the next chapter has already been taken off.</p>`,
labours:`<h3>What could your house take on?</h3><p>Put a cross by anything you’d try. The money and hours are rough guesses, so change them once you know better.</p><div class="two" id="lw"><ul class="list" id="labs"></ul><div class="barn"><span class="big" id="lh"></span><p id="labOut" aria-live="polite"></p><div class="stats"><div class="small"><b id="ls"></b>saved a month</div><div class="small"><b id="lu"></b>to set up</div><div class="small"><b id="lr"></b>earned per hour</div></div><p id="labWhy"></p></div></div>`,
terce:`<h3>A week</h3><p>Pick a pattern, then tap the hours you want to change or drag across them.</p><div class="row" id="brushes" role="group" aria-label="Kinds of time" style="margin-bottom:18px"></div><div class="two"><div><div id="week"></div><div class="row" style="margin-top:14px"><button id="wreset">Start the week again</button></div></div><div><h3>And the candles?</h3><div id="needs" aria-live="polite"></div><p class="small" style="margin-top:14px">These numbers are only guesses. Trust your own judgement over them.</p></div></div>`,
sext:`<h3>Three questions</h3><p>Which of these would you still do? The first few are only examples, so take them out and put in your own.</p><ul class="list" id="acts"></ul><form class="row" id="addAct" style="margin-top:18px"><label for="newAct" class="ui">Something you do</label><input type="text" id="newAct" maxlength="50" style="flex:1 1 200px"><button class="go">Add it</button></form><p class="out" id="sOut" aria-live="polite"></p>`,
none:rev,
vespers:`<h3>Who has a hold on you?</h3><p>Put a cross by whatever’s true. Take people out and add your own.</p><ul class="list" id="holds"></ul><form class="row" id="addHold" style="margin-top:18px"><label for="newHold" class="ui">Someone you depend on</label><input type="text" id="newHold" maxlength="40" style="flex:1 1 180px"><button class="go">Add</button></form><p id="vOut" class="out" aria-live="polite"></p>`,
habit:`<h3>Who you are without it</h3><p>Finish these three without mentioning your job, what you’ve lost, or any kind of machine.</p><div class="selves">${SELF.map(([q],i)=>`<label for="self${i}">${q}</label><textarea id="self${i}" data-me="${i}" rows="2" maxlength="200"></textarea>`).join('')}</div><p class="out" id="hOut" aria-live="polite"></p>`,
examen:`<div id="vals"></div>`,
compline:`<div class="np"><h3>Who will you invite to dinner?</h3><p>Three names will do. They stay on this device and aren’t sent anywhere.</p><div class="seats" id="seats"></div></div><h3>My rules</h3><ul id="rule"></ul>`};
const cap=([t,u,n])=>`<figcaption>${n} <a href="${u}" target="_blank" rel="noopener">${t}</a>.</figcaption>`;
const voice=([q,who,s,n])=>`<blockquote>${q}<footer>${who.startsWith('Stanford')?`<a href="${SEP(s)}" target="_blank" rel="noopener">${who}</a>`:`${who}. <a href="${SEP(s)}" target="_blank" rel="noopener">Quoted in the Stanford Encyclopedia</a>`}${n?`<span>${n}</span>`:''}</footer></blockquote>`;
const ps=a=>a.map(t=>`<p>${t}</p>`).join('');
const cards=(t,a)=>`<h3>${t}</h3><ol class="cards">${a.map(x=>`<li>${x}</li>`).join('')}</ol>`;
const cases=(t,a)=>`<h3>${t}</h3><div class="recipes rev">${a.map(([q,x])=>`<details><summary>${q}</summary><p>${x}</p></details>`).join('')}</div>`;
const broken=()=>`<h3>Some notes on each</h3><p>Open whichever one you’re starting with and leave the others shut for now.</p><div class="recipes">${BREAK.map(([n,m,s,k,g])=>`<details><summary>${n}</summary><dl><dt>Mostly it’s about</dt><dd>${m}</dd><dt>To begin</dt><dd>${s}</dd><dt>Leave alone</dt><dd>${k}</dd><dt>You’re there when</dt><dd>${g}</dd></dl></details>`).join('')}</div>`;
$('#main').innerHTML=`<section id="cover"><div class="wrap open"><figure class="pic"><img src="img/cover.webp" alt="Woodcut: an old ploughman follows his plough at sunset while Death whips the horses">${cap(["Hans Holbein, The Ploughman, about 1526","https://clevelandart.org/art/1929.168","An old man ploughs at sunset while Death drives the horses."])}</figure><div><h1 tabindex="-1">You don’t own the castle</h1><p class="sub">A guide to living well anyway</p>${voice(["As for me, I love life and cultivate it as God has been pleased to grant it to us.","Michel de Montaigne, Essays","montaigne",""])}<p>The machines that are taking over paid work belong to a small number of people, and you aren’t one of them. Nobody asked you about it. Your job is less safe than you were brought up to expect, and so is everything you’ve saved.</p><p>You’ll be told to run faster. Learn the new tools, work the weekends, beat the others. A few people will win that way, and they’ll be held up to the rest of us as proof. There are far more runners than prizes, and you have a family, and children can’t eat the hope of a prize.</p><p>There’s older advice than that. For most of history nearly everybody lived under somebody richer, and some of them refused to be made small by it. Epicurus lived on bread and water and said he was happy. Jane Addams spent most of her life among poor families in Chicago and wrote down what helped. They worked out how much is enough, what a day is for and who to share it with, and you can use all of it this week.</p><p>The eleven chapters follow a monk’s day, from the prayers in the middle of the night to the last ones before bed. Read them in order if you can, because your answers carry over from one to the next, and the last chapter turns them into a set of rules for your own house.</p><p class="small">An AI called Claude wrote this, for one person who asked for it. The quotations belong to the people named beside them, and the pictures were cut in wood by hand about five hundred years ago.</p><div class="row"><button class="go" data-to="matins">${Object.keys(S.seen).length?'Carry on':'Begin'}</button></div></div></div></section>`+
HOURS.map((h,i)=>`<section id="${h.id}" hidden><div class="wrap open"><figure class="pic"><img src="img/${h.id}.webp" alt="${esc(h.alt)}" loading="lazy">${cap(h.art)}</figure><div><div class="hname">${h.name}</div><h2 tabindex="-1">${h.q}</h2>${ps(h.story)}</div></div><div class="wrap epi">${voice(h.voices[0])}</div><div class="wrap after chap"><div><h3>${h.h1}</h3>${ps(h.problem)}</div><div><h3>${h.h2}</h3>${ps(h.turn)}</div></div><div class="field"><div class="wrap">${FIELD[h.id]}</div></div><div class="wrap steps">${h.steps?cards(...h.steps):h.cases?cases(...h.cases):broken()}</div><div class="wrap other"><h3>On the other hand</h3><p>${h.against}</p></div><div class="wrap voices">${h.voices.slice(1).map(voice).join('')}</div><div class="wrap next row">${i<HOURS.length-1?`<button class="go" data-to="${HOURS[i+1].id}">Next: ${HOURS[i+1].q}</button>`:`<button class="go" id="print">Print my rules</button><button class="x" id="wipe">Clear my answers</button>`}</div></section>`).join('');

/* ---------- the arc ---------- */
const N=HOURS.length-1, X=i=>6+i*88/N, Y=i=>{const t=(i-N/2)/(N/2);return 9+26*t*t};
$('#arc').innerHTML=`<svg viewBox="0 0 100 92" preserveAspectRatio="none" aria-hidden="true"><path d="M0 ${Y(-.5)+9}${Array.from({length:46},(_,k)=>{const i=-.5+k*.2;return` L${X(i)} ${Y(i)+9}`}).join('')} L100 ${Y(N+.5)+9}" fill="none" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg><div id="sun"></div><button class="home" data-to="cover" aria-label="You don’t own the castle: back to the cover">You don’t own the castle</button>`+HOURS.map((h,i)=>`<button data-to="${h.id}" aria-label="${h.name}" style="left:${X(i)}%;top:${Y(i)}px">${h.name}</button>`).join('');
const go=(id,focus)=>{const i=HOURS.findIndex(h=>h.id===id); if(i<0)id='cover';
 document.body.dataset.h=id; $$('main>section').forEach(s=>s.hidden=s.id!==id);
 $$('#arc button').forEach(b=>b.dataset.to===id?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 const s=$('#sun'); s.style.left=i<0?'-10%':X(i)+'%'; s.style.top=(i<0?60:Y(i))+'px'; 
 if(i>=0){S.seen[id]=1;save();R[id]()} scrollTo({top:0,behavior:'instant'}); if(focus)$('h1,h2',$('#'+id)).focus({preventScroll:true})};
document.addEventListener('click',e=>{const b=e.target.closest('[data-to]'); if(b){const h='#'+b.dataset.to; if(location.hash===h)go(b.dataset.to,1); else location.hash=h}});
addEventListener('hashchange',()=>go(location.hash.slice(1),1));

/* ---------- sums ---------- */
const costs=()=>{const k=Math.sqrt(S.fam/(S.fam+S.others));return S.costs.map(([v,on],i)=>on?v*(COSTS[i][3]?k:1):0)};
// a labour can never save more than the cost it acts on
const labour=()=>{const c=costs(),cut=c.map(()=>0);let extra=0,h=0,up=0;S.lab.forEach(([on,s,hr],i)=>{if(!on)return;h+=hr;up+=LABOURS[i][5];const t=LABOURS[i][6];if(t<0||s<0)extra-=s;else cut[t]+=s});
 const saved=cut.reduce((a,s,i)=>a+Math.min(s,c[i]),0)-extra;return{base:c.reduce((a,b)=>a+b,0),saved,h,up,capped:cut.some((s,i)=>s>c[i])}};
const need=()=>{const l=labour();return l.base-l.saved};
const years=(gap=need()-S.earn,up=labour().up)=>{ if(gap<=0)return Infinity; const w=Math.max(0,S.store-up)*(1-S.crash/100), r=Math.pow(1+S.ret/100,1/12)-1; if(r===0)return w/gap/12; if(w*r>=gap)return Infinity; return -Math.log(1-w*r/gap)/Math.log(1+r)/12};
const yt=y=>y===Infinity?'It holds':y>=100?'100+ years':y<1?Math.round(y*12)+' months':(y<20?y.toFixed(1):Math.round(y))+' years';
const passes=a=>a.g.every(Boolean);
const survivors=()=>S.acts.filter(passes);
const practice=()=>survivors().find(a=>a.n===S.practice);
const total=k=>S.week.filter(x=>x===k).length;
const shape=()=>{let n=0;for(let h=0;h<16;h++){const d=S.week.slice(h*7,h*7+7);for(const k of['care','make','act','paid'])if(d.filter(x=>x===k).length>=5){n++;break}}return n};
const goods=()=>{const t=Object.fromEntries(BRUSH.map(b=>[b[0],total(b[0])]));return{wage:[t.paid>=8,'8 paid hours',t.paid],mastery:[t.make>=10,'10 hours of making',t.make],use:[t.care+t.act>=14,'14 hours of care or action',t.care+t.act],company:[t.act>=8,'8 hours with others',t.act],standing:[t.act>=4&&t.make>=6,'6 hours making and 4 with others',Math.min(t.make,6)+Math.min(t.act,4)],shape:[shape()>=3,'3 hours kept the same on 5 days',shape()]}};
const grip=h=>h.v.reduce((a,b)=>a+b,0);

/* ---------- hours ---------- */
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a.at(-1);
const R={
matins(){ $('#candles').innerHTML=GOODS.map((g,i)=>`<div class="candle"><div class="stage"><div class="flame"></div><div class="wax"></div></div><b>${g[1]}</b><span class="small">${g[2]}</span><input type="range" min="0" max="10" data-l="${i}" value="${S.light[i]}" aria-label="${g[1]}: how much your job gives you">${tick(`data-o="${i}"`,S.only[i],"only from an employer")}</div>`).join(''); mDraw()},
lauds(){ revise('lauds')},
prime(){ $('#ledger').innerHTML=COSTS.map((c,i)=>`<li><input type="checkbox" id="c${i}" data-c="${i}" ${S.costs[i][1]?'checked':''}><label for="c${i}">${c[0]}</label><input type="number" min="0" step="5" data-n="${i}" value="${S.costs[i][0]}" aria-label="${c[0]}, pounds a month"></li>`).join('');
 $('#psl').innerHTML=[['fam','People in your household',1,8,1],['others','Others who’d share the roof',0,8,1],['earn','Your household still earns, each month',0,5000,50],['store','In the store',0,500000,5000],['ret','Growth, after prices rise',0,6,.5],['crash','A crash takes',0,80,5]].map(s=>`<label class="sl"><span>${s[1]} <b></b></span><input type="range" data-s="${s[0]}" min="${s[2]}" max="${s[3]}" step="${s[4]}" value="${S[s[0]]}"></label>`).join(''); $('#sacks').innerHTML='<i></i>'.repeat(100); pDraw()},
labours(){ $('#labs').innerHTML=LABOURS.map((l,i)=>`<li>${i&&LABOURS[i-1][0]===l[0]?'':`<h3>${l[0]}</h3>`}<input type="checkbox" id="b${i}" data-lb="${i}" ${S.lab[i][0]?'checked':''}><label for="b${i}"><b>${l[1]}</b><span class="small">${l[2]}${l[5]?` About ${gbp(l[5])} to start.`:''}</span></label><div class="nums"><label class="small">£ saved a month<input type="number" step="5" data-ls="${i}" value="${S.lab[i][1]}" aria-label="${l[1]}: pounds saved a month"></label><label class="small">Hours a week<input type="number" min="0" step=".5" data-lt="${i}" value="${S.lab[i][2]}" aria-label="${l[1]}: hours a week"></label>${tick(`data-f="${i}"`,S.first===i,"learn this first")}</div></li>`).join(''); labDraw()},
terce(){ $('#brushes').innerHTML=BRUSH.map(b=>`<button class="brush" data-b="${b[0]}" aria-pressed="${b[0]===brush}" ><i class="h-${b[0]}"></i><span>${b[1]}</span></button>`).join('');
 const D=['Mon','Tue','Wed','Thu','Fri','Sat','Sun']; $('#week').innerHTML='<span></span>'+D.map(d=>`<span style="height:26px">${d}</span>`).join('')+Array.from({length:16},(_,h)=>`<span>${h+7}</span>`+D.map((d,j)=>`<button data-w="${h*7+j}" data-lab="${d} ${h+7}:00" tabindex="${h+j?-1:0}"></button>`).join('')).join(''); wDraw()},
sext(){ sDraw()}, none(){ revise('none')}, vespers(){ vDraw()},
habit(){ $$('[data-me]').forEach((t,i)=>t.value=S.me[i]); hSay()},
examen(){ xDraw()},
compline(){ $('#seats').innerHTML=S.seats.map((n,i)=>`<input type="text" id="seat${i}" data-seat="${i}" maxlength="40" value="${esc(n)}" aria-label="Person ${i+1}">`).join(''); cDraw()}
};
function mDraw(){ $$('.candle').forEach((c,i)=>{const dead=S.snuffed&&S.only[i]; c.classList.toggle('out0',!!dead||!S.light[i]); $('.flame',c).style.height=S.light[i]*10+6+'px'; $('[data-o]',c).setAttribute('aria-pressed',!!S.only[i])});
 $('#snuff').textContent=S.snuffed?'Put it back':'Take the job away';
 const lost=GOODS.filter((g,i)=>S.only[i]&&S.light[i]).map(g=>g[1].toLowerCase()), kept=GOODS.filter((g,i)=>!S.only[i]&&S.light[i]).map(g=>g[1].toLowerCase());
 $('#mOut').textContent=!S.snuffed?'':!lost.length?'You haven’t marked anything as coming only from an employer, not even the wage. If that’s true, you can afford to lose this job.':!kept.length?'Everything went out. Your whole life is resting on one job, so start with whichever candle would be easiest to light somewhere else.':`Gone: ${list(lost)}. You’ve still got ${list(kept)}, but no employer will be arranging ${kept.length>1?'them':'it'} for you.${S.only[0]?' We’ll deal with the wage in Prime.':''}`}
function pDraw(){ const n=need(), y=years(), fmt={fam:v=>v,others:v=>v,earn:gbp,store:gbp,ret:v=>v+'% a year',crash:v=>v+'% of it'};
 $$('#psl .sl').forEach(l=>{const k=$('input',l).dataset.s;$('b',l).textContent=fmt[k](S[k])}); $$('#ledger>li').forEach((li,i)=>li.classList.toggle('off',!S.costs[i][1]));
 $('#yrs').textContent=yt(y); const f=y===Infinity?100:Math.min(100,Math.round(y*2)); $$('#sacks i').forEach((s,i)=>s.classList.toggle('no',i>=f));
 const gap=n-S.earn, y2=years(gap-100);
 $('#pOut').textContent=gap<=0?`Your household needs ${gbp(n)} a month and earns ${gbp(S.earn)}. You wouldn’t have to touch the store at all.`:`Your household needs ${gbp(n)} a month. ${y===Infinity?'The growth covers the difference, for as long as there is any.':`Needing £100 less, or earning £100 more, ${y2===Infinity?'would mean the store never empties':`adds ${y2-y<1?(m=>m+(m===1?' month':' months'))(Math.max(1,Math.round((y2-y)*12))):(y2-y).toFixed(1)+' years'}`}.`} Each sack is six months.${S.others?' ':' You haven’t tried sharing the house yet.'}`; save()}
function labDraw(){ const l=labour(), rate=l.h?l.saved/(l.h*52/12):0, before=years(l.base-S.earn,0), after=years();
 $$('#labs>li').forEach((li,i)=>{li.classList.toggle('on',!!S.lab[i][0]);const b=$('[data-f]',li);b.setAttribute('aria-pressed',S.first===i)});
 $('#lh').textContent=l.h+(l.h===1?' hour':' hours'); $('#ls').textContent=(l.saved<0?'−':'')+gbp(Math.abs(l.saved)); $('#lu').textContent=gbp(l.up); $('#lr').textContent=(rate<0?'−':'')+'£'+Math.abs(rate).toFixed(2);
 $('#labOut').textContent=`a week, between all of you. The store would last ${yt(after)} where it was ${yt(before)}.`+(l.h>35?' That’s a full-time job. Take something off the list.':'')+(l.capped?' I’ve capped one of the savings, since you can’t save more on a thing than you spend on it.':'');
 $('#labWhy').textContent='If you can earn more than that per hour elsewhere, do that and pay someone. If you can’t, this is the best-paid work you’ve got, and nobody can sack you from it.'}
let brush='make',painting=false,held=null; // held: a touched hour, painted only once we know it isn't a scroll
const lab=k=>BRUSH.find(b=>b[0]===k)[1];
function cell(b){const k=S.week[+b.dataset.w];b.className='h-'+k;b.setAttribute('aria-label',b.dataset.lab+', '+lab(k))}
function wDraw(){ $$('#week button').forEach(cell); nd()}
function nd(){ const g=goods(); $('#needs').innerHTML=GOODS.map((x,i)=>{const[ok,t,v]=g[x[0]];return`<div class="need"><b>${x[1]}</b><b>${ok?'Lit':'Dark'}</b><small>Needs about ${t}. You have ${v}.${!ok&&S.light[i]>=7?' This was one of your brighter ones at work.':''}</small></div>`}).join('')+`<p style="margin-top:16px">The jobs you picked in Labours come to ${labour().h} hours a week between you. There are ${total('care')} hours of that sort of thing here.</p>`}
const paint=b=>{if(!b||S.week[+b.dataset.w]===brush)return;S.week[+b.dataset.w]=brush;cell(b);nd()};
function sDraw(){ const G=['if nobody paid you','if a machine did it better','if nobody ever saw it'];
 $('#acts').innerHTML=`<li class="ghead ui"><span>Would you still do it…</span>${G.map(()=>'<span></span>').join('')}<span></span></li>`+S.acts.map((a,i)=>`<li><b>${esc(a.n)}</b>${G.map((t,j)=>`${tick(`data-a="${i}" data-j="${j}"`,a.g[j],t)}`).join('')}<div class="row">${passes(a)?`${tick(`data-pr="${i}"`,S.practice===a.n,"this is the one")}`:''}<button class="x" data-del="${i}" aria-label="Take out ${esc(a.n)}">take out</button></div></li>`).join('');
 const s=survivors(), p=practice(); $('#sOut').textContent=p?`You’ve chosen “${p.n}”. It will be in your rules at the end.`:s.length?`${s.length} of the ${S.acts.length} come through all three. Choose the one you’d miss most.`:'Nothing has passed yet, and that’s common. Think about what you did for fun when you were eleven, before anyone was marking it.'}
const REV={gap:()=>{const g=need()-S.earn;return g>0?`${gbp(g)}, going by your figures in Prime. That’s the amount to compete for. Anything above it is up to you.`:'Nothing, going by your figures in Prime. Your household already earns what it needs.'},
 skill:()=>`You chose this: ${LABOURS[S.first][1].toLowerCase()}. Have you asked anybody to show you yet?`,
 practice:()=>practice()?`You chose “${esc(practice().n)}”. Did you do it today?`:'You haven’t chosen anything yet. Sext has the three questions if you want to go back to them.'};
const revise=id=>{$('#'+id+' .rev').innerHTML=REVISE[id].map(([q,a])=>`<details><summary>${q}</summary><p>${a[0]==='='?REV[a.slice(1)]():a}</p></details>`).join('')};
function vDraw(){
 $('#holds').innerHTML=S.holds.map((h,i)=>`<li><b>${esc(h.n)}</b>${['could drop me tomorrow','hard to leave','never asks me'].map((t,j)=>tick(`data-h="${i}" data-j="${j}"`,h.v[j],t)).join('')}<button class="x" data-hx="${i}" aria-label="Take out ${esc(h.n)}">take out</button></li>`).join('');
 const t=top(); $('#vOut').textContent=!t?'Nobody has any hold on you, according to this. Check that you haven’t left out your landlord, your bank or your phone.':`The one to think about first is probably this: ${t.n}. ${remedy(t)}`}
const SLIP=/\b(ai|a\.i\.|chat ?gpt|chatbots?|robots?|machines?|algorithms?|jobs?|career|redundan\w*|laid off|sacked|unemploy\w*)\b/i;
function hSay(){const i=S.me.findIndex(t=>SLIP.test(t)),n=S.me.filter(t=>t.trim()).length;$('#hOut').textContent=i>=0?`You wrote “${S.me[i].match(SLIP)[0]}” in the ${['first','second','third'][i]} one. See if you can say it without that.`:n===3?'Read those three back. That’s who the bad news happened to, and they were there first. They’ll go in your rules at the end.':''}
/* values: choose five, give them up one at a time, then read a question from the top down */
const lens=k=>LENS.find(l=>l[0]===k), low=k=>lens(k)[1].toLowerCase();
const left=()=>S.x.pick.filter(k=>!S.x.out.includes(k));
const order=()=>S.x.go&&left().length===1?[...left(),...S.x.out.slice().reverse()]:null;
const asked=()=>S.x.q<ASK.length?ASK[S.x.q]:S.x.own.trim();
const verdict=()=>{const o=order(),a=S.x.ans[S.x.q]||{};if(!o)return null;const i=o.findIndex(k=>a[k]!==undefined);if(i<0)return null;return{k:o[i],yes:a[o[i]],quiet:o.slice(0,i),cost:o.slice(i+1).filter(k=>a[k]!==undefined&&a[k]!==a[o[i]]),n:Object.keys(a).length}};
function xSay(){const v=verdict();$('#xOut').textContent=!v?'':`${lens(v.k)[1]} decides this one, and the answer is ${v.yes?'yes':'no'}.${v.quiet.length?` You’ve put ${list(v.quiet.map(low))} higher, but left ${v.quiet.length>1?'them':'it'} blank.`:''}${v.cost.length?` It goes against ${list(v.cost.map(low))}, so think about how you’d make up for that.`:v.n>1?' Nothing further down disagrees.':''} If the answer feels wrong to you, look at your order again.`}
function xDraw(){const x=S.x,n=x.pick.length,o=order(),l=left();
 $('#vals').innerHTML=!x.go?`<h3>Choose five</h3><p>Which five would you be sorriest to live without? You can’t have a sixth.</p><ul class="list lens">${LENS.map(v=>`<li>${tick(`data-xv="${v[0]}"${n===5&&!x.pick.includes(v[0])?' disabled':''}`,x.pick.includes(v[0]),`<b>${v[1]}</b> ${v[2]}`)}</li>`).join('')}</ul><div class="row" style="margin-top:22px"><button class="go" id="xgo" ${n<5?'disabled':''}>Put them in order</button><span class="ui" aria-live="polite">${n} of 5 chosen</span></div>`
 :!o?`<h3>Now give one up</h3><p>Life has got harder and you can only keep ${['','','one','two','three','four'][l.length]} of these. Which one goes?</p><ul class="list">${l.map(k=>`<li class="drop"><span><b>${lens(k)[1]}</b> ${lens(k)[2]}</span><button data-xg="${k}" aria-label="Give up ${low(k)}">Give it up</button></li>`).join('')}</ul><div class="row" style="margin-top:22px">${x.out.length?`<span class="ui">Given up so far: ${list(x.out.map(low))}.</span>`:''}<button class="x" id="xback">${x.out.length?'Put the last one back':'Choose a different five'}</button></div>`
 :`<div class="two"><div><h3>Your order</h3><p>For the first three, write down the last thing you gave up for it. If you can’t think of anything, ask whether it belongs that high.</p><ol class="list ranks">${o.map((k,i)=>`<li><b>${lens(k)[1]}</b>${i<3?`<input type="text" maxlength="120" data-xc="${k}" value="${esc(x.cost[k]||'')}" aria-label="What you last gave up for ${low(k)}">`:''}</li>`).join('')}</ol><div class="row" style="margin-top:14px"><button class="x" id="xback">Put the last one back</button><button class="x" id="xnew">Start again</button></div></div><div><h3>A question to try it on</h3><ul class="asks">${[...ASK,'My own question'].map((q,i)=>`<li>${tick(`data-xq="${i}"`,x.q===i,q)}</li>`).join('')}</ul>${x.q===ASK.length?`<input type="text" id="xown" maxlength="120" value="${esc(x.own)}" aria-label="Your own yes or no question">`:''}</div></div><h3 class="look" id="xAsk">${esc(asked()||'My own question')}</h3><p>Start at the top. Answer yes or no, or leave it blank if that value has nothing to say.</p><ol class="list ranks sight">${o.map(k=>{const a=(x.ans[x.q]||{})[k];return`<li><b>${lens(k)[1]}</b><span>${lens(k)[3]}</span><div class="row">${tick(`data-xa="${k}" data-j="1"`,a===1,'yes')}${tick(`data-xa="${k}" data-j="0"`,a===0,'no')}</div></li>`}).join('')}</ol><p class="out" id="xOut" aria-live="polite"></p>`;
 if(o)xSay()}
const top=()=>S.holds.filter(grip).sort((a,b)=>grip(b)-grip(a))[0];
const remedy=h=>h.v[1]?'See if you can make it easier to leave, with a copy of whatever’s yours and somewhere else you could go.':h.v[2]?'You could leave if you had to, which is a good position to ask for things from. You’ll get further if several of you ask together.':'This one is fairly safe. Get the terms in writing so that it stays that way.';
function lines(){ const y=years(), g=goods(), dark=GOODS.filter(x=>!g[x[0]][0]).map(x=>x[1].toLowerCase()), p=practice(), t=top(), s=S.seats.filter(x=>x.trim()), gap=need()-S.earn;
 return[['worth','Worth','What people will pay me may go down a long way. That’s the price of my work, and I won’t treat it as a verdict on me.'],
 ['self','Self',S.me.some(t=>t.trim())?SELF.map((q,i)=>S.me[i].trim()&&`${q[1]} ${S.me[i].trim().replace(/[.\s]+$/,'')}.`).filter(Boolean).join(' '):'I haven’t written down who I am apart from all this. There’s a place for it in Habit.'],
 ['values','Values',(()=>{const o=order(),v=verdict(),q=asked();return o?`When we can’t decide, we look at it in this order: ${list(o.map(low))}.${v&&q?` We asked “${q}” and ${low(v.k)} said ${v.yes?'yes':'no'}.`:''}`:'I haven’t put my values in order yet.'})()],
 ['enough','Enough',`We need ${gbp(need())} a month${S.earn?`, with ${gbp(S.earn)} still coming in`:''}. ${y===Infinity?'We can manage on that without touching the store.':`That gives us about ${yt(y)} of being able to turn things down.`}`],
 ['hours','Hours',`A week should have about ${total('make')} hours of making and learning in it, ${total('act')} with other people and ${total('care')} of cooking and washing and so on.${dark.length?` I still need to think about ${list(dark)}.`:''}`],
 ['labours','Labours',(()=>{const f=LABOURS[S.first],o=LABOURS.filter((x,i)=>S.lab[i][0]&&i!==S.first).map(x=>x[1].toLowerCase());return `First thing to learn: ${f[1].toLowerCase()}.${o.length?` Later on: ${o.join('; ')}.`:''} It isn’t all going to be done by one person.`})()],
 ['practice','Practice',p?`${p.n}. Twenty minutes most days, and I don’t have to show anyone.`:'I haven’t decided yet. I’ll ask someone to show me something this month.'],
 ['queues','Competing',gap>0?`I’ll queue for ${gbp(gap)} a month because we need it. I won’t compete for anything just to be ahead of other people.`:'We have enough, so I won’t compete for more just to be ahead of other people.'],
 ['masters','Holds',t?`${t.n} first. ${remedy(t)}`:'Nobody has much of a hold on me at the moment and I’d like to keep it that way.'],
 ['table','Table',s.length?`Ask ${list(s)} round before the end of the month. Then ask them again.`:'Think of three people and ask them round before the end of the month.'],
 ['common','Common','Go to one meeting of something that’s run by the people who use it.']].map(([k,n,v])=>[k,n,S.edits[k]??v])}
function cDraw(){ $('#rule').innerHTML=lines().map(([k,n,v])=>`<li><b>${n}</b><div contenteditable="true" role="textbox" aria-multiline="true" aria-label="${n}" data-e="${k}">${esc(v)}</div></li>`).join('')}

/* ---------- events ---------- */
const M=$('#main');
M.addEventListener('input',e=>{const t=e.target,d=t.dataset;
 if(d.l!==undefined){S.light[d.l]=+t.value;mDraw()}
 else if(d.c!==undefined){S.costs[d.c][1]=t.checked?1:0;pDraw()} else if(d.n!==undefined){S.costs[d.n][0]=Math.max(0,+t.value||0);pDraw()} else if(d.s){S[d.s]=+t.value;pDraw()}
 else if(d.lb!==undefined){S.lab[d.lb][0]=t.checked?1:0;labDraw()} else if(d.ls!==undefined){S.lab[d.ls][1]=+t.value||0;labDraw()} else if(d.lt!==undefined){S.lab[d.lt][2]=Math.max(0,+t.value||0);labDraw()}
 else if(d.me!==undefined){S.me[d.me]=t.value;hSay()} else if(d.xc){S.x.cost[d.xc]=t.value} else if(t.id==='xown'){S.x.own=t.value;$('#xAsk').textContent=asked()||'My own question'} else if(d.seat!==undefined){S.seats[d.seat]=t.value;delete S.edits.table;cDraw()} else if(d.e){S.edits[d.e]=t.innerText.trim()} save()});
M.addEventListener('paste',e=>{if(e.target.closest('[contenteditable]')){e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'))}});
const refocus=(s)=>{const b=$(s);if(b)b.focus({preventScroll:true})};
M.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.o!==undefined){S.only[d.o]=S.only[d.o]?0:1;mDraw()} else if(b.id==='snuff'){S.snuffed=!S.snuffed;mDraw()}
 else if(d.b){brush=d.b;$$('.brush').forEach(x=>x.setAttribute('aria-pressed',x===b))} else if(b.id==='wreset'){S.week=week0();wDraw()} else if(d.w!==undefined&&e.detail===0)paint(b);
 else if(d.a!==undefined){const a=S.acts[d.a];a.g[d.j]=a.g[d.j]?0:1;sDraw();refocus(`[data-a="${d.a}"][data-j="${d.j}"]`)} else if(d.pr!==undefined){S.practice=S.acts[d.pr].n;sDraw();refocus(`[data-pr="${d.pr}"]`)} else if(d.del!==undefined){S.acts.splice(d.del,1);sDraw();refocus('#newAct')}
 else if(d.f!==undefined){S.first=+d.f;S.lab[d.f][0]=1;$('#b'+d.f).checked=true;labDraw()}
 else if(d.h!==undefined){const h=S.holds[d.h];h.v[d.j]=h.v[d.j]?0:1;vDraw();refocus(`[data-h="${d.h}"][data-j="${d.j}"]`)} else if(d.hx!==undefined){S.holds.splice(d.hx,1);vDraw();refocus('#newHold')}
 else if(d.xv){const p=S.x.pick,i=p.indexOf(d.xv);i<0?p.length<5&&p.push(d.xv):p.splice(i,1);xDraw();refocus(`[data-xv="${d.xv}"]`)} else if(b.id==='xgo'){S.x.go=1;S.x.out=[];xDraw();refocus('[data-xg]')}
 else if(d.xg){S.x.out.push(d.xg);xDraw();refocus(order()?'[data-xc]':'[data-xg]')} else if(b.id==='xback'){S.x.out.length?S.x.out.pop():S.x.go=0;xDraw();refocus('[data-xg],[data-xv]')} else if(b.id==='xnew'){S.x=fresh().x;xDraw();refocus('[data-xv]')}
 else if(d.xq!==undefined){S.x.q=+d.xq;xDraw();refocus(`[data-xq="${d.xq}"]`)} else if(d.xa){const a=S.x.ans[S.x.q]??={};a[d.xa]===+d.j?delete a[d.xa]:a[d.xa]=+d.j;xDraw();refocus(`[data-xa="${d.xa}"][data-j="${d.j}"]`)}
 else if(b.id==='print')print();
 else if(b.id==='wipe'&&confirm('Erase all your answers in this browser?')){S=fresh();save();location.hash='#cover'}
 save()});
M.addEventListener('submit',e=>{e.preventDefault();const i=$('input',e.target),v=i.value.trim();if(!v)return;
 if(e.target.id==='addAct'){if(!S.acts.some(a=>a.n===v))S.acts.push({n:v,g:[0,0,0]});sDraw()}else{S.holds.push({n:v,v:[0,0,0]});vDraw()} i.value='';i.focus();save()});
M.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-w]');if(b){painting=true;if(b.hasPointerCapture?.(e.pointerId))b.releasePointerCapture(e.pointerId);if(e.pointerType==='touch')held={b,x:e.clientX,y:e.clientY};else paint(b)}});
addEventListener('pointermove',e=>{if(!painting)return;const b=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-w]');if(held){if(b===held.b||Math.abs(e.clientX-held.x)<=Math.abs(e.clientY-held.y))return;paint(held.b);held=null}paint(b)});
for(const t of['pointerup','pointercancel'])addEventListener(t,()=>{if(painting){if(held&&t==='pointerup')paint(held.b);held=null;painting=false;save()}});
M.addEventListener('keydown',e=>{const b=e.target.closest('[data-w]'),k={ArrowRight:1,ArrowLeft:-1,ArrowDown:7,ArrowUp:-7}[e.key];if(b&&k){const n=$(`[data-w="${+b.dataset.w+k}"]`);if(n){e.preventDefault();b.tabIndex=-1;n.tabIndex=0;n.focus()}}});
go(location.hash.slice(1));
}
