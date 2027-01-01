/* Fictional learning cases only. No network, persistence, or real scam destinations. */
(()=>{
  const mount=()=>{
    const shell=document.querySelector(".mv3-shell"),cards=shell?.querySelector(".mv3-cards"),hero=shell?.querySelector(".mv3-copy");
    if(!cards||document.getElementById("mv3-clues"))return;
    const cases=[
      {title:"包裹通知",intro:"模擬訊息・請找出兩個值得查證的警訊。",lines:[
        ["有一件包裹待確認。",false,"這句只是情境背景；有包裹不代表通知一定真實。"],
        ["今天內未確認，就會退回。",true,"限時壓力","催促可能讓人來不及核實，不要因為限時而急著操作。"],
        ["這是一則文字通知。",false,"訊息形式本身不能證明寄件人身分，仍需查證。"],
        ["從訊息附的入口輸入付款資料。",true,"外部入口索取資料","不要沿著陌生訊息進入付款頁；由自己找到的官方管道確認。"]
      ],action:"自己開啟官方物流或購物 APP 查詢訂單，不使用訊息附的入口；不確定就向 165 求證。"},
      {title:"親友來訊",intro:"模擬對話・請找出兩個值得查證的警訊。",lines:[
        ["最近還好嗎？",false,"一般問候不是身分證明，也不能據此判定詐騙。"],
        ["我換號碼了，先不要打原號碼。",true,"阻止身分查證","對方試圖阻止你透過已知聯絡方式核實身分，應提高警覺。"],
        ["有急用，先幫我匯款。",true,"催促金錢往來","急迫的金錢要求加上無法核實的身分，應立即停止付款。"],
        ["晚點再聊。",false,"這是普通對話，不是足以判定真假的線索。"]
      ],action:"用原本已知的電話親自聯絡親友確認；不依訊息要求匯款，仍有疑慮可撥 165。"},
      {title:"陌生客服通知",intro:"模擬對話・請找出兩個值得查證的警訊。",lines:[
        ["客服通知：您有一筆訂單。",false,"自稱客服、提到訂單不等於已核實身分。"],
        ["請操作 ATM 解除扣款設定。",true,"不合理的金融操作","ATM 無法解除分期或扣款設定，不應依陌生來電操作。"],
        ["把收到的簡訊驗證碼告知客服。",true,"索取敏感資料","驗證碼是帳號及交易的安全憑證，不應交給他人。"],
        ["通知已送達。",false,"這只是狀態文字，不能證明其來源或安全性。"]
      ],action:"先掛斷來電，自行查找商家或銀行的官方客服；勿提供驗證碼或操作 ATM。"}
    ];
    const lab=document.createElement("section");lab.className="mv3-clues";lab.id="mv3-clues";lab.setAttribute("aria-labelledby","fc-title");
    lab.innerHTML=`<header class="fc-heading"><span class="fc-seal" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 5V3h4M16 3h4v2M20 19v2h-4M8 21H4v-2M8 7h8M8 11h5M8 15h4"/><circle cx="16" cy="15" r="3"/><path d="m18 17 3 3"/></svg></span><div><p class="fc-kicker">FRAUD LAB / EVIDENCE FILE</p><h2 id="fc-title" tabindex="-1">情境鑑證室</h2><p>找出詐騙警訊・3 個虛構情境，逐句練習辨識與查證。</p></div></header>
      <div id="fc-game"></div>
      <footer class="fc-bottom"><p>這是免費、本機學習練習，不是詐騙機率或安全認定。情境內沒有真實聯絡資訊或網址。</p><a class="fc-help" href="tel:165">165 反詐騙諮詢</a><a class="fc-help" href="#mv3-triage" data-triage-open>遇到真實狀況？看求助步驟</a></footer>
      <details class="fc-sources"><summary>練習資料依據</summary><a href="https://www.cib.npa.gov.tw/ch/app/news/view?id=1887&amp;module=news&amp;serno=ee5bec9e-7635-45d9-9573-359b98293796" target="_blank" rel="noopener noreferrer">刑事警察局：假物流與金融資料警訊</a><a href="https://www.cib.npa.gov.tw/ch/app/data/view?id=1909&amp;module=wg116&amp;serno=4f04dab6-3ca5-4139-a94e-66be03b62ba3" target="_blank" rel="noopener noreferrer">刑事警察局：冒充親友，回撥已知電話</a><a href="https://www.1spc.npa.gov.tw/ch/app/faq/view?id=1879&amp;module=faq&amp;serno=8cba94a3-2062-490e-862f-01ed4e499ea6" target="_blank" rel="noopener noreferrer">保安警察第一總隊：假客服與 ATM 警訊</a><a href="https://consumer.ftc.gov/system/files/consumer_ftc_gov/pdf/PhishingScams-ActivitySheet-KEY-508-v2_0.pdf#page=3" target="_blank" rel="noopener noreferrer">美國 FTC：釣魚訊息互動學習活動</a></details>`;
    cards.after(lab);
    const heroLink=document.createElement("a");heroLink.className="fc-hero-link";heroLink.href="#mv3-clues";heroLink.dataset.clueOpen="";heroLink.textContent="免費練習：找出詐騙警訊 ›";
    hero?.querySelector(".ft-hero-actions")?.after(heroLink);
    const quiz=document.getElementById("quiz");
    if(quiz){const a=document.createElement("a");a.className="btn ghost fc-quiz-link";a.href="#mv3-clues";a.dataset.clueOpen="";a.textContent="另一種練習：逐句找出詐騙警訊";quiz.before(a);}
    document.addEventListener("click",e=>{const a=e.target.closest("[data-clue-open]");if(!a)return;e.preventDefault();document.body.classList.remove("mv3-tools-open");lab.querySelector("#fc-title").focus({preventScroll:true});lab.scrollIntoView({behavior:"auto",block:"start"});});
    const area=lab.querySelector("#fc-game");
    let current=0,found=new Set();
    const total=()=>cases[current].lines.filter(l=>l[1]).length;
    const progress=()=>`<div class="fc-progress"><strong>${current>=cases.length?"三案完成":"案件 "+(current+1)+" / "+cases.length}</strong><div class="fc-rail" aria-hidden="true">${cases.map((_,i)=>`<span data-state="${i<current?"done":i===current?"active":"pending"}"></span>`).join("")}</div></div>`;
    const update=()=>{
      area.querySelector("#fc-count").textContent=`已找到 ${found.size} / ${total()} 個警訊`;
      area.querySelector(".fc-count-bar i").style.width=100*found.size/total()+"%";
      area.querySelector("#fc-next").disabled=found.size!==total();
    };
    const choose=i=>{
      const l=cases[current].lines[i];if(!l)return;
      if(l[1])found.add(i);
      const button=area.querySelector('[data-fc-line="'+i+'"]');
      button.setAttribute("aria-pressed","true");button.classList.add(l[1]?"fc-warning":"fc-neutral");
      button.querySelector(".fc-line-state").textContent=l[1]?"已找警訊":"背景線索";
      const inline=button.parentElement.querySelector(".fc-inline");inline.textContent=l[1]?l[2]+"："+l[3]:l[2];inline.hidden=false;inline.dataset.tone=l[1]?"warning":"neutral";
      const feedback=area.querySelector(".fc-feedback");
      feedback.dataset.tone=l[1]?"warning":"neutral";
      feedback.querySelector("strong").textContent=l[1]?"找到警訊｜"+l[2]:"背景線索｜再找一找";
      feedback.querySelector("p").textContent=l[1]?l[3]:l[2];
      update();
    };
    const render=focus=>{
      const c=cases[current];
      area.innerHTML=progress()+`<div class="fc-board"><article class="fc-message" aria-labelledby="fc-case-title"><div class="fc-file-head"><div><p class="fc-kicker">FILE 0${current+1}</p><h3 id="fc-case-title" tabindex="-1">${c.title}</h3><p>${c.intro}</p></div><span class="fc-fiction">虛構案例</span></div><p class="fc-instruction">點選你認為值得警覺的句子</p><ol class="fc-lines">${c.lines.map((l,i)=>`<li><button type="button" class="fc-line" data-fc-line="${i}" aria-pressed="false"><span class="fc-line-num" aria-hidden="true">0${i+1}</span><span class="fc-phrase">${l[0]}</span><span class="fc-line-state">未檢視</span></button><p class="fc-inline" hidden></p></li>`).join("")}</ol></article>
      <article class="fc-analysis" aria-label="鑑識結果"><div><p class="fc-kicker">ANALYSIS</p><h3>證據簿</h3><div id="fc-count" class="fc-count" role="status" aria-live="polite"></div><div class="fc-count-bar" aria-hidden="true"><i></i></div></div><div class="fc-feedback" role="status" aria-live="polite" aria-atomic="true"><strong>先選一句，看看原因</strong><p>有些句子只是背景。選錯也不扣分，你可以繼續練習。</p></div><div class="fc-next-action"><strong>真實情境的下一步</strong><p>${c.action}</p></div><div class="fc-actions"><button class="fc-btn" id="fc-reset" type="button">重練本案</button><button class="fc-btn fc-btn-primary" id="fc-next" type="button" disabled>${current===cases.length-1?"完成練習":"下一個情境"} ›</button></div></article></div>`;
      area.querySelectorAll("[data-fc-line]").forEach(b=>b.addEventListener("click",()=>choose(Number(b.dataset.fcLine))));
      area.querySelector("#fc-reset").addEventListener("click",()=>{found.clear();render(true);});
      area.querySelector("#fc-next").addEventListener("click",()=>{if(found.size!==total())return;current++;found.clear();if(current===cases.length)complete();else render(true);});
      update();if(focus){area.querySelector("#fc-case-title").focus({preventScroll:true});area.scrollIntoView({behavior:"auto",block:"start"});}
    };
    const complete=()=>{
      const clueTotal=cases.reduce((n,c)=>n+c.lines.filter(l=>l[1]).length,0);
      area.innerHTML=progress()+`<article class="fc-complete"><p class="fc-kicker">CASE REVIEW / COMPLETED</p><h3 id="fc-done" tabindex="-1">三個情境完成</h3><div class="fc-score">找到 ${clueTotal} / ${clueTotal} 個練習警訊</div><p>這是學習進度，不是防詐能力證明，也不代表真實訊息安全。</p><ul><li>遇到急迫要求，先暫停，不被催促牽著走。</li><li>對方身分不明時，自己找已知官方管道查證。</li><li>不要把驗證碼、密碼或金融資料給陌生人。</li></ul><div class="fc-actions"><button class="fc-btn" id="fc-restart" type="button">重新練習三案</button><button class="fc-btn fc-btn-primary" id="fc-share" type="button">複製防詐原則</button></div></article>`;
      area.querySelector("#fc-restart").addEventListener("click",()=>{current=0;found.clear();render(true);});
      area.querySelector("#fc-share").addEventListener("click",()=>copy("【反詐實驗室・三個防詐原則】\n1. 不被催促，先暫停。\n2. 自行找官方或已知聯絡管道查證。\n3. 不將驗證碼、密碼或金融資料交給陌生人。\n遇疑慮撥 165。\n情境練習："+location.href.split(/[?#]/)[0]+"#mv3-clues\n練習結果不代表安全保證。"));
      area.querySelector("#fc-done").focus({preventScroll:true});area.scrollIntoView({behavior:"auto",block:"start"});
    };
    render(false);
    if(location.hash==="#mv3-clues"){lab.scrollIntoView({behavior:"auto",block:"start"});}
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
})();
