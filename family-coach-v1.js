/* Free family practice. All role/lesson choices are ephemeral local UI state. */
(()=>{
 const mount=()=>{
  const shell=document.querySelector(".mv3-shell"),story=shell?.querySelector("#mv3-recovery"),clues=shell?.querySelector("#mv3-clues");
  if(!story||!clues||document.getElementById("mv3-family"))return;
  const stages=[["暖身","1 分鐘"],["一起看","5 分鐘"],["聊一聊","3 分鐘"],["換情境","3 分鐘"],["帶回家","2 分鐘"]];
  const lessons={
   recovery:{name:"第二次陷阱事件簿",desc:"關於追回款項的陌生承諾",href:"#mv3-recovery",attr:"data-recovery-open",prompts:["阿禾為什麼很想回覆陌生人？","要如何自行確認對方聲稱的服務？","已付過錢時，什麼事情不需要等 AI 判定？"],scenario:"虛構新情境：陌生通知聲稱有一筆退款，要求先額外付款才能領取。",choices:["先不付款，自己找官方客服查證","很擔心錯過退款機會"],feedback:["先不付款能保留核對時間。從商家、銀行官方管道自行確認退款流程。","擔心錯過退款很正常。先停下額外付款，不依通知提供的聯絡方式查證。"]},
   clues:{name:"情境鑑證室",desc:"逐句找出警訊與背景",href:"#mv3-clues",attr:"data-clue-open",prompts:["哪些句子只是背景，不代表真或假？","遇到限時催促，怎麼給自己核對時間？","如果對方知道你的資料，能證明他是本人嗎？"],scenario:"虛構新情境：自稱活動承辦的人說要確認資格，要求把簡訊驗證碼交給他。",choices:["先不提供，從活動官方管道核對","想趕快完成資格確認"],feedback:["保護驗證碼，先自行找正式活動管道核對；不用對方提供的方式。","想完成確認很正常。先停下，不將驗證碼交給他人，再從官方管道核對。"]}
  };
  const principles=["對方越急，我們越慢。","自己找官方管道，不跟陌生訊息走。","不再付款、不交驗證碼；有疑慮就找可信任的人和 165。"];
  const section=document.createElement("section");section.id="mv3-family";section.className="mv3-family";section.setAttribute("aria-labelledby","ff-title");
  section.innerHTML=`<header class="ff-head"><div class="ff-mark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 5h13v10H8l-5 4zM16 8h5v10h-5l-3 3v-6M7 9h5M7 12h3"/></svg></div><div><p class="ff-kicker">FRAUD LAB / FAMILY PRACTICE</p><h2 id="ff-title" tabindex="-1">家庭防詐帶練台</h2><p>14 分鐘・二人或小團體・隨時暫停。一起練習，不需要說出自己的私人遭遇。</p></div></header>
   <div class="ff-help"><p>真正有疑慮時，不必先完成帶練。已付款或交出金融資料，先聯絡銀行官方客服與警方。</p><div class="ff-help-links"><a class="ff-link" href="tel:165">撥打 165</a><a class="ff-link" href="#mv3-triage" data-triage-open data-triage-state="paid">已付款求助</a><a class="ff-link" href="#mv3-triage" data-triage-open data-triage-state="data">已交資料求助</a></div></div>
   <div class="ff-roles" role="group" aria-label="帶練視角"><span>我現在是：</span><button class="ff-role" type="button" data-ff-role="host" aria-pressed="true">主持人<small>已選</small></button><button class="ff-role" type="button" data-ff-role="learner" aria-pressed="false">參與者<small></small></button></div>
   <div class="ff-layout"><aside class="ff-time"><p class="ff-kicker">約 14 分鐘 / 5 個步驟</p><ol class="ff-plan"></ol><p>時間是建議，不是倒數或完成限制。</p></aside><div class="ff-panel" id="ff-stage"></div></div>
   <div class="ff-tools"><button class="ff-btn" type="button" id="ff-print-button">列印／存 PDF 帶練卡</button><button class="ff-btn" type="button" id="ff-copy-link">複製家庭帶練邀請</button></div><p class="ff-note">列印或 PDF 由你的裝置選擇；不需要登入、不儲存個資或分享個人選擇。這是學習活動，不是防詐能力或安全證明。</p>
   <details class="ff-sources"><summary>帶練資料依據及使用說明</summary><a href="https://www.cna.com.tw/business/chinese/441926" target="_blank" rel="noopener noreferrer">南山公司供稿 2026/8/19：從教材走向可重複教案</a><a href="https://www.ncsc.gov.uk/section/exercise-in-a-box/getting-started" target="_blank" rel="noopener noreferrer">英國 NCSC：主持與參與材料、結構化討論</a><a href="https://consumer.ftc.gov/consumer-alerts/2026/05/month-pass-it-help-someone-you-know-avoid-scam" target="_blank" rel="noopener noreferrer">美國 FTC：與親友討論防詐</a><a href="https://www.cib.npa.gov.tw/ch/app/news/view?id=1887&amp;module=news&amp;serno=c0a370e4-4f3a-4558-8a8e-07f58d10199d" target="_blank" rel="noopener noreferrer">臺灣刑事警察局：二次詐騙教育</a><p>帶練材料為原創，並非合作、贊助或效果背書。臺灣的真實求助請使用 165、銀行和警方。</p></details>`;
  story.after(section);
  const heroGroup=shell.querySelector(".rs-learning-links");
  if(heroGroup){const a=document.createElement("a");a.className="ff-hero-link";a.href="#mv3-family";a.dataset.familyOpen="";a.textContent="家庭帶練：14 分鐘一起練 ›";heroGroup.append(a);}
  for(const target of [clues.querySelector(".fc-heading"),story.querySelector(".rs-urgent")])if(target){const a=document.createElement("a");a.className="ff-return-link";a.href="#mv3-family";a.dataset.familyOpen="";a.textContent="返回家庭防詐帶練台";target.after(a);}
  document.addEventListener("click",e=>{const a=e.target.closest("[data-family-open]");if(!a)return;e.preventDefault();document.body.classList.remove("mv3-tools-open");section.querySelector("#ff-title").focus({preventScroll:true});section.scrollIntoView({behavior:"auto",block:"start"});});
  let role="host",current=0,lesson="recovery",choice=null,principle=null;
  const area=section.querySelector("#ff-stage"),rail=section.querySelector(".ff-plan");
  function roleNote(host,learner){return `<div class="ff-role-card"><strong>${role==="host"?"主持帶練卡":"參與小卡"}</strong><p>${role==="host"?host:learner}</p></div>`;}
  function option(label,attr,selected){return `<button type="button" class="ff-option" ${attr} aria-pressed="${selected}">${label}<small>${selected?"已選擇":""}</small></button>`;}
  function list(items){return `<ol class="ff-discussion">${items.map((v,i)=>`<li><b>0${i+1}</b><span>${v}</span></li>`).join("")}</ol>`;}
  function render(focus=false){
   rail.innerHTML=stages.map(([title,time],i)=>`<li ${i===current?'aria-current="step"':""}><span class="ff-num">0${i+1}</span><span><b>${title}</b><small>${time}${i===current?" · 現在":""}</small></span></li>`).join("");
   section.querySelectorAll("[data-ff-role]").forEach(b=>{const yes=b.dataset.ffRole===role;b.setAttribute("aria-pressed",String(yes));b.querySelector("small").textContent=yes?"已選":"";});
   const l=lessons[lesson];
   let title=["一起說好：這是練習","挑一則既有案例，一起看","把理由說出來","換一個新情境試試","帶回家一句提醒"][current],content="";
   if(current===0){content=`<p>找一位主持人，也可以輪流帶練。只討論虛構情境，不需要說出姓名、帳戶或曾被騙的經過。</p>${roleNote("先說：今天沒有考試、可以暫停。請每人用自己的話回答，不替別人作答。","你可以先聽，想法不同也沒關係。任何時候都能暫停或換人帶練。")}${list(["不互相指責。","不比誰答得快。","真實求助不用等練習結束。"])}`;}
   if(current===1){content=`<p>選擇一個約 5 分鐘的既有案例。打開後一起看、輪流選，再回到帶練台，不必重玩完才可回來。</p><div class="ff-choices" role="group" aria-label="選擇案例">${Object.entries(lessons).map(([key,v])=>option(v.name+"｜"+v.desc,'data-ff-lesson="'+key+'"',key===lesson)).join("")}</div><a class="ff-btn ff-btn-primary" href="${l.href}" ${l.attr} id="ff-open-lesson">一起開啟：${l.name}</a>${roleNote("只問「你會怎麼做？」讓每個人輪流提出想法；看到回饋，再一起回來。","先提出一個你會採取的動作，看看原因；用原頁的返回家庭帶練台連結回來。")}`;}
   if(current===2){content=`<p>不用回想真實的私事。以剛才的虛構案例討論為什麼需要獨立核對。</p>${roleNote("每題先讓參與者講，主持人只補充：先暫停、自己找官方管道、不要再付款或提供資料。","用自己的話解釋。聽完另一位的想法，可以說出不同的理由。")}${list(l.prompts)}`;}
   if(current===3){content=`<p>${l.scenario}</p>${roleNote("先讓參與者說出想法，再點選；不需要用「答錯」指責，請一起講安全下一步。","選一個接近你的想法。兩個選項都可繼續，沒有分數。")}<div class="ff-choices" role="group" aria-label="選擇下一步">${[0,1].map(i=>option(l.choices[i],'data-ff-choice="'+i+'"',choice===i)).join("")}</div><div class="ff-feedback" role="status" aria-live="polite"><strong>${choice===null?"先提出你的想法":"可以採取的安全下一步"}</strong><p>${choice===null?"選擇後一起讀出下一步。":l.feedback[choice]}</p></div>`;}
   if(current===4){content=`<p>每個人選一句願意記住的提醒。這不是安全認證，也不代表已解除真實風險。</p>${roleNote("請每位說一句選擇及原因；約定下次用另一個案例再練。","選一句你想提醒自己或親友的話。可以分享整個帶練，不必分享你的個人選擇。")}<div class="ff-choices" role="group" aria-label="選一句提醒">${principles.map((v,i)=>option(v,'data-ff-principle="'+i+'"',principle===i)).join("")}</div><div role="status" class="ff-feedback"><strong>${principle===null?"選一句帶回去":"今天的提醒"}</strong><p>${principle===null?"也可不選，隨時再回來練習。":principles[principle]}</p></div>`;}
   area.innerHTML=`<p class="ff-kicker">步驟 0${current+1} / 05 · 建議 ${stages[current][1]}</p><h3 id="ff-current" tabindex="-1">${title}</h3>${content}<div class="ff-actions"><button type="button" class="ff-btn" id="ff-prev" ${current===0?"disabled":""}>上一步</button><button type="button" class="ff-btn ff-btn-primary" id="ff-next">${current===4?"重新帶練":"下一步"} ›</button></div><div class="ff-stage-help"><span>真實求助，不用完成練習：</span><div class="ff-help-links"><a class="ff-link" href="tel:165">165</a><a class="ff-link" href="#mv3-triage" data-triage-open data-triage-state="paid">已付款</a><a class="ff-link" href="#mv3-triage" data-triage-open data-triage-state="data">已交資料</a></div></div>`;
   area.querySelectorAll("[data-ff-lesson]").forEach(b=>b.addEventListener("click",()=>{if(lesson!==b.dataset.ffLesson){lesson=b.dataset.ffLesson;choice=null;principle=null;}render();area.querySelector('[data-ff-lesson="'+lesson+'"]')?.focus({preventScroll:true});}));
   area.querySelectorAll("[data-ff-choice]").forEach(b=>b.addEventListener("click",()=>{choice=Number(b.dataset.ffChoice);render();area.querySelector('[data-ff-choice="'+choice+'"]')?.focus({preventScroll:true});}));
   area.querySelectorAll("[data-ff-principle]").forEach(b=>b.addEventListener("click",()=>{principle=Number(b.dataset.ffPrinciple);render();area.querySelector('[data-ff-principle="'+principle+'"]')?.focus({preventScroll:true});}));
   area.querySelector("#ff-prev").addEventListener("click",()=>{if(current>0){current--;render(true);}});
   area.querySelector("#ff-next").addEventListener("click",()=>{if(current===4){current=0;choice=null;principle=null;}else current++;render(true);});
   if(focus){area.querySelector("#ff-current").focus({preventScroll:true});area.scrollIntoView({behavior:"auto",block:"start"});}
  }
  section.querySelectorAll("[data-ff-role]").forEach(b=>b.addEventListener("click",()=>{role=b.dataset.ffRole;render();}));
  section.querySelector("#ff-copy-link").addEventListener("click",()=>copy("邀請你一起用 14 分鐘練習防詐。只談虛構情境，不比快、不責怪。先暫停、自己找官方管道、不交驗證碼。家庭防詐帶練台："+location.href.split(/[?#]/)[0]+"#mv3-family\n真有疑慮可撥 165。"));
  const print=document.createElement("article");print.id="family-print";print.setAttribute("aria-label","家庭防詐帶練列印教材");
  print.innerHTML=`<div class="ff-print-page"><p class="ff-print-source">反詐實驗室 FRAUD LAB｜免費原創教材 · 2027/01/02</p><h1>家庭防詐帶練｜主持人卡</h1><p>約 14 分鐘・二人或小團體。無須談私人遭遇，沒有分數，不責怪任何人。</p><div class="ff-print-band"><strong>真實求助不用等待：</strong>已付款或交金融資料，先聯絡銀行官方客服與警方；可撥 165。教材不代表安全認定。</div><h2>14 分鐘流程</h2><ol><li><b>1 分鐘 暖身：</b>說明是虛構練習，任何時候都可暫停。</li><li><b>5 分鐘 一起看：</b>在反詐實驗室選「第二次陷阱」或「情境鑑證室」，輪流作答，也可以只閱讀。無網路時，先讀參與者卡情境 A，各說一個警訊；第 4 步改讀情境 B。</li><li><b>3 分鐘 聊一聊：</b>問：什麼讓我們想趕快做？如何自己找官方管道？何時應立即求助？</li><li><b>3 分鐘 換情境：</b>用學員卡的兩則虛構新情境之一，先聽想法再一起讀安全下一步。</li><li><b>2 分鐘 帶回家：</b>每人選一句提醒，約定下次再練。</li></ol><h2>主持提示：新情境的安全下一步</h2><ul><li>退款通知：停止額外付款，自行找商家或銀行官方客服查證。</li><li>活動資格：不提供驗證碼，自行找正式活動管道核對。</li></ul><p>不以答錯責備。先認同擔心，再一起說出可採取的下一步。議題可換，時間也可調整。</p><p class="ff-print-source">線上帶練：jacky95188888.github.io/fraud-lab/#mv3-family　官方查證：165.npa.gov.tw/</p></div>
   <div class="ff-print-page"><p class="ff-print-source">反詐實驗室 FRAUD LAB｜免費原創教材 · 2027/01/02</p><h1>家庭防詐帶練｜參與者卡</h1><p>一起聽、一起說。這些都是虛構情境，不用分享姓名、帳號或曾被騙的經過。</p><div class="ff-print-card"><h2>想一想：情境 A</h2><p>${lessons.recovery.scenario}</p><p>你想怎麼做？先停下來核對，還是擔心錯過機會？試著說一個理由。</p></div><div class="ff-print-card"><h2>想一想：情境 B</h2><p>${lessons.clues.scenario}</p><p>你想怎麼做？先不交資料，還是想趕快完成確認？試著說一個理由。</p></div><h2>帶回家一句提醒</h2><ul>${principles.map(v=>`<li>${v}</li>`).join("")}</ul><div class="ff-print-band"><strong>真實情況：</strong>先停止陌生要求。已付款或交金融資料，聯絡銀行官方客服與警方，有疑慮可撥 165。練習不代表安全或保證追回。</div><p class="ff-print-source">線上帶練：jacky95188888.github.io/fraud-lab/#mv3-family　官方查證：165.npa.gov.tw/</p></div>`;
  document.body.append(print);
  section.querySelector("#ff-print-button").addEventListener("click",()=>{document.body.classList.add("ff-printing");try{window.print();}catch{document.body.classList.remove("ff-printing");}});
  window.addEventListener("afterprint",()=>document.body.classList.remove("ff-printing"));
  render();if(location.hash==="#mv3-family")section.scrollIntoView({behavior:"auto",block:"start"});
 };
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
})();
