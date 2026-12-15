const assert=require('node:assert')
let source=require('fs').readFileSync(__dirname+'/../index.html','utf8')
eval("let zh=false,feedback=0,plan=[];"+source.slice(source.indexOf('const t=(a,b)'),source.indexOf('const icons='))+source.slice(source.indexOf('const library='),source.indexOf('function report()'))+`
let tests=0
for(let mask=1;mask<128;mask++){
 data.days=days().map((_,i)=>i).filter(i=>mask&(1<<i))
 for(let goal=0;goal<4;goal++)for(let time of [20,30,45,60])for(let level=0;level<4;level++)for(let equip=0;equip<3;equip++){
 Object.assign(data,{time,goal,level,equip,avoid:mask%2?[0,1]:[],focus:level,cardio:goal})
 build()
 assert(plan.every(s=>duration(s)<=time))
 let active=plan.filter(s=>s.moves.length).map(s=>s.day)
 assert(active.every(d=>!active.includes((d+1)%7)))
 for(let s of plan)for(let m of s.moves){assert(cue(m));assert(!data.avoid.includes(m.k))}
 tests++
 }
}
console.log(tests,'combinations passed')
`)
