function classify(name){
 if(/纸巾|洗衣液|洗洁精|垃圾袋|牙膏/.test(name))return '非食材';
 if(/牛排脆|薯片|饼干|糖果|巧克力|肉干/.test(name))return '零食';
 if(/果汁|混合汁|浆果汁|NFC|牛奶|酸奶|燕麦奶|豆奶|咖啡|茶饮|气泡水|椰子水/.test(name))return '饮品';
 if(/虾|鱼|蟹|牛肉|牛排|鸡肉|鸡腿|猪肉/.test(name))return '蛋白质';
 if(/餐包|面包|面条|大米|馒头/.test(name))return '主食';
 if(/黑提|葡萄|苹果|香蕉|橙|黑莓|蓝莓|草莓/.test(name))return '水果';
 if(/大蒜|香葱|生姜/.test(name))return '调味品';
 if(/蘑菇|土豆|菜心|西葫芦|芦笋|荷兰豆/.test(name))return '蔬菜';
 return '待确认';
}
function parse(raw){
 const source=/盒马鲜生|盒马\s/.test(raw)?'盒马':/极速达|申请售后/.test(raw)?'山姆':'未知';
 const items=[];let current=null,pending=null;
 const lines=raw.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 for(let i=0;i<lines.length;i++){
 let l=lines[i];
 if(/^(交易流水号|下单时间|期望配送时间|收起[（(]共|打包费|配送费)/.test(l))break;
 if(/不支持7天|支持7天无理由|实付|生产日期|退款|品先试|小贴士|申请售后|客服|订单详情|订单已送达|盒马鲜生/.test(l))continue;
 const q=l.match(/^[xX×]\s*(\d+)$/);if(q){if(pending&&(!current||current.quantity!==null)){current={name:pending,spec:"",quantity:null,category:classify(pending),source,original:pending};items.push(current);pending=null;}if(current)current.quantity=+q[1];pending=null;continue;}
 if(/^[·¥￥]|^\d+(?:[.:]\d+)?$/.test(l))continue;
 const original=l;
 l=l.replace(/^[（(]?\s*极速达\s*/,'').replace(/^折\s*/,'').replace(/^抗\s+/,'').replace(/^盒马\s*/,'').replace(/約/g,'约').replace(/鮮週味/g,'鲜调味');
 if(/\d$/.test(l)&&/^\d+(?:kg|g|ml|L)$/i.test(lines[i+1]||''))l+=lines[++i];
 const m=l.match(/(约?\s*\d+(?:\.\d+)?\s*(?:kg|g|ml|L|千克|克|斤|毫升|升|片|枚|抽|卷|袋|盒)(?:[（(][^）)]+[）)])?(?:\s*[×xX*]\s*\d+)?)/i);
 if(!m){if(l.length>=2&&!/^(极速达|折|鮮去腥配菜|支持|订单|支付|配送|交易|评价|再次购买|删除|批量售后)/.test(l))pending=l;continue;}
 const name=l.slice(0,m.index).trim()||pending;if(!name)continue;pending=null;
 const category=classify(name);
 current={name,spec:m[0].trim(),quantity:null,category,source,original};items.push(current);
 }
 return {items,refund:/退款申请已成功/.test(raw)};
}
