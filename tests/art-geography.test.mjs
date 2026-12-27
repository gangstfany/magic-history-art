import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
const html=fs.readFileSync(new URL('../art-history-map.html',import.meta.url),'utf8');
const start=html.indexOf('    const SITE_WORLD_COORDINATES =');
const end=html.indexOf('    function toWorldCoordinates',start);
const sites=Function(html.slice(start,end)+';return SITE_WORLD_COORDINATES;')();
const paths=[...html.matchAll(/<path\b([^>]*class="[^"]*region-path[^>]*?)>/g)].map(([,attrs])=>({region:attrs.match(/data-region="([^"]*)"/)?.[1],d:attrs.match(/\bd="([^"]*)"/)?.[1]})).filter(p=>p.region&&p.d);
function inside(polygon,{x,y}){let odd=false;for(let i=0;i<polygon.length;i++){const a=polygon[i],b=polygon[(i+polygon.length-1)%polygon.length];if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)odd=!odd;}return odd;}
function regionAt(point){return paths.filter(path=>path.d.split(/M/).slice(1).filter(sub=>{const values=(sub.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);return inside(Array.from({length:values.length/2},(_,i)=>({x:values[i*2],y:values[i*2+1]})),point);}).length%2).map(p=>p.region);}
test('geographic anchors for Rome and Athens fall inside the actual European base map',()=>{
 assert.ok(paths.length>=100);
 for(const name of ['Rome','Athens'])assert.ok(regionAt(sites[name]).includes('europe'),name+' was outside Europe: '+JSON.stringify(regionAt(sites[name])));
});
test('Rome naming variants use one geographic point',()=>assert.deepEqual(sites.Rome,sites['Rome, Italy']));
test('all revised city points use the recorded WGS84 projection and preserve non-city provenance',()=>{
 const review=JSON.parse(fs.readFileSync(new URL('../data/art-geography-city-review.json',import.meta.url),'utf8'));
 assert.equal(review.cities.length,60);
 for(const row of review.cities){
  assert.equal(row.scope,'city-representative');assert.match(row.source.url,/^https:\/\/www\.geonames\.org\/\d+\/$/);
  assert.deepEqual(sites[row.siteName],{x:+((row.longitude+180)*1600/360).toFixed(3),y:+((90-row.latitude)*800/180).toFixed(3)},row.siteName);
 }
 const artworkBlock=html.match(/<script id="artwork-data"[^>]*>([\s\S]*?)<\/script>/)[1];
 const works=JSON.parse(artworkBlock);assert.equal(works.length,250);
 assert.deepEqual(sites[works.find(w=>w.apNumber===230).siteName],{x:471.085,y:219.048});
 assert.deepEqual(sites[works.find(w=>w.apNumber===241).siteName],{x:1404,y:244});
});

const siteReview=JSON.parse(fs.readFileSync(new URL('../data/art-geography-site-review.json',import.meta.url),'utf8'));
test('archaeological sites and regions use the recorded WGS84 projection',()=>{
 for(const row of siteReview.sites){
  assert.match(row.source.url,/^https:\/\//);
  assert.deepEqual(sites[row.siteName],{x:+((row.longitude+180)*1600/360).toFixed(3),y:+((90-row.latitude)*800/180).toFixed(3)},row.siteName);
 }
});
test('every mapped artwork uses an anchor inside its own part of the world',()=>{
 // Independent rough boxes [west,south,east,north], so a wrong latitude cannot agree with itself.
 const boxes=[
  [/Egypt|Giza|Saqqara|Thebes|Nekhen|Amarna|Sinai/,24,21,37,32],[/Iraq/,38,28,49,38],[/Iran\b/,44,25,64,40],[/Jordan/,34,29,40,34],
  [/Italy|Rome|Vatican|Pompeii/,6,36,19,47],[/Athens|Attica|Samothrace/,19,34,30,42],[/Turkey|Pergamon/,25,35,45,43],
  [/France|Alsace|Normandy|Early medieval Europe/,-5,42,9,52],[/(?<!New )Spain/,-10,35,5,44],[/England|\bUK\b|United Kingdom/,-8,49,2,60],
  [/Germany|Belgium|Netherlands/,2,47,16,55],[/Peru|Central Andes/,-82,-19,-68,0],[/Bolivia/,-70,-23,-57,-9],
  [/Mexico|Mexica|New Spain/,-118,14,-86,33],[/U\.S\.|United States/,-125,24,-66,50],[/British Columbia/,-140,48,-114,60],
  [/, China/,73,18,135,54],[/Tibet/,78,26,100,37],[/Afghanistan/,60,29,75,39],[/Algeria/,-9,18,12,38],[/Namibia/,11,-29,26,-16],
  [/Papua New Guinea/,140,-12,157,0],[/Solomon Islands/,155,-13,170,-5],[/Tahiti/,-153,-19,-148,-16],[/Arabian Peninsula/,34,12,60,32],
 ];
 const works=JSON.parse(html.match(/<script id="artwork-data"[^>]*>([\s\S]*?)<\/script>/)[1]);
 const wrong=[];let checked=0;
 for(const work of works){
  const point=sites[work.siteName],box=boxes.find(([name])=>name.test(work.siteName));
  if(!point||!box||/New Mexico/.test(work.siteName))continue;
  checked++;const lon=point.x*360/1600-180,lat=90-point.y*180/800,[,w,s,e,n]=box;
  if(lon<w||lon>e||lat<s||lat>n)wrong.push(`AP ${work.apNumber} ${work.siteName}: ${lat.toFixed(1)}, ${lon.toFixed(1)}`);
 }
 assert.ok(checked>150,'only checked '+checked);assert.deepEqual(wrong,[]);
});
test('overview labels sit on a real site of their own Unit, not on an average point',()=>{
 const body=html.slice(html.indexOf('    function groupByRegionGrid('),html.indexOf('    function isUnmappedWork('));
 const group=Function('toWorldCoordinates','getApUnitNumber','formatApGroupLabel','createSiteToken',body+';return groupByRegionGrid;')(
  w=>sites[w.siteName],()=>9,()=>'AP 1',()=>'t');
 const names=['Rapa Nui (Easter Island), Chile','Hawaiian Islands, Polynesia','Fiji (1953 royal-tour presentation)','Marshall Islands, Micronesia','New Ireland, Papua New Guinea'];
 const works=names.map((siteName,i)=>({siteName,apNumber:i+1,id:'w'+i,culture:'c',coordinates:{x:0,y:0}}));
 const [unit]=group(works,'overview');
 assert.ok(names.some(n=>sites[n].x===unit.worldX&&sites[n].y===unit.worldY),JSON.stringify([unit.worldX,unit.worldY]));
});
