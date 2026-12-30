'use strict';

const byId=id=>document.getElementById(id);
const limit=byId('limit');
const presetButtons=Array.from(document.querySelectorAll('[data-limit]'));
const offers=[
  {id:'A',price:4800,days:12},
  {id:'B',price:4920,days:5},
  {id:'C',price:5160,days:8}
];
const qty=200;
const total=o=>qty*o.price/100;
const money=n=>n.toLocaleString('en-US');
const priceOrder=(a,b)=>a.price-b.price||a.days-b.days;

function assess(days) {
  const eligible=offers.filter(o=>o.days<=days).sort(priceOrder);
  const ref=offers.slice().sort(priceOrder)[0];
  const winner=eligible[0];
  const answer={eligible,winner};
  if (!winner) {
    answer.title='暂无满足交期的报价';
    answer.reason='最快的 B 也需要 5 天，超出期限 '+(5-days)+' 天。请先询问能否加急或分批交付，再核算额外费用。';
    return answer;
  }
  answer.title='优先核实 '+winner.id+' 的交付承诺';
  if (eligible.length===1) {
    answer.reason='仅 '+winner.id+' 的报价符合交期。比最低报价 '+ref.id+' 多付 '+money(total(winner)-total(ref))+' 元，报价交期缩短 '+(ref.days-winner.days)+' 天。';
  } else if (eligible.length===2) {
    const alt=eligible[1];
    answer.reason=winner.id+' 和 '+alt.id+' 符合交期。'+winner.id+' 比 '+alt.id+' 少付 '+money(total(alt)-total(winner))+' 元，交期短 '+(alt.days-winner.days)+' 天。';
  } else {
    answer.reason='三家均符合交期。'+winner.id+' 总额最低，比 '+eligible[1].id+' 少付 '+money(total(eligible[1])-total(winner))+' 元，但交期长 '+(winner.days-eligible[1].days)+' 天。';
  }
  return answer;
}

function render() {
  const days=Number(limit.value);
  const {eligible,winner,title,reason}=assess(days);
  byId('days').textContent=byId('current').textContent=days+' 天';
  limit.setAttribute('aria-valuetext',days+' 天');
  limit.style.setProperty('--value',100*(days-1)/13+'%');
  document.querySelector('.quotes').style.setProperty('--deadline',100*days/14+'%');
  byId('count').textContent=eligible.length+' / 3 家满足交期';
  byId('count').classList.toggle('none',!winner);
  presetButtons.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.limit)===days)));
  for (const o of offers) {
    const row=document.querySelector('[data-id="'+o.id+'"]');
    const margin=days-o.days;
    row.classList.toggle('ok',margin>=0);
    row.querySelector('.state').textContent=margin===0?'正好达标':(margin>0?'早 ':'晚 ')+Math.abs(margin)+' 天';
    row.setAttribute('aria-label','供应商 '+o.id+'，总额 '+total(o)+' 元，交期 '+o.days+' 天，'+(margin>=0?'符合交期':'超出期限'));
  }
  byId('pick').textContent=title;
  byId('reason').textContent=reason;
  const quotation=offers.map(o=>o.id+'　¥'+money(total(o))+'，'+o.days+' 天').join('\n');
  const decision=winner?'建议优先核实 '+winner.id+'，整单含税金额 '+money(total(winner))+' 元。':'本轮无符合交期的报价。';
  byId('memoText').textContent='模拟申请 DEMO-PR-202｜四刃硬质合金立铣刀，Φ6 × 50 mm，200 支，要求 '+days+' 天内到货。\n\n'+quotation+'\n\n'+decision+reason+'\n\n假设三家库存充足，交期同日起算且含运输，报价含税 13%，验收后 30 天付款。请核实实际库存、到货承诺及履约记录，再提交审批。以上仅为虚构案例。';
}
function setDays(n){limit.value=n;render()}
limit.addEventListener('input',render);
presetButtons.forEach(b=>b.addEventListener('click',()=>setDays(b.dataset.limit)));
byId('reset').addEventListener('click',()=>setDays(7));
byId('showMemo').addEventListener('click',()=>{
  byId('copied').textContent='';
  byId('memo').showModal();
});
byId('copy').addEventListener('click',async()=>{
  try {
    await navigator.clipboard.writeText(byId('memoText').textContent);
    byId('copied').textContent='已复制说明';
  } catch(error) {
    const range=document.createRange();
    range.selectNodeContents(byId('memoText'));
    const selection=window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    byId('copied').textContent='文字已选中，请手动复制';
  }
});
render();

const screens=[
  ['demand-comparison','这 240 元从哪儿来？','先核对需求 DEMO-M06，再对照 A、B 两份报价的第 5 行。规格、数量和计税口径一致后，才能比较单价。','（49.20 − 48.00）× 200 = 240 元','三份含税报价及其对应的原始行'],
  ['auto-compare','报价最低，为何还要看 B？','A 的单价最低。B 的报价交期短 7 天，示例综合评分 86.67 分。买方仍需核对交付承诺、质量和付款条件。','同一物料的有效报价可能来自不同询价批次。','自动比价中心的供应商价格、雷达图和综合评价'],
  ['supplier-profiles','16 条交付记录能说明什么？','B 的画像中有 16 条交付记录。要评估准时率，还要查每次的约定日期和实际收货日期。','记录数本身无法证明每次都按时交付。','七家供应商的报价、历史交付和质量异常记录数'],
  ['limited-history','历史数据不足时，能比什么？','在这个独立示例里，三份报价仍然有效，价格和交期仍可比较。由于履约证据不足，系统暂缓综合评分和推荐。','先补足交付和验收记录，再评估综合能力。','历史数据不足时仍显示三份报价，暂缓综合推荐'],
  ['dashboard','待收货就意味着逾期吗？','工作台显示 8 笔待收货。采购员可以进入明细，核对每笔订单的承诺日期和实际收货状态。','按承诺日期跟进风险，避免将全部待收货计为逾期。','采购工作台的待办队列与近六个月订单金额']
];
const tabs=Array.from(document.querySelectorAll('.tabs button'));
let current=0;
function changeScreen(n) {
  current=(n+screens.length)%screens.length;
  tabs.forEach((t,i)=>t.setAttribute('aria-pressed',String(i===current)));
  const [name,heading,body,note,alt]=screens[current];
  const shot='assets/'+name+'.png';
  const picture=byId('preview').querySelector('img');
  picture.alt=alt;
  picture.src=shot;
  byId('preview').href=shot;
  byId('index').textContent='0'+(current+1)+' / 05';
  byId('insight').textContent=heading;
  byId('explain').textContent=body;
  byId('check').textContent=note;
}
tabs.forEach((t,i)=>{
  t.addEventListener('click',()=>changeScreen(i));
  t.addEventListener('keydown',e=>{
    if (e.key==='ArrowRight'||e.key==='ArrowLeft') {
      e.preventDefault();
      changeScreen(i+(e.key==='ArrowRight'?1:-1));
      tabs[current].focus();
    }
  });
});
byId('prev').addEventListener('click',()=>changeScreen(current-1));
byId('next').addEventListener('click',()=>changeScreen(current+1));
changeScreen(0);
const pan=document.querySelector('.pan');
function setScale(full) {
  pan.classList.toggle('full',full);
  byId('scale').textContent=full?'适应窗口':'原始尺寸';
  pan.scrollTo(0,0);
}
for (const el of [byId('preview'),byId('arch')]) {
  el.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    if(typeof byId('zoom').showModal!=='function')return;
    e.preventDefault();
    byId('full').src=el.href;
    byId('caption').textContent=el.id==='arch'?'系统架构图':tabs[current].textContent+' · 模拟数据';
    byId('full').alt=el.id==='arch'?'系统逻辑架构图':screens[current][4];
    byId('zoom').showModal();
    setScale(false);
  });
}
for(const el of [byId('scale'),byId('full')])el.addEventListener('click',()=>setScale(!pan.classList.contains('full')));
for(const dialog of document.querySelectorAll('dialog')){
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const rect=dialog.getBoundingClientRect();
    if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();
  });
}
