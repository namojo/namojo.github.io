/* CCAP (CCAR-P v1.1) 자격 학습: 해시 라우팅 단일 페이지. 데이터는 data/*.json, 시험 안내는 exam.js */
(()=>{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const main=$('#main'), E=window.CCAP_EXAM, LET='ABCDE';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const inl=s=>{const cs=[];return esc(s).replace(/`([^`]+)`/g,(_,c)=>{cs.push(c);return `\u0000${cs.length-1}\u0000`}).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>').replace(/\u0000(\d+)\u0000/g,(_,i)=>`<code>${cs[i]}</code>`)};
const store=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){toast('브라우저 저장 공간을 쓸 수 없어 기록이 남지 않습니다.')}};
/* p: {문항id:[고른 답,맞음 0|1]}, s: 별표, r: 읽은 항목, l: 마친 레슨, v: 보기 방식 */
const S=Object.assign({p:{},s:{},r:{},l:{},v:'both'},store('ccap-study',{}));
const save=()=>put('ccap-study',S);
let toastT;const toast=m=>{const t=$('#toast');t.textContent=m;t.className='on';clearTimeout(toastT);toastT=setTimeout(()=>t.className='',3200)};
const cache={};
const get=f=>cache[f]??=fetch(`data/${f}.json`).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).catch(e=>{delete cache[f];throw e});
let G;
const dom=d=>G.domains[d-1], tsOf=d=>Object.keys(G.ts).filter(t=>t[0]==d);
const stat=pre=>{let n=0,ok=0;for(const k in S.p)if(k.startsWith(pre)){n++;ok+=S.p[k][1]}return{n,ok}};
const pct=(a,b)=>b?Math.round(a/b*100):0;

/* ---------- 첫 화면 ---------- */
function omr(){
  return `<div class="omr" role="group" aria-label="출제 항목별 진도">
   <div class="omr-h"><b>분야별 답안지</b><span>맞힌 문항만큼 칸이 채워집니다</span></div>
   ${G.domains.map(x=>`<div class="omr-r"><span class="no">${x.d}</span><div class="bs">${tsOf(x.d).map(t=>{const s=stat(t+'-');return `<a class="bub" style="--f:${pct(s.ok,G.ts[t].n)}%" href="#/study/${t}" title="${esc(G.ts[t].t)}" aria-label="${t} ${esc(G.ts[t].t)}, ${G.ts[t].n}문항 중 ${s.ok}문항 맞힘"><span>${t}</span></a>`}).join('')}</div><span class="w">${x.w}%</span></div>`).join('')}
  </div>`;
}
function home(){
  const all=G.domains.reduce((a,x)=>a+x.n,0), tsCount=Object.keys(G.ts).length, s=stat('');
  main.innerHTML=`
  <section class="hero"><div class="wrap two">
    <div><h1>Claude 아키텍트 프로,<br>분야별로 준비합니다</h1>
      <p class="lead">Claude Certified Architect – Professional(CCAR-P · CCAP) v1.1의 시험 안내, 출제 항목 ${tsCount}개 학습 가이드, 연습문제 ${all}개를 한곳에 모았습니다. 모든 문제는 한글, 영어, 해설로 되어 있습니다.</p>
      <p class="go"><a class="btn pri" href="${s.n?'#/practice':'#/study/3.1'}">${s.n?'이어서 문제 풀기':'비중 큰 3분야부터 시작하기'}</a><a class="btn" href="#/exam">시험 안내 먼저 보기</a></p>
      ${s.n?`<p class="mute">지금까지 ${s.n}문항을 풀어 ${s.ok}문항을 맞혔습니다.</p>`:''}
    </div>${omr()}
  </div></section>
  <section class="wrap sec"><h2>시험 한눈에 보기</h2>
    <dl class="facts">${E.facts.map(f=>`<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>
    <p><a href="#/exam">응시 자격과 신청 방법 자세히 보기</a></p></section>
  <section class="wrap sec"><h2>일곱 분야</h2>${domTable()}</section>
  <section class="wrap sec"><h2>추천 학습 순서</h2><ol class="path">${E.path.map(p=>`<li><h3>${p[0]}</h3><p>${p[1]}</p><a href="${p[2]}">${p[3]}</a></li>`).join('')}</ol></section>
  <section class="wrap sec"><h2>자주 묻는 질문</h2>${E.faq.map(f=>`<details class="faq"><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</section>`;
}
function domTable(){
  const maxW=Math.max(...G.domains.map(x=>x.w));
  return `<ul class="doms">${G.domains.map(x=>{const s=stat(x.d+'.');return `<li><span class="no">${x.d}</span><div class="dt"><h3>${x.t}</h3><p class="en">${esc(x.e)}</p><p>${x.s}</p></div>
   <div class="dw"><div class="wbar"><i style="width:${x.w/maxW*100}%"></i></div><b>${x.w}%</b></div>
   <div class="da"><a class="btn sm" href="#/study/${x.d}.1">학습하기</a><a class="btn sm" href="#/practice/${x.d}">문제 ${x.n}개</a>${s.n?`<small>${s.n}개 풀이, 정답률 ${pct(s.ok,s.n)}%</small>`:''}</div></li>`}).join('')}</ul>`;
}

/* ---------- 시험 안내 ---------- */
function exam(){
  main.innerHTML=`<div class="wrap page"><header class="ph"><h1>시험 안내와 응시 방법</h1><p class="lead">${E.CHECKED}에 확인한 공식 Exam Guide v1.1(2026년 12월 7일 시행) 기준입니다. 규정은 바뀔 수 있으니 결제하기 전에 아래 공식 페이지를 다시 확인하세요.</p></header>
  <nav class="toc" aria-label="이 페이지 목차">${[['x1','시험 개요'],['x2','출제 분야'],['x3','응시 방법'],['x4','온라인 시험 점검'],['x5','변경과 재응시'],['x6','참고한 페이지']].map(a=>`<button type="button" data-go="${a[0]}">${a[1]}</button>`).join('')}</nav>
  <section id="x1"><h2>시험 개요</h2><div class="scroll"><table class="ft"><tbody>${E.facts.map(f=>`<tr><th scope="row">${f[0]}</th><td><b>${f[1]}</b><br>${f[2]}</td></tr>`).join('')}</tbody></table></div>
   <p>권장 경험은 시스템 아키텍처·플랫폼 엔지니어링 3년 이상, 프로덕션 환경에서 Claude를 직접 운영한 경험 6개월 이상입니다. 별도 필수 선수 자격은 없으며 <a href="/ccaf/">CCAF(Foundations)</a> 범위가 기본 전제 지식으로 가정됩니다.</p></section>
  <section id="x2"><h2>출제 분야와 시나리오 유형</h2>${domTable()}<h3>주요 시나리오 유형</h3><p>프로덕션 아키텍처 다이어그램, 설정 파일, 로그·트레이스, 평가 결과, 코드를 제시하고 제약 조건과 트레이드오프를 판단하는 문항이 출제됩니다.</p><ul class="scen">${E.scen.map(s=>`<li><b>${s[0]}</b><span class="en">${s[1]}</span></li>`).join('')}</ul></section>
  <section id="x3"><h2>응시 방법</h2><ol class="steps">${E.steps.map(s=>`<li><h3>${s[0]}</h3><p>${inl(s[1])}</p></li>`).join('')}</ol></section>
  <section id="x4"><h2>온라인 시험 전날 점검</h2><ul class="chk">${E.online.map(s=>`<li><label><input type="checkbox"><span>${inl(s)}</span></label></li>`).join('')}</ul></section>
  <section id="x5"><h2>일정 변경과 재응시</h2><div class="scroll"><table class="ft"><tbody>${E.rules.map(r=>`<tr><th scope="row">${r[0]}</th><td>${r[1]}</td></tr>`).join('')}</tbody></table></div><p>재응시할 때마다 응시료($175)를 다시 냅니다. 기한 내 갱신은 무료 비감독 평가로 진행합니다.</p></section>
  <section id="x6"><h2>참고한 페이지</h2><ul class="srcs">${E.src.map(s=>`<li><a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a><span>${s[2]}</span></li>`).join('')}</ul></section></div>`;
}

/* ---------- 학습 가이드 ---------- */
function study(t){
  if(!G.ts[t])t=/^[1-7]$/.test(t)?t+'.1':'1.1';
  const g=G.ts[t],d=dom(t[0]),keys=Object.keys(G.ts),i=keys.indexOf(t),s=stat(t+'-');
  main.innerHTML=`<div class="wrap split">
  <aside><label class="pick">출제 항목<select id="tsel">${G.domains.map(x=>`<optgroup label="${x.d}. ${x.t}">${tsOf(x.d).map(k=>`<option value="${k}"${k===t?' selected':''}>${k} ${esc(G.ts[k].t)}</option>`).join('')}</optgroup>`).join('')}</select></label>
   <nav class="tree" aria-label="출제 항목">${G.domains.map(x=>`<details${x.d==t[0]?' open':''}><summary><span class="no">${x.d}</span>${x.t}</summary>${tsOf(x.d).map(k=>`<a href="#/study/${k}"${k===t?' aria-current="page"':''}><span class="mono">${k}</span>${esc(G.ts[k].t)}${S.r[k]?'<i class="ok" role="img" aria-label="읽음"></i>':''}</a>`).join('')}</details>`).join('')}</nav></aside>
  <article class="guide"><p class="crumb">${d.d}분야. ${d.t}, 비중 ${d.w}%</p>
   <h1><span class="mono">${t}</span> ${esc(g.t)}</h1><p class="en">${esc(g.e)}</p>
   <p class="what">${inl(g.w)}</p>
   <h2>핵심</h2><ul class="key">${g.k.map(x=>`<li>${inl(x)}</li>`).join('')}</ul>
   ${g.c?`<h2>예시</h2><pre><code>${esc(g.c)}</code></pre>`:''}
   <h2>이런 상황이면</h2><div class="scroll"><table class="pk"><thead><tr><th>상황</th><th>고를 답</th></tr></thead><tbody>${g.p.map(r=>`<tr><td>${inl(r[0])}</td><td>${inl(r[1])}</td></tr>`).join('')}</tbody></table></div>
   <h2>틀리기 쉬운 보기</h2><ul class="trap">${g.x.map(x=>`<li>${inl(x)}</li>`).join('')}</ul>
   <p class="go"><a class="btn pri" href="#/practice/${t[0]}/${t}">이 항목 문제 ${g.n}개 풀기</a><button class="btn" id="read" type="button">${S.r[t]?'읽음 표시 해제':'읽음으로 표시'}</button></p>
   ${s.n?`<p class="mute">${g.n}문항 중 ${s.n}문항을 풀어 ${s.ok}문항을 맞혔습니다.</p>`:''}
   ${g.ls&&g.ls.length?`<h2>더 읽을 심화 노트</h2><ul class="rel">${g.ls.map(l=>`<li><a href="#/courses/${l[0]}/${l[1]}">${esc(l[2])}</a></li>`).join('')}</ul>`:''}
   <nav class="pn" aria-label="이전 다음 항목">${i?`<a href="#/study/${keys[i-1]}">이전: ${keys[i-1]} ${esc(G.ts[keys[i-1]].t)}</a>`:'<span></span>'}${keys[i+1]?`<a href="#/study/${keys[i+1]}">다음: ${keys[i+1]} ${esc(G.ts[keys[i+1]].t)}</a>`:''}</nav>
  </article></div>`;
  $('#tsel').onchange=e=>location.hash='#/study/'+e.target.value;
  $('#read').onclick=()=>{S.r[t]?delete S.r[t]:S.r[t]=1;save();const y=scrollY;study(t);scrollTo(0,y);$('#read').focus({preventScroll:true})};
}

/* ---------- 문항 카드 ---------- */
const byId={};
function card(q,o={}){
  const P=o.picks||S.p, my=P[q.id]&&P[q.id][0], done=!!my||o.show, multi=q.a.length>1, sel=o.sel||'';
  const list=arr=>`<ol class="opts">${arr.map((t,i)=>{const k=LET[i];let c='';
    if(done){if(q.a.includes(k))c=' good';else if(my&&my.includes(k))c=' bad'}else if(sel.includes(k))c=' sel';
    const tag=done&&q.a.includes(k)?'<em>정답</em>':done&&my&&my.includes(k)?'<em>내 답</em>':'';
    return `<li><button type="button" class="opt${c}" data-k="${k}"${done?' disabled':''} aria-pressed="${sel.includes(k)||!!(my&&my.includes(k))}"><span class="b">${k}</span><span>${t}${tag}</span></button></li>`}).join('')}</ol>`;
  return `<article class="q" data-id="${q.id}">
   <header><a class="mono" href="#/q/${q.id}">${q.id}</a><a class="tsn" href="#/study/${q.ts}">${esc(G.ts[q.ts].t)}</a>${q.sc&&G.sc[q.sc]?`<span class="sc">${G.sc[q.sc]}</span>`:''}${multi?`<span class="sc mu">${q.a.length}개 선택</span>`:''}<button type="button" class="star" aria-pressed="${!!S.s[q.id]}" aria-label="별표"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></svg></button></header>
   <div class="cols v-${o.view||S.v}"><section class="ko"><h4>한글</h4><p class="stem">${q.ko}</p>${list(q.ok)}</section><section class="en" lang="en"><h4 lang="ko">영어</h4><p class="stem">${q.en}</p>${list(q.oe)}</section></div>
   ${o.exam?'':done?`<section class="ex"><h4 tabindex="-1">해설</h4><p class="res">${my?(P[q.id][1]?'맞았습니다.':`틀렸습니다. 고른 답은 ${[...my].join(', ')}입니다.`):''} 정답 <b>${[...q.a].join(', ')}</b></p><p>${q.ex}</p>${o.review?'':'<button type="button" class="btn sm" data-act="retry">다시 풀기</button>'}</section>`
    :`<p class="act">${multi?`<button type="button" class="btn sm pri" data-act="submit"${sel.length===q.a.length?'':' disabled'}>${q.a.length}개 골라 채점하기</button>`:'<span class="mute">보기를 누르면 바로 채점합니다.</span>'}<button type="button" class="btn sm" data-act="show">정답과 해설 보기</button></p>`}
  </article>`;
}
const sels={}, shown=new Set();
function redraw(id,focus){const el=$(`.q[data-id="${id}"]`);if(!el)return;const q=byId[id];el.outerHTML=card(q,{sel:sels[id],show:shown.has(id)});if(focus){const f=$(`.q[data-id="${id}"] ${focus}`);f&&f.focus({preventScroll:true})}}
function grade(q,a){const x=[...a].sort().join('');S.p[q.id]=[x,+(x===q.a)];save()}
let upd=()=>{};
main.addEventListener('click',e=>{
  const go=e.target.closest('[data-go]');if(go){$('#'+go.dataset.go).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});return}
  const el=e.target.closest('.q');if(!el)return;const id=el.dataset.id,q=byId[id];
  if(e.target.closest('.star')){S.s[id]?delete S.s[id]:S.s[id]=1;save();$('.star',el).setAttribute('aria-pressed',!!S.s[id]);return}
  if(el.closest('.mock'))return;
  const o=e.target.closest('.opt'),b=e.target.closest('[data-act]');
  if(o&&!o.disabled){const k=o.dataset.k;
    if(q.a.length===1){grade(q,k);redraw(id,'.ex h4');upd();return}
    let s=sels[id]||'';s=s.includes(k)?s.replace(k,''):(s+k).slice(-q.a.length);sels[id]=s;const side=o.closest('section').className;redraw(id,`.${side} [data-k="${k}"]`);return}
  if(!b)return;
  if(b.dataset.act==='submit'){grade(q,sels[id]);delete sels[id]}
  if(b.dataset.act==='show')shown.add(id);
  if(b.dataset.act==='retry'){delete S.p[id];delete sels[id];shown.delete(id);save()}
  redraw(id,b.dataset.act==='retry'?'.opt':'.ex h4');upd();
});

/* ---------- 분야별 문제 ---------- */
const F={st:'all',q:'',pg:0,key:''};
async function practice(d,t){
  d=/^[1-7]$/.test(d)?+d:1;t=G.ts[t]&&t[0]==d?t:'';
  if(F.key!==d+t){F.key=d+t;F.pg=0}
  const Q=await get('d'+d);Q.forEach(q=>byId[q.id]=q);const x=dom(d);
  main.innerHTML=`<div class="wrap page"><header class="ph"><h1>분야별 문제</h1></header>
   <nav class="dtabs" aria-label="분야">${G.domains.map(y=>`<a href="#/practice/${y.d}"${y.d===d?' aria-current="page"':''}><span class="no">${y.d}</span><span>${y.t}<small>${y.n}문항, 비중 ${y.w}%</small></span></a>`).join('')}</nav>
   <div class="flt"><label>출제 항목<select id="ft"><option value="">전체 (${x.n})</option>${tsOf(d).map(k=>`<option value="${k}"${k===t?' selected':''}>${k} ${esc(G.ts[k].t)} (${G.ts[k].n})</option>`).join('')}</select></label>
    <label>상태<select id="fs">${[['all','전체'],['new','안 푼 문항'],['bad','틀린 문항'],['star','별표']].map(a=>`<option value="${a[0]}"${F.st===a[0]?' selected':''}>${a[1]}</option>`).join('')}</select></label>
    <label>언어<select id="fv">${[['both','한글과 영어'],['ko','한글만'],['eng','영어만']].map(a=>`<option value="${a[0]}"${S.v===a[0]?' selected':''}>${a[1]}</option>`).join('')}</select></label>
    <label class="gr">검색<input id="fq" type="search" value="${esc(F.q)}" placeholder="예: idempotency, Bedrock, LLM-as-judge"></label></div>
   <p class="cnt" id="cnt" role="status"></p><div id="list"></div><nav class="pn" id="pg" aria-label="문항 페이지"></nav></div>`;
  let L=[];const N=10;
  const filt=()=>{const w=F.q.trim().toLowerCase();L=Q.filter(q=>(!t||q.ts===t)&&(F.st==='all'||(F.st==='new'&&!S.p[q.id])||(F.st==='bad'&&S.p[q.id]&&!S.p[q.id][1])||(F.st==='star'&&S.s[q.id]))&&(!w||(q.id+q.en+q.ko+q.ex+q.oe.join()+q.ok.join()).toLowerCase().includes(w)));if(F.pg*N>=L.length)F.pg=0};
  const cnt=()=>{const s=stat(t?t+'-':d+'.');$('#cnt').textContent=`${L.length}문항${L.length>N?` 중 ${F.pg*N+1}~${Math.min(L.length,F.pg*N+N)}번째`:''}. ${s.n?`지금까지 ${s.n}개를 풀어 정답률 ${pct(s.ok,s.n)}%입니다.`:'아직 푼 문항이 없습니다.'}`};
  const draw=()=>{cnt();$('#list').innerHTML=L.slice(F.pg*N,F.pg*N+N).map(q=>card(q,{sel:sels[q.id],show:shown.has(q.id)})).join('')||`<p class="empty">조건에 맞는 문항이 없습니다. 상태를 '전체'로 바꾸거나 검색어를 지워 보세요.</p>`;
    const n=Math.ceil(L.length/N);$('#pg').innerHTML=n>1?`<button class="btn" type="button" data-p="-1"${F.pg?'':' disabled'}>이전 10개</button><span>${F.pg+1} / ${n}</span><button class="btn" type="button" data-p="1"${F.pg<n-1?'':' disabled'}>다음 10개</button>`:''};
  filt();draw();upd=cnt;
  $('#ft').onchange=e=>location.hash=`#/practice/${d}${e.target.value?'/'+e.target.value:''}`;
  $('#fs').onchange=e=>{F.st=e.target.value;F.pg=0;filt();draw()};
  $('#fv').onchange=e=>{S.v=e.target.value;save();draw()};
  let qt;$('#fq').oninput=e=>{clearTimeout(qt);qt=setTimeout(()=>{F.q=e.target.value;F.pg=0;filt();draw()},180)};
  $('#pg').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;F.pg+=+b.dataset.p;filt();draw();$('#cnt').scrollIntoView()};
}
async function one(id){
  const d=id[0];if(!/^[1-7]$/.test(d))return practice(1);
  (await get('d'+d)).forEach(q=>byId[q.id]=q);const q=byId[id];
  main.innerHTML=`<div class="wrap page"><h1 class="sr">문항 ${esc(id)}</h1><p class="crumb"><a href="#/practice/${d}/${q?q.ts:''}">${d}분야 문제 목록으로</a></p>${q?card(q,{show:shown.has(id)}):'<p class="empty">이 번호의 문항이 없습니다.</p>'}</div>`;
}

/* ---------- 실전 연습 ---------- */
const MK='ccap-mock', HK='ccap-mock-hist';let tick;
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
async function loadAll(){const r=await Promise.all([1,2,3,4,5,6,7].map(d=>get('d'+d)));r.flat().forEach(q=>byId[q.id]=q);return r}
async function mock(){
  const m=store(MK,null);
  if(m){await loadAll();if(m.ids.every(i=>byId[i]))return m.done?result(m):run(m)}
  start();
}
function start(){
  const H=store(HK,[]);
  main.innerHTML=`<div class="wrap page narrow"><header class="ph"><h1>실전 연습</h1><p class="lead">일곱 분야에서 공식 v1.1 비중(18·13·21·17·16·7·8%)대로 문제를 뽑습니다. 끝낼 때까지 정답은 보이지 않고, 채점하면 분야별 정답률이 나옵니다.</p></header>
   <div class="modes">${[[70,120,'실제 시험과 같은 분량 (70문항 · 120분)'],[35,60,'절반 분량 (35문항 · 60분)']].map(a=>`<button type="button" class="mode" data-n="${a[0]}" data-m="${a[1]}"><b>${a[0]}문항, ${a[1]}분</b><span>${a[2]}</span></button>`).join('')}</div>
   <p class="mute">영어로 시작합니다. 푸는 중에 한글을 함께 볼 수도 있습니다. 창을 닫아도 답은 남지만 시간은 계속 흐릅니다.</p>
   ${H.length?`<h2>지난 결과</h2><div class="scroll"><table class="ft"><thead><tr><th>날짜</th><th>정답</th><th>정답률</th></tr></thead><tbody>${H.map(h=>`<tr><td>${esc(h.d)}</td><td>${h.ok} / ${h.n}</td><td>${pct(h.ok,h.n)}%</td></tr>`).join('')}</tbody></table></div>`:''}</div>`;
  $$('.mode').forEach(b=>b.onclick=async()=>{b.disabled=true;
    try{const D=await loadAll(),w=+b.dataset.n===70?[13,9,15,12,11,5,5]:[6,5,7,6,6,2,3];
      const m={ids:shuf(D.flatMap((q,i)=>shuf(q.map(x=>x.id)).slice(0,w[i]))),a:{},f:{},i:0,end:Date.now()+b.dataset.m*6e4,v:'eng'};put(MK,m);run(m);scrollTo(0,0)}
    catch(e){b.disabled=false;toast('문항을 불러오지 못했습니다. 연결을 확인하고 다시 눌러 주세요.')}});
}
function run(m){
  clearInterval(tick);const n=m.ids.length;
  main.innerHTML=`<div class="wrap split mock"><div><h1 class="sr">실전 연습</h1><div class="mh"><b id="mno"></b><label>언어 <select id="mv"><option value="eng">영어만</option><option value="both">한글과 영어</option><option value="ko">한글만</option></select></label><span class="timer mono" id="tm" role="timer" aria-label="남은 시간"></span></div><div id="mq"></div>
   <div class="pn"><button class="btn" id="mp" type="button">이전</button><button class="btn" id="mf" type="button"></button><button class="btn pri" id="mn" type="button">다음</button></div></div>
   <aside class="sheet"><h2>답안지</h2><div class="cells" id="mc"></div><p class="mute" id="ml"></p><button class="btn pri" id="me" type="button">채점하기</button><button class="btn" id="mx" type="button">그만두기</button></aside></div>`;
  $('#mv').value=m.v;
  const draw=()=>{const q=byId[m.ids[m.i]];$('#mno').textContent=`${n}문항 중 ${m.i+1}번`;$('#mq').innerHTML=card(q,{exam:1,sel:m.a[q.id]||'',picks:{},view:m.v});
    $('#mp').disabled=!m.i;$('#mn').disabled=m.i===n-1;$('#mf').textContent=m.f[q.id]?'다시 보기 해제':'다시 보기 표시';
    $('#mc').innerHTML=m.ids.map((id,i)=>`<button type="button" class="cell${m.a[id]?' on':''}${m.f[id]?' fl':''}" data-i="${i}"${i===m.i?' aria-current="true"':''} aria-label="${i+1}번${m.a[id]?', 답함':''}${m.f[id]?', 다시 보기':''}">${i+1}</button>`).join('');
    const left=m.ids.filter(id=>!m.a[id]).length;$('#ml').textContent=left?`${left}문항이 비어 있습니다.`:'모든 문항에 답했습니다.';put(MK,m)};
  const move=i=>{m.i=i;draw();$('.mh').scrollIntoView({block:'nearest'})};
  draw();
  $('#mv').onchange=e=>{m.v=e.target.value;draw()};
  $('#mp').onclick=()=>move(m.i-1);$('#mn').onclick=()=>move(m.i+1);
  $('#mf').onclick=()=>{const id=m.ids[m.i];m.f[id]?delete m.f[id]:m.f[id]=1;draw()};
  $('#mc').onclick=e=>{const b=e.target.closest('.cell');b&&move(+b.dataset.i)};
  $('#mq').onclick=e=>{const o=e.target.closest('.opt');if(!o)return;e.stopPropagation();const q=byId[m.ids[m.i]],k=o.dataset.k;let s=m.a[q.id]||'';
    s=q.a.length===1?k:s.includes(k)?s.replace(k,''):(s+k).slice(-q.a.length);if(s)m.a[q.id]=s;else delete m.a[q.id];const side=o.closest('section').className;draw();$(`#mq .${side} [data-k="${k}"]`).focus({preventScroll:true})};
  const twice=(id,label,fn)=>{const b=$(id),t=b.textContent;b.onclick=()=>{if(b.dataset.c)return fn();b.dataset.c=1;b.textContent=label;setTimeout(()=>{if(b.isConnected){delete b.dataset.c;b.textContent=t}},4000)}};
  twice('#me','한 번 더 누르면 채점합니다',()=>finish(m));
  twice('#mx','한 번 더 누르면 답이 지워집니다',()=>{clearInterval(tick);localStorage.removeItem(MK);start()});
  const t=()=>{if(!$('#tm'))return clearInterval(tick);const s=Math.max(0,Math.round((m.end-Date.now())/1000));$('#tm').textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;$('#tm').classList.toggle('low',s<600);if(!s){finish(m);toast('시간이 끝나 자동으로 채점했습니다.')}};
  tick=setInterval(t,1000);t();
}
function finish(m){
  clearInterval(tick);m.done=1;m.r={};let ok=0;
  for(const id of m.ids){const q=byId[id],a=[...(m.a[id]||'')].sort().join('');const r=+(a===q.a);ok+=r;m.r[id]=[a,r];if(a)S.p[id]=[a,r]}
  save();put(MK,m);const H=store(HK,[]);H.unshift({d:new Date().toLocaleDateString('ko-KR'),ok,n:m.ids.length});put(HK,H.slice(0,10));result(m);scrollTo(0,0);
}
function result(m){
  const n=m.ids.length,ok=m.ids.filter(i=>m.r[i][1]).length,W=m.ids.filter(i=>!m.r[i][1]);
  const by=G.domains.map(x=>{const q=m.ids.filter(i=>i[0]==x.d);return{x,n:q.length,ok:q.filter(i=>m.r[i][1]).length}});
  const weak=[...by].sort((a,b)=>(a.n?a.ok/a.n:1)-(b.n?b.ok/b.n:1))[0];
  main.innerHTML=`<div class="wrap page"><header class="ph"><h1>${n}문항 중 ${ok}문항을 맞혔습니다</h1><p class="lead">정답률 ${pct(ok,n)}%입니다. 실제 시험은 환산 점수 720점이 기준이고 환산 방법은 공개되지 않아, 여기서는 정답률만 보여 드립니다.</p></header>
   <h2>분야별 정답률</h2><ul class="rs">${by.map(b=>`<li><span>${b.x.d}. ${b.x.t}</span><div class="wbar"><i style="width:${pct(b.ok,b.n)}%"></i></div><b>${b.ok}/${b.n}</b></li>`).join('')}</ul>
   <p class="go">${weak&&weak.ok<weak.n?`<a class="btn pri" href="#/study/${weak.x.d}.1">가장 약한 ${weak.x.d}분야 공부하기</a>`:''}<button class="btn" id="again" type="button">새로 시작하기</button></p>
   ${W.length?`<h2>틀렸거나 비운 문항 ${W.length}개</h2>${W.map(i=>card(byId[i],{picks:m.r,show:1,review:1,view:'both'})).join('')}`:''}</div>`;
  $('#again').onclick=()=>{localStorage.removeItem(MK);start();scrollTo(0,0)};
}

/* ---------- 심화 노트 ---------- */
function md(src){
  const L=src.replace(/\r/g,'').split('\n');let h='',i=0;const st=[];const close=n=>{while(st.length>n)h+=`</li></${st.pop().t}>`};
  while(i<L.length){const l=L[i];let m;
    if(/^\s*```/.test(l)){const b=[];i++;while(i<L.length&&!/^\s*```/.test(L[i]))b.push(L[i++]);i++;h+=`<pre><code>${esc(b.join('\n'))}</code></pre>`;continue}
    if(/^\s*\|/.test(l)&&/^\s*\|?[\s:|-]+$/.test(L[i+1]||'')){close(0);const row=r=>r.trim().replace(/^\||\|$/g,'').split(/(?<!\\)\|/).map(c=>inl(c.trim().replace(/\\\|/g,'|')));h+=`<div class="scroll"><table class="pk"><thead><tr>${row(l).map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>`;i+=2;while(i<L.length&&/^\s*\|/.test(L[i]))h+=`<tr>${row(L[i++]).map(c=>`<td>${c}</td>`).join('')}</tr>`;h+='</tbody></table></div>';continue}
    if(m=l.match(/^(#{1,6})\s+(.*)/)){close(0);const n=Math.min(6,Math.max(4,m[1].length+2));h+=`<h${n}>${inl(m[2])}</h${n}>`;i++;continue}
    if(m=l.match(/^(\s*)([-*]|\d+[.)])\s+(.*)/)){const ind=m[1].replace(/\t/g,'  ').length,t=/\d/.test(m[2])?'ol':'ul';while(st.length&&st[st.length-1].n>ind)h+=`</li></${st.pop().t}>`;
      if(st.length&&st[st.length-1].n===ind){if(st[st.length-1].t!==t){h+=`</li></${st.pop().t}><${t}><li>`;st.push({n:ind,t})}else h+='</li><li>'}else{h+=`<${t}><li>`;st.push({n:ind,t})}h+=inl(m[3]);i++;continue}
    if(!l.trim()){i++;continue}
    if(st.length&&/^\s{2,}/.test(l)){h+='<br>'+inl(l.trim());i++;continue}
    close(0);if(m=l.match(/^>\s?(.*)/))h+=`<blockquote>${inl(m[1])}</blockquote>`;else h+=`<p>${inl(l)}</p>`;i++}
  close(0);return h;
}
async function courses(slug,li){
  const C=await get('courses'),c=C.find(x=>x.slug===slug)||C[0];
  main.innerHTML=`<div class="wrap split"><aside><label class="pick">모듈<select id="csel">${C.map(x=>`<option value="${x.slug}"${x===c?' selected':''}>${x.n}. ${esc(x.title_ko)}</option>`).join('')}</select></label>
   <nav class="tree" aria-label="심화 노트">${C.map(x=>`<a href="#/courses/${x.slug}"${x===c?' aria-current="page"':''}><span class="mono">${x.n}</span>${esc(x.title_ko)}<small>${x.lessons.filter((_,i)=>S.l[x.slug+'#'+i]).length}/${x.lessons.length}</small></a>`).join('')}</nav></aside>
  <article class="guide"><p class="crumb">CCAR-P v1.1 공식 7개 분야와 실전 전략을 한글로 정리한 심화 노트입니다.</p><h1>${esc(c.title_ko)}</h1><p class="en">${esc(c.title_en)}</p><p class="what">${inl(c.overview_ko)}</p>${c.course_url?`<p><a href="${esc(c.course_url)}" target="_blank" rel="noopener">참고 공식 문서 열기</a></p>`:''}
   ${c.lessons.map((l,i)=>{const k=c.slug+'#'+i;return `<details class="les" id="l${i}"${String(i)===li?' open':''}><summary><span class="mono">${i+1}</span><span>${esc(l.title_ko)}<small>${esc(l.title_en)}${l.minutes?`, ${l.minutes}분`:''}</small></span>${S.l[k]?'<i class="ok" role="img" aria-label="완료"></i>':''}</summary><div class="lb" data-i="${i}"></div></details>`}).join('')}</article></div>`;
  $('#csel').onchange=e=>location.hash='#/courses/'+e.target.value;
  const fill=d=>{const b=$('.lb',d);if(b.innerHTML)return;const i=+b.dataset.i,l=c.lessons[i],k=c.slug+'#'+i;
    b.innerHTML=`<p class="what">${inl(l.summary_ko)}</p>${md(l.notes_md)}${l.exam_points.length?`<h4>시험 포인트</h4><ul>${l.exam_points.map(x=>`<li>${inl(x)}</li>`).join('')}</ul>`:''}${l.key_terms.length?`<h4>용어</h4><dl class="terms">${l.key_terms.map(x=>`<div><dt>${esc(x.ko)} <span class="en">${esc(x.en)}</span></dt><dd>${inl(x.desc)}</dd></div>`).join('')}</dl>`:''}${l.check_questions.length?`<h4>스스로 점검</h4>${l.check_questions.map(x=>`<details class="faq"><summary>${inl(x.q_ko)}</summary><p>${inl(x.a_ko)}</p></details>`).join('')}`:''}<p class="go">${l.url?`<a class="btn sm" href="${esc(l.url)}" target="_blank" rel="noopener">참고 문서 열기</a>`:''}<button class="btn sm" type="button" data-l="${k}">${S.l[k]?'완료 해제':'완료로 표시'}</button></p>`};
  $$('.les').forEach(d=>{d.addEventListener('toggle',()=>d.open&&fill(d));if(d.open)fill(d)});
  $('.guide').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;const k=b.dataset.l;S.l[k]?delete S.l[k]:S.l[k]=1;save();b.textContent=S.l[k]?'완료 해제':'완료로 표시';const s=b.closest('.les').querySelector('summary'),o=$('.ok',s);if(S.l[k]&&!o)s.insertAdjacentHTML('beforeend','<i class="ok" role="img" aria-label="완료"></i>');else if(o)o.remove()};
  if(li){const d=$('#l'+li);d&&d.scrollIntoView()}
}

/* ---------- 라우터 ---------- */
let seq=0;
async function route(first){
  const my=++seq,[,p='',a='',b='']=(location.hash||'#/').split('/').map(decodeURIComponent);clearInterval(tick);upd=()=>{};
  $$('.bar nav a').forEach(n=>{const on=n.dataset.n===p||(p==='q'&&n.dataset.n==='practice');on?n.setAttribute('aria-current','page'):n.removeAttribute('aria-current')});
  try{
    G??=await get('guide');if(my!==seq)return;
    if(!(p==='courses'&&b))scrollTo(0,0);
    await ({exam,study:()=>study(a),practice:()=>practice(a,b),q:()=>one(a),mock,courses:()=>courses(a,b)}[p]||home)();
    const h=$('h1',main);document.title=(p&&h?h.textContent.trim()+' | ':'')+'CCAP 자격 학습';
    if(first!==true)main.focus({preventScroll:true});
  }catch(e){console.error(e);main.innerHTML='<div class="wrap page"><h1>자료를 불러오지 못했습니다</h1><p>인터넷 연결을 확인하고 새로고침해 주세요.</p></div>'}
}
addEventListener('hashchange',route);
$('#theme').onclick=()=>{const r=document.documentElement,sys=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light',n=(r.dataset.theme||sys)==='dark'?'light':'dark';
  if(n===sys)delete r.dataset.theme;else r.dataset.theme=n;try{localStorage.removeItem('ccaf-theme');n===sys?localStorage.removeItem('ccaf-look'):localStorage.setItem('ccaf-look',n)}catch(e){}};
route(true);
})();
