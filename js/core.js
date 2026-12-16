'use strict';
const Quiz=(()=>{
 const byId=new Map(BANK.map(q=>[q.id,q]));
 const pool=(topic,wrong=[])=>topic===-1?wrong.map(id=>byId.get(id)):BANK.filter(q=>!topic||q.t===topic);
 function shuffle(list){
   const a=list.slice();
   for(let i=a.length-1;i>0;i--){
     const j=Math.floor(Math.random()*(i+1));
     [a[i],a[j]]=[a[j],a[i]];
   }
   return a;
 }
 // Standard mock: draw without replacement within six disjoint strata.
 function mock(){
   return [[8,8,4],[4,4,12]].flatMap((counts,k)=>shuffle(counts.flatMap((n,level)=>
     shuffle(BANK.filter(q=>q.level===level&&q.opts.length===(k?2:4))).slice(0,n))));
 }
 function start(topic,count,minutes,standard,wrong=[]){
   const now=Date.now();
   const questions=standard?mock():shuffle(pool(topic,wrong)).slice(0,count);
   if(!questions.length)throw Error('Không có câu phù hợp.');
   return {topic,minutes,standard,start:now,end:0,pos:0,rows:questions.map(q=>({
     id:q.id,order:shuffle(q.opts.map((_,i)=>i)),pick:-1,flag:false,locked:false
   }))};
 }
 const judged=(s,r)=>Boolean(s.end||(!s.minutes&&r.locked));
 const answered=(s,r)=>s.minutes?r.pick>=0:r.locked;
 const correct=r=>r.pick===byId.get(r.id).ans;
 const deadline=s=>s.start+s.minutes*60000;
 function summary(s){
   const count=s.rows.length,done=s.rows.filter(r=>answered(s,r)).length,
   right=s.rows.filter(r=>judged(s,r)&&correct(r)).length;
   return {count,done,right,wrong:done-right,blank:count-done,score:Math.round(right/count*100)/10,percent:Math.round(right/count*1000)/10};
 }
 function finish(db,now=Date.now()){
   const s=db.active;if(!s)return;
   s.end=Math.max(s.start,s.minutes?Math.min(now,deadline(s)):now);
   for(const r of s.rows)if(!s.minutes&&!r.locked)r.pick=-1;
   db.history.unshift(s);db.active=null;
 }
 // Last graded attempt determines whether an item needs another attempt.
 function records(db){
   let latest=new Map();
   for(const s of [db.active,...db.history]){
     if(!s)continue;
     for(const r of s.rows)if(judged(s,r)&&r.pick>=0&&!latest.has(r.id))latest.set(r.id,correct(r));
   }
   return {latest,wrong:[...latest].filter(([,ok])=>!ok).map(([id])=>id)};
 }
 function validate(raw){
   const bad=()=>{throw Error('Dữ liệu không hợp lệ hoặc khác phiên bản ngân hàng câu hỏi.')};
   if(!raw||raw.version!==1||!Array.isArray(raw.history))bad();
   const int=(v,l,h)=>Number.isSafeInteger(v)&&v>=l&&v<=h;
   function session(s,done){
     if(!s||!Array.isArray(s.rows)||!int(s.rows.length,1,BANK.length)||!int(s.pos,0,s.rows.length-1)
       ||!int(s.topic,-1,TOPICS.length)||!int(s.minutes,0,1440)||typeof s.standard!=='boolean'
       ||!int(s.start,1,8640000000000000)||!(done?int(s.end,s.start,8640000000000000):s.end===0)
       ||(s.standard&&(s.minutes!==60||s.rows.length!==40||s.topic!==0)))bad();
     let seen=new Set();
     let rows=s.rows.map(r=>{
       const q=r&&byId.get(r.id);if(!q||seen.has(r.id)||(s.topic>0&&q.t!==s.topic))bad();seen.add(r.id);
       const n=q.opts.length;
       if(!Array.isArray(r.order)||r.order.length!==n||new Set(r.order).size!==n||!r.order.every(x=>int(x,0,n-1))
       ||!int(r.pick,-1,n-1)||typeof r.flag!=='boolean'||typeof r.locked!=='boolean'
       ||(r.locked&&(r.pick<0||s.minutes))||(!s.minutes&&done&&!r.locked&&r.pick>=0))bad();
       return {id:r.id,order:r.order,pick:r.pick,locked:r.locked,flag:r.flag};
     });
     return {topic:s.topic,minutes:s.minutes,standard:s.standard,start:s.start,end:s.end,pos:s.pos,rows};
   }
   return {version:1,dark:raw.dark===true,active:raw.active===null?null:session(raw.active,false),history:raw.history.map(s=>session(s,true))};
 }
 return {pool,shuffle,mock,start,byId,judged,answered,correct,summary,deadline,finish,records,validate};
})();
