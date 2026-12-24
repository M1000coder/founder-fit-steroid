// Extract pure logic from index.html and test it. No dependencies.
const fs=require('fs'),path=require('path'),assert=require('assert');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const m=html.match(/\/\/PURE_START([\s\S]*?)\/\/PURE_END/);
assert.ok(m,'pure logic markers found');
eval(m[1]);

const same=alignment([5,5,5,5,5,5,5,5],[5,5,5,5,5,5,5,5]);
assert.strictEqual(same.overall,100);assert.strictEqual(same.flags.length,0);
const diff=alignment([5,1,3,3,3,3,3,3],[1,5,3,3,3,3,3,3]);
assert.strictEqual(diff.flags.length,2);assert.ok(diff.overall<80);
const rc=roleCoverage([{role:'Product',owner:'A'},{role:'Engineering',owner:'B'}]);
assert.strictEqual(rc.coverage,0.4);assert.ok(rc.missing.includes('Sales'));
const sp=splitEquity([{name:'A',weight:75},{name:'B',weight:25}]);
assert.strictEqual(sp[0].share,0.75);assert.strictEqual(sp[1].share,0.25);
assert.strictEqual(vestedFraction(6,12,48),0);assert.strictEqual(vestedFraction(12,12,48),0.25);
assert.strictEqual(vestedFraction(48,12,48),1);assert.strictEqual(vestedFraction(99,12,48),1);
const vs=vestingScenario({totalShares:10000000,cliffMonths:12,totalMonths:48,atMonth:24,founders:[{name:'A',weight:50},{name:'B',weight:50}]});
assert.strictEqual(vs[0].shares,5000000);assert.strictEqual(vs[0].vestedAtMonth,2500000);

console.log('founder-fit-steroid: all tests passed');
