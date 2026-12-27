(()=>{const EMAIL='aselawijerathne54@gmail.com';
const L={management:{n:'Management Level',c:'#0b5ed7',d:'Build your knowledge and track your learning journey.',s:[['E2','Enterprise Management',27,'_e2','#0b5ed7'],['F2','Financial Reporting',30,'_f2','#7443c4'],['P2','Management Accounting',50,'_p2','#067a6f'],['Revision','Management Level Revision',12,'_Revision','#c85a06']]},
strategic:{n:'Strategic Level',c:'#7443c4',d:'Advance your knowledge and prepare for the strategic level.',s:[['E3','Strategic Management',55,'_e3','#0b5ed7'],['F3','Financial Strategy',32,'_f3','#7443c4'],['P3','Risk Management',26,'_p3','#067a6f'],['Revision','Strategic Level Revision',12,'_Revision3','#c85a06']]}};
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const page=(location.pathname.match(/(management|strategic)/)||[,'home'])[1];
const sum=a=>a.reduce((r,s)=>[r[0]+get(s[3]+'_done',[]).length,r[1]+s[2]],[0,0]);
const bar=(d,t,c)=>`<div class="pr"><i style="width:${d/t*100}%;background:${c}"></i></div><small>${Math.round(d/t*100)}% complete</small>`;
const btn=(u,t,c)=>`<a class="bt" style="background:${c}" href="${u}">${t} →</a>`;
const stats=(d,t)=>`<div class="st"><span><b>${t}</b>Total lessons</span><span><b>${d}</b>Completed</span><span><b>${t-d}</b>Remaining</span></div>`;
const cont=()=>{const l=get('sb_last');return `<div class="bx row"><div><h3>Continue learning</h3><p>${l?l.t:'You haven’t started any lessons yet.'}</p></div>${btn(l?l.u:'management.html',l?'Resume lesson':'Browse lessons','#0b5ed7')}</div>`};
const nav=(u,t,on)=>`<a href="${u}"${on?' class="on"':''}>${t}</a>`;
function shell(){const h=location.hash;
document.body.insertAdjacentHTML('afterbegin',`<header class="hd"><b>Study<em>Beam</em></b><nav>${nav('index.html','Home',page=='home')}${nav('management.html','Management',page=='management')}${nav('strategic.html','Strategic',page=='strategic')}</nav></header><aside class="sd">${nav('index.html','🏠 Home',page=='home'&&!h)}${nav('management.html','📚 Management Level',page=='management')}${nav('strategic.html','📚 Strategic Level',page=='strategic')}<hr>${nav('index.html#progress','📊 My Progress',h=='#progress')}${nav('index.html#bookmarks','🔖 Bookmarks',h=='#bookmarks')}${nav('index.html#settings','⚙️ Settings',h=='#settings')}<div class="sup"><h4>Study Support</h4><p>✓ Lesson Summaries</p><p>✓ Practice Questions</p><p>✓ Progress Tracking</p></div><div class="ct"><b>Contact</b><a href="mailto:${EMAIL}">${EMAIL}</a></div></aside>`);
document.body.insertAdjacentHTML('beforeend','<footer class="ft">© 2026 Asela Wijerathna. All rights reserved.</footer>')}
function home(){const h=location.hash,all=[...L.management.s,...L.strategic.s],[d,t]=sum(all);let o;
if(h=='#progress')o='<h1>My progress</h1>'+all.map(s=>`<div class="bx"><h3>${s[0]} · ${s[1]}</h3>${bar(...sum([s]),s[4])}</div>`).join('');
else if(h=='#bookmarks'){const b=get('sb_bm',[]);o='<h1>Bookmarks</h1>'+(b.map(x=>`<div class="bx row"><p>${x.t}</p>${btn(x.u,'Open lesson','#0b5ed7')}</div>`).join('')||'<div class="bx">Open a lesson and select “Bookmark” to save it here.</div>')}
else if(h=='#settings')o='<h1>Settings</h1>'+Object.entries(L).map(([k,v])=>`<div class="bx row"><h3>${v.n}</h3><button class="bt rs" data-l="${k}">Reset progress</button></div>`).join('');
else o=`<div class="bx hero"><h1>Welcome to <em>StudyBeam</em></h1><p>Your study hub for the Management and Strategic levels.</p></div><div class="gr">${Object.entries(L).map(([k,v])=>{const[a,b]=sum(v.s);return `<div class="bx" style="border-top:4px solid ${v.c}"><h2>${v.n}</h2><p>${k=='management'?'E2, F2 and P2':'E3, F3 and P3'} | ${b} lessons</p>${bar(a,b,v.c)}<p>${btn(k+'.html','Open '+v.n,v.c)}</p></div>`}).join('')}</div><div class="bx"><h3>Overall learning progress</h3>${stats(d,t)}${bar(d,t,'#0b5ed7')}</div>${cont()}`;
document.getElementById('app').innerHTML=`<div class="wr">${o}</div>`;
document.querySelectorAll('.rs').forEach(e=>e.onclick=()=>{if(e.dataset.ok){L[e.dataset.l].s.forEach(s=>['_done','_last','_mod'].forEach(x=>localStorage.removeItem(s[3]+x)));localStorage.removeItem('sb_last');e.textContent='Progress reset'}else{e.dataset.ok=1;e.textContent='Select again to confirm'}})}
shell();
if(page=='home'){home();addEventListener('hashchange',()=>{document.querySelector('.hd').remove();document.querySelector('.sd').remove();document.querySelector('.ft').remove();shell();home()});return}
const v=L[page];
window.renderLanding=()=>{const[d,t]=sum(v.s);return `<div class="wr"><p><a href="index.html">Home</a> › ${v.n}</p><h1>${v.n}</h1><p>${v.d}</p><div class="bx"><h3>Level progress</h3>${bar(d,t,v.c)}${stats(d,t)}</div><div class="gr four">${v.s.map(s=>`<div class="bx" style="border-left:4px solid ${s[4]}"><small>${s[0]}</small><h3>${s[1]}</h3><p>${s[2]} lessons</p>${bar(...sum([s]),s[4])}<p><button class="bt" style="background:${s[4]}" onclick="switchSubject('${s[0]}')">Start learning →</button></p></div>`).join('')}</div>${cont()}</div>`};
const here=()=>`${page}.html#${ACTIVE}|${state.currentModule}|${state.currentLessonId}`;
const cur=()=>moduleLessons(state.currentModule).find(l=>l.id==state.currentLessonId);
window.sbMark=()=>{const u=here(),b=get('sb_bm',[]),n=b.filter(x=>x.u!=u);if(n.length==b.length)n.push({u,t:ACTIVE+' · '+cur().title});set('sb_bm',n);render()};
const st=window.renderStage;window.renderStage=()=>st().replace('<div class="lesson-sub">',`<button class="btn-ghost" onclick="sbMark()">${get('sb_bm',[]).some(x=>x.u==here())?'★ Bookmarked':'☆ Bookmark'}</button><div class="lesson-sub">`);
const rd=window.render;window.render=()=>{rd();document.body.classList.toggle('in',!!ACTIVE);if(ACTIVE&&state.view=='module')set('sb_last',{u:here(),t:ACTIVE+' · '+cur().title})};
const[s,m,id]=decodeURIComponent(location.hash.slice(1)).split('|');
if(SUBJECTS[s]){switchSubject(s);if(CD()[m]){state.view='module';state.currentModule=m;state.currentLessonId=id;render()}}else render();
})();
