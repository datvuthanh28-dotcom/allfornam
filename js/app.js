'use strict';
const $=s=>document.querySelector(s);
const root=$('#content'),modal=$('#modal'),key='nam.tin.v1';
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const fmt=t=>{t=Math.max(0,Math.floor(t/1000));return [Math.floor(t/3600),Math.floor(t/60)%60,t%60].slice(t>=3600?0:1).map(pad).join(':')};
const label=t=>t===0?'Tất cả chuyên đề':t===-1?'Câu sai cần ôn':TOPICS[t-1];
const paths={
 menu:'M3 6h18M3 12h18M3 18h18',learn:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 exam:'M9 4H6Q4 4 4 6v14h16V4h-5M9 2h6v5H9zM8 12h8m-8 4h5',stats:'M4 20v-8m7 8V4m7 16V8',
 sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
 moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',data:'M7 15V3m-4 4 4-4 4 4m6 2v12m-4-4 4 4 4-4',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',arrow:'M4 12h16m-7-7 7 7-7 7',
 prev:'M20 12H4m7-7-7 7 7 7',flag:'M5 22V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0',
 tick:'m4 12 5 5L20 6',close:'M6 6l12 12M18 6 6 18',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
 retry:'M4 4v6h6M4 10a8 8 0 1 1 1 7',exit:'M10 4H4v16h6m-1-8h12m-5-5 5 5-5 5',play:'M7 4v16l13-8z',
 target:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 12h.1'
};
const I=k=>'<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>';
function btn(act,text,cls='',v='',attrs=''){return '<button type="button" data-act="'+act+'" data-v="'+v+'" class="'+cls+'" '+attrs+'>'+text+'</button>'}
function ico(act,id,title,cls=''){return btn(act,I(id),'square '+cls,'','aria-label="'+title+'" title="'+title+'"')}
const bar=(n,total)=>'<div class="progress"><i style="width:'+100*n/total+'%"></i></div>';
let db={version:1,active:null,history:[],dark:false},blocked=false;
function warn(){ $('#alert').textContent='Không lưu được vào trình duyệt. Hãy xuất JSON trước khi đóng trang.' }
try{const s=localStorage.getItem(key);if(s)db=Quiz.validate(JSON.parse(s))}catch{blocked=true;warn()}
function save(){try{if(!blocked)localStorage.setItem(key,JSON.stringify(db))}catch{warn()}}
let view=db.active?'run':'home',topic=0,count=20,minutes=60,standard=true,idx=0,pos=0,temp=null;
function popup(title,body,actions){
 modal.innerHTML='<div class="line"><h2 id="dialogtitle">'+title+'</h2>'+ico('close','close','Đóng')+'</div><div class="dialogmain">'+body+'</div><div class="actions">'+actions+'</div>';modal.showModal()
}
let timeout;
function note(text){$('#toast').textContent=text;clearTimeout(timeout);timeout=setTimeout(()=>$('#toast').textContent='',3500)}
function navigate(page){view=page;render();window.scrollTo(0,0)}
function name(s){return (s.minutes?'Thi thử':'Luyện tập')+' · '+label(s.topic)}
function header(){
 document.documentElement.dataset.theme=db.dark?'dark':'light';
 $('#hamb').innerHTML=I('menu');
 $('#nav').innerHTML=[['home','learn','Luyện tập'],['exam','exam','Thi thử'],['history','stats','Kết quả']].map(([a,k,l])=>btn(a,I(k)+l,(a===view||a==='history'&&view==='result')?'current':'')).join('');
 $('#tools').innerHTML=ico('data','data','Chuyển dữ liệu')+ico('theme',db.dark?'sun':'moon',db.dark?'Chế độ sáng':'Chế độ tối');
 const rec=Quiz.records(db),mark=view==='run'?db.active.topic:topic;
 $('#topics').innerHTML='<div class="railhead">CHUYÊN ĐỀ '+ico('menu','close','Đóng danh sách','hidePC')+'</div>'+
 [0,...TOPICS.map((_,i)=>i+1)].map(t=>{
 const list=Quiz.pool(t),done=list.filter(q=>rec.latest.has(q.id)).length;
 return btn('topic','<b>'+(t?pad(t):I('grid'))+'</b><span>'+label(t)+'</span><small>'+list.length+'</small>',(mark===t&&['home','run'].includes(view)?'selected ':'')+(done===list.length?'complete':''),t,'title="Đã làm '+done+'/'+list.length+' câu"')
 }).join('')+btn('wrong',I('retry')+'Ôn câu sai <small>'+rec.wrong.length+'</small>','retry '+(mark===-1?'selected':''))+
 (view==='run'||db.active?.minutes?'':'<a class="reader" target="_blank" rel="noopener" href="./assets/nam.pdf">'+I('learn')+'Tài liệu 48 trang ↗</a>');
}
function home(){
 const exam=view==='exam',rec=Quiz.records(db),pool=Quiz.pool(topic,rec.wrong),n=pool.length,all=rec.latest.size;
 const mode=exam&&standard,available=topic===-1?n:rec.wrong.length;
 count=Math.max(1,Math.min(count,n||1));
 const checked=pool.filter(q=>rec.latest.has(q.id)).length;
 const yes=[...rec.latest.values()].filter(Boolean).length;
 root.innerHTML='<section class="hero"><div><span class="tag">'+I(exam?'clock':'target')+(exam?'PHÒNG THI THỬ':'TIN HỌC THCS • LỚP 6–9')+'</span><h1>'+(exam?'Thi thử chuyên Tin':'Chào Nam!')+'</h1><p>'+(exam?'Tự nộp khi hết giờ. Xem lời giải sau khi nộp bài.':'Ôn từng chuyên đề hoặc thử sức với đề tổng hợp.')+'</p><div class="heroProgress"><div class="line"><strong>Tiến độ ôn tập</strong><b>'+all+' / '+BANK.length+' câu</b></div>'+bar(all,BANK.length)+'</div></div><img alt="" src="./assets/study.svg"></section>'+
 (db.active?'<section class="resume"><div><b>Bài đang làm · '+Quiz.summary(db.active).done+'/'+db.active.rows.length+'</b><div>'+name(db.active)+'</div></div>'+btn('resume','Tiếp tục '+I('arrow'),'primary')+'</section>':'')+
 '<div class="homecols"><section class="card setup"><div class="heading">'+I(exam?'exam':'learn')+'<h2>'+(exam?'Thiết lập đề thi':'Thiết lập luyện tập')+'</h2></div>'+
 (exam?'<div class="choices">'+btn('preset','Đề 60 phút',standard?'chosen':'',1)+btn('preset','Tùy chỉnh',!standard?'chosen':'',0)+'</div>':'')+
 (mode?'<h3>40 lệnh hỏi · 60 phút</h3><p>20 câu chọn một đáp án và 20 nhận định đúng/sai độc lập. Gồm 12 câu nhận biết, 12 câu thông hiểu và 16 câu vận dụng.</p><p>Điểm luyện thi theo thang 10, các câu có trọng số bằng nhau.</p>':
 '<label for="subject">Phạm vi</label><select id="subject">'+[0,...TOPICS.map((_,i)=>i+1),-1].map(t=>'<option value="'+t+'" '+(t===topic?'selected':'')+'>'+ (t>0?pad(t)+'. ':'')+label(t)+'</option>').join('')+'</select>'+
 '<small>'+n+' câu có sẵn · Đã làm '+checked+'/'+n+'</small><label for="amount">Số câu mỗi lượt</label><div class="choices">'+[10,20,30,40].filter(x=>x<n).map(x=>btn('count',x,count===x?'chosen':'',x)).join('')+btn('count','Tất cả',count===n?'chosen':'',n)+'</div><div class="fields"><label>Số câu<input id="amount" type="number" inputmode="numeric" min="1" max="'+n+'" value="'+(n?count:0)+'"></label>'+(exam?'<label>Thời gian (phút)<input type="number" id="minutes" min="1" max="1440" value="'+minutes+'"></label>':'<small>Chấm ngay khi xác nhận.<br>Không giới hạn thời gian.</small>')+'</div>')+
 btn('start',(exam?'Bắt đầu thi':'Bắt đầu luyện tập')+' '+I('arrow'),'primary big','',!mode&&!n?'disabled':'')+'</section>'+
 '<div class="sidecards"><section class="card"><div class="heading">'+I('stats')+'<h2>Tổng quan</h2></div><div class="metrics">'+[['Chuyên đề',TOPICS.length],['Câu đã làm',all],['Đúng gần nhất',all?Math.round(yes/all*100)+'%':'—'],['Lượt đã nộp',db.history.length]].map(([l,v])=>'<div><strong>'+v+'</strong><small>'+l+'</small></div>').join('')+'</div></section><section class="card weak"><div class="heading">'+I('retry')+'<h2>Ôn câu sai</h2></div><p>'+(available?'Còn '+available+' câu cần làm lại. Trả lời đúng để đưa câu ra khỏi danh sách.':'Câu trả lời sai sẽ được lưu tại đây để Nam ôn lại.')+'</p>'+btn('wrong','Chọn câu sai để ôn '+I('arrow'),'link')+'</section></div></div>';
}
function media(m){
 if(!m)return '';
 if(m.image)return '<img class="diagram" src="./assets/'+safe(m.image)+'" alt="'+safe(m.alt)+'">';
 if(typeof m==='string')return '<pre>'+safe(m)+'</pre>';
 return '<div class="scroll"><table>'+m.map((row,i)=>'<tr>'+row.map(x=>i?'<td>'+safe(x)+'</td>':'<th>'+safe(x)+'</th>').join('')+'</tr>').join('')+'</table></div>';
}
function solution(q,r){
 if(r.pick<0)return '<p class="feedback" role="status">Em đã bỏ trống câu này.</p>';
 if(Quiz.correct(r))return '<p class="feedback success" role="status">Em làm đúng rồi!</p>';
 const choice=i=>'ABCD'[r.order.indexOf(i)]+'. '+safe(q.opts[i]);
 const hint=wrongHint(q,r.pick);
 return '<section class="feedback explain" role="status"><h3>Vì sao chưa đúng?</h3><p>Em chọn <b>'+choice(r.pick)+'</b>.</p>'+
 (hint?'<p>'+safe(hint)+'</p>':'')+'<p><strong>Anh giải thích cho em</strong></p><p>'+safe(q.why)+'</p><b>Đáp án đúng · '+choice(q.ans)+'</b><p><a target="_blank" rel="noopener" href="./assets/nam.pdf#page='+q.p+'">Đọc lại trang '+q.p+' ↗</a></p></section>'
}
function run(){
 const review=view==='review',s=review?db.history[idx]:db.active,k=review?pos:s.pos,r=s.rows[k],q=Quiz.byId.get(r.id),z=Quiz.summary(s),show=Quiz.judged(s,r),last=k===z.count-1;
 root.innerHTML='<div class="line runner">'+btn(review?'result':'home',I('exit')+(review?'Kết quả':'Rời bài'),'plain')+'<span>'+(review?'Xem lại':s.minutes?'Thi thử':'Luyện tập')+'</span><b class="timer" id="timer"></b></div>'+
 '<div class="work"><section class="card question"><div class="line"><b class="blue">Câu '+(k+1)+' / '+z.count+'</b>'+btn('flag',I('flag')+(r.flag?'Đã đánh dấu':'Đánh dấu'),r.flag?'flagged':'plain','',review?'disabled':'')+'</div>'+
 '<div class="kicker">'+label(q.t)+'</div><div class="chips"><span>'+['Nhận biết','Thông hiểu','Vận dụng'][q.level]+'</span><span>'+(q.opts.length===2?'Đúng / Sai':'Chọn một đáp án')+'</span></div>'+
 '<h2 id="stem">'+safe(q.q)+'</h2>'+media(q.media)+'<div class="answers" role="group" aria-labelledby="stem">'+r.order.map((id,i)=>{
 const picked=r.pick===id,ok=show&&q.ans===id,bad=show&&picked&&!ok;
 return btn('answer','<b>'+('ABCD'[i])+'</b><span>'+safe(q.opts[id])+(show&&picked?' <small>· Em chọn</small>':'')+'</span>'+(ok?I('tick'):bad?I('close'):''),ok?'good':bad?'bad':picked?'picked':'',i,(show?'disabled ':'')+'aria-pressed="'+picked+'"')
 }).join('')+'</div>'+(show?solution(q,r):'')+
 '<div class="actions">'+btn('back',I('prev')+'Trước','plain','',k?'':'disabled')+
 (!review&&!s.minutes&&!show?btn('confirm','Xác nhận '+I('tick'),'primary','',r.pick<0?'disabled':''):'')+
 btn(last?(review?'result':'submit'):'next',(last?(review?'Kết quả':'Nộp bài'):(show||s.minutes?'Câu tiếp theo':'Tiếp'))+I('arrow'),show||s.minutes?'primary':'plain')+'</div>'+
 '<small class="keys">A–D chọn phương án · Enter '+(review||s.minutes?'đi tiếp':'xác nhận / tiếp')+' · ← → chuyển câu</small></section>'+
 '<section class="card navigator"><h3>Điều hướng câu</h3><div class="line"><small>'+(review?'Đúng':s.minutes?'Đã chọn':'Đã xác nhận')+'</small><b>'+(review?z.right:z.done)+'/'+z.count+'</b></div>'+bar(review?z.right:z.done,z.count)+
 '<div class="numbers">'+s.rows.map((item,j)=>{
 let state=Quiz.judged(s,item)?item.pick<0?'':Quiz.correct(item)?'ok':'no':item.pick>=0?'draft':'';
 return btn('jump',j+1,state+(j===k?' here':'')+(item.flag?' starred':''),j,'aria-label="Câu '+(j+1)+(item.flag?', đã đánh dấu':'')+'"')
 }).join('')+'</div><div class="legend">'+(s.minutes&&!review?'<span class="draft">Đã chọn</span>':'<span class="ok">Đúng</span><span class="no">Sai</span>'+(review?'':'<span class="draft">Chưa chốt</span>'))+'<span>Trống</span><span class="starred">Đánh dấu</span></div>'+
 (review?btn('miss','Tới câu sai / bỏ trống','plain wide'):btn('submit','Nộp bài','outline wide'))+'</section></div>';
 const here=$('.here'),pane=$('.numbers');pane.scrollTop=here.offsetTop-pane.clientHeight/2;
 clock();
}
function stats(sessions,single){
 const parts=TOPICS.map(()=>({total:0,right:0,bad:0,blank:0}));
 for(const s of sessions)for(const r of s.rows){
  let o=parts[Quiz.byId.get(r.id).t-1];o.total++;o[r.pick<0?'blank':Quiz.correct(r)?'right':'bad']++
 }
 return '<div class="scroll"><table class="report"><thead><tr><th>Chuyên đề</th><th>Đúng</th><th>Sai</th><th>Trống</th><th>Tỉ lệ</th></tr></thead><tbody>'+parts.map((x,i)=>single&&!x.total?'':'<tr><td>'+label(i+1)+'</td><td>'+x.right+'</td><td>'+x.bad+'</td><td>'+x.blank+'</td><td>'+(x.total?Math.round(100*x.right/x.total)+'%':'—')+'</td></tr>').join('')+'</tbody></table></div>'
}
function result(){
 const s=db.history[idx],z=Quiz.summary(s);
 root.innerHTML='<section class="card"><div class="line"><h2>Kết quả bài làm</h2>'+btn('history','Lịch sử','plain')+'</div><p>'+name(s)+' · '+new Date(s.end).toLocaleString('vi-VN')+'</p><div class="score"><b>'+z.score+'<small> / 10</small></b><strong>'+z.percent+'% đúng</strong>'+I('clock')+fmt(s.end-s.start)+'</div>'+
 '<div class="metrics three"><div><strong>'+z.right+'</strong> Đúng</div><div><strong>'+z.wrong+'</strong> Sai</div><div><strong>'+z.blank+'</strong> Bỏ trống</div></div><p>Điểm = số đúng ÷ '+z.count+' × 10. Câu bỏ trống không tính điểm.</p><div class="actions">'+btn('review','Xem lại bài','primary')+btn('retry','Làm lại câu sai ('+z.wrong+')','outline','',z.wrong?'':'disabled')+btn('home','Về luyện tập','plain')+'</div></section><section class="card"><h2>Kết quả từng chuyên đề</h2>'+stats([s],true)+'</section>'
}
function history(){
 root.innerHTML='<section class="card"><div class="line"><h2>Lịch sử làm bài</h2>'+btn('data',I('data')+'Dữ liệu','plain')+'</div>'+
 (db.history.length?'<div class="history">'+db.history.map((s,i)=>{
 let z=Quiz.summary(s);return btn('past','<span>'+name(s)+'<small>'+new Date(s.end).toLocaleString('vi-VN')+' · '+fmt(s.end-s.start)+' · Đúng '+z.right+'/'+z.count+'</small></span><b>'+z.score+'/10</b>'+I('arrow'),'past',i)
 }).join('')+'</div>':'<p>Chưa có bài đã nộp. Kết quả sẽ xuất hiện ở đây khi Nam hoàn thành bài đầu tiên.</p>'+btn('home','Luyện tập ngay','primary'))+'</section><section class="card"><h2>Thống kê theo chuyên đề</h2><p>Tính tất cả lượt đã nộp, kể cả câu làm lại và câu bỏ trống.</p>'+stats(db.history,false)+'</section>'
}
function render(){
 document.body.classList.remove('drawer');header();
 if(view==='run'||view==='review')run();
 else if(view==='history')history();else if(view==='result')result();else home();
}
function clock(){
 const s=db.active;
 if(s&&s.minutes&&Date.now()>=Quiz.deadline(s)){finish(true);return true}
 const timer=$('#timer');if(timer){
 const v=view==='review'?db.history[idx]:s;if(!v)return;
 const ms=v.end?v.end-v.start:v.minutes?Quiz.deadline(v)-Date.now():Date.now()-v.start;
 timer.innerHTML=I('clock')+fmt(ms+(v.minutes&&!v.end?999:0));timer.classList.toggle('urgent',!!v.minutes&&!v.end&&ms<300000)
 }
}
function finish(auto=false){
 if(!db.active)return;
 modal.close();Quiz.finish(db);save();idx=0;navigate('result');if(auto)note('Đã hết giờ. Bài đã được tự động nộp.')
}
function start(s){
 if(db.active){temp=s;popup('Đang có bài chưa nộp','Bắt đầu bài mới sẽ nộp bài hiện tại và lưu kết quả vào lịch sử. Câu chưa xác nhận khi luyện tập sẽ tính là bỏ trống.',btn('resume','Tiếp tục bài cũ','plain')+btn('replace','Nộp và bắt đầu mới','primary'));return}
 s.start=Date.now();db.active=s;save();navigate('run')
}
function action(a,v){
 if(clock())return;
 const s=db.active,review=view==='review',active=view==='run'&&s,r=active&&s.rows[s.pos];
 switch(a){
 case 'close':modal.close();return;
 case 'menu':document.body.classList.toggle('drawer');return;
 case 'theme':db.dark=!db.dark;save();header();return;
 case 'home':case 'exam':case 'history':topic=0;standard=true;count=20;navigate(a);return;
 case 'topic':topic=v;count=Math.min(20,Quiz.pool(v).length);navigate('home');return;
 case 'wrong':{
  const ids=Quiz.records(db).wrong;
  if(!ids.length){note('Chưa có câu sai cần ôn.');return}
  topic=-1;count=ids.length;navigate('home');return}
 case 'count':count=v;home();return;
 case 'preset':standard=!!v;topic=0;home();return;
 case 'start':{
  const ex=view==='exam',normal=ex&&standard;
  if(!normal){
    for(const el of document.querySelectorAll('.fields input'))if(!el.value||!el.reportValidity()){note('Vui lòng nhập số nguyên trong khoảng cho phép.');return}
    count=Number($('#amount').value);if(ex)minutes=Number($('#minutes').value)
  }
  start(Quiz.start(normal?0:topic,count,ex?(normal?60:minutes):0,normal,Quiz.records(db).wrong));return}
 case 'resume':modal.close();navigate('run');return;
 case 'replace':modal.close();Quiz.finish(db);start(temp);temp=null;return;
 case 'submit':if(active){
 const z=Quiz.summary(s);
 popup('Nộp bài của Nam?','Đã '+(s.minutes?'chọn':'xác nhận')+' '+z.done+'/'+z.count+' câu. Còn '+z.blank+' câu chưa tính điểm và '+s.rows.filter(x=>x.flag).length+' câu đánh dấu.'+(!s.minutes?' Câu chưa xác nhận được tính là bỏ trống.':''),btn('close','Làm tiếp','plain')+btn('finish','Xác nhận nộp','primary'))}return;
 case 'finish':finish();return;
 case 'past':idx=v;case 'result':navigate('result');return;
 case 'review':pos=0;navigate('review');return;
 case 'retry':{
 let ids=db.history[idx].rows.filter(x=>x.pick>=0&&!Quiz.correct(x)).map(x=>x.id);
 if(ids.length)start(Quiz.start(-1,ids.length,0,false,ids));return}
 case 'data':popup('Chuyển tiến độ','Xuất tệp JSON và nhập tệp đó trên thiết bị mới. Tệp gồm lịch sử, bài đang làm và giao diện. Đồng hồ thi vẫn chạy trong lúc chuyển.',btn('export','Xuất JSON','primary')+btn('import','Nhập JSON','outline'));return;
 case 'export':{
 const url=URL.createObjectURL(new Blob([JSON.stringify(db)],{type:'application/json'}));const el=document.createElement('a');el.href=url;el.download='Nam-'+Date.now()+'.json';el.click();setTimeout(()=>URL.revokeObjectURL(url),3000);modal.close();return}
 case 'import':$('#importFile').click();return;
 case 'accept':db=temp;blocked=false;temp=null;modal.close();$('#alert').textContent='';save();idx=0;topic=0;navigate(db.active?'run':'history');clock();return;
 }
 if(!review&&!active)return;
 const cur=review?db.history[idx]:s,k=review?pos:s.pos;
 let to=k;
 if(a==='answer'&&active&&!r.locked&&v<r.order.length){r.pick=r.order[v]}
 else if(a==='flag'&&active)r.flag=!r.flag;
 else if(a==='confirm'&&active&&!r.locked&&!s.minutes&&r.pick>=0)r.locked=true;
 else if(a==='jump')to=v;
 else if(a==='next')to++;
 else if(a==='back')to--;
 else if(a==='miss'&&review){
 let j=1;for(;j<=cur.rows.length;j++)if(!Quiz.correct(cur.rows[(k+j)%cur.rows.length]))break;
 if(j>cur.rows.length){note('Tất cả các câu đều đúng.');return}
 to=(k+j)%cur.rows.length;
 }else return;
 if(to<0||to>=cur.rows.length)return;
 if(review)pos=to;else{s.pos=to;save()}
 run();
 if(to!==k)window.scrollTo(0,0);
 if(a==='confirm'&&$('.actions').getBoundingClientRect().bottom>innerHeight)$('.feedback').scrollIntoView({block:'center'});
}
document.addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(el&&!el.disabled)action(el.dataset.act,Number(el.dataset.v))});
document.addEventListener('change',e=>{
 if(e.target.id==='subject'){topic=Number(e.target.value);header();home()}
});
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.id==='amount'){if(el.validity.valid)count=+el.value;document.querySelectorAll('[data-act=count]').forEach(b=>b.classList.toggle('chosen',+b.dataset.v===+el.value))}
 if(el.id==='minutes'&&el.validity.valid)minutes=+el.value;
});
$('#importFile').onchange=async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 try{
 const obj=Quiz.validate(JSON.parse(await f.text()));
 if(!modal.open||!modal.querySelector('[data-act=import]'))return;
 temp=obj;modal.close();
 popup('Thay dữ liệu trên máy này?',obj.history.length+' bài đã nộp'+(obj.active?' và một bài đang làm':'')+'. Nhập sẽ thay thế toàn bộ tiến độ hiện có trên máy. Nên xuất bản sao trước.',btn('close','Hủy','plain')+btn('accept','Thay thế','primary'))
 }catch{modal.close();note('Tệp không hợp lệ. Tiến độ được giữ nguyên.')}
};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){document.body.classList.remove('drawer');return}
 if(modal.open||document.body.classList.contains('drawer')||e.altKey||e.ctrlKey||e.metaKey||e.repeat||!['run','review'].includes(view)||e.target.matches('input,select,textarea'))return;
 if(clock())return;
 const c=e.key.toUpperCase(),s=db.active;
 if(/^[ABCD]$/.test(c))action('answer',c.charCodeAt(0)-65);
 else if(c==='ARROWLEFT')action('back');
 else if(c==='ARROWRIGHT')action('next');
 else if(c==='ENTER'){
 if(e.target.closest('button,a'))return;
 if(view==='run'&&!s.minutes&&!s.rows[s.pos].locked){if(s.rows[s.pos].pick===-1)note('Chọn đáp án trước khi xác nhận.');else action('confirm')}
 else {const v=view==='run'?s:db.history[idx];action((view==='run'?s.pos:pos)===v.rows.length-1?(view==='run'?'submit':'result'):'next')}
 }else return;
 e.preventDefault();
});
document.addEventListener('visibilitychange',clock);window.addEventListener('pageshow',clock);
if(!clock())render();setInterval(clock,500)
