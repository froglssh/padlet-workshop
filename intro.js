(()=>{
const root=document.documentElement,header=document.querySelector('header');
let zoom=100;
function scale(n){
 zoom=Math.min(160,Math.max(80,n));
 root.style.fontSize=zoom+'%';
 root.classList.toggle('large',zoom>=130);
 $('reset').textContent=zoom+'%';
 $('less').disabled=zoom===80;$('bigger').disabled=zoom===160;
 try{localStorage.setItem('padletLabFont',zoom)}catch{}
}
try{scale(Number(localStorage.getItem('padletLabFont'))||100)}catch{scale(100)}
$('less').onclick=()=>scale(zoom-10);$('bigger').onclick=()=>scale(zoom+10);$('reset').onclick=()=>scale(100);
function offset(){root.style.scrollPaddingTop=header.offsetHeight+3+'px'}
offset();if(window.ResizeObserver)new ResizeObserver(offset).observe(header);
let projecting=false,previousZoom=100,noticeTimer;
function fullscreenUI(){
 const on=projecting||!!(document.fullscreenElement||document.webkitFullscreenElement);
 const t=projecting?'退出投影模式':on?'退出全螢幕':'全螢幕';
 $('full').title=t;$('full').setAttribute('aria-label',t);$('full').setAttribute('aria-pressed',on);
 $('full').querySelector('path').setAttribute('d',on?'M3 9H9V3M15 3V9H21M21 15H15V21M9 21V15H3':'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15');
}
function present(on){
 projecting=on;root.classList.toggle('project',on);
 if(on){
  previousZoom=zoom;
  if(innerWidth>=900)scale(Math.max(120,zoom));
 }else{
  scale(previousZoom);clearTimeout(noticeTimer);$('notice').textContent='';
 }
 fullscreenUI();offset()
}
document.addEventListener('keydown',e=>{if(projecting&&e.key==='Escape'&&!$('pop').open)present(false)});
$('full').onclick=async()=>{
 if(projecting){present(false);return}
 try{
  if(document.fullscreenElement||document.webkitFullscreenElement)await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
  else await (root.requestFullscreen||root.webkitRequestFullscreen).call(root);
 }catch{
  present(true);
  $('notice').textContent='瀏覽器限制全螢幕，已切換投影模式。再按一次或按 Esc 退出。';
  noticeTimer=setTimeout(()=>$('notice').textContent='',5200);
 }
};
['fullscreenchange','webkitfullscreenchange'].forEach(n=>document.addEventListener(n,fullscreenUI));
$('qr').setAttribute('aria-label','研習入口 QR 碼');
const labels=['Padlet 是什麼？','看板或沙盒？','怎麼加入？'];
const body=$('introBody');
$('introTabs').innerHTML=labels.map((t,i)=>'<button data-intro="'+i+'" aria-controls="introBody">0'+(i+1)+'　'+t+'</button>').join('');
function intro(i){
 document.querySelectorAll('[data-intro]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 body.innerHTML=[
 '<div><div class="meta">開場 0–4 分鐘</div><h3>讓每個人都能貼上自己的觀察</h3><p>Padlet 是一個線上共作平台。老師可以建立一面數位牆，貼上教材與問題，再用連結或 QR 碼邀請全班加入。</p><p>依照老師開放的權限，學生可以用文字、照片、錄音或連結作答，也可以在同學的貼文下留言。</p><p><b>先請老師當學生</b>　看看這張圖。哪一句是你看得到的事實？哪一句需要更多證據？</p>'+a('3-2','打開麗山生物照片牆 ↗')+'</div>'+
 '<article class="post"><div class="miniart" role="img" aria-label="模擬校園觀察圖，橘黃色蝴蝶和綠葉">'+art('leaf')+'</div><div class="postcopy"><b>第 2 組・校園觀察</b><span>模擬貼文</span><p>這隻蝴蝶的翅膀是橘黃色的。牠一定很喜歡這種植物！</p><button id="reply" aria-expanded="false" aria-controls="question">看同學怎麼追問</button><div hidden id="question"><b>第 5 組留言</b>　你怎麼知道牠喜歡這種植物？如果也記錄牠停在其他植物上的次數呢？</div></div></article>',
 '<div><div class="meta">開場 4–7 分鐘</div><h3>'+ic('columns')+' 看板 Board</h3><p><b>想收集每一組的作品</b></p><p>一組發一則貼文，附上照片、時間和地點。用欄位按組別整理，請隔壁組在貼文下追問。</p>'+a('4-5','看分組觀察紀錄 ↗')+'</div>'+
 '<div><h3>'+ic('pen')+' 沙盒 Sandbox</h3><p><b>想請全班一起畫出想法</b></p><p>把同一張觀察圖放上共用畫布。一組圈出可見特徵，另一組用箭頭連到推論，再用便利貼標出還缺的證據。</p>'+a('8-0','看可標記的教學簡報 ↗')+'</div>',
 '<div><div class="meta">開場 7–10 分鐘</div><h3>從老師的分享，到學生的第一則貼文</h3><p><b>老師示範</b>　打開看板的「分享」，檢查訪客能否發文，再顯示 QR 碼或複製連結。需要同儕回饋時，記得開啟留言。</p><p><b>學員接著做</b>　掃碼或點連結，依畫面提示登入。按「＋」，以學科為標題，寫下一個困擾，再按「發布」。</p><p>例如「生物課分組發表時，我怎麼知道每個人都看懂了圖表？」請用組別代稱，省略學生姓名。</p><a href="#guide">接著學習建立看板 →</a></div>'+
 '<div class="entry"><img src="ask-qr.png" alt="掃碼進入教學需求與提問牆">'+a('1-3','開啟研習提問牆 ↗',0,'btn')+'<p>找不到「＋」？請講師檢查訪客權限及登入限制。</p></div>'
 ][i];
 if(!i)$('reply').onclick=()=>{
  const q=$('question');q.hidden=!q.hidden;
  $('reply').textContent=q.hidden?'看同學怎麼追問':'收起留言';$('reply').setAttribute('aria-expanded',!q.hidden)
 };
}
$('introTabs').onclick=e=>{let b=e.target.closest('[data-intro]');if(b)intro(+b.dataset.intro)};
intro(0);
const slides=[
 ['建立 Padlet','先想一個學生能在一分鐘內回答的問題，再把它寫進看板說明。'],
 ['選擇看板格式','需要分組收件時用欄位，需要顯示觀察地點時用地圖。'],
 ['使用沙盒','請一組圈出照片中的線索，再請另一組補上文字標註。'],
 ['貼文與附件','按「＋」示範一則貼文，依序填寫標題、說明，附上圖片再發布。'],
 ['設定與管理','先決定要學生留言、表態或互評，再示範對應設定。'],
 ['權限與分享','請同桌用手機掃碼，確認看得到問題、能發文，也能回應。']
];
let n=0;
function slide(next){
 n=Math.max(0,Math.min(slides.length-1,next));
 $('modalTitle').textContent=(n+1)+' / '+slides.length+'　'+slides[n][0];
 $('slideImg').src='lesson-page-'+(n+1)+'.png';$('slideImg').alt=slides[n][0];
 $('slideNote').textContent=slides[n][1];
 $('prevSlide').disabled=n===0;$('nextSlide').disabled=n===slides.length-1;
 $('bigSlide').href=$('slideImg').getAttribute('src');
}
$('playSlides').onclick=()=>{
 $('pop').classList.add('slides');
 modal('Padlet 教學簡報','<a id="bigSlide" target="_blank" rel="noopener" title="開新分頁檢視原圖"><img id="slideImg"></a><div class="slidebar"><button id="prevSlide" aria-label="上一頁">←</button><p aria-live="polite" id="slideNote"></p><button id="nextSlide" aria-label="下一頁">→</button></div>');
 slide(0);$('prevSlide').onclick=()=>slide(n-1);$('nextSlide').onclick=()=>slide(n+1)
};
$('pop').addEventListener('keydown',e=>{
 if(!$('pop').classList.contains('slides'))return;
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();slide(n+(e.key==='ArrowRight'?1:-1))}
});
$('pop').addEventListener('close',()=>$('pop').classList.remove('slides'));
})();
