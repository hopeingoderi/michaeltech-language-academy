import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { foundation } from '../src/courses/foundation.ts';
import { foundation2 } from '../src/courses/foundation2.ts';
import { foundation3 } from '../src/courses/foundation3.ts';
import { germanAdvanced } from '../src/courses/advanced/de.ts';
import { englishAdvanced } from '../src/courses/advanced/en.ts';
import { frenchAdvanced } from '../src/courses/advanced/fr.ts';
import { foundationCatalog, advancedCatalog } from '../src/courses/lessonCatalog.ts';
import { createServer } from 'vite';

const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
const meta = l => ({id:l.id,course:l.course,title:l.title});
const expectedFoundation = [
  ...foundation.map(l=>({...meta(l),source:'foundation'})),
  ...foundation2.map(l=>({...meta(l),source:'foundation2'})),
  ...foundation3.map(l=>({...meta(l),source:'foundation3'}))
];
const expectedAdvanced = [...germanAdvanced,...englishAdvanced,...frenchAdvanced].map(l=>({...meta(l),level:l.level}));
assert.deepEqual(foundationCatalog,expectedFoundation);
assert.deepEqual(advancedCatalog,expectedAdvanced);
const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},server:{middlewareMode:true,hmr:false},appType:'custom'});
const available=[...foundationCatalog,...advancedCatalog];
try {
  const {a2Catalog}=await server.ssrLoadModule('/src/courses/a2Catalog.ts');
  const {units}=await server.ssrLoadModule('/src/courses/pathways/catalog.ts');
  available.push(...a2Catalog,...units);
} finally {await server.close()}
for(const id of ['de1','de2','de3','en2','en3']) assert.ok(available.some(l=>l.id===id),id);
assert.equal(new Set(available.map(l=>l.id)).size,available.length);
const counts = Object.fromEntries(['de','en','fr'].map(c=>[c,available.filter(l=>l.course===c).length]));
assert.deepEqual(counts,{de:324,en:324,fr:324},'A1–C2 expected lesson counts');
assert.equal(available.length,972);
const catalogCheck = execFileSync(process.execPath,[fileURLToPath(new URL('./generate-lesson-catalog.mjs',import.meta.url)),'--check'],{encoding:'utf8',windowsHide:true});
assert.match(catalogCheck,/PASS/);
const app=read('src/App.tsx');
const routes=read('src/components/lazyLessonViews.tsx');
const boundary=read('src/components/LazyPageBoundary.tsx');
const requiredDynamic = [
  'src/components/placement/PlacementTest.tsx','src/components/A2View.tsx','src/components/GrammarPath.tsx',
  'src/courses/pathways/de.ts','src/courses/pathways/en.ts','src/courses/pathways/fr.ts',
  'src/components/FoundationViewer.tsx','src/components/AdvancedLessonViewer.tsx',
  'src/courses/foundation.ts','src/courses/foundation2.ts','src/courses/foundation3.ts',
  'src/courses/advanced/de.ts','src/courses/advanced/en.ts','src/courses/advanced/fr.ts'
];
for(const path of requiredDynamic) {
  const relative=path.replace(/^src\//,'').replace(/\.tsx?$/,'');
  const staticImports=app.split('\n').filter(line=>line.startsWith('import ')&&!line.includes('import type '));
  assert.ok(!staticImports.some(line=>line.includes("'./"+relative+"'")||line.includes('"./'+relative+'"')),'Eager import in App: '+path);
}
for (const source of ['foundation','foundation2','foundation3']) assert.ok(routes.includes("import('../courses/"+source+"')"),source);
for (const course of ['de','en','fr']) assert.ok(routes.includes("import('../courses/advanced/"+course+"')"),course);
assert.match(routes,/Promise\.all\(\[loadView\(\),loadData\(\)\]\)/);
assert.match(routes,/lessons\.find\(l=>l\.id===lessonId\)/);
assert.match(app,/lazy\(\(\)=>import\('\.\/components\/placement\/PlacementTest'\)\)/);
assert.match(app,/foundationViews\[fullLesson\.source\]/);
assert.match(app,/advancedViews\[advancedLesson\.course\]/);
assert.match(app,/changeProgress\(fullLesson\.id\)/);
assert.match(app,/changeProgress\(advancedLesson\.id\)/);
assert.match(boundary,/getDerivedStateFromError/);
assert.match(boundary,/<Suspense fallback=/);
assert.match(boundary,/window\.location\.reload\(\)/);
console.log('PASS: All 972 lesson catalog entries verified (DE 324 / EN 324 / FR 324)');
console.log('PASS: Lightweight catalog is current; route imports, route-level loading and recovery guards verified');
console.log('PASS: Existing lesson completion callback connections preserved');

if(process.argv.includes('--build')) {
  // Vite build --manifest writes dist/.vite/manifest.json. Traverse static
  // imports only: dynamicImports are deliberately excluded from startup.
  const dist=new URL('../dist/',import.meta.url);
  const manifest=JSON.parse(readFileSync(new URL('.vite/manifest.json',dist),'utf8'));
  const entryKeys=Object.keys(manifest).filter(key=>manifest[key].isEntry===true);
  assert.ok(entryKeys.length>0,'No application entry found; build with --manifest');
  const initial=new Set();
  const visit=key=>{
    if(initial.has(key)) return;
    assert.ok(manifest[key],'Unknown manifest key: '+key);
    initial.add(key);
    for(const dependency of manifest[key].imports??[]) visit(dependency);
  };
  entryKeys.forEach(visit);
  const initialFiles=new Set([...initial].map(key=>manifest[key].file).filter(file=>file.endsWith('.js')));
  const allJsFiles=new Set(Object.values(manifest).map(m=>m.file).filter(file=>file.endsWith('.js')));
  for (const source of requiredDynamic) {
    const m=manifest[source];
    assert.ok(m && m.isDynamicEntry===true,'Missing independently deferred source: '+source);
    assert.ok(!initial.has(source)&&!initialFiles.has(m.file),'Source was loaded at startup: '+source);
  }
  const sizeOf=files=>[...files].reduce((tot,file)=>{
    const bytes=readFileSync(new URL(file,dist));
    return {raw:tot.raw+bytes.length,gzip:tot.gzip+gzipSync(bytes).length};
  },{raw:0,gzip:0});
  const startup=sizeOf(initialFiles),total=sizeOf(allJsFiles);
  // V13.4.0's reported entry was 1,118.09 kB (decimal, minified).
  const baseline=1118090;
  const kb=n=>(n/1000).toFixed(2)+' kB';
  const reduction=100*(1-startup.raw/baseline);
  console.log('PASS: All 14 lesson/viewer/test source modules are separate deferred entries, outside the initial JS dependency graph');
  console.log('Initial JS files: '+initialFiles.size+'; '+kb(startup.raw)+' raw / '+kb(startup.gzip)+' gzip');
  console.log('Total emitted JS: '+kb(total.raw)+' raw / '+kb(total.gzip)+' gzip (includes deferred modules)');
  console.log('Startup reduction vs. V13.4.0: '+reduction.toFixed(1)+'% (prior entry '+kb(baseline)+')');
  assert.ok(startup.raw<baseline,'Initial JS did not shrink; inspect the emitted graph before release');
  console.log('PASS: Initial JavaScript smaller than the previous reported entry');
} else {
  console.log('NOTE: Run npm run build -- --manifest, then node scripts/verify-performance.mjs --build to measure the real production graph.');
}
console.log('ALL PERFORMANCE CHECKS PASSED');
