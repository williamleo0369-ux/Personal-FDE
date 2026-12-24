'use strict';

// Project data comes from the existing portfolio. No analytics or third-party runtime.
const archiveProjects = [{"src": "portfolio_images/page_11.jpg", "title": "医美抗衰 · 国际化 IP — 联合国展示", "tag": "Brand · IP", "category": "brand"}, {"src": "portfolio_images/page_12.jpg", "title": "大型会议 · 团队协同案例", "tag": "Event", "category": "brand"}, {"src": "portfolio_images/page_08.jpg", "title": "BAIWEI · 游戏人物设计", "tag": "Design", "category": "visual"}, {"src": "portfolio_images/page_09.jpg", "title": "BAIWEI · 啤酒海报", "tag": "AI · Design", "category": "visual"}, {"src": "portfolio_images/page_10.jpg", "title": "MEDTURE · 护肤不对 美丽白费", "tag": "Makeup", "category": "brand"}, {"src": "portfolio_images/page_13.jpg", "title": "VASELINE · 凡士林 精唇呵护", "tag": "Makeup", "category": "brand"}, {"src": "portfolio_images/page_14.jpg", "title": "直播 · 姐姐的好物分享", "tag": "Live", "category": "brand"}, {"src": "portfolio_images/page_15.jpg", "title": "黄油猫 · 跨界潮玩出动", "tag": "Tide Play", "category": "visual"}, {"src": "portfolio_images/page_16.jpg", "title": "AUDI · 美丽真我跨界大师赛", "tag": "Crossover", "category": "brand"}, {"src": "portfolio_images/page_17.jpg", "title": "LONGINES · 搜城记", "tag": "Connect", "category": "brand"}, {"src": "portfolio_images/page_18.jpg", "title": "RADO · Captain Cook", "tag": "Connect", "category": "brand"}, {"src": "portfolio_images/page_19.jpg", "title": "RADO · Feel It", "tag": "Connect", "category": "brand"}, {"src": "portfolio_images/page_20.jpg", "title": "NIO · 媒介规划创新营销奖 — 大师 TED", "tag": "Award", "category": "brand"}, {"src": "portfolio_images/page_21.jpg", "title": "HAVAL F5 · 品牌全案", "tag": "Brand", "category": "brand"}, {"src": "portfolio_images/page_22.jpg", "title": "奇瑞瑞虎 8 · 品牌全案", "tag": "Brand", "category": "brand"}, {"src": "portfolio_images/page_23.jpg", "title": "SENIA R9 · 星空下最美", "tag": "Launch", "category": "brand"}, {"src": "portfolio_images/page_24.jpg", "title": "RADO · 艺人 TVC 拍摄", "tag": "Artist", "category": "brand"}, {"src": "portfolio_images/page_25.jpg", "title": "LONGINES · 艺人 TVC 拍摄", "tag": "Artist Cooperation", "category": "brand"}, {"src": "portfolio_images/page_26.jpg", "title": "JÄGERMEISTER · 潮出圈 野出格", "tag": "Display", "category": "brand"}, {"src": "portfolio_images/page_27.jpg", "title": "荣获公司 · 品牌榜样人物", "tag": "Brand Planning", "category": "brand"}, {"src": "portfolio_images/page_28.jpg", "title": "商业插画 · 古风系列", "tag": "Classical", "category": "visual"}, {"src": "portfolio_images/page_29.jpg", "title": "商业插画 · 潮流系列", "tag": "Popular", "category": "visual"}];
const englishTitles = {
  '08':'BAIWEI · Game character design','09':'BAIWEI · Beer campaign visuals',
  '10':'MEDTURE · Skincare campaign','11':'Easebell · International brand presentation',
  '12':'Conference & event campaign','13':'Vaseline · Lip care campaign',
  '14':'Live commerce · Content production','15':'Butter Cat · Crossover campaign',
  '16':'Audi · Cross-brand campaign','17':'Longines · City stories',
  '18':'Rado · Captain Cook','19':'Rado · Feel It','20':'NIO · Media & innovation',
  '21':'HAVAL F5 · Brand campaign','22':'Chery Tiggo 8 · Brand campaign',
  '23':'Senia R9 · Launch campaign','24':'Rado · Artist TVC',
  '25':'Longines · Artist TVC','26':'Jägermeister · Brand experience',
  '27':'Brand recognition · Personal archive','28':'Commercial illustration · Classical',
  '29':'Commercial illustration · Contemporary'
};
archiveProjects.forEach(p => {
  const number = p.src.match(/page_(\d+)/)[1];
  p.id = `archive-${number}`;
  p.en = englishTitles[number] || p.title;
  p.description = '过往参与的项目案例，具体工作内容及项目背景见作品原页';
  p.descriptionEn = 'A past collaborative project. See the original portfolio page for the project context and scope';
});
const aiProjects = [
  {"id": "airmouse", "title": "AirPods 飞鼠", "en": "AirPods Air Mouse", "src": "assets/apps/airmouse-capture.webp", "category": "ai", "tag": "Hardware · Interaction", "description": "把 AirPods 改成飞鼠标，查看实际操作视频", "descriptionEn": "AirPods as an air mouse, with a recorded demonstration", "summary": "把 AirPods 改成飞鼠标，查看实际操作视频", "summaryEn": "AirPods as an air mouse, with a recorded demonstration", "coverFit": "contain", "video": "assets/hardware/airmouse-demo.mp4"},
  {id:'ai-flowpilot',title:'FlowPilot · AI 工作流键盘',en:'FlowPilot · AI workflow keyboard',src:'assets/hardware/flowpilot.webp',demoSrc:'assets/hardware/flowpilot-demo.webp',tag:'Hardware · AI',category:'ai',photo:true,summary:'实体按键、旋钮与 AI 工作流的连接实践',summaryEn:'Physical keys and knobs, connected to AI workflows',description:'个人硬件实践：围绕实体按键、旋钮和桌面工作流进行改造与 AI 辅助开发，将常用操作放到触手可及的位置下方为实际设备与电脑界面的演示截图',descriptionEn:'A personal hardware project using adaptation and AI-assisted development to connect physical keys and knobs to desktop workflows The image below shows the device alongside the actual computer interface'},
  {id:'ai-moss',title:'MOSS · 桌面语音助手',en:'MOSS · Desktop voice assistant',src:'assets/hardware/moss.webp',demoSrc:'assets/hardware/moss-demo.webp',tag:'Hardware · Voice AI',category:'ai',photo:true,coverFit:'contain',summary:'从科幻造型，到语音打开 B 站与播放音乐',summaryEn:'A sci-fi-inspired build for opening apps and playing music by voice',description:'个人制作与调试的桌面原型，采用《流浪地球》MOSS 的造型，探索语音与电脑操作的连接已有演示包括打开 B 站、打开网易云音乐并播放歌曲首图为项目封面，下方为现场演示截图',descriptionEn:'A personally built and tested desktop prototype inspired by MOSS from The Wandering Earth Demonstrations include opening Bilibili and NetEase Cloud Music, and requesting music by voice The first image is the project cover; the image below is a frame from the live demonstration'},
  {id:'ai-content',title:'小红书 · 内容运营自动化',en:'Content workflow · Automation',src:'portfolio_images/page_04.jpg',tag:'AI · Automation',category:'ai',url:'https://my.feishu.cn/base/ZaUdbFi6DaL9o4s1TeAcJaqzndh',description:'个人开发实践：将内容采集、整理、分析与运营流程连接起来，探索重复工作的自动化',descriptionEn:'A personal project connecting content collection, organization and analysis into an automated workflow'},
  {id:'ai-health',title:'健康报告 · 信息分析工具',en:'Health reports · Information analysis',src:'portfolio_images/page_05.jpg',tag:'AI · Healthcare',category:'ai',url:'https://williamleo0369-ux.github.io/health-analyzer/',description:'个人产品原型：整理健康报告中的指标与信息，辅助理解和沟通',descriptionEn:'A personal prototype for organizing health-report indicators and supporting clearer communication'},
  {id:'ai-quant',title:'量化投研 · 数据看板',en:'Quant research · Data dashboard',src:'portfolio_images/page_06.jpg',tag:'AI · Data',category:'ai',url:'https://williamleo0369-ux.github.io/quant-monitor/',description:'个人开发实践：整合自选股、行情可视化与研究信息，探索数据驱动的投研工作流',descriptionEn:'A personal exploration of market visualization, watchlists and data-driven research workflows'},
  {id:'ai-space',title:'旧房改造 · AI 空间探索',en:'Home renovator · AI space exploration',src:'portfolio_images/page_07.jpg',tag:'AI · Spatial Design',category:'ai',url:'https://old-house-renovation-design1-0.vercel.app/',description:'个人产品原型：基于空间照片探索不同风格的改造方案与视觉表达',descriptionEn:'A personal prototype exploring renovation styles and visual possibilities from room photographs'}
];
const appProjects = [
  {"id": "pianoflow", "title": "Liræ PianoFlow · 动态曲谱", "en": "Liræ PianoFlow · Animated scores", "src": "assets/apps/pianoflow-capture.webp", "category": "app", "tag": "Software · Music", "description": "把乐谱做成随演奏推进的动态画面", "descriptionEn": "Turn sheet music into visuals that follow a performance", "summary": "把乐谱做成随演奏推进的动态画面", "summaryEn": "Turn sheet music into visuals that follow a performance", "coverFit": "contain"},
  {"id": "jingxue", "title": "经穴位索引", "en": "Acupoint Index", "src": "assets/apps/jingxue-capture.webp", "category": "app", "tag": "App · Reference", "description": "按经络查找穴位", "descriptionEn": "Look up acupoints by meridian", "summary": "按经络查找穴位", "summaryEn": "Look up acupoints by meridian", "coverFit": "contain"},
  {"id": "guiwei", "title": "归位", "en": "Guiwei", "src": "assets/apps/guiwei-capture.webp", "category": "app", "tag": "App", "description": "归位 · 个人 App 项目", "descriptionEn": "Guiwei, a personal app project", "summary": "归位 · 个人 App 项目", "summaryEn": "Guiwei, a personal app project", "coverFit": "contain"},
  {"id": "one-cup", "title": "一杯之间", "en": "One Cup Journal", "src": "assets/apps/one-cup-capture.webp", "category": "app", "tag": "App · Journal", "description": "用手帐记录喝过的咖啡", "descriptionEn": "A journal for recording the coffee you drink", "summary": "用手帐记录喝过的咖啡", "summaryEn": "A journal for recording the coffee you drink", "coverFit": "contain", "url": "https://one-cup-journal.vercel.app/"},
  {"id": "hangeul", "title": "韩语学习网站", "en": "Hangeul Start", "src": "assets/apps/hangeul-capture.webp", "category": "app", "tag": "Web · Learning", "description": "个人开发的韩语学习网站", "descriptionEn": "A personal website for learning Korean", "summary": "个人开发的韩语学习网站", "summaryEn": "A personal website for learning Korean", "coverFit": "contain"},
  {id:'app-alarm',title:'Workday Alarm · 工作日闹钟',en:'Workday Alarm · Workday-aware alarms',src:'assets/apps/workday-alarm.webp',demoSrc:'assets/apps/workday-alarm-detail.webp',demoCaption:'功能说明图',demoCaptionEn:'Feature illustration',tag:'App · iOS',category:'app',background:'#edf4ee',summary:'法定节假日与调休，交给闹钟记住',summaryEn:'An alarm designed around holidays and adjusted workdays',description:'个人开发的工作日闹钟项目，围绕中国法定节假日与调休安排，管理工作日起床提醒图片为已有项目宣传图与功能说明图',descriptionEn:'A personal alarm app project designed around Chinese public holidays and adjusted workdays Images are existing project promotional and feature illustrations'},
  {id:'app-lingorole',title:'LingoRole · 跨语言通话助手',en:'LingoRole · Cross-language call assistant',src:'assets/apps/lingorole.webp',tag:'App · macOS · AI',category:'app',background:'#e8effa',summary:'实时理解对话，按角色准备英文回答',summaryEn:'Understand conversations and prepare role-aware English replies',description:'原生 macOS 跨语言通话助手原型，结合语音转写、翻译、角色背景与英文回答草稿，并提供语音播放当前图片为已有项目宣传图',descriptionEn:'A native macOS prototype combining speech transcription, translation, role context, English reply drafts and speech playback The image is an existing project promotional visual'},
  {id:'app-renovation',title:'Smart Renovation · 智能装修工作室',en:'Smart Renovation · Interior redesign app',src:'assets/apps/reno-screen-1.webp',coverFit:'contain',screens:[{"src": "assets/apps/reno-screen-1.webp", "zh": "工作室首页", "en": "Studio home"}, {"src": "assets/apps/reno-screen-2.webp", "zh": "创建改造方案", "en": "Create a renovation"}, {"src": "assets/apps/reno-screen-3.webp", "zh": "我的 · 登录与身份选择", "en": "Account and role selection"}],tag:'App · iOS / Android / Web',category:'app',background:'#f3eee4',summary:'上传房间照片，探索风格、改造约束与预算',summaryEn:'Explore renovation styles, practical constraints and budgets',description:'基于 React Native 与 Expo 的室内改造 App 原型，支持上传空间照片、选择装修风格、设置工程约束与预算估算，并接入 AI 图片服务会员与项目历史采用本地状态管理',descriptionEn:'A React Native and Expo interior-redesign prototype with room photos, style selection, renovation constraints, budget estimates and an AI image-service integration Membership and project history currently use local state'},
  {id:'app-spacetime',title:'时空盘 · 命盘、占事与择时',en:'Spacetime · Traditional calendar & charts',src:'assets/apps/pan-screen-1.webp',coverFit:'contain',screens:[{"src": "assets/apps/pan-screen-1.webp", "zh": "八字命盘", "en": "Natal chart"}, {"src": "assets/apps/pan-screen-2.webp", "zh": "奇门占事 · 九宫详情", "en": "Qimen palace details"}, {"src": "assets/apps/pan-screen-3.webp", "zh": "黄历择时 · 择时详情", "en": "Timing details"}],tag:'App · Web / Desktop / iOS',category:'app',background:'#e9edf2',url:'https://shikongpan.leowilliam26.chatgpt.site/',summary:'把时间、节气与九宫结构放进同一个工具',summaryEn:'Time, solar terms and nine-palace charts in one workspace',description:'个人开发的传统文化学习工具，整合八字命盘、奇门排盘、黄历择时与罗盘，并支持盘例记录与学习笔记',descriptionEn:'A personal traditional-culture learning tool combining birth charts, Qimen charts, calendar selection, a compass, records and learning notes'},
  {id:'app-lirae',title:'Liræ · 无错琴 App',en:'Liræ · Guided musical expression',src:'assets/apps/lirae.webp',demoSrc:'assets/apps/lirae-stage.webp',demoCaption:'Stage 演奏界面',demoCaptionEn:'Stage performance interface',tag:'App · Music · MIDI',category:'app',background:'#efe9df',summary:'用简单输入推进旋律，让音乐表达更容易',summaryEn:'Simple inputs move the melody forward, making music more accessible',description:'基于 Expo 与 React Native 的无错琴软件 MVP支持屏幕按键、电脑键盘与 MIDI 输入，通过旋律推进、节奏保护、曲库与回放，探索更低门槛的音乐表达图片分别为 iOS 模拟器首页与 Stage 演奏界面',descriptionEn:'An Expo and React Native music MVP with on-screen, computer-keyboard and MIDI input, guided melodies, rhythm protection, a song library and playback Images show the iOS Simulator home screen and Stage interface'}
];
const allProjects = [...archiveProjects, ...aiProjects, ...appProjects];
// Do not imply the meaning or attribution of the original archive figures.
const conference = allProjects.find(p => p.id === "archive-12");
conference.title = "大型会议 · 团队协同案例";
conference.en = "Conference · Team collaboration";
const experiments=['ai-flowpilot','ai-moss','ai-quant','app-renovation'];
const deepCases=['ai-content','app-lingorole','ai-health'];
const archive=document.querySelector('#archive');
const labGrid=document.querySelector('#lab-grid');

for(const p of allProjects){
  p.src=p.id==='ai-health'?null:localMedia[p.src.replace('portfolio_images/','assets/projects/').replace('.jpg','.webp')];
  if(p.demoSrc) p.demoSrc=localMedia[p.demoSrc];
  for (let s of p.screens||[]) s.src=localMedia[s.src];
  if(p.video){p.url='https://williamleo0369-ux.github.io/personal-works/'+p.video;delete p.video;p.description='通过 AirPods 控制指针。联网可查看原演示视频。';p.descriptionEn='Control the pointer with AirPods. The original video is available online.'}
}

let language = 'zh';
try { if (localStorage.getItem('william-fde-preview-language') === 'en') language = 'en'; } catch (_) {}
const routeMap={"ai-content": "editorial.html", "app-lingorole": "lingorole.html", "ai-health": "reports.html", "ai-flowpilot": "flowpilot.html", "ai-moss": "moss.html", "ai-quant": "research.html", "app-renovation": "renovation.html", "archive-12": "operations.html"};
const preferred=new URLSearchParams(location.search).get('lang');
if(['en','zh'].includes(preferred))language=preferred;
let activeFilter = 'selected';
let archiveExpanded = false;
let openedProject = null;
let projectOpener = null;
const grid = document.querySelector('#project-grid');
const dialog = document.querySelector('#project-dialog');
const archiveToggle = document.querySelector('#archive-toggle');
const languageButton = document.querySelector('#language');
const t = (zh, en) => language === 'zh' ? zh : en;

function renderProjects(){
  archive.hidden=!archiveExpanded;
  archiveToggle.setAttribute('aria-expanded',String(archiveExpanded));
  archiveToggle.textContent=archiveExpanded?t('收起作品档案','Close archive'):t('查看完整作品档案','Explore the full archive');
  const shown=activeFilter==='selected'?allProjects:allProjects.filter(p=>p.category===activeFilter);
  if(archiveExpanded) renderGroup(shown,grid);
  document.querySelector('#project-count').textContent=shown.length+t(' 件作品',' projects');
}
function renderGroup(shown,grid){
  grid.replaceChildren();
  shown.forEach((p, index) => {
    const article = document.createElement('article'); article.className = 'project';
    if(p.category==='app') article.classList.add('project-app');
    const preview = document.createElement(routeMap[p.id]?'a':'button');
    if(routeMap[p.id])preview.href=routeMap[p.id]+'?lang='+language; preview.className = 'project-preview';
    if(p.background) preview.style.background=p.background;
    if(p.photo) preview.classList.add('project-photo');
    if(!routeMap[p.id])preview.type = 'button'; preview.setAttribute('aria-label', t('查看项目：','View project: ') + t(p.title,p.en));
    const image = document.createElement('img'); if(p.src)image.src = p.src; image.alt = t(p.title,p.en); image.loading = 'lazy'; image.decoding = 'async';
    if(p.coverFit) image.style.objectFit=p.coverFit;
    const tag = document.createElement('span'); tag.className = 'project-tag'; tag.textContent = p.video ? t('视频截图','Video still') : p.tag.toUpperCase();
    if(p.id==='ai-health'){
      const example=document.querySelector('.report-case .illustration').cloneNode(true);
      example.classList.add('archive-sample');
      preview.classList.add('report-preview');
      preview.append(example);
    }else preview.append(image,tag); if(!routeMap[p.id])preview.addEventListener('click',()=>openProject(p));
    const caption = document.createElement('div'); caption.className = 'project-caption';
    const captionText = document.createElement('div');
    const title = document.createElement('h3'); title.textContent = t(p.title,p.en);
    const subtitle = document.createElement('p'); subtitle.textContent = p.category === 'ai' ? t('个人实践 / AI & DIGITAL','PERSONAL EXPLORATION / AI & DIGITAL') : t('项目档案 / '+p.tag.toUpperCase(),'PROJECT ARCHIVE / '+p.tag.toUpperCase());
    if(p.summary) subtitle.textContent=t(p.summary,p.summaryEn);
    const study = CASES[p.id];
    if(study){
      article.classList.add('case-project');
      subtitle.textContent=t(...study.headline);
    }
    captionText.append(title,subtitle);
    if(study){const status=document.createElement("p");status.className="case-status";status.textContent=t(...study.status);captionText.append(status);}
    caption.append(captionText); caption.addEventListener('click',()=>openProject(p)); article.append(preview,caption); grid.append(article);
  });
}

function renderCaseDetail(p) {
  const container=document.querySelector('#case-detail');
  const study=CASES[p.id];
  container.replaceChildren(); container.hidden=!study;
  if(!study) return;
  container.setAttribute('aria-label',t('业务案例','Business case study'));
  const status=document.createElement('p'); status.className='case-detail-status'; status.textContent=t(...study.status);
  const headline=document.createElement('h3'); headline.textContent=t(...study.headline);
  const blocks=document.createElement('div'); blocks.className='case-detail-grid';
  const labels = deepCases.includes(p.id)?[
    ['context','业务背景','Business context'],['problem','问题诊断','Diagnosis'],
    ['solution','已实现的方案','What I built'],['trade','设计取舍与边界','Trade-offs and limits'],
    ['organization','组织实施设想','Proposed rollout'],['validation','如何验证价值','How to test value']
  ]:[
    ['problem','业务问题','Business problem'],
    ['solution',p.id==='archive-12'?'活动记录':'技术方案',p.id==='archive-12'?'Event record':'Technical approach'],
    ['organization','试点设想','Proposed pilot'],
    ['validation','验证方法与边界','Evaluation and limits']
  ];
  for(const [key,zh,en] of labels){
    const block=document.createElement('article'), h=document.createElement('h4'), body=document.createElement('p');
    h.textContent=t(zh,en); body.textContent=t(...study[key]); block.append(h,body); blocks.append(block);
  }
  const evidence=document.createElement('div'); evidence.className='case-evidence';
  const heading=document.createElement('h4'); heading.textContent=t('项目证据与来源','Project evidence and sources'); evidence.append(heading);
  const list=document.createElement('ul');
  study.sources.forEach(source=>{
    const item=document.createElement('li'), link=document.createElement('a');
    link.href=source.url||CASE_BASE+source.path; link.target='_blank'; link.rel='noopener noreferrer'; link.textContent=t(...source.label); item.append(link); list.append(item);
  });
  evidence.append(list); container.append(status,headline,blocks,evidence);
}

function fillProjectDialog(p) {
  renderCaseDetail(p);
  document.querySelector('.original-caption')?.remove();
  if(p.id==='ai-content'||p.id==='archive-12'){
    const note=document.createElement('p');
    note.className='original-caption';
    note.textContent=p.id==='ai-content'?t('原始项目图仅用于展示飞书字段和流程。实际节省的工时尚未测量。','The original slide documents the Feishu workflow. Time savings have not been measured.'):t('团队活动原页。图中数字未经独立核验，与 AI 试点无关。','Original team archive. The figures are unverified and unrelated to the proposed AI pilot.');
    document.querySelector('.dialog-image-wrap').before(note);
  }
  document.querySelector('#dialog-title').textContent = t(p.title,p.en);
  document.querySelector('#dialog-tag').textContent = p.video ? t('视频截图','Video still') : p.tag.toUpperCase();
  const isHealth=p.id==='ai-health';
  document.querySelector('.dialog-concept')?.remove();
  if(isHealth){
    const concept=document.querySelector('.report-case .illustration').cloneNode(true);
    concept.classList.add('dialog-concept');document.querySelector('#case-detail').after(concept);
  }
  const image = document.querySelector('#dialog-image'); if(p.src)image.src = p.src; image.alt = t(p.title,p.en);
  document.querySelector('#project-video')?.remove();
  if(p.video){const video=document.createElement('video');video.id='project-video';video.controls=true;video.playsInline=true;video.preload='none';video.poster=p.src;video.src=p.video;video.style.cssText='display:block;width:100%;max-height:70vh';dialog.append(video);}
  const gallery=document.querySelector('#screen-gallery');
  gallery.replaceChildren();gallery.hidden=!p.screens;
  document.querySelector('.dialog-image-wrap').style.display=(p.screens||isHealth)?'none':'';
  for(const [i,screen] of (p.screens||[]).entries()){
    const figure=document.createElement('figure'),img=document.createElement('img'),caption=document.createElement('figcaption');
    img.src=screen.src;img.alt=t(screen.zh,screen.en);caption.textContent=(i+1)+' / 3 · '+img.alt;figure.append(img,caption);gallery.append(figure);
  }
  const demo=document.querySelector('#dialog-demo');
  const demoImage=document.querySelector('#dialog-demo-image');
  demo.hidden=!p.demoSrc;
  document.querySelector('#dialog-demo figcaption').textContent=t(p.demoCaption||'现场演示截图',p.demoCaptionEn||'Live demonstration frame');
  if(p.demoSrc){demoImage.src=p.demoSrc;demoImage.alt=t(p.title+' — '+(p.demoCaption||'现场演示截图'),p.en+' — '+(p.demoCaptionEn||'live demonstration frame'));}
  else demoImage.removeAttribute('src');
  document.querySelector('#dialog-description').textContent = t(p.description,p.descriptionEn);
  document.querySelector('#dialog-description').hidden=!!CASES[p.id];
  const link = document.querySelector('#dialog-link');
  link.textContent=p.id==='airmouse'?t('查看演示视频（联网）','Watch video online'):t('打开项目','Open project');
  document.querySelector('.dialog-bottom').hidden=!!CASES[p.id]&&!p.url;
  if(isHealth || p.id==='ai-content')document.querySelector('.dialog-bottom').hidden=true;
  if (p.url) {link.href = p.url; link.hidden = false;} else {link.removeAttribute('href');link.hidden = true;}
}

function openProject(p) {
  if(routeMap[p.id]){location.assign(routeMap[p.id]+'?lang='+language);return;}
  projectOpener=document.activeElement; openedProject = p; fillProjectDialog(p); dialog.showModal(); dialog.scrollTop=0; document.body.classList.add('modal-open');
}
document.querySelector('#dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');openedProject=null;document.querySelector('#project-video')?.remove(); if(projectOpener?.isConnected) projectOpener.focus(); projectOpener=null;});
dialog.addEventListener('click',event=>{
  if(event.target !== dialog) return;
  const r=dialog.getBoundingClientRect();
  if(event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) dialog.close();
});
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{
  activeFilter=button.dataset.filter;
  document.querySelectorAll('.filter').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
  renderProjects();
}));
archiveToggle.addEventListener('click',()=>{
  archiveExpanded=!archiveExpanded;renderProjects();
  if(archiveExpanded) archiveToggle.scrollIntoView({block:'start',behavior:reducedMotion.matches?'instant':'smooth'});
});

function applyLanguage() {
  document.title=t('William Lee — AI 数字化转型与 FDE','William Lee · AI Transformation & FDE');
  document.documentElement.lang=language==='zh'?'zh-CN':'en';
  document.querySelectorAll('[data-zh][data-en]').forEach(el=>el.textContent=el.dataset[language].replace(/\\n/g,'\n'));
  languageButton.textContent = language === 'zh' ? 'EN' : '中文';
  languageButton.setAttribute('aria-label',t('Switch to English','切换为中文'));
  document.querySelector('#dialog-close').setAttribute('aria-label',t('关闭项目预览','Close project preview'));
  renderGroup(experiments.map(id=>allProjects.find(p=>p.id===id)),labGrid);
  document.querySelector('nav').setAttribute('aria-label',t('主要导航','Main navigation'));
  document.querySelector('.wordmark').setAttribute('aria-label',t('William Lee 首页','William Lee home'));
  document.querySelector('.filter-bar').setAttribute('aria-label',t('作品分类','Archive categories'));
  document.querySelector('.rail').setAttribute('aria-label',t('内容交接流程','Editorial workflow'));
  document.querySelector('.contact-window').setAttribute('aria-label',t('发送邮件给 William','Email William'));
  document.querySelector('.hero-portrait').alt='William Lee';
  document.querySelector('.flight-stage').setAttribute('aria-label',t('飞越云间','Above the clouds'));
  document.querySelector('.flight-person img').alt=t('William 在云间飞行','William above the clouds');
  document.querySelectorAll('[data-route]').forEach(el=>{const u=new URL(el.dataset.route,location.href);u.searchParams.set('lang',language);el.href=u.href});
  drawAssessment(language);
  renderProjects();if(openedProject) fillProjectDialog(openedProject);
}
languageButton.addEventListener('click',()=>{
  const blocks=[...document.querySelectorAll('main>section,.feature,.perspective:not([hidden]),.service,#assessment')];
  const anchor=blocks.filter(el=>{const r=el.getBoundingClientRect();return r.top<=innerHeight*.3 && r.bottom>innerHeight*.3;}).pop();
  const offset=anchor?.getBoundingClientRect().top;
  language=language==='zh'?'en':'zh';
  try{localStorage.setItem('william-fde-preview-language',language);}catch(_){}
  const url=new URL(location.href);url.searchParams.set('lang',language); history.replaceState(null,'',url);
  applyLanguage();
  if(anchor)window.scrollBy({top:anchor.getBoundingClientRect().top-offset,behavior:'instant'});
  updateScroll();
});

const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
if('IntersectionObserver' in window && !reducedMotion.matches){
  document.documentElement.classList.add('motion-ready');
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
  }),{threshold:.08,rootMargin:'0px 0px -20px 0px'});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}
const header=document.querySelector('#header');
const hero=document.querySelector('.hero');
const sections=[...document.querySelectorAll('main>section')];
let scheduled=false;
function updateScroll(){
  scheduled=false;
  if(!reducedMotion.matches) document.documentElement.style.setProperty('--scroll',String(Math.min(1.5,window.scrollY/window.innerHeight)));
  const paperUnderHeader=sections.some(s=>{
    if(!s.classList.contains('light-section')) return false;
    const r=s.getBoundingClientRect();return r.top<header.offsetHeight && r.bottom>0;
  });
  header.classList.toggle('on-paper',paperUnderHeader);
}
addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(updateScroll);}},{passive:true});
addEventListener('resize',updateScroll,{passive:true});
if(matchMedia('(pointer: fine)').matches && !reducedMotion.matches){
  hero.addEventListener('pointermove',e=>{
    document.documentElement.style.setProperty('--mouse-x',`${(e.clientX/innerWidth-.5)*10}px`);
    document.documentElement.style.setProperty('--mouse-y',`${(e.clientY/innerHeight-.5)*6}px`);
  },{passive:true});
  hero.addEventListener('pointerleave',()=>{
    document.documentElement.style.setProperty('--mouse-x','0px');document.documentElement.style.setProperty('--mouse-y','0px');
  });
}
document.querySelector('#year').textContent=new Date().getFullYear();
applyLanguage();updateScroll();document.documentElement.classList.add('active-js');



document.querySelectorAll('.steps').forEach(group=>{
 const nodes=group.querySelectorAll('.node');
 const notes=group.querySelectorAll('.annotation');
 nodes.forEach((node,index)=>node.addEventListener('click',()=>{
   nodes.forEach((other,i)=>{
     other.setAttribute('aria-pressed',String(i===index));notes[i].hidden=i!==index;
   });
 }));
});

document.querySelectorAll('.choice').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('.choice').forEach(n=>{
  n.setAttribute('aria-pressed',String(n===b));
  document.getElementById(n.getAttribute('aria-controls')).hidden=n!==b;
 });
}));
const air=document.querySelector('.demo-video');
air.addEventListener('toggle',()=>{
 const video=air.querySelector('video');
 if(!air.open){video.pause();return;}
 if(!video.src)video.src=air.querySelector('a').href;
});

// One accessible set of phase controls for each layout, with shared selection.
(() => {
 const timeline=document.querySelector('.stages');
 const stages=[...timeline.children];
 const wide=matchMedia('(min-width:961px)');
 let current=0;
 const buttons=document.createElement('div');
 buttons.className='stage-controls';
 const panel=document.createElement('div');
 panel.id='stage-panel';panel.setAttribute('aria-live','polite');
 function select(i){
   current=i;
   [...buttons.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   panel.replaceChildren(stages[i].querySelector('.phase').cloneNode(true));
 }
 stages.forEach((s,i)=>{
   const b=document.createElement('button');b.className='stage-button';b.type='button';
   b.setAttribute('aria-controls',panel.id);
   b.replaceChildren(...[...s.querySelector('summary').children].map(n=>n.cloneNode(true)));
   b.onclick=()=>select(i);
   buttons.append(b);
   s.addEventListener('toggle',()=>{
    if(wide.matches||!s.open)return;
    current=i;
    stages.forEach(other=>{if(other!==s)other.open=false});
    if(s.getBoundingClientRect().top<66)s.scrollIntoView({block:'start',behavior:'instant'});
   });
 });
 timeline.prepend(buttons,panel);
 function adapt(){
   stages.forEach((s,i)=>{s.hidden=wide.matches;s.open=i===current});
   buttons.hidden=panel.hidden=!wide.matches;
   if(wide.matches)select(current);
 }
 wide.addEventListener('change',adapt);adapt();
})();
