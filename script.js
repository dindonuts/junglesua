const $=s=>document.querySelector(s),app=$('#app');
let st={done:[],fav:[],scores:{},dark:false};
try{st={...st,...JSON.parse(localStorage.jsa||'{}')}}catch(e){}
const save=()=>{try{localStorage.jsa=JSON.stringify(st)}catch(e){}};
const theme=()=>document.body.classList.toggle('dark',st.dark);
$('#theme').onclick=()=>{st.dark=!st.dark;save();theme()};
const card=a=>`<a class="card" href="#a/${a.id}"><h3>${a.title}</h3>${a.category}<br><small>${a.level}, ${a.minutes} min${st.done.includes(a.id)?', completed':''}${st.fav.includes(a.id)?' ★':''}</small></a>`;
const opts=k=>[...new Set(articles.map(a=>a[k]))].map(x=>`<option>${x}</option>`).join('');
function quizBox(a,el){const [q,o,c,why]=a.quiz,d=document.createElement('div');d.className='card';
d.innerHTML=`<p><b>${q}</b></p>${o.map(x=>`<button>${x}</button>`).join('')}<p aria-live="polite"></p>`;
d.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{st.scores[a.id]=i===c?1:0;save();d.lastChild.textContent=(i===c?'Correct. ':'Not quite. ')+why+' Reference: '+SOURCES[a.source][0]});el.append(d)}
function render(){const [page,id]=location.hash.slice(1).split('/');scrollTo(0,0);
const a=articles.find(x=>x.id===id);
if(page==='a'&&a){const sec=(h,t)=>`<h2>${h}</h2><p>${t}</p>`,[n,u]=SOURCES[a.source];
app.innerHTML=`<h1>${a.title}</h1><p>${a.category}, ${a.level}, ${a.minutes} min</p><p>${a.intro}</p>${sec('What to know',a.detail)}${sec('Why it matters',a.why)}${sec('Equipment',a.gear)}<div class="warn">${sec('Safety',a.safety)}</div>${sec('Common mistake',a.mistakes)}${sec('Key takeaway',a.takeaway)}<p>Further reading: <a href="${u}">${n}</a> (organisation home page)</p><button id="d"></button><button id="f"></button><button onclick="print()">Print</button><h2>Mini quiz</h2><div id="q"></div><h2>Related</h2><div class="grid">${articles.filter(x=>x!==a&&x.category===a.category).map(card).join('')||'<a href="#library">Browse the library</a>'}</div>`;
[['d','done','Mark as completed','Completed ✓'],['f','fav','Save to favourites','Saved ★']].forEach(([i,k,off,on])=>{const b=$('#'+i),draw=()=>b.textContent=st[k].includes(a.id)?on:off;draw();b.onclick=()=>{st[k]=st[k].includes(a.id)?st[k].filter(x=>x!==a.id):[...st[k],a.id];save();draw()}});quizBox(a,$('#q'))}
else if(page==='library'){app.innerHTML=`<h1>Library</h1><input id="s" type="search" placeholder="Search topics or equipment" aria-label="Search"><select id="c" aria-label="Category"><option value="">All categories</option>${opts('category')}</select><select id="l" aria-label="Level"><option value="">All levels</option>${opts('level')}</select><select id="m" aria-label="Status"><option value="">All articles</option><option value="fav">Favourites</option><option value="done">Completed</option><option value="todo">Not completed</option></select><select id="o" aria-label="Sort"><option value="new">Recently added</option><option value="az">A to Z</option><option value="time">Shortest first</option></select><div class="grid" id="r"></div>`;
const draw=()=>{const v=i=>$('#'+i).value,m=v('m');let r=articles.filter(a=>JSON.stringify(a).toLowerCase().includes(v('s').toLowerCase())&&(!v('c')||a.category===v('c'))&&(!v('l')||a.level===v('l'))&&(!m||(m==='todo'?!st.done.includes(a.id):st[m].includes(a.id)))).reverse();
if(v('o')==='az')r.sort((x,y)=>x.title.localeCompare(y.title));if(v('o')==='time')r.sort((x,y)=>x.minutes-y.minutes);$('#r').innerHTML=r.map(card).join('')||'No matches. Try another word or filter.'};
app.querySelectorAll('input,select').forEach(e=>e.oninput=draw);draw()}
else if(page==='quiz'){app.innerHTML='<h1>Quiz</h1><p id="sc"></p>';const show=()=>$('#sc').textContent=`Score: ${Object.values(st.scores).reduce((x,y)=>x+y,0)} of ${articles.length}`;articles.forEach(x=>quizBox(x,app));app.onclick=show;show()}
else if(page==='progress'){const n=st.done.length,xp=n*10+Object.values(st.scores).filter(Boolean).length*5,rank=['Beginner','Explorer','Ranger','Expert'][Math.min(3,Math.floor(xp/60))];
app.innerHTML=`<h1>Progress</h1><p>${rank}, ${xp} XP. ${n} of ${articles.length} articles completed.</p><progress max="${articles.length}" value="${n}"></progress><p>${n?'Badge earned: First Explorer':'Complete an article to earn your first badge.'}</p>`}
else{const day=Math.floor(Date.now()/864e5)%articles.length,d=articles[day];
app.innerHTML=`<section class="hero"><h1>Jungle Survival Academy</h1><p>Learn the skills. Understand nature. Stay prepared.</p><a class="btn" href="#library">Start exploring</a><a class="btn" href="#a/${articles[Math.random()*articles.length|0].id}">Random article</a></section><div class="warn"><p><b>Emergency in Indonesia:</b> 112 general, 119 ambulance, 115 BASARNAS. 112 coverage can vary by area. This site does not replace training or professional help.</p></div><h2>Today’s knowledge</h2><p>${d.title}: ${d.takeaway}</p><div class="grid">${card(d)}</div><h2>Recently added</h2><div class="grid">${articles.slice(-6).reverse().map(card).join('')}</div>`}}
addEventListener('hashchange',()=>{app.onclick=null;render()});theme();render();
