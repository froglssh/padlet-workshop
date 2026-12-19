const $=id=>document.getElementById(id),names=['全部','牆','欄位','時間表','地圖','白板','沙盒'],icons=['all','wall','columns','time','pin','pen','board'];
const paths={all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',qr:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h2v3h5v4h-3M21 14v1M14 20h1',wall:'M2 4h8v7H2zM14 4h8v4h-8zM2 15h8v5H2zM14 12h8v8h-8z',columns:'M3 4h18v16H3zM9 4v16M15 4v16',time:'M2 12h20M6 10v4M12 8v8M18 10v4M12 5v1M6 17v2',pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',pen:'M4 15L16 3l5 5L9 20l-6 1zM14 5l5 5',board:'M2 4h20v13H2zM12 17v4M8 21h8M6 13l4-4 3 3 4-5',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',down:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',search:'M17 10A7 7 0 1 1 3 10a7 7 0 0 1 14 0m-2 5 6 6',school:'M2 9l10-5 10 5-10 5zM6 12v5q6 4 12 0v-5M22 9v7',plus:'M4 12h16M12 4v16'};
const svg=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>',ic=n=>'<i>'+svg(n)+'</i>';
document.querySelectorAll('i[data-icon]').forEach(i=>i.innerHTML=svg(i.dataset.icon));
function art(k){
let palette={sun:['#ffe6a0','#f5b537'],leaf:['#acdcca','#4eaa79'],pin:['#bde6ef','#67bfbd'],lab:['#ffcfad','#f99069'],scope:['#cbdafa','#789bdf'],cell:['#e0d5f9','#a599d8'],trip:['#cbe9f4','#70aacc'],board:['#ffe7ac','#eaa465'],book:['#f7d4c8','#db9074']}[k];
let leaf='<path d="M0 0Q-58-74 0-119Q52-66 0 0Z" fill="currentColor"/><path d="M0 0v-102m0 61 15-25m-15 7-14-24" stroke="#e4f2a0" stroke-width="2" fill="none"/>';
let plant=(x,y,a,s,c)=>'<g transform="translate('+x+' '+y+') rotate('+a+') scale('+s+')" color="'+c+'">'+leaf+'</g>';
let green=plant(120,190,-54,1.3,'#338756')+plant(328,195,38,1.45,'#286b55')+plant(355,198,64,1.13,'#9ac552')+plant(28,199,-8,.97,'#a7cd56');
let visual={
leaf:green+'<g transform="rotate(-13 209 92)"><rect x="142" y="20" width="134" height="153" rx="5" fill="#fffdf0"/><path d="M152 31h114v109H152z" fill="#80b899"/>'+plant(184,140,28,.91,'#165745')+'<g fill="#ffbc48" stroke="#73432e" stroke-width="2"><path d="M209 87q-59-71-39-11-21 35 39 11Q275 23 252 82q10 32-43 5"/></g><path d="M207 70l3 28" stroke="#443933" stroke-width="5"/><path d="M191 22h43" stroke="#f3c76d" stroke-width="21" opacity=".87"/></g>',
sun:'<circle cx="270" cy="69" r="42" fill="#ffa22c" stroke="#fff8cb" stroke-width="6" stroke-dasharray="4 7"/><path d="M188 202Q173 101 206 40" fill="none" stroke="#196546" stroke-width="7"/>'+plant(183,154,-55,1,'#47955b')+plant(185,129,50,.93,'#267651')+plant(193,91,-36,.79,'#87b742')+plant(192,96,18,.74,'#317b48')+plant(299,205,48,.84,'#669e45'),
pin:'<path d="M-20 188L105 45 215 87 353 19 437 160" fill="#f9edc8"/><path d="M114 45l20 140h100L215 87M333 30l34 165H248" fill="#94c894"/><path d="M20 153Q133 122 164 140T277 90T420 125" stroke="#fff" stroke-width="15" fill="none"/><path d="M60 171Q133 125 165 146T292 73" stroke="#406856" stroke-dasharray="6 6" stroke-width="4" fill="none"/><g fill="#ff7457" stroke="white" stroke-width="4"><path d="M248 62a35 35 0 1 1 70 0q0 20-35 58-35-39-35-58"/><circle cx="283" cy="62" r="12" fill="white"/></g>',
lab:'<g stroke="#165752" stroke-width="5" fill="#fcfcdf"><path d="M160 30h58v14h-10v41l42 65q8 15-11 15h-99q-22 0-10-20l41-60V44h-11Z"/></g><path d="M160 111q20-12 54-2l30 47h-110" fill="#4cb999"/><g fill="#fffcd4"><circle cx="170" cy="130" r="8"/><circle cx="200" cy="141" r="5"/></g>'+plant(278,182,18,.91,'#3e9266'),
scope:'<g fill="none" stroke="#234d65"><circle cx="201" cy="97" r="54" stroke-width="17"/><path d="M189 162h96M206 160l27-22M115 116h92" stroke-linecap="round" stroke-width="11"/></g><path d="M130 0h81v99h-81" fill="#cbdafa"/><g transform="rotate(33 175 63)"><path d="M163 10h23v101h-23" fill="#244961"/><rect x="153" y="23" width="43" height="64" rx="5" fill="#fff7cd" stroke="#244961" stroke-width="5"/></g>',
cell:'<ellipse cx="210" cy="91" rx="103" ry="69" fill="#f6e9f3" stroke="#8a6aac" stroke-width="9"/><circle cx="234" cy="86" r="41" fill="#9a78bb"/><circle cx="244" cy="83" r="18" fill="#69458c"/><path d="M144 90q12-54 40-18M153 117q18 22 33-6" fill="none" stroke="#ea9955" stroke-width="16" stroke-linecap="round"/>',
trip:'<circle cx="288" cy="53" r="38" fill="#fc8664"/><path d="M0 195L188 25 409 183" fill="#4385a3"/><path d="M116 90l72-65 88 63-46-4-20 12-33-21-27 14-11-9" fill="white"/><path d="M0 164q115-70 239 15l172-75v80H0" fill="#34806e"/>',
board:'<g transform="rotate(-10 177 86)"><rect x="94" y="48" width="105" height="105" rx="4" fill="#fff298"/><rect x="210" y="42" width="104" height="104" rx="4" fill="#88cfb0"/><path stroke="#315c4a" fill="none" stroke-width="5" d="M115 82h56m-56 17h43m-43 17h50M230 95l21 20 45-46"/></g>',
book:'<path fill="#31705b" d="M86 52h243v108H86z"/><path fill="#fffde9" d="M98 39q62-19 110 10 52-29 110-10v104q-53-12-110 10-51-25-110-10Z"/><path stroke="#918665" stroke-width="4" fill="none" d="M208 49v101M118 68l60 5m-60 20 60 5m-60 19 40 3M234 72l62-6m-62 29 62-6m-62 29 37-4"/>'
}[k];return '<svg viewBox="0 0 400 175" preserveAspectRatio="xMidYMid slice"><rect width="400" height="180" fill="'+palette[0]+'"/><path fill="'+palette[1]+'" opacity=".53" d="M0 148Q70 79 163 121T403 77V190H0"/>'+visual+'</svg>'}
const link=(u,t,cl='')=>'<a class="'+cl+'" target="_blank" rel="noopener noreferrer" href="'+u+'">'+t+'</a>',a=(id,t,i=0,cl='')=>link(L[id][i],t,cl),jump=(id,t)=>'<a href="#'+id+'">'+t+'</a>',fold=(t,v,open=false)=>'<details '+(open?'open':'')+'><summary>'+t+'</summary>'+v+'</details>',rows=arr=>arr.map(([x,y])=>'<p><b>'+x+'</b>　'+y+'</p>').join(''),sample=(t,p)=>'<div class="call"><b>'+t+'</b><p>'+p+'</p><button data-copy>複製任務文字</button></div>',screens=i=>'<div class="actions">'+a('img','查看原操作畫面',i)+a('help',['建立教學','設定說明','設定說明','分享教學'][i],i===0?0:i===3?2:1)+'</div>';
let f=0,num=0;
function list(){
$('filters').innerHTML=names.map((n,i)=>'<button data-f="'+i+'" aria-pressed="'+(i===f)+'">'+ic(icons[i])+n+'</button>').join('');
const q=$('search').value.trim().toLowerCase(),found=examples.filter(e=>(!f||+e[0][0]===f+2)&&(names[e[0][0]-2]+e.slice(1,7).join(' ')).toLowerCase().includes(q));
$('cards').innerHTML=found.slice(num*6,num*6+6).map(e=>{
let [k,t,m,c,p,task,guide,pic]=e,idx=k[0]-2;
return '<article class="card"><button class="art" aria-label="查看教法 '+t+'" data-demo="'+k+'">'+art(pic)+'<span class="tag">'+ic(icons[idx])+names[idx]+'</span></button><div class="pad"><div class="meta">'+m+'　·　'+c+' 則內容</div><h3>'+t+'</h3><p>'+p+'</p><div class="actions"><button data-demo="'+k+'">教學說明</button>'+a(k,'開啟看板',0,'btn')+'</div></div></article>'}).join('')||'<div class="empty">沒有符合的看板，試試「實驗」或「旅行」。 <button data-f="0">清除篩選</button></div>';
$('pages').innerHTML=found.length>6?Array.from({length:Math.ceil(found.length/6)},(_,i)=>'<button aria-label="第 '+(i+1)+' 頁" aria-pressed="'+(num===i)+'" data-page="'+i+'">'+(i+1)+'</button>').join(''):'';
$('count').textContent=found.length?'顯示 '+(num*6+1)+'–'+Math.min(num*6+6,found.length)+'，共 '+found.length+' 個示範':'找不到結果'}
function modal(t,v){$('modalTitle').textContent=t;$('modal').innerHTML=v;$('pop').showModal();$('pop').scrollTop=0}
$('close').onclick=()=>$('pop').close();$('pop').onclick=e=>{if(e.target===$('pop')&&e.clientX<$('pop').getBoundingClientRect().left)$('pop').close()};
$('qr').onclick=()=>modal('研習入口','<div class="grid">'+['home','1-3'].map((id,i)=>'<div><img alt="掃碼前往'+(i?'提問牆':'主看板')+'" src="'+(i?'ask':'board')+'-qr.png">'+a(id,i?'我的教學需求與提問':'研習主看板')+'</div>').join('')+'</div><p>手機掃碼或點選名稱。先進提問牆，用一句話說明你希望改善的課堂情境。</p>');
$('search').oninput=()=>{num=0;list()};
$('compare').innerHTML='<h3>同一趟東京北海道之旅，三種教法</h3><p>先用牆選景點，再依每天的行程分欄，最後對照地圖檢查路線。哪一種最容易看出折返？</p>'+a('3-0','牆・挑景點')+a('4-0','欄位・排日程')+a('6-1','地圖・查路線');
let done=[];try{done=JSON.parse(localStorage.getItem('padletLabProgress'))||[]}catch{}
let ch=0;
function indexGuide(){
$('progress').innerHTML='<b>實作進度　'+done.length+' / 8</b><progress max="8" value="'+done.length+'"></progress>';
$('chapters').innerHTML=chapters.map((t,i)=>'<button data-step="'+i+'" aria-pressed="'+(i===ch)+'">'+(done.includes(i)?'✓ ':i+1+'　')+t+'</button>').join('')}
function guide(i=0){
ch=i;indexGuide();$('lesson').innerHTML='<h3>'+chapters[i]+'</h3>'+lessonText()[i]+'<div class="between end"><label><input type="checkbox" id="done" '+(done.includes(ch)?'checked':'')+'> 已完成本單元</label>'+(ch===7?jump('kits','選擇實作教材'):'<button class="primary" data-step="'+(i+1)+'">下一步　'+chapters[i+1]+'</button>')+'</div>';
$('done').onchange=e=>{done=done.filter(n=>n!==ch);if(e.target.checked)done.push(ch);try{localStorage.setItem('padletLabProgress',JSON.stringify(done))}catch{}indexGuide()}}
function route(){let r=location.hash.match(/^#guide\/([1-8])$/);if(r){guide(+r[1]-1);$('guide').scrollIntoView()}}
window.addEventListener('hashchange',route);
const titles=['新手三步驟','版型選擇指南','課堂活動範本','評量與管理','常見問題','權限速查','分組討論','AI 生成看板','個資提醒','學期收尾'];
$('tips').innerHTML=titles.map((t,i)=>'<button data-tip="'+i+'"><img loading="lazy" alt="'+t+'" src="source2-'+i+'.png"></button>').join('');
const pill=(k,t,i=0)=>a(k,t,i,'btn light'),dl=(u,t)=>'<a href="'+u+'" download>'+t+'</a>',bar=(...v)=>'<div class="actions">'+v.join('')+'</div>';
$('resources').innerHTML=fold('用 AI 輔助備課與回饋','<p>官方 MCP 以 Padlet 帳號登入授權，免費帳號亦可在原額度和權限內使用。一般看板可建立、讀取與修改，沙盒支援有限。社群版透過付費 API 金鑰運作，能建板、讀取、貼文、留言和投票，不能編輯既有貼文。</p>'+bar(pill('1-7','官方 MCP 說明'),pill('1-8','GitHub 社群版'))+sample('示範一・產生課前討論牆','為高一生物設計一面光合作用課前討論牆。請用「我知道的」「我想問的」「觀察證據」「課後修正」四欄，各放一題。先列出草稿讓我檢查。')+sample('示範二・讀取全班回應','讀取指定的討論牆，把回應分成有證據支持、需要補證據、待釐清三類。列出各類筆數和一個匿名例子，再寫兩個追問。只在對話中呈現。')+'<p>Muse 可嘗試以瀏覽器操作已登入的測試看板。先讀標題與欄位，試寫一則示範並回讀確認。原板所列代碼為 4LTFRL，是否仍適用請看服務頁面。</p>'+bar(a('1-6','下載 Muse'),a('1-6','Chrome 擴充',1),a('1-6','Muse 使用方法',2)));
document.addEventListener('click',async e=>{
if(e.target.closest('dialog a[href^="#"]'))$('pop').close();
const b=e.target.closest('button');if(!b)return;const v=b.dataset;
if('f'in v){f=+v.f;num=0;if(!f)$('search').value='';list()}
if('page'in v){num=+v.page;list();$('examples').scrollIntoView()}
if('demo'in v){const [k,t,m,c,p,q,r]=examples.find(x=>x[0]===v.demo);modal(t,'<div class="meta">'+names[k[0]-2]+'　·　'+m+'</div><p>'+p+'</p><h4>講師怎麼帶</h4><p>'+r+'</p>'+sample('給學生的任務',q)+bar(a(k,'開啟原始看板',0,'btn'),jump('guide/'+(['7','8'].includes(k[0])?4:3),'查看版型教學'),jump('kits','找練習教材')))}
if('step'in v){let hash='#guide/'+(+v.step+1);if(location.hash===hash)route();else location.hash=hash}
if('tip'in v){let i=+v.tip,u='source2-'+i+'.png';modal(titles[i],'<img alt="'+titles[i]+'" src="'+u+'">'+bar(a('2-'+i,'開啟原貼文'),link(u,'看原尺寸'),dl(u,'下載圖卡')))}
if('copy'in v){let s=b.previousElementSibling.innerText;try{await navigator.clipboard.writeText(s);b.textContent='已複製';setTimeout(()=>b.textContent='複製任務文字',2000)}catch{let t=document.createElement('textarea');t.value=s;b.after(t);t.select();b.textContent='請複製選取文字'}}
if('pack'in v)openPack(+v.pack);
});
list();guide();route();renderPacks();function renderPacks(){
$('packs').innerHTML=packs.map(([t,img,p,steps,k,files],i)=>'<article class="card"><img class="packimg" loading="lazy" src="materials/'+i+'/'+img+'" alt="'+t+'預覽"><div class="pad"><span class="meta">'+['自然探究','國文閱讀','校園生態'][i]+'　·　'+files.length+' 份素材</span><h3>'+t+'</h3><p>'+p+'</p><div class="actions"><button data-pack="'+i+'">看步驟與單檔</button><a class="btn" download href="materials/'+i+'.zip">'+ic('down')+'下載 ZIP</a></div></div></article>').join('')}
function openPack(i){
let [t,img,p,steps,k,files]=packs[i];modal(t,'<p>'+p+'</p><ol>'+steps.map(s=>'<li>'+s+'</li>').join('')+'</ol>'+bar(a(k,'對照講師示範'),dl('materials/'+i+'.zip','下載整套 ZIP'))+'<h4>下載單一檔案</h4><div class="files">'+files.map(n=>dl('materials/'+i+'/'+n,n)).join('')+'</div><p>圖片可直接用作貼文附件。教師解析和示範作答適合在討論之後公布。</p>')}

