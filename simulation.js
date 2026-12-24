// All inputs are synthetic and every action is confined to this page.
(() => {
 const root=document.getElementById('sim');
 const t=s=>s.split('|')[document.documentElement.lang==='en'?1:0] || s;
 const kind=root.dataset.kind;
 const log=[];
 let stage=0, filled=false, accepted=false, answer=-1, sample=0, selected=-1, decision=-1;
 function add(parent,tag,copy,cls=''){
   const n=document.createElement(tag);
   n.className=cls;if(copy)n.textContent=t(copy);parent.append(n);return n;
 }
 function button(parent,copy,fn,active){
   const b=add(parent,'button',copy,active===undefined?'sim-action':'sim-choice');
   b.type='button';
   if(active!==undefined)b.setAttribute('aria-pressed',String(active));
   b.addEventListener('click',()=>{const index=[...root.querySelectorAll('button')].indexOf(b);fn();render();
    (root.querySelectorAll('button')[index]||root.querySelector('button')).focus({preventScroll:true});
   });return b;
 }
 function choices(list,current,fn){
   const row=add(root,'div','','sim-choices');
   list.forEach((s,i)=>button(row,s,()=>fn(i),current===i));
 }
 function field(label,value,cls=''){
   const line=add(root,'div','','sim-line '+cls);add(line,'span',label);add(line,'strong',value);
 }
 function status(s){const result=add(root,'div',s,'sim-status');result.setAttribute('role','status')}
 function reset(){
   button(root,'重新演练|Start over',()=>{log.length=0;stage=0;filled=accepted=false;answer=selected=decision=-1;sample=0}).className='again';
 }
 function editorial(){
   choices(['采集|Source','选题|Brief','文稿|Draft','发布|Publish'],stage,i=>stage=i);
   field('素材编号|Source ID','XHS–01  /  '+t('桌面收纳指南|Desk organization'));
   if(stage===0){
    field('采集记录|Source note','小桌面上，充电线和转接头经常混在一起。|Cables and adapters get tangled on small desks.');
    field('交接人|Handoff','运营 → 编辑|Operations → Editor');
    button(root,'查看选题字段 →|Inspect the brief →',()=>stage=1);
   }else if(stage===1){
    field('目标用户|Audience',filled?'小空间居家办公者|People working from a compact home office':'待补充|Missing',filled?'':'exception');
    field('用户痛点|Reader need','设备多、空间小，拔线时容易认错。|Easy to unplug the wrong cable in a tight space.');
    field('关键词|Keywords','桌面收纳 · 线缆标记|Desk organization · Cable labels');
    status(filled?'运营已补充受众。编辑可以检查示例文稿。|Audience added. The editor can now review the draft.':'缺少目标用户。退回运营补充，暂缓起草。|No audience specified. Return to operations before drafting.');
    button(root,filled?'查看文稿 →|Review the draft →':'模拟运营补录|Simulate adding the audience',()=>{if(filled)stage=2;else filled=true});
   }else if(!filled){
    status('选题缺少目标用户，先补齐交接资料。|The target reader is missing. Complete the brief first.');
    button(root,'返回选题|Back to brief',()=>stage=1);
   }else if(stage===2){
    field('AI 草稿示例|Sample AI draft','小桌面理线，先给线缆两端贴上相同的标签。|Working at a small desk? Put matching labels on both ends of each cable.');
    field('编辑核对|Editorial check','建议是否符合素材和受众？|Does this advice fit the source and audience?');
    button(root,'采用，送发布审核|Accept for approval',()=>{accepted=true;stage=3});
    button(root,'退回重新选题|Return to planning',()=>{accepted=filled=false;stage=1}).className='again';
   }else{
    status(accepted?'编辑已采用，等待品牌负责人审核。演示到此结束，未发布任何内容。|Accepted by editor. Awaiting brand approval. Nothing has been published.':'编辑尚未采用文稿，不能送审。|The editor must accept the draft before approval.');
    if(!accepted)button(root,'返回文稿|Back to draft',()=>stage=2);
   }
 }
 function call(){
   field('通话转写|Transcript','Can you guarantee delivery by Friday?');
   field('翻译|Translation','你们能保证周五交付吗？|Can you commit to a Friday delivery?');
   field('角色与权限|Role and authority','销售 · 可转述预计日期，交付承诺需履约团队确认。|Sales can share an estimate. Delivery must approve a guarantee.');
   field('订单记录|Order record','预计周五 · 待确认|Friday estimate · Pending confirmation');
   add(root,'h4','选择一条回复草稿|Choose a draft to review');
   choices(['Yes, Friday is guaranteed.','Friday is our estimate. I’ll confirm with our delivery team.'],answer,i=>{answer=i;accepted=false});
   if(answer===0)status('风险拦截 · 这句话把预计日期说成了保证。请改选保留不确定性的回复。|Blocked. This promises an unconfirmed date. Choose wording that preserves uncertainty.');
   if(answer===1){
    status(accepted?'已人工确认措辞。下一步由销售联系履约团队核实日期，没有向客户发送消息。|Wording reviewed. Sales should verify the date with delivery. No message sent.':'保留了预计日期，并提出跟进。通话人仍需确认措辞。|The draft preserves the estimate and offers a follow-up. The speaker must approve it.');
    if(!accepted)button(root,'人工确认草稿|Approve wording',()=>accepted=true);
   }
 }
 function check(){
   const list=[['2.7','27','B','02'],['0.48','48','C','03']][sample];
   choices(['合成报告 A|Sample A','合成报告 B|Sample B'],sample,i=>{log.length=0;sample=i;selected=decision=-1});
   add(root,'h4','模拟提取结果 · 点选字段核对原文|Simulated extraction · Select a field to inspect');
   choices(['A   18.6',list[2]+'   '+list[1]],selected,i=>{selected=i;decision=-1});
   if(selected<0){status('请核对全部字段，重点检查小数点。|Check each field, especially decimal points.');return}
   const key=selected?list[2]:'A',original=selected?list[0]:'18.6',value=selected?list[1]:'18.6';
   field('原文位置|Source',t('第 '+(selected?list[3]:'01')+' 页 · 指标 |Page '+(selected?list[3]:'01')+' · Field ')+key);
   field('原文数值|Original',original);
   field('提取数值|Extracted',value,selected?'exception':'');
   const row=add(root,'div','','sim-choices');
   function record(n){decision=n;log.push([key,original,value,n===1?'退回核查|Returned':selected?'已拦截|Blocked':'已确认|Confirmed']);}
   button(row,'确认一致|Confirm match',()=>record(0),decision===0);
   button(row,'退回核查|Return for review',()=>record(1),decision===1);
   if(decision>=0){
     let why=decision===1?'已退回，保留原文等待人工核查。|Returned with the source preserved for review.':selected?'数值不一致，已拦截确认。请退回核查。|Mismatch. Confirmation blocked. Return for review.':'一致，已确认此字段。|Match confirmed.';
     status(why);
   }
   if(log.length){
    add(root,'h4','本次复核记录|Review log');
    for(const [code,from,to,outcome] of log)field(code+'   '+from+' → '+to,outcome);
   }
 }
 function render(){
   root.replaceChildren();
   ({editorial,lingorole:call,reports:check})[kind]();reset();
 }
 document.getElementById('language').addEventListener('click',render);
 render();
})();
