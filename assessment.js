// A local, deterministic workshop exercise. No scoring or external service.
const Pilot = (()=>{
const pages=['经营场景|Business context','投入与风险|Investment and risk','实施条件|Readiness'];
const questions=[
 ['所在行业|Industry','零售与消费|Retail','企业服务|B2B services','制造与供应链|Manufacturing','医疗健康|Healthcare','金融服务|Finance','其他行业|Other'],
 ['企业规模|Organization size','1–49 人|1–49 people','50–499 人|50–499','500 人及以上|500+'],
 ['优先解决的瓶颈|Primary bottleneck','客户响应慢|Slow customer replies','重复录入|Duplicate entry','信息难核对|Hard-to-verify data','经验难传承|Knowledge gaps','跨部门返工|Rework between teams']
 ,['问题造成的业务影响|Business impact','尚未量化|Unknown','偶发且可补救|Occasional, reversible','反复拖累交付|Repeated delays'],
 ['改造需要哪些系统？|Systems involved','单一工具|One tool','多个系统|Several systems','核心系统写入|Core system writes'],
 ['任务出错的后果|Consequence of an error','内部可撤销|Reversible internally','影响客户承诺|Customer commitment','涉及敏感数据或重大决策|Sensitive data or major decisions'],
 ['数据准备情况|Data readiness','分散或权限未明|Scattered / unapproved','已获授权，尚未整理|Approved but unstructured','已授权且有核对样本|Approved with reference samples'],
 ['部门协作情况|Team alignment','责任未明确|No clear owner','已有负责人|Owner identified','已约定共同目标|Shared target agreed'],
 ['一线员工的态度|Frontline response','担心被替代|Job concerns','愿意观察|Open but unsure','愿意共同试点|Ready to co-design']
];
const filters=[
 ['先隔离风险','Start with a protected test','涉及敏感信息、重大决策或核心系统写入。只用合成样本离线演练，不接真实业务或自动执行。','Sensitive data, major decisions or writes to core systems call for an offline rehearsal with synthetic samples. Keep production disconnected.'],
 ['先明确数据权限','Clarify data rights first','盘点来源和用途，由数据负责人确认访问范围。在授权明确之前，只用虚构样例画出流程。','Inventory sources and intended uses. Obtain the data owner’s approval. Use fictional examples until access is clear.'],
 ['先确定谁负责','Name a process owner','没有人负责验收，技术团队很难判断任务是否完成。请上下游各选一名代表，共同定义交付标准。','Without an owner, success is hard to judge. Ask both sides of the handoff to define acceptance criteria and name a decision maker.'],
 ['先测量，再决定是否投资','Measure before funding','影响尚不明确。跟踪一批同类任务的等待、返工和总成本，再决定是否值得投入。','Track waiting, rework and total cost across comparable tasks before committing funds.'],
 ['暂缓新增系统','Defer new tooling','问题偶发且可补救。先用清单修正流程，观察问题是否持续，再决定是否引入新工具。','The issue is occasional and reversible. Try a checklist first and track recurrence before investing in a new tool.'],
 ['先与一线共同设计','Co-design with staff first','员工担心被替代。先约定节省的时间用于什么、纠错如何计入贡献、谁有权拒绝建议，再征集自愿参与者。','Agree on how to use saved time, credit corrections and protect the right to decline a suggestion. Then invite volunteers.'],
 ['优先试规则自动化','Test rules first','若字段与流转条件固定，先试表单校验、映射或通知规则。只把格式不一、确实需要语义理解的例外留给 AI。','Try validation, field mapping or notifications when the rules are stable. Reserve AI for exceptions that need language understanding.'],
 ['先建立核对样本','Build a reference set','请业务人员标注一组输入与期望输出，单列例外情况。先证明结果可以核对，再接入模型。','Have domain experts pair inputs with expected outputs and flag exceptions. Make the results verifiable before connecting a model.'],
 ['先做离线对照','Run a side-by-side test','先用历史授权样本，对照人工流程和辅助流程。保留人工审批，不写回业务系统。','Compare manual and assisted work on approved past samples. Keep human approval and disable writes to business systems.'],
 ['适合小范围 AI 试点','Try a limited AI pilot','已具备核对样本、共同目标和自愿参与者。先限定在一个可撤销的环节，让使用者复核每次输出。','Reference samples, aligned goals and volunteers are available. Start with one reversible task and let staff review every output.']
];
const useCases=[
 ['客户答复草稿|Customer reply drafts','先整理咨询要点，草拟答复。价格、交期由业务人员确认。|Summarize inquiries and draft replies. Staff confirm price and delivery.','首次有效回复用时、错误承诺次数|Time to first useful reply and incorrect commitments','lingorole'],
 ['跨表单字段核对|Form reconciliation','选两个重复录入的字段，统一命名和格式，先验证固定规则。|Align names and formats for two duplicated fields and test deterministic rules.','重复输入次数、错填率与修正时间|Repeated entries, error rate and correction time','editorial'],
 ['报告复核|Report review','选一组关键字段，将整理结果与原文逐项对照。无法确认时保留空值。|Check key fields against their source. Leave uncertain values blank.','关键错值、遗漏项与人工核对时长|Critical errors, omissions and review time','reports'],
 ['经验检索|Knowledge retrieval','整理常见问题和获批的操作手册，要求答案能回到出处。不确定的问题转交专家。|Work from approved manuals. Require sources for answers and route uncertainty to an expert.','有出处的正确回答比例与专家复核用时|Share of correct, sourced answers and expert review time','research'],
 ['跨部门变更确认|Change handoffs','固定变更单、接收者和确认时限，追踪哪些信息在交接时丢失。|Define a change notice, its recipients and a confirmation deadline. Track information lost at handoff.','变更确认时长、漏通知与返工次数|Acknowledgment time, missed notices and rework','operations']
];
const sectors=['用一笔退换货订单走查流程。|Walk through a return order.','用一份客户需求变更单演练。|Rehearse a request to change a client brief.','从一次生产排期变更入手。|Trace a production schedule change.','仅用虚构的服务流程记录，不处理患者信息或诊疗判断。|Use fictional service records only. Exclude patient data and clinical decisions.','仅用合成的业务记录，不涉及交易执行与授信决策。|Use synthetic records only. Exclude trading and credit decisions.','从一项常见内部任务开始。|Start with one common internal task.'];
const scope=['由一名经办人和一名复核人完成。|Pair one operator with one reviewer.','由一个业务小组和下游接收人共同验收。|Involve one team and its downstream reviewer.','限定在一个业务单元，由业务、IT 和风险负责人共同验收。|Limit scope to one business unit with business, IT and risk owners.'];
function recommend([sector,size,pain,value,systems,risk,data,teams,staff]){
 if(risk===2||systems===2)return 0;
 if(!data)return 1;
 if(!teams)return 2;
 if(!value)return 3;
 if(value===1)return 4;
 if(!staff)return 5;
 if(pain===1||pain===4)return 6;
 if(data===1)return 7;
 if(risk||systems||teams===1||staff===1||sector===3||sector===4)return 8;
 return 9;
}
const rules='按顺序判断，遇到首个满足的条件就给出优先建议。高风险或核心写入先隔离，数据未明确先授权，责任不清先指定负责人。影响未知先测量，偶发问题先用清单。员工担忧先共创，重复录入和交接先试规则，缺少核对样本先整理。涉及客户承诺、跨系统、医疗或金融，或团队尚未充分准备时，先离线对照。其余情形才建议有限试点。规模只决定协作范围。|The first matching rule sets the recommendation. Isolate high-risk work or core writes. Clarify access, then ownership. Measure unknown impact or use a checklist for occasional issues. Address staff concerns before testing rules for duplicate entry and handoffs. Build missing reference samples. Use offline comparisons for customer commitments, multiple systems, healthcare, finance or partial team readiness. Otherwise try a limited pilot. Size sets the scope only.';
let step=0,answers=[],en=0;
function tr(s){return s.split('|')[en]}
function el(parent,type,cls,str){
 const n=document.createElement(type);n.className=cls;if(str)n.textContent=str;parent.append(n);return n;
}
function action(parent,style,text,fn){
 const b=el(parent,'button',style,tr(text));b.type='button';b.onclick=fn;return b;
}
function move(page){
 step=page;render(en?'en':'zh');
 const panel=document.querySelector('#assessment');
 panel.querySelector('h3').focus({preventScroll:true});
 if(panel.getBoundingClientRect().top<70||panel.getBoundingClientRect().bottom>innerHeight)panel.scrollIntoView({block:'start',behavior:'instant'});
}
function render(lang){
 en=Number(lang==='en');
 const root=document.getElementById('assessment');
 root.replaceChildren();
 const head=el(root,'div','panel-head');
 const label=el(head,'h3','',tr(pages[step]||'优先建议|Recommendation'));label.tabIndex=-1;
 if(step<3){
  el(head,'span','step-id',(step+1)+' / 3');
  const progress=el(root,'progress','');progress.max=3;progress.value=step+1;progress.setAttribute('aria-label',tr('评估进度|Progress'));
  const fields=[];
  for(let i=step*3;i<step*3+3;i++){
   const f=el(root,'fieldset','');fields.push(f);
   el(f,'legend','',tr(questions[i][0]));
   const group=el(f,'div','options');
   questions[i].slice(1).forEach((q,j)=>{
    const label=el(group,'label','opt');
    const radio=el(label,'input','');radio.type='radio';radio.name='q'+i;radio.value=j;radio.checked=answers[i]===j;
    el(label,'span','',tr(q));
    radio.onchange=()=>{answers[i]=j;f.classList.remove('missing');warn.textContent=''};
   });
  }
  const warn=el(root,'p','warn');warn.setAttribute('role','alert');
  const feet=el(root,'div','panel-foot');
  if(step)action(feet,'subtle','上一步|Back',()=>move(step-1));
  action(feet,'primary',step===2?'查看评估建议|See recommendation':'下一步|Continue',()=>{
   const missing=fields.find(f=>!f.querySelector(':checked'));
   if(missing){warn.textContent=tr('请选择一项|Select an option for')+' · '+missing.querySelector('legend').textContent;missing.classList.add('missing');missing.querySelector('input').focus();return}
   move(step+1)
  });
 } else{
  const [s,n,p,v,i,r,d,t,a]=answers;
  const pick=recommend(answers),rule=filters[pick],task=useCases[p];
  action(head,'subtle','重新评估|Reset',()=>{answers=[];move(0)});
  const report=el(root,'div','report4');
  el(report,'p','blue-note',[s,n,p].map((x,j)=>tr(questions[j][x+1])).join(' · '));
  el(report,'h4','',rule[en]);el(report,'p','',rule[2+en]);
  function row(title,body){el(report,'h5','',title);el(report,'p','',body)}
  row(tr('优先场景|First use case')+' · '+tr(task[0]),tr(task[1]));
  row(tr('演练范围|Scope'),tr(sectors[s])+' '+tr(scope[n]));
  const issues=[
   ['先明确授权，使用虚构样例。|Clarify access and use fictional data.','先整理标注样本。|Label approved examples.','使用已核对样本。|Use verified samples.'][d],
   ['指派业务负责人。|Assign a business owner.','让上下游共同约定验收目标。|Agree on acceptance with the next team.','按共同目标验收。|Check the shared goal.'][t],
   ['明确岗位边界，认可纠错贡献。|Agree on job boundaries and credit corrections.','让员工先观察并保留退出权。|Let staff observe and opt out.','邀请志愿者参与复盘。|Include volunteers in the review.'][a]
  ];
  if(pick===0||s===3||s===4)issues[0]='本次只用合成数据验证字段和流程。|Use synthetic inputs only for this exercise.';
  if(i===1&&pick!==0&&s!==3&&s!==4&&d>0)issues.push('先用导出副本，避免直接集成。|Use exports before direct integration.');
  if(r===1)issues.push('对外承诺须经授权人审核。|An authorized person must review commitments.');
  row(tr('阻力与应对|Readiness and safeguards'),issues.map(tr).join(' '));
  row(tr('验证与停止条件|Measures and stop conditions'),tr(task[2])+tr('。对照同类任务的全流程成本，质量下降或发生越权操作时暂停。|. Compare end-to-end costs on similar tasks. Pause if quality falls or an unauthorized action occurs.'));
  const link=el(root,'a','read',tr('查看相关案例|Read a related case'));link.href=task[3]+'.html?lang='+lang;link.target='_blank';link.rel='noopener';
  const feet=el(root,'div','panel-foot');
  action(feet,'subtle','修改选择|Edit answers',()=>move(0));
  action(feet,'primary','复制建议|Copy summary',async()=>{
   root.querySelector('.copy-result')?.remove();
   const content=tr('评估方法演示，供讨论|Assessment demo for discussion')+'\n'+report.innerText;
   try{await navigator.clipboard.writeText(content);status.textContent=tr('已复制|Copied')}
   catch{const area=el(root,'textarea','copy-result');area.value=content;area.readOnly=true;area.focus();area.select();status.textContent=tr('请长按复制|Select and copy the text')}
  });
  const status=el(root,'p','copy-status');status.setAttribute('aria-live','polite');
 }
 const info=el(root,'details','why');el(info,'summary','',tr('查看判断规则|How the rules work'));el(info,'p','',tr(rules));
}
return {render,recommend,questions}
})();
function drawAssessment(lang){Pilot.render(lang)}
