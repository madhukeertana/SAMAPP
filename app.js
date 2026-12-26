{
const $=i=>document.getElementById(i),app=$('app'),KEY='proof-v1',GAPS=[1,3,7,21],SURE=['Sure','Unsure','Guess'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const byId=Object.fromEntries(LESSONS.map(l=>[l.id,l])),subOf=l=>l.m.slice(0,-1),modOf=l=>+l.m.slice(-1);
// Topics the study quiz showed as shaky. They get mixed into the first sessions.
const FIX=['PSPJ3-b','MTCP5-a','PSPJ5-a','MTCP1-b','DDCA1-a','DDCA5-a','DDCA4-a','PSPJ3-a'];
const SHORT={PSPJ:'Java',DDCA:'Digital design',MTCP:'Maths for computation',DSA1:'Data structures 1',FOIS:'IoT and sensors',MTAI:'Maths for AI',FSFE:'Front end',DSA2:'Data structures 2',CFAI:'Python for AI',MTDS:'Maths for data science',FSBE:'Databases and back end'};
// Code that has to stay visible while answering.
const CODE={'PSPJ2-a':'int m = 95;\nif (m >= 40) print("Pass");\nelse if (m >= 90) print("Top");','PSPJ3-b':'int f(int n) {\n  if (n <= 1) return 1;\n  return n + f(n - 2);\n}','PSPJ4-b':byId['PSPJ4-b'].e,'FSFE2-b':byId['FSFE2-b'].e,'DSA12-a':'int sum(int n) {\n  if (n == 0) return 0;\n  return n + sum(n - 1);\n}'};
const fresh=()=>({v:1,term:'',items:{},exams:{},att:{},covered:{},log:{},help:[0,0],tt:[],ev:[],cal:[[0,0],[0,0],[0,0]],ses:null});
let S=fresh();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
// A study day runs until 4 am, so a session at 1 am still counts as tonight.
const pad=n=>String(n).padStart(2,'0'),key=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const day=(n=0)=>{const d=new Date();d.setHours(d.getHours()-4);d.setDate(d.getDate()+n);return key(d)};
const until=s=>{const[a,b,c]=s.split('-').map(Number),[x,y,z]=day().split('-').map(Number);return Math.round((Date.UTC(a,b-1,c)-Date.UTC(x,y-1,z))/864e5)};
const stage=id=>{const i=S.items[id];return !i?0:i.box>=3?3:i.box>=1?2:1};
const subs=t=>Object.keys(SYL).filter(k=>SYL[k].term==t);
const shuffle=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* Schedule */
const wday=s=>{const[a,b,c]=s.split('-').map(Number);return(new Date(a,b-1,c).getDay()+6)%7+1};
const nice=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c).toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'})};
const clock=t=>{const[h,m]=t.split(':').map(Number);return(h%12||12)+(m?':'+pad(m):'')+(h<12?' am':' pm')};
const holiday=d=>S.ev.find(e=>e.date==d&&e.k=='holiday');
const classes=d=>holiday(d)?[]:S.tt.filter(c=>c.d==wday(d)).sort((x,y)=>x.a<y.a?-1:1);
// The next exam for a subject, whether it is the main one or a test added in Week.
const nextExam=k=>[S.exams[k],...S.ev.filter(e=>e.k=='exam'&&e.s==k).map(e=>e.date)].filter(d=>d&&until(d)>=0).sort()[0]||'';
const upcoming=()=>[...S.ev,...Object.entries(S.exams).map(([k,d])=>({date:d,a:'',k:'exam',t:SHORT[k]+' main exam',s:k,main:1}))].filter(e=>until(e.date)>=0).sort((x,y)=>x.date+x.a<y.date+y.a?-1:1);
const inDays=d=>{const n=until(d);return n==0?'today':n==1?'tomorrow':'in '+n+' days'};

/* Which lessons go in the oven tonight */
const dueList=()=>Object.keys(S.items).filter(id=>byId[id]&&S.items[id].due<=day()).sort((a,b)=>(S.items[b].trap||0)-(S.items[a].trap||0)||(S.items[a].due<S.items[b].due?-1:1));
function freshList(){
 const lists=subs(S.term).map(k=>{const all=LESSONS.filter(l=>subOf(l)==k),left=all.filter(l=>!S.items[l.id]),x=nextExam(k),d=x?until(x):999,soon=classes(day(1)).some(c=>c.s==k);
  return{left,rank:d+(all.length-left.length)*3-(soon?6:0)}}).filter(x=>x.left.length).sort((a,b)=>a.rank-b.rank);
 const out=[];for(let i=0;lists.some(x=>x.left[i]);i++)for(const x of lists)if(x.left[i])out.push(x.left[i].id);return out;
}
function plan(n){
 const q=[dueList(),FIX.filter(id=>!S.items[id]),freshList()],out=[];
 for(let i=0;out.length<n&&q.some(x=>x.length);i++){const id=q[i%3].shift();if(id&&!out.includes(id))out.push(id)}
 return out;
}
function start(ids,extra){S.ses={day:day(),q:ids.map(id=>({id,k:S.items[id]?(S.items[id].n%2?'explain':'quiz'):'learn'})),p:0,s:'',shown:1,done:[],extra:!!extra};save();location.hash=='#tonight'?draw():location.hash='tonight'}

/* Pictures */
const bun=(x,y,w,st)=>{const h=[.5,.62,.85,1][st],c=['#f7dfa6','#f7dfa6','#f3bd6c','#e8923a'][st];
 return `<g class="bun" style="transform:scaleY(${h})"><path d="M${x} ${y}c${-w*.06} ${-w*.5} ${w*.2} ${-w*.66} ${w*.5} ${-w*.66}s${w*.56} ${w*.16} ${w*.5} ${w*.66}z" fill="${c}"/><path d="M${x+w*.2} ${y-w*.38}q${w*.12} ${-w*.16} ${w*.3} ${-w*.17}" stroke="#fff6d8" stroke-width="${w*.05}" stroke-linecap="round" fill="none" opacity=".75"/>${st==3?`<path d="M${x+w*.42} ${y-w*.22}l${w*.22} ${-w*.2}M${x+w*.6} ${y-w*.18}l${w*.18} ${-w*.17}" stroke="#a9541c" stroke-width="${w*.045}" stroke-linecap="round"/>`:''}</g>`};
function oven(n,done,label){
 const w=n>3?58:84,gap=n>3?8:14,x0=240-(n*w+(n-1)*gap)/2;let b='';for(let i=0;i<n;i++)b+=bun(x0+i*(w+gap),282,w,i<done?3:1);
 return `<svg viewBox="0 0 480 420" role="img" aria-label="${label}"><defs><radialGradient id="gl" cx=".5" cy=".75" r=".8"><stop offset="0" stop-color="#ffb84d"/><stop offset="1" stop-color="#c9432f"/></radialGradient></defs>
 <path d="M20 404h440v16H20z" fill="#2c0a2b"/><rect x="36" y="20" width="408" height="386" rx="26" fill="#ff6577"/><path d="M418 20q26 0 26 26v334q0 26-26 26h-22V20z" fill="#d94560"/><rect x="36" y="20" width="408" height="74" rx="26" fill="#ff8a93"/>
 ${[92,148,332,388].map((x,i)=>`<circle cx="${x}" cy="59" r="17" fill="#fff0b3"/><path d="M${x} 59v-13" stroke="#43123f" stroke-width="5" stroke-linecap="round" transform="rotate(${[-40,20,60,-10][i]} ${x} 59)"/>`).join('')}
 <rect x="190" y="40" width="100" height="38" rx="8" fill="#2c0a2b"/><text x="240" y="67" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="23" fill="#ffb84d">${done} of ${n}</text>
 <rect x="82" y="112" width="316" height="14" rx="7" fill="#fff0b3"/><rect x="66" y="142" width="348" height="196" rx="22" fill="#2c0a2b"/><rect x="82" y="156" width="316" height="168" rx="14" fill="url(#gl)"/>
 <path d="M82 236h316" stroke="#2c0a2b" stroke-width="3" opacity=".3"/>${b}<rect x="94" y="282" width="292" height="10" rx="5" fill="#2c0a2b"/><path d="M104 172l40-10-52 130z" fill="#fff" opacity=".13"/>
 <rect x="82" y="356" width="316" height="30" rx="10" fill="#d94560"/><rect x="205" y="367" width="70" height="8" rx="4" fill="#fff0b3"/></svg>`}
const mini=(st,t)=>`<svg viewBox="0 0 60 44" role="img" aria-label="${esc(t)}"><title>${esc(t)}</title><path d="M4 41h52" stroke="#2c0a2b" stroke-width="3" stroke-linecap="round" opacity="${st?1:.25}"/>${st?bun(10,38,40,st):''}</svg>`;

/* Tonight */
function tonight(){
 if(S.ses&&S.ses.p>=S.ses.q.length&&S.ses.day!=day()){S.ses=null;save()}
 if(S.ses)return session();
 const h=new Date().getHours(),late=h<4;
 if(!S.term){app.innerHTML=`<div class="hero dark"><div><h1>One small bake a night</h1><p>Each lesson is a recipe card. Read it, close it, then try it. What you learn keeps rising while you sleep.</p><h2>Which trimester are you in?</h2><div class="row">${[1,2,3].map(n=>`<button class="go" data-t="T0${n}">Trimester ${n}</button>`).join('')}</div><p class="small dim" style="margin-top:16px">You can change this later on the Shelf page.</p></div>${oven(3,0,'An oven with three pieces of dough waiting')}</div>`;
  app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{S.term=b.dataset.t;save();draw()});return}
 const n=S.log[day()]||0,due=dueList(),near=upcoming().filter(e=>e.k!='holiday')[0],p=plan(3),tm=classes(day(1)),hol=holiday(day(1));
 const title=n?`${n} baked tonight. That counts.`:late?'It’s late. One is enough.':due.length?'Something is ready to check':'What’s in the oven tonight?';
 app.innerHTML=`<div class="hero dark"><div><h1>${title}</h1><p>${n?'You can stop here. Sleep helps it stick. Or bake one more if you feel like it.':'How much energy do you have? Every size is a real session.'}</p>
 <div class="stack">${[[1,'Tired','1 recipe, about 3 minutes'],[3,'Okay','3 recipes, about 10 minutes'],[5,'Wide awake','5 recipes, about 18 minutes']].map(([k,a,b],i)=>`<button data-n="${k}" ${(late||n?i==0:i==1)?'class="go"':''}>${a}: ${b}</button>`).join('')}</div>
 ${near?`<p style="margin-top:18px">Next up: ${esc(near.t)}, ${inDays(near.date)}.</p>`:''}</div>${oven(n>3?5:3,Math.min(n,5),`An oven. ${n} recipes baked tonight.`)}</div>
 <div class="two"><section class="paper"><h2>On tonight’s tray</h2>${p.length?p.map(id=>`<div class="sub"><h3>${esc(byId[id].t)}</h3><p class="small" style="margin:0">${SHORT[subOf(byId[id])]}, ${S.items[id]?'ready to check again':FIX.includes(id)?'from your quiz':'new'}</p></div>`).join(''):'<p>Everything here is baked. Nothing is due tonight, so enjoy the evening.</p>'}</section>
 <section class="paper"><h2>${hol?'No classes tomorrow':tm.length?'Tomorrow’s classes':'Class tomorrow?'}</h2>${hol?`<p>${esc(hol.t)}. Enjoy it.</p>`:tm.length?`<ul class="plain">${tm.map(c=>`<li><b>${clock(c.a)}</b> ${esc(c.n)}${c.r?', '+esc(c.r):''}</li>`).join('')}</ul>`:S.tt.length?'<p>Nothing on your timetable for tomorrow.</p>':'<p><a href="#week">Add your weekly timetable</a> and tomorrow’s classes will show here.</p>'}<p>Want a head start? A quick taste tonight makes a class easier to follow.</p><div class="stack"><label for="ts">Subject</label><select id="ts">${subs(S.term).map(k=>`<option value="${k}">${SHORT[k]}</option>`).join('')}</select><label for="tm">Module</label><select id="tm"></select><button id="taste">Take a taste</button></div></section></div>`;
 app.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const q=plan(+b.dataset.n);if(q.length)start(q);else{b.textContent='Nothing left to bake tonight';b.disabled=true}});
 const fill=()=>$('tm').innerHTML=SYL[$('ts').value].m.map((m,i)=>`<option value="${i+1}">${i+1}. ${esc(m.t)}</option>`).join('');const ts=tm.find(c=>c.s&&SYL[c.s].term==S.term);if(ts)$('ts').value=ts.s;fill();$('ts').onchange=fill;
 $('taste').onclick=()=>{const all=LESSONS.filter(l=>l.m==$('ts').value+$('tm').value);start([(all.find(l=>!S.items[l.id])||all[0]).id],1)};
}

/* Another way to explain it. Starts with the style that has helped most so far. */
const order=()=>(S.help[1]>S.help[0]?[1,0]:[0,1]);
const ways=['Think of it like this','A tiny version'];
const askNew=l=>`I'm a first-year computer science student and I don't understand "${l.t}". I already read this: ${l.s.join(' ')} Please explain it in very simple words, like I'm new to it, with a new everyday example and one tiny step at a time. After each step, ask me if it makes sense. If I say no, explain it a different way.`;
function other(l){
 const Q=S.ses,n=Q.alt||0,o=order2(Q);
 if(!n)return `<p style="margin-top:18px"><button id="lost">I don’t get it. Explain it another way</button></p>`;
 const w=o[Math.min(n,2)-1];
 return `<section class="alt" id="altb" aria-live="polite">${n<=2?`<h3>${ways[w]}</h3><p>${esc(SIMPLE[l.id][w])}</p><div class="row"><button id="got">Got it now</button><button id="lost">Still lost, try another way</button></div>`:`<h3>${n==9?'Nice, that helped':'That’s okay. Let’s get you a new one'}</h3>${n==9?'<p>Now carry on when you’re ready.</p>':'<p>Some ideas need a few tries. Copy this and paste it into your AI app. It will keep changing the explanation until it makes sense. You can also ask your teacher or a friend.</p><div class="row"><button id="ain">Copy a prompt for a new explanation</button><button id="lost">Show the first one again</button></div>'}`}</section>`;
}
const order2=Q=>Q.ord2||(Q.ord2=order());
function wireOther(l){
 const Q=S.ses,go=n=>{Q.alt=n;save();draw(1);const b=$('altb');if(b){b.tabIndex=-1;b.focus({preventScroll:true});b.scrollIntoView({block:'nearest'})}};
 if($('lost'))$('lost').onclick=()=>go((Q.alt||0)>=3?1:(Q.alt||0)+1);
 if($('got'))$('got').onclick=()=>{S.help[order2(Q)[Q.alt-1]]++;go(9)};
 if($('ain'))$('ain').onclick=e=>copy(askNew(l),e.target);
}

/* A session: learn (steps, then a question), quiz, or explain from memory */
const recipe=(l,n=99)=>`<ol class="steps">${l.s.slice(0,n).map(x=>`<li><span>${esc(x)}</span></li>`).join('')}</ol>${n>=l.s.length+1?`<pre>${esc(l.e)}</pre>`:''}`;
const help=l=>`I'm a first-year computer science student learning "${l.t}". The question is: ${l.q} Don't give me the answer. Ask me one small question at a time, and give me a hint if I'm stuck.`;
function grade(l,ok,c,again){
 const old=S.items[l.id]||{box:0,n:0},i={...old,n:old.n+1};
 if(!again){
  if(c!=null){S.cal[c][1]++;if(ok)S.cal[c][0]++}
  const early=S.items[l.id]&&old.due>day(); // extra practice before it is due earns no growth
  if(ok&&early){S.items[l.id]={...old,n:old.n+1};return}
  if(!ok){i.box=0;i.due=day(1);i.trap=c===0?1:0}else if(c===2){i.box=Math.min(old.box,1);i.due=day(1)}else{i.box=Math.min(old.box+1,4);i.due=day(c===1?Math.min(GAPS[i.box-1],3):GAPS[i.box-1]);i.trap=0}
  const e=nextExam(subOf(l));if(e&&until(e)>1){const cap=day(until(e)-1);if(i.due>cap)i.due=cap}
  S.items[l.id]=i;
 }
}
function session(){
 const Q=S.ses,it=Q.q[Q.p];if(!it)return finish();
 const l=byId[it.id];if(!l){Q.p++;return session()}
 const top=`<div class="session"><div class="prog" role="img" aria-label="Recipe ${Q.p+1} of ${Q.q.length}">${Q.q.map((_,i)=>`<i class="${i<Q.p?'d':i==Q.p?'n':''}"></i>`).join('')}</div>`,tail=`<button class="link" id="quit">Stop here and keep my progress</button></div>`;
 const next=()=>{Q.p++;Q.s='';Q.shown=1;delete Q.pick;delete Q.res;delete Q.txt;delete Q.ord;delete Q.hint;delete Q.alt;delete Q.ord2;save();draw()};
 const put=h=>{app.innerHTML=top+h+tail;$('quit').onclick=()=>{S.ses=null;save();draw()}};
 const res=Q.res;
 if(!Q.s)Q.s=it.k=='learn'?'read':it.k=='explain'?'explain':'ask';
 if(Q.s=='read'){
  const all=Q.shown>l.s.length;
  put(`<section class="paper"><p class="small">${SHORT[subOf(l)]}, module ${modOf(l)}</p><h1>${esc(l.t)}</h1><p>Makes: ${esc(l.w)}</p>${recipe(l,Q.shown)}<div class="row">${all?'<button class="go" id="nx">Close the recipe and try it</button>':`<button class="go" id="nx">${Q.shown==l.s.length?'Show an example':'Next step'}</button>`}</div>${other(l)}</section>`);wireOther(l);
  $('nx').onclick=()=>{if(all){Q.s='ask';delete Q.alt;delete Q.ord2}else Q.shown++;save();draw(!all)};return}
 if(Q.s=='ask'){
  Q.ord||=shuffle([l.r,...l.o]);const code=CODE[l.id]?`<pre>${esc(CODE[l.id])}</pre>`:'';
  put(`<section class="paper"><p class="small">${SHORT[subOf(l)]}: ${esc(l.t)}${it.k=='again'?', one more try':''}</p><h1 style="font-size:clamp(26px,4.4vw,36px)">${esc(l.q)}</h1>${code}<div class="stack">${Q.ord.map((o,i)=>`<button data-o="${i}" aria-pressed="${Q.pick===i}">${esc(o)}</button>`).join('')}</div>
  <div style="margin-top:20px" id="hz">${Q.hint?`<p><b>Hint:</b> ${esc(l.h)}</p><button class="link" id="ai">Still stuck? Copy a prompt that makes AI give hints only</button>`:'<button class="link" id="hint">Stuck? Get a hint</button>'}</div>
  <div style="margin-top:14px"><p style="margin-bottom:8px" id="how">How sure are you? Tap one to see the answer.</p><div class="row" role="group" aria-labelledby="how">${SURE.map((c,i)=>`<button data-c="${i}" ${Q.pick==null?'disabled':''}>${c}</button>`).join('')}</div></div></section>`);
  app.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{Q.pick=+b.dataset.o;save();draw(1)});
  if($('hint'))$('hint').onclick=()=>{Q.hint=1;save();draw(1)};
  if($('ai'))$('ai').onclick=e=>copy(help(l),e.target);
  app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const ok=Q.ord[Q.pick]==l.r,c=+b.dataset.c;grade(l,ok,c,it.k=='again');Q.res={ok,c};delete Q.ord2;if(ok)delete Q.alt;else Q.alt=it.k=='again'?2:1;if(!ok&&it.k!='again')Q.q.push({id:l.id,k:'again'});log(l,it);Q.s='tell';save();draw()});return}
 if(Q.s=='explain'){
  put(`<section class="paper"><p class="small">${SHORT[subOf(l)]}</p><h1>From memory: ${esc(l.t)}</h1><p>Write the recipe as if you were teaching a friend. Messy is fine.</p><label for="tx">What you remember</label><textarea id="tx">${esc(Q.txt)}</textarea><p></p><button class="go" id="nx">Show the recipe</button></section>`);
  $('tx').oninput=e=>{Q.txt=e.target.value;save()};$('nx').onclick=()=>{Q.s='compare';save();draw()};return}
 if(Q.s=='compare'){
  put(`<section class="paper"><h1>Compare the two</h1><h3>You wrote</h3><p style="white-space:pre-wrap">${esc(Q.txt||'Nothing this time. That’s useful to know too.')}</p><h3>The recipe</h3>${recipe(l)}<div class="row"><button data-g="0">Got the main idea</button><button data-g="1">Missed a step</button><button data-g="2">Mostly blank</button></div></section>`);
  app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const g=+b.dataset.g;grade(l,g<2,null,0);if(g==1&&S.items[l.id].due>day()){S.items[l.id].box=Math.min(S.items[l.id].box,2);S.items[l.id].due=day(1)}log(l,it);next()});return}
 const say=res.ok?(res.c==2?'Right, and you called it a guess':'Baked it'):(res.c==0?'Not quite. Let’s fix it now':'Not yet');
 put(`<section class="paper"><h1>${say}</h1>${res.ok?'':`<p>You chose: ${esc(Q.ord[Q.pick])}</p>`}<p><b>Answer: ${esc(l.r)}</b></p><p>${esc(l.y)}</p>${res.ok||it.k=='again'?'':'<p>You’ll get one more try before you finish tonight.</p>'}${other(l)}<details><summary>Open the recipe again</summary><div class="in">${recipe(l)}</div></details><p></p><button class="go" id="nx">${Q.p==Q.q.length-1?'Finish':'Next recipe'}</button></section>`);
 $('nx').onclick=next;wireOther(l);
}
function log(l,it){if(it.k!='again'){S.log[day()]=(S.log[day()]||0)+1;S.ses.done.push(l.id)}}
function finish(){
 const d=S.ses.done,trap=d.filter(id=>S.items[id]?.trap);
 app.innerHTML=`<div class="hero dark"><div><h1>${d.length==1?'One':d.length} baked. Go to bed.</h1><p>That was a full session, and these come back when you’re about to forget them.</p><ul>${d.map(id=>`<li>${esc(byId[id].t)}: ${when(S.items[id].due)}</li>`).join('')}</ul>${trap.length?`<p>You felt sure but missed ${trap.length==1?'one':trap.length}. ${trap.length==1?'It goes':'They go'} to the front of the next tray.</p>`:''}<div class="row"><button class="go" id="ok">Done for tonight</button><button id="more">One more</button></div></div>${oven(Math.max(1,Math.min(5,d.length)),Math.min(5,d.length),d.length+' baked buns in the oven')}</div>`;
 $('ok').onclick=()=>{S.ses=null;save();draw()};$('more').onclick=()=>{const q=plan(d.length+1).filter(id=>!d.includes(id)).slice(0,1);if(q.length)start(q);else{$('more').textContent='Nothing left tonight';$('more').disabled=true}};
}
const when=s=>{const n=until(s);return n<=0?'today':n==1?'tomorrow':'in '+n+' days'};
async function copy(t,b){const was=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent='Copied. Paste it into your AI app.'}catch{const x=document.createElement('textarea');x.value=t;x.readOnly=true;x.setAttribute('aria-label',was);b.after(x);x.focus();x.select()}}

/* Cookbook: the whole syllabus */
let openMod='';
function cookbook(){
 app.innerHTML=`<h1>Cookbook</h1><p>Every technical module in your first year. Tick the topics your class has covered, so you can see what’s left.</p>${['T01','T02','T03'].map((t,i)=>`<section class="paper"><h2>Trimester ${i+1}${S.term==t?', now':''}</h2>${subs(t).map(k=>`<div class="sub"><h3>${SHORT[k]}</h3><p class="small">${esc(SYL[k].n)}, ${SYL[k].cr} credits</p>${SYL[k].m.map((m,j)=>{const id=k+(j+1),c=m.p.filter((_,x)=>S.covered[id+'-'+x]).length;return `<details data-m="${id}" ${openMod==id?'open':''}><summary>${j+1}. ${esc(m.t)}<span class="small dim" id="c-${id}"> (${c} of ${m.p.length} covered)</span></summary><div class="in"></div></details>`}).join('')}</div>`).join('')}</section>`).join('')}`;
 const fill=d=>{const id=d.dataset.m,k=id.slice(0,-1),m=SYL[k].m[id.slice(-1)-1],box=d.querySelector('.in');if(box.innerHTML)return;
  box.innerHTML=`<h3>Recipes</h3><div class="stack" style="margin-bottom:18px">${LESSONS.filter(l=>l.m==id).map(l=>`<button data-l="${l.id}">${esc(l.t)} <span class="small dim">${['new','mixing','rising','baked'][stage(l.id)]}</span></button>`).join('')}</div><h3>Syllabus topics</h3>${m.p.map((p,x)=>`<label class="chk"><input type="checkbox" id="k-${id}-${x}" ${S.covered[id+'-'+x]?'checked':''}><span>${esc(p)}</span></label>`).join('')}`;
  box.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{openMod=id;S.ses=null;start([b.dataset.l],1)});
  box.querySelectorAll('input').forEach((c,x)=>c.onchange=()=>{if(c.checked)S.covered[id+'-'+x]=1;else delete S.covered[id+'-'+x];save();$('c-'+id).textContent=` (${m.p.filter((_,y)=>S.covered[id+'-'+y]).length} of ${m.p.length} covered)`})};
 app.querySelectorAll('details').forEach(d=>{if(d.open)fill(d);d.ontoggle=()=>{if(d.open){openMod=d.dataset.m;fill(d)}}});
}

/* Exams and attendance */
function pace(k){
 const all=LESSONS.filter(l=>subOf(l)==k),left=all.filter(l=>!S.items[l.id]).length,e=nextExam(k);if(!e)return S.exams[k]?'This date has passed.':`${left} of ${all.length} recipes left to start.`;
 const d=until(e);if(d<0)return 'This date has passed.';if(!left)return `${d} days left. All recipes started, so just keep checking them.`;
 if(d<2)return `${left} left. Pick two at most tonight, then sleep.`;
 const per=left/(d-1);if(per>3)return `${d} days left and ${left} recipes to start. That’s too many to rush. Open the Cookbook, choose the modules in this exam and do about 3 a night.`;return `${d} days left. ${per<=1?`One recipe every ${Math.max(1,Math.floor((d-1)/left))==1?'night':Math.floor((d-1)/left)+' nights'} covers it.`:`About ${Math.ceil(per)} recipes a night covers it.`}`}
function attend(k){
 const[a,h]=S.att[k]||[0,0];if(!h)return 'Add your class counts.';if(a>h)return 'Attended can’t be more than held.';
 const p=a/h*100,miss=Math.floor(a/.85+1e-9)-h,need=Math.ceil((.85*h-a)/.15-1e-9);
 return `<b>${(Math.floor(p*10)/10)}%.</b> ${a/h>=.85-1e-9?(miss>0?`You can miss ${miss} more and stay at 85%.`:'Right on the line. Don’t miss the next one.'):`Attend the next ${need} in a row to reach 85%.`}`}
function exams(){
 const K=subs(S.term||'T01');
 app.innerHTML=`<h1>No more night before</h1><p>Add each exam date. Proof brings the nearest subject forward and spreads it over the nights you have.</p><section class="paper"><h2>Main exam dates</h2><p>Class tests go in <a href="#week">Week</a>. The pace below is for whichever exam comes first.</p>${K.map(k=>`<div class="ex"><h3 style="margin:0">${SHORT[k]}</h3><div><label for="e-${k}">Date</label><input type="date" id="e-${k}" value="${esc(S.exams[k])}"></div><p id="p-${k}" style="margin:0">${pace(k)}</p></div>`).join('')}<p class="small" style="margin:16px 0 0">The recipes cover key ideas in each module, not every syllabus topic. Use the Cookbook list and past papers too.</p></section>
 <section class="paper"><h2>Attendance</h2><p>KL asks for 85% to sit the semester-end exam. The official figure weights lectures, tutorials, practicals and skilling by credits, so treat this as an estimate and check the ERP.</p>${K.map(k=>`<div class="att"><h3 style="margin:0">${SHORT[k]}</h3><div><label for="a-${k}">Attended</label><input inputmode="numeric" id="a-${k}" value="${S.att[k]?.[0]||''}"></div><div><label for="h-${k}">Held</label><input inputmode="numeric" id="h-${k}" value="${S.att[k]?.[1]||''}"></div><p id="q-${k}" style="margin:0">${attend(k)}</p></div>`).join('')}</section>`;
 K.forEach(k=>{$('e-'+k).onchange=e=>{if(e.target.value)S.exams[k]=e.target.value;else delete S.exams[k];save();$('p-'+k).textContent=pace(k)};
  const f=()=>{const n=x=>Math.max(0,parseInt($(x+'-'+k).value)||0);S.att[k]=[n('a'),n('h')];save();$('q-'+k).innerHTML=attend(k)};$('a-'+k).oninput=$('h-'+k).oninput=f});
}

/* Week: timetable and dates */
let edit=null;
const PROMPT=`Turn my college schedule into plain text lines. I will attach a photo or paste it.
For each weekly class, write: Mon 09:00-10:00 Subject name @ Room
For each dated item, write: YYYY-MM-DD 10:00 exam Subject and what it is
Use only these words for dated items: exam, assignment, holiday, other. Leave the time out if there isn't one.
Use 24-hour time. Put one item on each line and write nothing else. If you can't read something, tell me instead of guessing.`;
function week(){
 const today=day(),wd=wday(today),up=upcoming(),opt=v=>`<option value="">Something else</option>${subs(S.term||'T01').concat(v&&!subs(S.term||'T01').includes(v)?[v]:[]).map(k=>`<option value="${k}" ${v==k?'selected':''}>${SHORT[k]}</option>`).join('')}`;
 const show=S.tt.length?[1,2,3,4,5,6,7].filter(d=>d<6||S.tt.some(c=>c.d==d)):[],c=edit?.w=='tt'?S.tt[edit.i]:null,e=edit?.w=='ev'?S.ev[edit.i]:null;
 app.innerHTML=`<h1>${up.length?`${esc(up[0].t)}, ${inDays(up[0].date)}`:S.tt.length?'Your week':'Add your college week'}</h1><p>Proof uses this to show tomorrow’s classes, bring those subjects forward and get you ready for exams early.</p>
 ${show.length?`<section class="paper"><h2>Weekly classes</h2><div class="days">${show.map(d=>`<div class="${d==wd?'now':''}"><h3>${Sched.DAYS[d-1]}${d==wd?', today':''}</h3>${S.tt.map((x,i)=>[x,i]).filter(([x])=>x.d==d).sort((p,q)=>p[0].a<q[0].a?-1:1).map(([x,i])=>`<button class="slot" data-ed="tt" data-i="${i}" aria-label="Edit ${esc(x.n)}, ${Sched.DAYS[d-1]} ${clock(x.a)}"><b>${esc(x.n)}</b><span>${clock(x.a)} to ${clock(x.b)}${x.r?'<br>'+esc(x.r):''}</span></button>`).join('')||'<p class="small">Free</p>'}</div>`).join('')}</div><p class="small" style="margin:14px 0 0">Tap a class to change or delete it.</p></section>`:''}
 <section class="paper"><h2>Coming up</h2>${up.length?up.map(x=>`<div class="date"><b>${nice(x.date)}${x.a?', '+clock(x.a):''}</b><span>${esc(x.t)}<br><span class="small">${x.k[0].toUpperCase()+x.k.slice(1)}, ${inDays(x.date)}</span></span>${x.main?'<a class="btn" href="#exams">Edit</a>':`<button data-ed="ev" data-i="${S.ev.indexOf(x)}" aria-label="Edit ${esc(x.t)}">Edit</button>`}</div>`).join(''):'<p>No dates yet. Add tests, assignments, holidays or anything else below.</p>'}</section>
 <div class="two"><section class="paper" id="ftt"><h2>${c?'Change this class':'Add a class'}</h2><form id="ct" class="stack">
 <label for="cs">Subject</label><select id="cs">${opt(c?.s)}</select><label for="cn">Name on your timetable</label><input id="cn" maxlength="80" value="${esc(c?.n)}" placeholder="Leave empty to use the subject">
 <fieldset><legend>Days</legend><div class="row">${Sched.DAYS.map((d,i)=>`<label class="day"><input type="checkbox" id="d${i+1}" ${c?.d==i+1?'checked':''}>${d}</label>`).join('')}</div></fieldset>
 <div class="pair"><div><label for="ca">Starts</label><input type="time" id="ca" value="${c?.a||''}"></div><div><label for="cb">Ends</label><input type="time" id="cb" value="${c?.b||''}"></div></div><label for="cr">Room, if you like</label><input id="cr" maxlength="40" value="${esc(c?.r)}">
 <p id="cm" role="status" class="small" style="margin:0"></p><div class="row"><button class="go">${c?'Save':'Add class'}</button>${c?'<button type="button" data-del>Delete</button><button type="button" data-x>Cancel</button>':''}</div></form></section>
 <section class="paper" id="fev"><h2>${e?'Change this date':'Add an exam or other date'}</h2><form id="et" class="stack"><label for="ek">What is it?</label><select id="ek">${Sched.KINDS.map(k=>`<option value="${k}" ${e?.k==k?'selected':''}>${k=='exam'?'Exam or test':k[0].toUpperCase()+k.slice(1)}</option>`).join('')}</select>
 <label for="es">Subject</label><select id="es">${opt(e?.s)}</select><label for="en">Title</label><input id="en" maxlength="80" value="${esc(e?.t)}" placeholder="Unit test 1"><div class="pair"><div><label for="ed">Date</label><input type="date" id="ed" value="${e?.date||''}"></div><div><label for="ea">Time, if any</label><input type="time" id="ea" value="${e?.a||''}"></div></div>
 <p id="em" role="status" class="small" style="margin:0"></p><div class="row"><button class="go">${e?'Save':'Add date'}</button>${e?'<button type="button" data-del>Delete</button><button type="button" data-x>Cancel</button>':''}</div></form></section></div>
 <section class="paper"><h2>Add everything at once</h2><p>Have a photo or PDF of your timetable? Copy the prompt, give it to your AI app with the photo, then paste its answer here.</p><button id="pp">Copy the prompt</button><p></p><label for="pt">Paste your schedule</label><textarea id="pt" placeholder="Mon 09:00-10:00 Java @ C201&#10;2027-01-20 10:00 exam Java unit test"></textarea><p></p><button id="pr" class="go">Read it</button><div id="po" role="status" style="margin-top:14px"></div>
 ${S.tt.length?'<details style="margin-top:20px"><summary>New trimester?</summary><div class="in"><p>This removes all weekly classes. Your dates and progress stay.</p><button id="cl">Clear weekly classes</button></div></details>':''}</section>`;
 const done=()=>{edit=null;save();draw()};
 app.querySelectorAll('[data-ed]').forEach(b=>b.onclick=()=>{edit={w:b.dataset.ed,i:+b.dataset.i};draw(1);const f=$('f'+edit.w);f.scrollIntoView({block:'start'});f.querySelector('select').focus({preventScroll:true})});
 app.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{edit=null;draw(1)});
 app.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{if(!b.dataset.y){b.dataset.y=1;b.textContent='Delete for good?';return}S[edit.w].splice(edit.i,1);done()});
 $('ct').onsubmit=v=>{v.preventDefault();const s=$('cs').value,n=$('cn').value.trim()||(s?SHORT[s]:''),a=$('ca').value,b=$('cb').value,ds=[1,2,3,4,5,6,7].filter(d=>$('d'+d).checked);
  const err=!n?'Pick a subject or type a name.':!ds.length?'Pick at least one day.':!a||!b?'Add a start and end time.':a>=b?'The end time must be after the start time.':'';if(err){$('cm').textContent=err;return}
  if(c)S.tt.splice(edit.i,1);for(const d of ds)S.tt.push({d,a,b,n,r:$('cr').value.trim(),s});done()};
 $('et').onsubmit=v=>{v.preventDefault();const k=$('ek').value,s=$('es').value,date=$('ed').value,t=$('en').value.trim()||(s?SHORT[s]+' '+k:'');
  const err=!t?'Add a title, or pick a subject.':!/^\d{4}-\d\d-\d\d$/.test(date)?'Pick a date.':'';if(err){$('em').textContent=err;return}
  if(e)S.ev.splice(edit.i,1);S.ev.push({date,a:$('ea').value,k,t,s});if(until(date)<0){edit=null;save();draw(1);$('em').textContent='Saved, but that date has already passed.';return}done()};
 $('pp').onclick=x=>copy(PROMPT,x.target);
 $('pr').onclick=()=>{const r=Sched.parse($('pt').value,S.term),same=(p,q)=>JSON.stringify(p)==JSON.stringify(q),tt=r.tt.filter(x=>!S.tt.some(y=>same(x,y))),ev=r.ev.filter(x=>!S.ev.some(y=>same(x,y))),n=tt.length+ev.length;
  $('po').innerHTML=`${n?`<h3>Check this before you add it</h3><ul>${tt.map(x=>`<li>${Sched.DAYS[x.d-1]}, ${clock(x.a)} to ${clock(x.b)}: ${esc(x.n)}${x.r?', '+esc(x.r):''}</li>`).join('')}${ev.map(x=>`<li>${nice(x.date)} ${x.date.slice(0,4)}${x.a?', '+clock(x.a):''}: ${esc(x.t)} (${x.k})</li>`).join('')}</ul>`:r.tt.length+r.ev.length?'<p>These are already in your schedule.</p>':r.bad.length?'':'<p>Paste your schedule first.</p>'}${r.bad.length?`<h3>I couldn’t read ${r.bad.length==1?'this line':'these lines'}</h3><ul>${r.bad.slice(0,20).map(x=>`<li>${esc(x.slice(0,120))}</li>`).join('')}</ul><p>Write them like this: Mon 09:00-10:00 Java</p>`:''}${n?`<button class="go" id="pa">Add ${n==1?'this 1 item':`these ${n} items`}</button>`:''}`;
  if($('pa'))$('pa').onclick=()=>{S.tt.push(...tt);S.ev.push(...ev);done()}};
 if($('cl'))$('cl').onclick=x=>{if(!x.target.dataset.y){x.target.dataset.y=1;x.target.textContent='Yes, clear all classes';return}S.tt=[];done()};
}

/* Shelf: progress and settings */
function shelf(){
 const ids=Object.keys(S.items).filter(id=>byId[id]),b=ids.filter(id=>stage(id)==3).length,r=ids.length-b,mon=day().slice(0,7),nights=Object.keys(S.log).filter(d=>d.startsWith(mon)).length,trap=ids.filter(id=>S.items[id].trap),tot=S.cal.some(c=>c[1]);
 app.innerHTML=`<h1>${ids.length?`${b} baked, ${r} still rising`:'An empty shelf, for now'}</h1><p>${nights?`You studied on ${nights} ${nights==1?'night':'nights'} this month. Missed nights don’t undo anything.`:'Bake your first recipe and it will show up here.'}</p>
 <section class="paper"><h2>Your shelf</h2><p>Dough grows each time you remember it after a gap. Golden means you remembered it on three different nights.</p>${subs(S.term||'T01').map(k=>`<div class="sub"><h3>${SHORT[k]}</h3><div class="bakes">${LESSONS.filter(l=>subOf(l)==k).map(l=>mini(stage(l.id),l.t+': '+['not started','mixing','rising','baked'][stage(l.id)])).join('')}</div></div>`).join('')}</section>
 <div class="two"><section class="paper"><h2>Is your oven honest?</h2><p>When you feel sure, how often are you right? A big gap shows where to slow down.</p>${tot?SURE.map((c,i)=>{const[x,y]=S.cal[i];return `<div class="cal"><b>${c}</b><div class="bar"><b style="width:${y?x/y*100:0}%"></b></div><span>${y?`${x} of ${y}`:'none yet'}</span></div>`}).join(''):'<p>Answer a few questions first.</p>'}${trap.length?`<h3 style="margin-top:20px">Sure, but missed</h3><ul>${trap.map(id=>`<li>${esc(byId[id].t)}</li>`).join('')}</ul>`:''}</section>
 <section class="paper"><h2>Settings</h2><label for="term">Trimester</label><select id="term">${[1,2,3].map(n=>`<option value="T0${n}" ${S.term=='T0'+n?'selected':''}>Trimester ${n}</option>`).join('')}</select>
 <h3 style="margin-top:22px">Backup</h3><p class="small">Progress is saved only in this browser. Export a file now and then, and import it to get everything back or move to another phone.</p><div class="row"><button class="go" id="xp">Export backup</button><button id="ip">Import backup</button><input type="file" id="fl" accept=".json,application/json" aria-label="Backup file" hidden></div><p id="rm" role="status" class="small" style="margin-top:12px"></p><div class="row" id="yn" hidden><button class="go" id="yes">Replace with this backup</button><button id="no">Cancel</button></div>
 <details><summary>Use text instead of a file</summary><div class="in"><button id="bk">Copy backup</button><p></p><label for="rs">Paste a backup</label><textarea id="rs" style="min-height:80px"></textarea><p></p><button id="rb">Check this backup</button></div></details></section></div>`;
 $('term').onchange=e=>{S.term=e.target.value;save();draw(1)};
 const say=t=>$('rm').textContent=t,pack=()=>JSON.stringify({...S,ses:null,at:day()});let got=null;
 const check=t=>{let x;got=null;$('yn').hidden=true;try{x=JSON.parse(t)}catch{}if(!valid(x)){say('That isn’t a full Proof backup, so nothing was changed.');return}
  const at=/^\d{4}-\d\d-\d\d$/.test(x.at)?' from '+x.at:'',n=Object.keys(x.items).filter(id=>byId[id]).length;delete x.at;x.ses=null;got=x;
  say(`This backup${at} has ${n} ${n==1?'recipe':'recipes'} started. You have ${ids.length} here now, and importing replaces them.`);$('yn').hidden=false;$('yes').focus()};
 $('xp').onclick=async()=>{const name=`proof-backup-${day()}.json`,text=pack();
  try{if(window.claude?.use){const d=await claude.use('downloads');if(!d){say('Files can’t be saved from this preview. Use Copy backup below.');return}await d.save({filename:name,data:text})}
   else{const u=URL.createObjectURL(new Blob([text],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1e4)}
   say(`Exported ${name}. Keep it somewhere safe, like your Drive.`)}catch{say('The file wasn’t saved. Try again, or use Copy backup below.')}};
 $('ip').onclick=()=>$('fl').click();
 $('fl').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(f.size>2e6){say('That file is too big to be a Proof backup.');return}try{check(await f.text())}catch{say('That file couldn’t be read.')}};
 $('yes').onclick=()=>{S={...fresh(),...got};save();draw();$('rm').textContent='Backup imported.'};$('no').onclick=()=>{got=null;$('yn').hidden=true;say('Cancelled. Nothing was changed.')};
 $('bk').onclick=e=>copy(pack(),e.target).then(()=>{if(e.target.textContent.startsWith('Copied'))e.target.textContent='Backup copied'});
 $('rb').onclick=()=>check($('rs').value);
}
const obj=x=>x&&typeof x=='object'&&!Array.isArray(x);
const valid=x=>obj(x)&&x.v===1&&/^(T0[123])?$/.test(x.term)&&['items','exams','att','covered','log'].every(k=>obj(x[k]))&&(!x.help||Array.isArray(x.help)&&x.help.length==2&&x.help.every(Number.isInteger))&&(!x.tt||Sched.validTT(x.tt))&&(!x.ev||Sched.validEV(x.ev))&&Array.isArray(x.cal)&&x.cal.length==3&&x.cal.every(c=>Array.isArray(c)&&c.length==2&&c.every(Number.isFinite))&&Object.entries(x.exams).every(([k,d])=>SYL[k]&&/^\d{4}-\d\d-\d\d$/.test(d))&&Object.values(x.items).every(i=>obj(i)&&Number.isInteger(i.box)&&Number.isInteger(i.n)&&/^\d{4}-\d\d-\d\d$/.test(i.due))&&Object.values(x.att).every(a=>Array.isArray(a)&&a.every(Number.isFinite))&&Object.values(x.log).every(Number.isInteger)&&(!x.ses||obj(x.ses)&&Array.isArray(x.ses.q)&&Array.isArray(x.ses.done));

const V={tonight,cookbook,week,exams,shelf};let last='';
function draw(stay){
 const v=V[location.hash.slice(1)]?location.hash.slice(1):'tonight';
 document.querySelectorAll('nav a').forEach(a=>a.getAttribute('href')=='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 const f=document.activeElement,sel=f&&f.dataset.o!=null?`[data-o="${f.dataset.o}"]`:f&&f.id&&app.contains(f)?'#'+f.id:'';
 V[v]();
 if(stay===1||stay===true){const g=sel&&app.querySelector(sel);if(g)g.focus({preventScroll:true})}else{scrollTo(0,0);if(last){const h=app.querySelector('h1');h.tabIndex=-1;h.focus({preventScroll:true})}}
 last=v;
}
const boot=h=>{let s;try{s=JSON.parse(localStorage.getItem(KEY))}catch{}if(!valid(s)&&valid(h))s=h;if(valid(s))S={...fresh(),...s};draw();addEventListener('hashchange',()=>{edit=null;draw()})};
const hot=window.claude?.hot;hot?.snapshot?.(()=>S);hot?.ready?hot.ready(boot):boot(hot?.data);
}
