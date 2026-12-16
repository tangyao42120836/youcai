const assert=require('node:assert/strict');const fs=require('node:fs');const store={};global.localStorage={getItem:k=>store[k],setItem:(k,v)=>store[k]=v};eval(fs.readFileSync(__dirname+'/parser.js','utf8')+`
const r=parse(\`交易完成
签收方式
本人签收
盒马鲜生
春加
乌冬面
寿桃 乌冬面3包装 200g*3
规格：600g/包
单价：¥8.9/包
品质保证
支持7天无理由退货
申请退款
盒马日日鲜 老豆腐 380g
生产日期 2026年12月9日
规格：380g/盒
单价：¥2.85/盒
品质保证
·8.9
1包
加购物车
·2.85
1盒
冒关东煮
岚味汤底
更多
申请退款
加点滋味 日式0脂关东煮风
规格：100g/盒
单价：¥10.9/盒
品质保证 支持7天无理由退货
申请退款
【霜打菜】高原小娃娃菜（3颗..
规格•约600a1份
打赏骑手
批量退款
加购物车
·10.9
1盒
加购物车
·4.98
1份
再来一单\`);
assert.equal(r.items.length,4);assert.deepEqual(r.items.map(x=>x.category),['主食','蛋白质','调味品','蔬菜']);assert.deepEqual(r.items.map(x=>x.spec),['200g*3','380g','100g','约600a1份']);assert.equal(r.items[3].specUncertain,true);assert.ok(r.items.every(x=>x.quantity===null));rememberCategory('未知商品','零食');assert.equal(classify('未知商品'),'零食');console.log('6 assertions passed');`);
