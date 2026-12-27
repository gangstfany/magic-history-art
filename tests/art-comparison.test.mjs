import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getComparisonPair, getComparisonNote, getComparisonLesson } from '../art-comparison.mjs';
const html=readFileSync(new URL('../art-history-map.html',import.meta.url),'utf8');
const works=JSON.parse(html.match(/<script id="artwork-data"[^>]*>([\s\S]*?)<\/script>/)[1]);
test('all ten Units open every authored comparison, including cross-unit targets',()=>{
 const units=new Set();let links=0;
 for(const source of works){
  units.add(source.unit);
  for(const id of source.comparisonIds){
   const target=works.find(w=>w.id===id);
   assert.deepEqual(getComparisonPair(works,source.id,id),[source,target],source.id+' -> '+id);
   links++;
  }
  assert.equal(getComparisonPair(works,source.id,source.id),null);
  assert.equal(getComparisonPair(works,source.id,'missing'),null);
 }
 assert.equal(units.size,10);assert.ok(links>300);
 assert.equal(getComparisonPair(works,'missing',works[0].id),null);
});
test('comparison note uses exact authored target note, falls back only when missing',()=>{
 const source=works.find(w=>w.apNumber===230),target=works.find(w=>w.apNumber===250);
 assert.equal(getComparisonNote(source,target,()=> 'fallback'),source.comparisonNotes[target.id]);
 assert.equal(getComparisonNote({...source,comparisonNotes:{}},target,()=> 'fallback'),'fallback');
 assert.equal(getComparisonNote({...source,comparisonNotes:{[target.id]:'  '}},target,()=> 'fallback'),'fallback');
});

test('the Horatii and Washington lesson follows the displayed A/B order from either artwork', () => {
  const davidFirst = getComparisonLesson(103, 104);
  const houdonFirst = getComparisonLesson(104, 103);
  assert.equal(davidFirst.teaching.details.length, 3);
  assert.match(houdonFirst.focusInfo.cues[0], /束棒/);
  assert.match(houdonFirst.focusInfo.cues[1], /三把剑/);
  assert.match(houdonFirst.teaching.details[0][1], /手杖/);
  assert.match(houdonFirst.teaching.details[0][2], /三把剑/);
  assert.match(houdonFirst.teaching.answer[1], /^Houdon depicts Washington/);
  assert.match(houdonFirst.teaching.answer[2], /^In David’s painting/);
  assert.equal(houdonFirst.teaching.prompt, davidFirst.teaching.prompt);
});

test('embedded floating dialog fits the visible host intersection after scroll and resize',async()=>{
 const {comparisonViewport}=await import('../art-comparison.mjs');
 assert.equal(typeof comparisonViewport,'function');
 const desktop=comparisonViewport({frameTop:174.5,frameHeight:1024,hostTop:0,hostHeight:720});
 assert.ok(desktop.top>=0);
 assert.ok(174.5+desktop.top+desktop.height<=708);
 const mobile=comparisonViewport({frameTop:-43,frameHeight:1024,hostTop:0,hostHeight:844});
 assert.equal(mobile.top,55);
 assert.equal(mobile.height,810);
 const scrolled=comparisonViewport({frameTop:-400,frameHeight:1024,hostTop:0,hostHeight:700});
 assert.equal(scrolled.top,412);
 assert.equal(scrolled.height,600);
 const keyboard=comparisonViewport({frameTop:-43,frameHeight:1024,hostTop:160,hostHeight:400});
 assert.equal(keyboard.top,215);assert.equal(keyboard.height,376);
 assert.equal(comparisonViewport({frameTop:900,frameHeight:1024,hostTop:0,hostHeight:844}),null);
});

test('the catalog allows every distinct pair and filters by exact AP number or title', async () => {
  const { findComparisonTargets } = await import('../art-comparison.mjs');
  for (const source of works) {
    const targets = findComparisonTargets(works, source.id, '');
    assert.equal(targets.length, 249);
    assert.ok(!targets.some(target => target.id === source.id));
    for (const target of targets) assert.ok(getComparisonPair(works, source.id, target.id));
  }
  assert.deepEqual(findComparisonTargets(works, works[7].id, 'AP #46').map(work => work.apNumber), [46]);
  assert.deepEqual(findComparisonTargets(works, works[7].id, '乔治·华盛顿').map(work => work.apNumber), [104]);
  assert.ok(getComparisonLesson(139, 135).teaching);
});

test('the 40 priority lessons are catalog recommendations and include reversible, evidence-based essays', async () => {
  const { getPriorityComparisonGroups } = await import('../art-comparison.mjs');
  const groups = getPriorityComparisonGroups(works);
  const entries = groups.flatMap(group => group.entries);
  assert.deepEqual(groups.map(group => group.label), [
    ...Array.from({length:10}, (_, i) => `Unit ${i + 1}`), '跨 Unit'
  ]);
  assert.equal(entries.length, 40);
  assert.equal(new Set(entries.map(({a, b}) => `${a}:${b}`)).size, 40);
  assert.equal(groups.at(-1).entries.length, 11);
  for (const {a, b} of entries) {
    const first = works.find(work => work.apNumber === a);
    const second = works.find(work => work.apNumber === b);
    assert.ok(first.comparisonIds.includes(second.id) || second.comparisonIds.includes(first.id), `${a}:${b}`);
    const direct = getComparisonLesson(a, b);
    const reverse = getComparisonLesson(b, a);
    assert.equal(direct.teaching.details.length, 3, `${a}:${b}`);
    assert.equal(direct.teaching.answer.length, 3, `${a}:${b}`);
    assert.ok(direct.teaching.answer.join(' ').trim().split(/\s+/).length >= 130, `${a}:${b}`);
    assert.ok(direct.focusInfo.question && direct.focusInfo.common && direct.focusInfo.takeaway);
    assert.ok(direct.teaching.prompt && direct.teaching.outline);
    assert.deepEqual(reverse.focusInfo.cues, [...direct.focusInfo.cues].reverse());
    assert.deepEqual(reverse.teaching.answer, [direct.teaching.answer[0], direct.teaching.answer[2], direct.teaching.answer[1]]);
    assert.deepEqual(reverse.teaching.details[0].slice(1, 3), direct.teaching.details[0].slice(1, 3).reverse());
  }
});
