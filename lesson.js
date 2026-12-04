(() => {
'use strict';
const D=window.LESSON_DATA;
const standalone=!!window.STANDALONE;
const rootPrefix=document.body.dataset.base||'';
const forcedWord=document.body.dataset.word;
const app=document.getElementById('app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const idseq={value:0};
const uid=prefix=>`${prefix}-${++idseq.value}`;
function imagePath(type, filename){const url=`${type}/${filename}`;return (standalone && window.IMAGE_DATA && window.IMAGE_DATA[url])? window.IMAGE_DATA[url] : rootPrefix+url;}
function phraseHTML(p){
  const han=p.h, syl=p.p.trim().split(/\s+/);
  const pieces=han.match(/\d+|[\u3400-\u9fff\u3007]|[^\u3400-\u9fff\u3007\d]+/g)||[];
  const numLen={'20':2,'21':3,'22':3,'1988':4}; let pos=0;
  const html=pieces.map(ch=>{
    if(/^[\u3400-\u9fff\u3007]$/.test(ch)){
      const label=syl[pos++]||'';return `<span class="syll"><span class="phonetic">${esc(label)}</span><span class="character">${esc(ch)}</span></span>`;
    }
    if(/^\d+$/.test(ch)){
      const count=numLen[ch]||1;const label=syl.slice(pos,pos+count).join(' ');pos+=count;
      return `<span class="syll number"><span class="phonetic">${esc(label)}</span><span class="character">${esc(ch)}</span></span>`;
    }
    return `<span class="punct">${esc(ch)}</span>`;
  }).join('');
  return `<div class="zhline">${html}</div>`;
}
function action(label,action,target='',extra=''){
  return `<button type="button" class="action ${extra}" data-action="${action}"${target!==''?` data-target="${esc(target)}"`:''}>${label}</button>`;
}
function speechButton(text){return `<button type="button" class="action" data-action="speak" data-text="${esc(text)}">🔊 朗读</button>`;}
function l10nTitle(zh,py,th){return `<div><h2>${esc(zh)}</h2><div class="py-sub">${esc(py)}</div><div class="th-sub">${esc(th)}</div></div>`;}
function itemBlock(p,{prefix='line',startPy=false}={}){
  const id=uid(prefix);
  return `<div class="sentence" data-sentence="${id}"><div class="sentence-main"><div class="zhline-wrap" id="${id}-py">${phraseHTML(p)}</div><div class="actions">${speechButton(p.h)}${action('拼音','toggle-py',`${id}-py`)}${action('泰英翻译','toggle',`${id}-tr`)}</div></div><div class="translation" id="${id}-tr" hidden>🇹🇭 ${esc(p.th)}<br>🇬🇧 ${esc(p.en)}</div></div>`;
}
function ageTasks(){return `<section class="panel" id="age-task"><div class="section-head">${l10nTitle('说一说','shuō yi shuō','ฝึกพูด')}</div>${itemBlock({h:"你今年几岁？",p:"nǐ jīn nián jǐ suì",th:"ปีนี้คุณอายุกี่ปี",en:"How old are you?"})}${itemBlock({h:"你属什么？",p:"nǐ shǔ shén me",th:"คุณเกิดปีนักษัตรอะไร",en:"What is your zodiac sign?"})}</section>`;}
function familyTasks(){return `<section class="panel" id="family-task"><div class="section-head">${l10nTitle('说一说我的家人','shuō yi shuō wǒ de jiā rén','แนะนำคนในครอบครัว')}</div>${itemBlock({h:'这是我的爸爸。',p:'zhè shì wǒ de bà ba',th:'นี่คือพ่อของฉัน',en:'This is my dad.'})}${itemBlock({h:'这是我的妈妈。',p:'zhè shì wǒ de mā ma',th:'นี่คือแม่ของฉัน',en:'This is my mom.'})}<p class="help-text">两个人一组，介绍家人。<span class="th-sub">จับคู่แนะนำสมาชิกในครอบครัว</span></p></section>`;}
function nav(){
  const links=[
    ['#part1','年龄生词','nián líng cí yǔ','คำศัพท์อายุ'],
    ['#patterns1','年龄句型','nián líng jù xíng','ประโยคเรื่องอายุ'],
    ['#zodiac-section','十二生肖','shí èr shēng xiào','12 นักษัตร'],
    ['#dialogue1','会话一','huì huà yī','บทสนทนา 1'],
    ['#age-task','年龄练习','nián líng liàn xí','ฝึกเรื่องอายุ'],
    ['#part2','称呼生词','chēng hu cí yǔ','คำเรียกคน'],
    ['#patterns2','称呼句型','chēng hu jù xíng','ประโยคคำเรียก'],
    ['#family-section','家庭关系树','jiā tíng guān xì shù','แผนผังครอบครัว'],
    ['#dialogue2','会话二','huì huà èr','บทสนทนา 2'],
    ['#dialogue3','会话三','huì huà sān','บทสนทนา 3'],
    ['#family-task','家人练习','jiā rén liàn xí','ฝึกเรื่องครอบครัว']
  ];
  return `<nav class="jump-nav" aria-label="教学内容导航"><div class="jump-nav-label">☰ 课堂导航 <span>kè táng dǎo háng · เมนูบทเรียน</span></div><div class="jump-nav-scroll">${links.map(([href,c,p,t])=>`<a href="${href}" class="jump-link"><strong>${c}</strong><span class="py-sub">${p}</span><span class="th-sub">${t}</span></a>`).join('')}</div></nav>`;
}
function wordNav(w){
 const links=[['w-photo','配图','pèi tú','ภาพ'],['word-tip-section','用法提示','yòng fǎ tí shì','วิธีใช้'],['word-coll-section','词组搭配','cí zǔ dā pèi','คำที่ใช้ร่วมกัน'],['word-examples-section','三个例句','sān gè lì jù','3 ประโยค']];
 const globals=[['#part1','年龄生词','คำศัพท์อายุ'],['#zodiac-section','十二生肖','12 นักษัตร'],['#part2','称呼生词','คำเรียกคน'],['#family-section','关系树','แผนผัง'],['#dialogue1','会话','บทสนทนา']];
 return `<nav class="jump-nav word-jump-nav" aria-label="单词学习导航"><div class="jump-nav-label">☰ 学习导航 <span>xué xí dǎo háng · เมนูเรียนรู้</span></div><div class="jump-nav-scroll">${links.map(([id,c,p,t])=>`<button type="button" class="jump-link" data-action="scroll-local" data-target="${id}"><strong>${c}</strong><span class="py-sub">${p}</span><span class="th-sub">${t}</span></button>`).join('')}${globals.map(([a,c,t])=>`<a href="${homeLink(a)}" class="jump-link global-link"><strong>${c}</strong><span class="th-sub">${t}</span></a>`).join('')}</div></nav>`;
}
function wordCard(w){
 return `<a class="vocab-link" href="${wordLink(w.id)}" title="点击进入${esc(w.han)}的单独学习页面"><div class="vocab-name show-py">${phraseHTML({h:w.han,p:w.py})}</div></a>`;
}
function wordLink(i){return standalone?`#word-${i}`:`${rootPrefix}words/${String(i+1).padStart(2,'0')}_${D.words[i].han}.html`;}
function homeLink(fragment=''){return standalone?(fragment||'#home'):`${rootPrefix}index.html${fragment}`;}
function wordGroup(part){const ws=D.words.filter(w=>w.part===part);return `<section id="part${part}" class="panel"><div class="section-head">${l10nTitle(part===1?'第一部分：年龄和生肖':'第二部分：家人称呼',part===1?'dì yī bù fen nián líng hé shēng xiào':'dì èr bù fen jiā rén chēng hu',part===1?'ส่วนที่ 1 อายุและปีนักษัตร':'ส่วนที่ 2 คำเรียกสมาชิกในครอบครัว')}</div><p class="group-subtitle">点击词语，进入单独页面学习。<span class="th-sub">คลิกคำศัพท์เพื่อเข้าเรียนแบบหน้าเดี่ยว</span></p><div class="vocab-grid">${ws.map(wordCard).join('')}</div></section>`;}
function patternSection(part){return `<section class="panel" id="patterns${part}"><div class="section-head">${l10nTitle('句型表达','jù xíng biǎo dá','รูปประโยค')}<div class="help-text">先读汉字，点击拼音和翻译。<span class="th-sub">อ่านภาษาจีนก่อน จากนั้นคลิกดูพินอินและคำแปล</span></div></div>${D.patterns[part-1].map(p=>itemBlock(p,{prefix:'pat'})).join('')}</section>`;}
function roleClass(role){return /妈/.test(role)?'orange':/丽/.test(role)?'purple':role==='A'?'blue':'';}
function dialogueSection(i){const d=D.dialogs[i];const groupId=`dialog-group-${i}`;
  return `<section class="panel dialogue" id="dialogue${i+1}" data-dialogue="${groupId}"><div class="section-head">${l10nTitle(d.title,d.py,d.th)}<div class="controls">${action('全部拼音','all-py',groupId,'gold')}${action('全部翻译','all-tr',groupId,'gold')}</div></div><p class="group-subtitle">先听，再和同学一起说。<span class="th-sub">ฟังก่อน แล้วฝึกพูดกับเพื่อน</span></p>${i===1?'<p class="info-note">教材中的1988年和22岁是故事里的时间。<span class="th-sub">ปี 1988 และอายุ 22 ปีเป็นเวลาตามเนื้อเรื่องเดิม</span></p>':''}${d.lines.map((line,j)=>{
    const id=uid(`d${i}`);
    return `<div class="sentence" data-sentence="${id}"><div class="role-pill ${roleClass(line.role)}">${esc(line.role)}</div><div class="sentence-body"><div class="zhline-wrap" id="${id}-py">${phraseHTML(line)}</div><div class="actions">${speechButton(line.h)}${action('拼音','toggle-py',`${id}-py`)}${action('泰英翻译','toggle',`${id}-tr`)}</div><div class="translation" id="${id}-tr" hidden>🇹🇭 ${esc(line.th)}<br>🇬🇧 ${esc(line.en)}</div></div></div>`;
  }).join('')}</section>`;
}
function familyPerson(name){const p=D.family[name],id=uid('family');return `<button class="family-person" type="button" data-action="family-toggle" data-target="${id}" aria-expanded="false"><div class="family-name">${esc(name)}</div><div class="family-extra" id="${id}" hidden><div class="py-sub">${esc(p.p)}</div><div>🇹🇭 ${esc(p.th)}</div><div>🇬🇧 ${esc(p.en)}</div></div></button>`;}
function familySection(){return `<section id="family-section" class="panel"><div class="section-head">${l10nTitle('中国家庭关系树','zhōng guó jiā tíng guān xì shù','แผนผังเครือญาติในครอบครัวจีน')}<div class="help-text">点击亲属称呼，查看拼音和意思。<span class="th-sub">คลิกชื่อญาติเพื่อดูพินอินและความหมาย</span></div></div><div class="family-tree"><div class="family-sides"><div class="family-side"><div class="family-side-label">爸爸这边 · ฝั่งพ่อ</div><div class="family-persons">${familyPerson('爷爷')}${familyPerson('奶奶')}</div><div class="family-branch-line"></div><div class="family-persons">${familyPerson('叔叔')}${familyPerson('爸爸')}</div></div><div class="family-side right"><div class="family-side-label">妈妈这边 · ฝั่งแม่</div><div class="family-persons">${familyPerson('外公')}${familyPerson('外婆')}</div><div class="family-branch-line"></div><div class="family-persons">${familyPerson('妈妈')}${familyPerson('阿姨')}</div></div></div><div class="family-thin-line"></div><div class="family-join">${familyPerson('爸爸')}<span class="plus">＋</span>${familyPerson('妈妈')}</div><div class="family-thin-line"></div><div class="family-kids">${['哥哥','姐姐','我','妹妹','弟弟'].map(familyPerson).join('')}</div></div><div class="family-samples">${D.familySentences.map(p=>itemBlock(p,{prefix:'fam-ex'})).join('')}</div></section>`;}
function zodiacSection(){return `<section id="zodiac-section" class="panel"><div class="section-head">${l10nTitle('十二生肖','shí èr shēng xiào','12 ปีนักษัตรของจีน')}<div class="help-text">点击图片，学习动物和属相。<span class="th-sub">คลิกภาพเพื่อเรียนชื่อสัตว์และปีนักษัตร</span></div></div><div class="group-subtitle">中国有十二生肖。<span class="th-sub">จีนมีนักษัตร 12 แบบ</span></div><div>${D.zodiacIntro.map(p=>itemBlock(p,{prefix:'zintro'})).join('')}</div><div class="zodiac-grid">${D.zodiac.map(z=>{
 const pyid=uid('zpy'),trid=uid('ztr'),exid=uid('zex');return `<article class="zodiac-card"><button type="button" class="zodiac-photo" data-action="zodiac-photo" data-target="${pyid}|${trid}" aria-label="查看${esc(z.han)}的拼音和词义"><img src="${imagePath('zodiac',z.img)}" alt="生肖动物${esc(z.han)}写实图片" loading="lazy"></button><div class="zodiac-inner"><h4>${esc(z.han)}</h4><div class="controls">${action('拼音','toggle',pyid)}${action('词义','toggle',trid)}</div><div class="zodiac-extra" id="${pyid}" hidden>${esc(z.py)}</div><div class="zodiac-extra" id="${trid}" hidden>🇹🇭 ${esc(z.th)}<br>🇬🇧 ${esc(z.en)}</div><div style="margin-top:8px">${action('说一句','toggle',exid,'gold')}</div><div id="${exid}" hidden>${itemBlock(z.example,{prefix:'zex'})}</div></div></article>`;
 }).join('')}</div><div class="info-note" style="margin-top:14px">小提示：生肖年和中国新年有关。<div class="th-sub">หมายเหตุ: ปีนักษัตรจีนเปลี่ยนตามวันตรุษจีน ไม่ใช่ทุกวันที่ 1 มกราคม</div></div></section>`;}
function renderHome(){idseq.value=0;app.innerHTML=`<div id="top" class="page"><div class="top-actions"><span class="eyebrow">CHINESE ORAL CLASS · ม.1</span><div class="controls">${fontButtons()}</div></div><header class="hero"><div class="eyebrow">GO CHINESE · 口语</div><h1>第二单元：年龄和属相</h1><div class="py-sub">dì èr dān yuán · nián líng hé shǔ xiàng</div><div class="th-sub">หน่วยที่ 2 อายุและปีนักษัตร</div><p>看词语，说中文；点击词语学习。<span class="th-sub">ดูคำศัพท์ ฝึกพูดภาษาจีน แล้วคลิกเพื่อเรียนรู้เพิ่มเติม</span></p></header>${nav()}${wordGroup(1)}${patternSection(1)}${zodiacSection()}${dialogueSection(0)}${ageTasks()}${wordGroup(2)}${patternSection(2)}${familySection()}${dialogueSection(1)}${dialogueSection(2)}${familyTasks()}<div class="footer">20个生词 · 12个生肖 · 3组会话 · 课堂朗读使用浏览器的中文语音</div><div id="bottom"></div></div>${floatNav()}`;}
function fontButtons(){return `${action('A−','font-down','')}${action('A','font-normal','')}${action('A＋','font-up','')}`;}
function floatNav(){return `<nav class="float-nav"><button class="action" data-action="top">↑ 顶部</button><button class="action" data-action="bottom">↓ 底部</button></nav>`;}
function wordPage(i){
 idseq.value=0;
 const w=D.words[i];
 const section=(id,heading,py,th,content)=>`<section class="word-topic" id="${id}-section"><div class="word-topic-head"><div class="entry-heading">${l10nTitle(heading,py,th)}</div>${action('展开 / 收起','toggle',id,'gold')}</div><div class="topic-content" id="${id}" hidden>${content}</div></section>`;
 const makeList=(items,cls)=>`<div class="topic-entries">${items.map(p=>`<div class="entry">${itemBlock(p,{prefix:cls})}</div>`).join('')}</div>`;
 return `<div class="page word-study" id="top"><div class="top-actions"><div class="actions"><a class="action" href="${homeLink(w.part===1?'#part1':'#part2')}">← 词语列表</a><span class="lesson-pill">${i+1} / 20</span></div>${fontButtons()}</div>${wordNav(w)}<div class="word-shell"><div class="section-head">${l10nTitle('单独生词学习','dān dú shēng cí xué xí','เรียนคำศัพท์ทีละคำ')}<div class="help-text">先看图片，然后点击查看词语、拼音和意思。<span class="th-sub">ดูภาพก่อน แล้วคลิกดูคำศัพท์ พินอิน และความหมาย</span></div></div><div class="word-top" id="w-photo"><div class="word-photo-column"><img class="detail-photo" src="${imagePath('images',w.img)}" alt="${esc(w.han)}写实配图"><div class="word-prevnext"><a class="action" href="${wordLink(Math.max(i-1,0))}" ${i===0?'aria-disabled="true"':''}>← 上一词</a><span class="spacer"></span><a class="action" href="${wordLink(Math.min(i+1,D.words.length-1))}" ${i===D.words.length-1?'aria-disabled="true"':''}>下一词 →</a></div></div><div class="word-core"><div class="word-core-title">看图猜词 <span class="py-sub">kàn tú cāi cí</span><span class="th-sub">ดูภาพแล้วเดาคำศัพท์</span></div><div class="word-buttons">${action('① 汉字','word-hanzi','w-hanzi')}${action('② 拼音','word-pinyin','w-hanzi')}${action('③ 泰英词义','word-meaning','w-meaning')}${speechButton(w.han)}</div><div class="word-content word-core-result" id="w-hanzi" hidden><div class="zhline word-main" id="w-character-line">${annotatedBody(w.han,w.py)}</div></div><div class="word-content meaning" id="w-meaning" hidden>🇹🇭 ${esc(w.th)}<div>🇬🇧 ${esc(w.en)}</div></div><div class="word-core-instruction">下面有用法提示、词组搭配和例句。每一部分可以单独展开。<span class="th-sub">ด้านล่างมีวิธีใช้ คำที่ใช้ร่วมกัน และตัวอย่างประโยค คลิกเพื่อเปิดทีละส่วน</span></div></div></div><div class="word-lower">${section('w-tip','用法提示','yòng fǎ tí shì','วิธีใช้คำศัพท์',itemBlock(w.tip,{prefix:'tip'}))}${section('w-coll','词组搭配','cí zǔ dā pèi','คำที่ใช้ร่วมกัน',makeList(w.coll,'coll'))}${section('w-examples','三个例句','sān gè lì jù','ตัวอย่างประโยค 3 ประโยค',makeList(w.examples,'example'))}</div></div><div id="bottom"></div></div>${floatNav()}`;
}
function annotatedBody(han,py){const html=phraseHTML({h:han,p:py});return html.replace(/^<div class="zhline">/,'').replace(/<\/div>$/,'');}
function saveScale(scale){let v=Math.max(.9,Math.min(1.4,scale));document.documentElement.style.setProperty('--scale',v.toFixed(2));try{localStorage.setItem('ageSiteFontSize',String(v));}catch(e){}}
function readScale(){try{return Number(localStorage.getItem('ageSiteFontSize'))||1;}catch(e){return 1;}}
function speak(text){if(!('speechSynthesis' in window)){alert('此设备未提供中文朗读。');return;}
  const x=new SpeechSynthesisUtterance(text);x.lang='zh-CN';x.rate=.9;const voices=window.speechSynthesis.getVoices();const cn=voices.find(v=>/zh(-|_)?CN/i.test(v.lang))||voices.find(v=>/zh/i.test(v.lang));if(cn)x.voice=cn;window.speechSynthesis.cancel();window.speechSynthesis.speak(x);}
function setShown(el,show){if(!el)return;el.hidden=!show;}
function flip(el){if(!el)return;el.hidden=!el.hidden;}
function toggleBtnActive(button,active){button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));}
function route(){let hash=decodeURIComponent(location.hash||'');
 if(standalone){const m=hash.match(/^#word-(\d+)$/);if(m){renderWord(Number(m[1]));window.scrollTo(0,0);return;}renderHome();if(hash&&hash!=='#home'){requestAnimationFrame(()=>document.getElementById(hash.slice(1))?.scrollIntoView({block:'start'}));}return;}
 if(forcedWord!=='undefined'&&forcedWord!==undefined&&forcedWord!==null&&forcedWord!==''){renderWord(Number(forcedWord));return;}
 renderHome();if(hash)requestAnimationFrame(()=>document.getElementById(hash.slice(1))?.scrollIntoView());}
function renderWord(i){if(!Number.isInteger(i)||i<0||i>=D.words.length){renderHome();return;}app.innerHTML=wordPage(i);}
function toggleWholeDialog(btn,which){const group=btn.closest('[data-dialogue]');if(!group)return;const elems=[...group.querySelectorAll(which==='py'?'.sentence .zhline-wrap':'.sentence .translation')];
 if(which==='py'){const show=!elems.every(x=>x.classList.contains('show-py'));elems.forEach(x=>x.classList.toggle('show-py',show));}
 else{const show=!elems.every(x=>!x.hidden);elems.forEach(x=>x.hidden=!show);}
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-action]');if(!btn)return;
 const what=btn.dataset.action,t=btn.dataset.target, el=t?document.getElementById(t):null;
 switch(what){
  case 'font-up':saveScale(readScale()+.05);break;
  case 'font-down':saveScale(readScale()-.05);break;
  case 'font-normal':saveScale(1);break;
  case 'top':window.scrollTo({top:0,behavior:'smooth'});break;
  case 'scroll-local':document.getElementById(t)?.scrollIntoView({behavior:'smooth',block:'start'});break;
  case 'bottom':window.scrollTo({top:document.body.scrollHeight,behavior:'smooth'});break;
  case 'speak':speak(btn.dataset.text||'');break;
  case 'toggle':flip(el);toggleBtnActive(btn,!!el&&!el.hidden);break;
  case 'toggle-py':if(el){el.classList.toggle('show-py');toggleBtnActive(btn,el.classList.contains('show-py'));}break;
  case 'zodiac-photo':{const [pyKey,trKey]=String(t||'').split('|');const a=document.getElementById(pyKey),b=document.getElementById(trKey);if(a&&b){const show=a.hidden||b.hidden;a.hidden=!show;b.hidden=!show;}break;}
  case 'family-toggle':flip(el);btn.setAttribute('aria-expanded',String(!!el&&!el.hidden));break;
  case 'word-hanzi':flip(el);toggleBtnActive(btn,!!el&&!el.hidden);break;
  case 'word-pinyin':{const word=document.getElementById('w-hanzi'),content=document.getElementById('w-character-line');setShown(word,true);content.classList.toggle('show-py');toggleBtnActive(btn,content.classList.contains('show-py'));break;}
  case 'word-meaning':case 'word-tip':case 'word-coll':case 'word-examples':flip(el);toggleBtnActive(btn,!!el&&!el.hidden);break;
  case 'all-py':toggleWholeDialog(btn,'py');break;
  case 'all-tr':toggleWholeDialog(btn,'tr');break;
 }
});
window.addEventListener('hashchange',()=>{if(standalone)route();});
saveScale(readScale());route();
})();
