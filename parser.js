function parse(raw){
 const source=/盒马鲜生|盒马\s/.test(raw)?'盒马':/极速达|申请售后/.test(raw)?'山姆':'未知';
 const items=[];let current=null;
 const lines=raw.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 for(let i=0;i<lines.length;i++){
 let l=lines[i];
 if(/^(交易流水号|下单时间|期望配送时间|收起[（(]共|打包费|配送费)/.test(l))break;
 if(/不支持7天|实付|生产日期|退款|品先试|小贴士|申请售后|客服|订单详情|订单已送达|盒马鲜生/.test(l))continue;
 const q=l.match(/^[xX×]\s*(\d+)$/);if(q){if(current)current.quantity=+q[1];continue;}
 if(/^[·¥￥]|^\d+(?:[.:]\d+)?$/.test(l))continue;
 const original=l;
 l=l.replace(/^[（(]?\s*极速达\s*/,'').replace(/^折\s*/,'').replace(/^抗\s+/,'').replace(/^盒马\s*/,'').replace(/約/g,'约').replace(/鮮週味/g,'鲜调味');
 if(/\d$/.test(l)&&/^\d+(?:kg|g|ml|L)$/i.test(lines[i+1]||''))l+=lines[++i];
 const m=l.match(/(约?\s*\d+(?:\.\d+)?\s*(?:kg|g|ml|L|千克|克|斤|毫升|升|片|枚|抽|卷|袋|盒)(?:[（(][^）)]+[）)])?)/i);
 if(!m)continue;
 const name=l.slice(0,m.index).trim();if(!name)continue;
 const non=/纸巾|洗衣液|洗洁精|垃圾袋|牙膏/.test(name);
 const category=non?'非食材':/虾|鱼|蟹|牛肉|鸡肉|猪肉/.test(name)?'蛋白质':/餐包|面包|面条|大米|馒头/.test(name)?'主食':/黑提|葡萄|苹果|香蕉|橙/.test(name)?'水果':/大蒜|香葱|生姜/.test(name)?'调味品':/蘑菇|土豆|菜心|西葫芦/.test(name)?'蔬菜':'待确认';
 current={name,spec:m[0].trim(),quantity:null,category,source,original};items.push(current);
 }
 return {items,refund:/退款申请已成功/.test(raw)};
}
