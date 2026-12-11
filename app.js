'use strict';
const $ = (s, root=document) => root.querySelector(s);
const icons = {
 home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 21v-7h6v7"/>',
 book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H21M6.5 2H21v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M8 6h9M8 10h7"/>',
 pattern:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h5"/>',
 quiz:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="m9 12 2 2 4-4M9 7h6"/>',
 reading:'<path d="M12 6C9 3 5 3 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 2v15"/>',
 star:'<path d="m12 3 2.8 5.65 6.2.9-4.5 4.38 1.06 6.17L12 17.18 6.44 20.1 7.5 13.93 3 9.55l6.2-.9z"/>',
 check:'<path d="m5 12 4 4L19 6"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>',
 flash:'<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 tech:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3"/><rect x="10" y="10" width="4" height="4" rx=".5"/>',
 society:'<path d="M3 21h18M5 21V10h6v11M13 21V3h6v18M7 13h2m6-6h2m-2 4h2m-2 4h2"/>',
 culture:'<path d="M3 9 12 3l9 6H3Zm2 3v6m5-6v6m4-6v6m5-6v6M3 21h18"/>',
 education:'<path d="m2 10 10-5 10 5-10 5zM6 12v5c3 3 9 3 12 0v-5M22 10v7"/>',
 values:'<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21l7.78-7.55 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"/>',
 environment:'<path d="M20 4C10 4 4 8 4 14a6 6 0 0 0 6 6c6 0 10-6 10-16ZM4 20l10-10"/>',
 link:'<path d="M10 13a5 5 0 0 0 7 .3l3-3a5 5 0 0 0-7-7l-2 2m3 6a5 5 0 0 0-7-.3l-3 3a5 5 0 0 0 7 7l2-2"/>',
 shuffle:'<path d="M3 7h3c4 0 8 10 12 10h3m-3-3 3 3-3 3M3 17h3c1.6 0 3.2-1.6 4.7-3.4M14 9c1.3-1.3 2.7-2 4-2h3m-3-3 3 3-3 3"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
};
const svg = n => '<svg viewBox="0 0 24 24" aria-hidden="true">'+(icons[n]||icons.book)+'</svg>';
const esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const group = id => GROUPS.find(g=>g.id===id);
const groupCards = id => CARDS.filter(c=>c.group===id);
const writingCards = CARDS.filter(c=>c.group!=='reading');
const wordGroups = GROUPS.slice(0,8);
const patternGroups = GROUPS.slice(8,10);
const byId = id => CARDS.find(c=>c.id===String(id));
const storageKey = 'cet6-sprint-v1';
const loadState = () => {try{const a=JSON.parse(localStorage.getItem(storageKey)||'{}');return {known:Array.isArray(a.known)?a.known:[],saved:Array.isArray(a.saved)?a.saved:[],review:Array.isArray(a.review)?a.review:[]}}catch{return {known:[],saved:[],review:[]}}};
let state=loadState();
let storageOK=true;
const saveState = () => {try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{storageOK=false;toast('当前浏览器无法保存进度，本次仍可使用。')}};
const has = (key,id) => state[key].includes(String(id));
const setFlag = (key,id,on) => {const k=String(id);state[key]=state[key].filter(v=>v!==k);if(on)state[key].push(k)};
const markKnown = (id,on) => {setFlag('known',id,on);setFlag('review',id,!on);saveState()};
const groupKnown = cards=>cards.filter(c=>has('known',c.id)).length;
const pct = (a,b)=>b?Math.round(a/b*100):0;
const bar = (a,b) => '<div class="bar" role="progressbar" aria-label="掌握进度" aria-valuenow="'+a+'" aria-valuemin="0" aria-valuemax="'+b+'"><div style="width:'+pct(a,b)+'%"></div></div>';
const navItems = [['home','首页','home'],['vocab','词库','book'],['patterns','句型','pattern'],['quiz','自测','quiz'],['reading','阅读','reading']];
let route='home', list={group:'all',status:'all',search:'',conceal:false,revealed:new Set()}, quiz=null, customDeck=[];
let toastTimer;
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),1900)}
function drawNav(){const html=navItems.map(([r,name,ic])=>'<button class="nav-item '+(route===r?'active':'')+'" data-route="'+r+'" '+(route===r?'aria-current="page"':'')+'>'+svg(ic)+'<span>'+name+'</span></button>').join('');$('#top-nav').innerHTML=html;$('#bottom-nav').innerHTML=html}
function go(r,opts={},updateHash=true){route=navItems.some(n=>n[0]===r)?r:'home';list={group:opts.group||'all',status:opts.status||'all',search:'',conceal:false,revealed:new Set()};if(route==='quiz')startQuiz(opts.deck||'core',opts.ids||null,false);if(updateHash&&location.hash!=='#'+route)history.pushState({route},'', '#'+route);drawNav();render();window.scrollTo({top:0,behavior:'instant'});document.title=({'home':'CET-6 写译冲刺站','vocab':'核心词库','patterns':'高频句型','quiz':'汉译英自测','reading':'阅读补给'}[route])+' · CET-6'}
function render(){const content=$('#content');if(route==='home')content.innerHTML=homeHTML();else if(route==='quiz')content.innerHTML=quizHTML();else content.innerHTML=libraryHTML();}
function homeHTML(){
 const known=groupKnown(writingCards), saved=state.saved.length, review=state.review.length;
 return '<section class="hero"><div><div class="eyebrow">'+svg('clock')+' 12.12 · CET-6 冲刺</div><h1>把认识的词，<br>变成<em>写得出的句子。</em></h1><p>今晚只练高收益表达。先背通用短语，再按主题积累，最后用汉译英自测把知识变成考场输出。</p><div class="hero-actions"><button class="btn gold" data-action="start-core">'+svg('flash')+' 开始必背词</button><button class="btn ghost-dark" data-route="patterns">'+svg('pattern')+' 句型速览</button></div></div><div class="hero-progress"><div class="progress-label">写译掌握进度 <span>'+pct(known,writingCards.length)+'%</span></div><div class="progress-big">'+known+' <span>/ '+writingCards.length+' 组</span></div>'+bar(known,writingCards.length)+'<div class="progress-meta"><span>已收藏 '+saved+' 组</span><span>待巩固 '+review+' 组</span></div><div class="progress-tip">'+(known===0?'从 30 组通用表达开始，每记住一组就标记掌握。':'今天已经积累了 '+known+' 组可输出的表达，继续巩固。')+'</div><button class="btn ghost-dark small" data-action="review-list">'+svg('star')+' 复习未掌握内容</button></div></section>'+
 '<section><div class="section-head"><div><h2>核心学习区</h2><p>写译 '+writingCards.length+' 组 · 阅读 '+groupCards('reading').length+' 组</p></div><button class="btn secondary small" data-route="vocab">全部词库</button></div><div class="topic-grid">'+GROUPS.map(g=>{
  const cards=groupCards(g.id),k=groupKnown(cards),ic=({core:'target',translation:'pattern',writing:'quiz'}[g.id]||g.id);
  return '<button class="topic-card" data-action="group" data-group="'+g.id+'"><div class="topic-top"><span class="topic-icon">'+svg(ic)+'</span><span class="tag '+(g.label==='必背'?'required':g.color)+'">'+g.label+'</span></div><h3>'+g.name+'</h3><p class="desc">'+g.desc+'</p>'+bar(k,cards.length)+'<div class="topic-foot"><strong>'+cards.length+' 组表达</strong><span>'+k+' 已掌握</span></div></button>'
 }).join('')+'</div></section>'+
 '<section><div class="section-head"><div><h2>今晚的学习顺序</h2><p>约两小时，优先保证输出质量</p></div></div><div class="plan-grid"><div class="plan-card"><h3>第一轮 · 积累</h3>'+plan('25 分钟','通用核心短语','先背 30 组通用表达')+plan('40 分钟','专题词库','优先科技、社会、文化、教育与成长')+plan('25 分钟','核心句型','记句子结构，尝试替换主题词')+'</div><div class="plan-card"><h3>第二轮 · 提取</h3>'+plan('20 分钟','汉译英自测','先想英文，再揭晓参考答案')+plan('10 分钟','集中复习','只复习还不熟悉的表达')+'<div class="tip" style="margin-top:10px"><strong>背诵标准：</strong>看到中文，5 秒内能正确写出英文，而不是仅仅看得懂。</div></div></div><p class="source">内容基于近年六级常见真题主题及高复用表达整理，非考题预测。<a href="https://cet.neea.edu.cn/xhtml1/folder/16113/1586-1.htm" target="_blank" rel="noopener">考试结构</a> · <a href="https://eol.nju.edu.cn/cet6/index.html" target="_blank" rel="noopener">近年真题参考</a>。进度保存在当前浏览器中。</p></section>';
}
function plan(t,title,sub){return '<div class="plan-row"><span class="plan-time">'+t+'</span><div class="plan-text"><strong>'+title+'</strong><small>'+sub+'</small></div></div>'}
function groupsForRoute(){return route==='vocab'?wordGroups:route==='patterns'?patternGroups:[group('reading')]}
function baseCards(){return CARDS.filter(c=>groupsForRoute().some(g=>g.id===c.group))}
function filteredCards(){const q=list.search.trim().toLowerCase();return baseCards().filter(c=>(list.group==='all'||c.group===list.group)&&(list.status==='all'||(list.status==='unknown'&&!has('known',c.id))||(list.status==='saved'&&has('saved',c.id))||(list.status==='review'&&has('review',c.id)))&&(!q||[c.zh,c.en,c.example,c.note,group(c.group).name].some(s=>s.toLowerCase().includes(q))))}
function heading(title,desc,items,eyebrow){return '<div class="page-heading"><div><div class="eyebrow">'+eyebrow+'</div><h1>'+title+'</h1><p>'+desc+'</p></div><div class="heading-stat"><strong id="heading-known">'+groupKnown(items)+' / '+items.length+'</strong><small>已掌握</small></div></div>'}
function framework(){return '<div class="framework"><h3>考场作文：三段式结构</h3><div class="framework-grid"><div class="framework-step"><strong>开头</strong><p>按题目要求抄写给定首句（如有），再点明观点。</p></div><div class="framework-step"><strong>正文</strong><p>展开两点理由，加入具体例子或个人经历。</p></div><div class="framework-step"><strong>结尾</strong><p>回应主题，提出可行行动或总结意义。</p></div></div><div class="tip"><strong>翻译原则：</strong>先找主语和谓语，中文长句可以拆成两句。优先准确，再考虑高级表达。</div></div>'}
function libraryHTML(){
 let title,desc,eyebrow;
 if(route==='vocab'){title='核心表达词库';desc='按主题积累词汇和搭配；例句可直接套用。';eyebrow='VOCABULARY · 词汇储备'}
 else if(route==='patterns'){title='高频写译句型';desc='记住骨架，再替换关键词；不背整篇万能作文。';eyebrow='SENTENCE PATTERNS · 句型积累'}
 else{title='阅读补给';desc='只补同义改写、常见学术词与逻辑信号，保证写译优先。';eyebrow='READING · 少量加练'}
 const groups=groupsForRoute();
 return heading(title,desc,baseCards(),eyebrow)+(route==='patterns'?framework():'')+(route==='reading'?'<div class="tip" style="margin-bottom:18px"><strong>阅读小技巧：</strong>定位题干关键词后，重点寻找原文中的同义替换；特别留意转折、否定和程度限定词。</div>':'')+
 '<div class="filters"><label class="search-box">'+svg('search')+'<input id="search" type="search" placeholder="搜索中文、英文或搭配" aria-label="搜索表达" value="'+esc(list.search)+'"><button data-action="clear-search" aria-label="清空搜索">'+svg('close')+'</button></label>'+
 (groups.length>1?'<div class="chip-row" id="group-filters">'+[['all','全部'],...groups.map(g=>[g.id,g.name])].map(([id,n])=>'<button class="chip '+(list.group===id?'active':'')+'" data-action="filter-group" data-group="'+id+'" aria-pressed="'+(list.group===id)+'">'+n+'</button>').join('')+'</div>':'')+
 '</div><div class="toolbar"><div class="toolbar-left"><div class="segmented" id="status-filters">'+[['all','全部'],['unknown','未掌握'],['saved','收藏'],['review','待巩固']].map(([s,n])=>'<button class="'+(list.status===s?'active':'')+'" data-action="filter-status" data-status="'+s+'" aria-pressed="'+(list.status===s)+'">'+n+'</button>').join('')+'</div><span class="count" id="list-count"></span></div><div class="toolbar-right"><button class="btn secondary small" id="conceal-btn" data-action="toggle-conceal">'+svg('eye')+' '+(list.conceal?'显示英文':'遮住英文')+'</button><button class="btn small" data-action="quiz-filter">'+svg('quiz')+' 自测本页</button></div></div><div id="card-list" class="card-grid">'+cardsHTML()+'</div>';
}
function cardsHTML(){
 const cards=filteredCards();
 if(!cards.length)return '<div class="empty"><h3>这里暂时没有内容</h3><p>试试其他分类，或者更换关键词。</p><button class="btn secondary small" data-action="reset-filters">查看全部</button></div>';
 return cards.map(c=>{
 const g=group(c.group),known=has('known',c.id),saved=has('saved',c.id),hide=list.conceal&&!list.revealed.has(c.id);
 return '<article class="word-card '+(known?'known':'')+'" id="card-'+c.id+'"><div class="word-top"><span class="tag '+g.color+'">'+g.name+'</span><button class="icon-button '+(saved?'saved':'')+'" data-action="save" data-id="'+c.id+'" aria-pressed="'+saved+'" aria-label="'+(saved?'取消收藏':'收藏表达')+'">'+svg('star')+'</button></div><h3>'+esc(c.zh)+'</h3>'+
 (hide?'<button class="cover" data-action="reveal-card" data-id="'+c.id+'">'+svg('eye')+'　点击显示英文</button>':'<div class="english" lang="en">'+esc(c.en)+'</div><div class="example" lang="en"><b>例句 · EXAMPLE</b>'+esc(c.example)+'</div>'+(c.note?'<div class="note">'+esc(c.note)+'</div>':''))+
 '<div class="foot"><small>'+(known?'已掌握 ✓':'主动回忆后再标记')+'</small><button class="btn small '+(known?'soft':'secondary')+'" data-action="known" data-id="'+c.id+'" aria-pressed="'+known+'">'+svg('check')+' '+(known?'已掌握':'标记掌握')+'</button></div></article>'
 }).join('');
}
function refreshList(){const el=$('#card-list');if(!el)return;el.innerHTML=cardsHTML();$('#list-count').textContent=filteredCards().length+' 组';$('#heading-known').textContent=groupKnown(baseCards())+' / '+baseCards().length;const c=$('#conceal-btn');c.innerHTML=svg('eye')+' '+(list.conceal?'显示英文':'遮住英文');c.setAttribute('aria-pressed',list.conceal);document.querySelectorAll('[data-action="filter-group"]').forEach(b=>{const active=b.dataset.group===list.group;b.classList.toggle('active',active);b.setAttribute('aria-pressed',active)});document.querySelectorAll('[data-action="filter-status"]').forEach(b=>{const active=b.dataset.status===list.status;b.classList.toggle('active',active);b.setAttribute('aria-pressed',active)})}
function ensureCount(){if(!['home','quiz'].includes(route)&&$('#list-count'))$('#list-count').textContent=filteredCards().length+' 组'}
const realDecks=[['core','必背 · 通用核心 30 组'],['patterns','必背 · 写译句型 20 组'],['all','全部写译 '+writingCards.length+' 组'],['unknown','尚未掌握的写译'],['review','待巩固（自测不熟）'],['saved','收藏夹'],...GROUPS.filter(g=>g.id!=='core').map(g=>[g.id,g.name+' · '+groupCards(g.id).length+' 组'])];
function deckFor(d){if(d==='custom')return customDeck.map(byId).filter(Boolean);if(d==='all')return writingCards;if(d==='patterns')return CARDS.filter(c=>['translation','writing'].includes(c.group));if(d==='unknown')return writingCards.filter(c=>!has('known',c.id));if(d==='review')return CARDS.filter(c=>has('review',c.id));if(d==='saved')return CARDS.filter(c=>has('saved',c.id));return groupCards(d)}
function shuffle(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function startQuiz(deck,ids=null,mix=false){if(ids){customDeck=ids;deck='custom'}const cards=deckFor(deck);quiz={deck,ids:(mix?shuffle(cards):cards).map(c=>c.id),pos:0,answer:'',revealed:false,results:{},shuffled:mix};}
function quizHTML(){
 let opts=[...realDecks];if(quiz.deck==='custom')opts.unshift(['custom','当前筛选的表达 · '+quiz.ids.length+' 组']);
 const controls='<div class="quiz-config"><div class="select-wrap"><label for="deck">自测范围</label><select id="deck">'+opts.map(([v,n])=>'<option value="'+v+'" '+(v===quiz.deck?'selected':'')+'>'+n+'</option>').join('')+'</select></div><button class="btn secondary" data-action="shuffle">'+svg('shuffle')+' 打乱顺序</button></div>';
 let body='';
 if(!quiz.ids.length){body='<div class="empty"><h3>暂时没有待测内容</h3><p>先去词库积累，或切换其他自测范围。</p><button class="btn" data-route="vocab">返回词库</button></div>'}
 else if(quiz.pos>=quiz.ids.length){
  const mastered=Object.values(quiz.results).filter(x=>x==='known').length,wrong=Object.values(quiz.results).filter(x=>x==='review').length,skipped=quiz.ids.length-mastered-wrong;
  body='<div class="finish-card"><div class="finish-icon">'+svg('check')+'</div><h2>本轮自测完成！</h2><p>共 '+quiz.ids.length+' 组，已跳过 '+skipped+' 组。重点复习不熟悉的表达。</p><div class="finish-metrics"><div><strong>'+mastered+'</strong><small>已掌握</small></div><div><strong>'+wrong+'</strong><small>待巩固</small></div></div><div class="finish-actions"><button class="btn" data-action="retry-wrong" '+(wrong?'':'disabled')+'>复习本轮未掌握</button><button class="btn secondary" data-action="restart">再测一轮</button></div></div>';
 }else{
 const c=byId(quiz.ids[quiz.pos]),g=group(c.group),rated=Object.keys(quiz.results).length;
 body='<div class="quiz-meta"><span>第 '+(quiz.pos+1)+' / '+quiz.ids.length+' 组</span><span>已判定 '+rated+' 组</span></div>'+bar(quiz.pos,quiz.ids.length)+'<div class="quiz-card"><div class="word-top"><span class="tag '+g.color+'">'+g.name+' · 汉译英</span><button class="icon-button '+(has('saved',c.id)?'saved':'')+'" data-action="save" data-id="'+c.id+'" aria-label="'+(has('saved',c.id)?'取消收藏':'收藏表达')+'" aria-pressed="'+has('saved',c.id)+'">'+svg('star')+'</button></div><div class="question">'+esc(c.zh)+'</div><label for="answer" class="muted">先在脑中回忆，或写下英文（选填）</label><textarea id="answer" placeholder="Type your answer here..." spellcheck="false" autocapitalize="off" '+(quiz.revealed?'readonly':'')+'>'+esc(quiz.answer)+'</textarea>'+
 (quiz.revealed?'<div class="answer-box"><span class="eyebrow">参考答案</span><div class="english" lang="en">'+esc(c.en)+'</div><div class="example" lang="en">'+esc(c.example)+'</div>'+(c.note?'<div class="note">'+esc(c.note)+'</div>':'')+'</div><p class="muted">只要英文准确达意、搭配正确，即可标记掌握；允许合理的同义表达。</p><div class="grade-row"><button class="btn warn" data-action="grade" data-grade="review">还不熟 · 加入复习</button><button class="btn" data-action="grade" data-grade="known">'+svg('check')+' 已掌握</button></div>':'<button class="btn reveal" data-action="reveal-answer">'+svg('eye')+' 显示参考答案</button>')+'</div><div class="quiz-controls"><button data-action="prev" '+(!quiz.pos?'disabled':'')+'>上一组</button><button data-action="restart">重新开始</button><button data-action="next">跳过此组</button></div>';
 }
 return '<div class="quiz-shell"><div class="page-heading"><div><div class="eyebrow">ACTIVE RECALL · 主动提取</div><h1>汉译英自测</h1><p>看中文、想英文、对照答案，然后如实标记掌握程度。</p></div></div>'+controls+body+'</div>';
}
function redrawQuiz(){const active=$('#answer');if(active)quiz.answer=active.value;$('#content').innerHTML=quizHTML()}
function nextQuiz(delta){quiz.pos=Math.max(0,Math.min(quiz.ids.length,quiz.pos+delta));quiz.answer='';quiz.revealed=false;$('#content').innerHTML=quizHTML();window.scrollTo({top:0,behavior:'instant'})}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.route){go(b.dataset.route);ensureCount();return}
 const a=b.dataset.action;if(!a)return;const id=b.dataset.id;
 switch(a){
 case'start-core':go('quiz',{deck:'core'});break;
 case'review-list':go('quiz',{deck:state.review.length?'review':'unknown'});break;
 case'group':{const g=b.dataset.group;go(g==='reading'?'reading':['translation','writing'].includes(g)?'patterns':'vocab',{group:g});break}
 case'filter-group':list.group=b.dataset.group;list.revealed.clear();refreshList();break;
 case'filter-status':list.status=b.dataset.status;refreshList();break;
 case'clear-search':list.search='';$('#search').value='';refreshList();$('#search').focus();break;
 case'reset-filters':list.group='all';list.status='all';list.search='';list.revealed.clear();render();ensureCount();break;
 case'toggle-conceal':list.conceal=!list.conceal;list.revealed.clear();refreshList();break;
 case'reveal-card':list.revealed.add(id);refreshList();break;
 case'save':setFlag('saved',id,!has('saved',id));saveState();toast(has('saved',id)?'已加入收藏':'已取消收藏');route==='quiz'?redrawQuiz():refreshList();break;
 case'known':markKnown(id,!has('known',id));toast(has('known',id)?'已标记掌握':'已加入待巩固');refreshList();break;
 case'quiz-filter':{const cards=filteredCards();if(!cards.length){toast('当前没有可自测的表达');break}go('quiz',{ids:cards.map(c=>c.id)});break}
 case'shuffle':startQuiz(quiz.deck,null,true);render();toast('已打乱题目顺序');break;
 case'reveal-answer':quiz.answer=$('#answer').value;quiz.revealed=true;redrawQuiz();break;
 case'grade':{const cid=quiz.ids[quiz.pos],known=b.dataset.grade==='known';quiz.results[cid]=b.dataset.grade;markKnown(cid,known);nextQuiz(1);break}
 case'prev':nextQuiz(-1);break;
 case'next':nextQuiz(1);break;
 case'restart':startQuiz(quiz.deck,null,quiz.shuffled);render();break;
 case'retry-wrong':{const ids=Object.keys(quiz.results).filter(k=>quiz.results[k]==='review');startQuiz('custom',ids,false);render();break}
 }
 ensureCount();
});
document.addEventListener('input',e=>{if(e.target.id==='search'){list.search=e.target.value;refreshList()}if(e.target.id==='answer'&&quiz)quiz.answer=e.target.value});
document.addEventListener('change',e=>{if(e.target.id==='deck'){startQuiz(e.target.value);render()}});
window.addEventListener('popstate',()=>{go(location.hash.slice(1)||'home',{},false);ensureCount()});
go(location.hash.slice(1)||'home',{},false);ensureCount();
