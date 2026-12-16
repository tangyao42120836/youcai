const assert=require('node:assert/strict');
const fs=require('node:fs');eval(fs.readFileSync(__dirname+'/parser.js','utf8')+fs.readFileSync(__dirname+'/samples.js','utf8')+`
const h=parse(samples.hema),s=parse(samples.sam);
assert.equal(h.items.length,6);assert.equal(s.items.length,3);
assert.deepEqual(h.items.map(x=>x.spec),['500g','300g','250g','约250g','约750g','50g']);
assert.deepEqual(s.items.map(x=>x.spec),['744g','1.5kg','700g（350g*2）']);
assert.deepEqual(h.items.map(x=>x.quantity),[null,1,1,1,1,1]);assert.deepEqual(s.items.map(x=>x.quantity),[1,1,1]);
assert.equal(h.refund,true);assert.equal(parse('纸巾 100抽\\nx1').items[0].category,'非食材');
console.log('PASS: 8 assertions');`);
