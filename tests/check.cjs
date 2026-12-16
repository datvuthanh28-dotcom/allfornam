const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
global.window=global;require('../data/questions.js');
const Q=Function(fs.readFileSync(path.join(__dirname,'../js/core.js'),'utf8')+';return Quiz')();
assert.equal(Q.byId.size,BANK.length);
assert.equal(new Set(BANK.map(x=>JSON.stringify([x.q,x.media]))).size,BANK.length);
assert.equal(TOPICS.length,14);
for(let t=1;t<=14;t++){
 const pool=Q.pool(t);assert(pool.length>=30);
 assert.deepEqual([...new Set(pool.map(q=>q.level))].sort(),[0,1,2]);
 assert.equal(new Set(pool.map(q=>q.opts.length)).size,2)
}
for(let p=2;p<=48;p++)assert(BANK.some(q=>q.p===p));
for(const q of BANK){
 assert(q.opts[q.ans]&&q.q.trim()&&q.why.trim()&&[2,4].includes(q.opts.length),q.id);
 assert.equal(new Set(q.opts).size,q.opts.length);
 if(Array.isArray(q.media))assert(q.media.every(row=>row.length===q.media[0].length));
 if(q.media.image)assert(fs.existsSync(path.join(__dirname,'../assets',q.media.image)));
}
for(let i=0;i<1000;i++){
 const qs=Q.mock();assert.equal(new Set(qs.map(q=>q.id)).size,40);
 for(let k=0;k<2;k++)assert.deepEqual([0,1,2].map(l=>qs.filter(q=>q.opts.length===(k?2:4)&&q.level===l).length),k?[4,4,12]:[8,8,4]);
}
for(let i=0;i<50;i++){
 const s=Q.start(0,BANK.length,0,false),db={version:1,dark:false,active:s,history:[]};
 assert.equal(s.rows.length,BANK.length);assert.deepEqual(Q.validate(JSON.parse(JSON.stringify(db))),db);
 for(const r of s.rows){
  const q=Q.byId.get(r.id);
  const idx=r.order.map(j=>q.opts[j]).indexOf(q.opts[q.ans]);r.pick=r.order[idx];r.locked=true;assert(Q.correct(r))
 }
 assert.equal(Q.summary(s).score,10);
 s.rows[0].pick=(s.rows[0].pick+1)%s.rows[0].order.length;s.rows[1].locked=false;
 Q.finish(db);assert.equal(Q.summary(s).blank,1);assert.equal(Q.summary(s).wrong,1);
 assert.deepEqual(Q.records(db).wrong,[s.rows[0].id]);Q.validate(db);
 s.rows[0].order.fill(0);assert.throws(()=>Q.validate(db))
}
console.log('PASS',BANK.length,'questions,',BANK.filter(q=>q.opts.length===4).length,'MC, 1000 mocks, 50 full sessions');
const source=f=>fs.readFileSync(path.join(__dirname,'../js',f+'.js'),'utf8');
const solution=Function('Quiz',source('feedback')+'\nconst safe=String;\n'+source('app').split('function solution')[1].split('function run()')[0].replace(/^\(q,r\)/,'return function(q,r)'))(Q);
const hint=Function(source('feedback')+';return wrongHint')();
let checked=0;
for(const q of BANK){
 const order=Q.shuffle(q.opts.map((_,i)=>i));
 for(const pick of [-1,...order]){
  const html=solution(q,{order,pick,id:q.id});
  const wrong=pick!==-1&&pick!==q.ans;
  assert.equal(html.includes(q.why),wrong,q.id);
  if(wrong){
   if(q.opts.length===4){
    const list=q.opts.map((_,j)=>j===q.ans?'':hint(q,j));
    assert.equal(new Set(list).size,4,q.id);
    assert(html.includes(list[pick])&&html.includes('Anh giải thích cho em'),q.id);
   }
   for(const i of [pick,q.ans])assert(html.includes('ABCD'[order.indexOf(i)]+'. '+q.opts[i]),q.id)
   checked++;
  }
 }
}
console.log('PASS',checked,'wrong choices and all correct/blank states')
