import {createServer} from 'vite';
import assert from 'node:assert/strict';
const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},server:{middlewareMode:true,hmr:false},appType:'custom'});
try {
  const load=name=>server.ssrLoadModule('/src/courses/'+name+'.ts');
  const {units}=await load('pathways/catalog');
  const {build}=await load('pathways/build');
  const {advancedCatalog,foundationCatalog}=await load('lessonCatalog');
  const {a2Catalog}=await load('a2Catalog');
  const all=[...advancedCatalog,...a2Catalog,...units];
  const ids=[...all,...foundationCatalog].map(l=>l.id);
  assert.equal(new Set(ids).size,ids.length);
  assert.equal(units.length,875);
  for(const id of ['de1','de2','de3','en3']) assert.ok(units.some(u=>u.id===id));
  const failures=[];
  for(const course of ['de','en','fr']){
    const book=(await load('pathways/'+course)).default;
    const counts=['A2','B1','B2','C1','C2'].map(level=>all.filter(l=>l.course===course && l.level===level).length);
    assert.deepEqual(counts,[40,50,60,70,80]);
    console.log(course,counts);
    const selections=new Set();
    for(const unit of units.filter(u=>u.course===course)){
      const {lesson:l,practice:p,scene}=build(unit,book);
      const check=(ok,msg)=>{if(!ok) failures.push([unit.id,msg])};
      check(!selections.has(l.dialogue.join()),'duplicate dialogue');
      selections.add(l.dialogue.join());
      check(l.exercises.length===20 && new Set(l.exercises.map(x=>x[0])).size===20,'test size');
      for(const [prompt,a,b] of l.exercises){
        check(prompt && a && (prompt.includes('___') || (b && a!==b)),prompt);
      }
      check(scene.sample.includes('[') && !scene.sample.includes('@'),'context');
      check(l.rows[0].join(' ')===scene.sample.replace(/[\[\]]/g,'').replace(/\.$/,''),'builder');
      check(l.dialogue[0]==='A: '+scene.question && l.dialogue[1]==='B: '+scene.reply,'preview');
      for(const r of l.rows) check(r.every(Boolean),r);
      check(l.vocabulary.length===8 && new Set(l.vocabulary.map(v=>v[0])).size===8,'word count');
      check(l.dialogue.length===10 && p.turns.length===4 && p.criteria.length===3,'practice');
    }
  }
  console.log(failures.length,failures.slice(0,6));
  assert.equal(failures.length,0);
  console.log('PASS · 875 practice lessons / 17500 questions');
} finally {await server.close()}
