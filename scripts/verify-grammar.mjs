import {createServer} from 'vite';
import assert from 'node:assert/strict';
const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},server:{middlewareMode:true,hmr:false},appType:'custom'});
try{
  const load=name=>server.ssrLoadModule('/src/courses/grammar/'+name+'.ts');
  const {practice}=await load('practice');
  const {workshops}=await load('workshops');
  const {basics}=await load('basics');
  const {situations}=await load('situations');
  const {makeDeck}=await server.ssrLoadModule('/src/courses/levelWords.ts');
  let count=0;
  for(const c of ['de','en','fr']){
    const {default:book}=await load(c);
    for(const [i,level] of ['A2','B1','B2','C1','C2','A1'].entries()){
      const rows=i===5?basics[c].topics:book[level];
      const tasks=i===5?basics[c].tasks:practice[c][i];
      const deck=makeDeck([],c,level);
      assert.equal(deck.length,20);
      assert.ok(deck.every(pair=>pair.every(Boolean)));
      assert.equal(makeDeck(deck,c,level).length,20);
      assert.equal(rows.length,situations[c][i].length);
      assert.equal(rows.length,tasks.length);
      for(const [j,data] of rows.entries()){
        const [title,rule,example]=data.split('|');
        assert.ok(title && rule && example);
        const task=tasks[j];
        const extra=situations[c][i][j].split('|');
        assert.equal(extra.length,2);
        assert.equal(new Set([example,task,...extra]).size,4);
        assert.notEqual(example,task);
        for(const s of [example,task,...extra])assert.equal(s.split(/\[([^\]]+)\]/).length,3);
        count++;
      }
      const [,people,forms,,dialogue,words]=i===5?basics[c].lab:workshops[c][i];
      for(const s of [people,forms,dialogue,words])assert.equal(s.split('|').length,6);
      assert.ok(words.split('|').every(w=>w.split('=').length===2));
    }
  }
  console.log('PASS',count,'grammar topics and practice sentences');
}finally{await server.close()}
