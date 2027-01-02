/* Free, local-only scenario routing, not a fraud diagnosis. */
(()=>{
  const mount=()=>{
    const shell=document.querySelector(".mv3-shell");
    const hero=shell?.querySelector(".mv3-hero");
    if(!hero || document.getElementById("mv3-triage"))return;
    const routes={
      before:{name:"尚未付款",desc:"還沒匯款，也未交出資料",label:"先暫停，再獨立查證",priority:"先不要付款",intro:"訊息看起來再合理，也可以先停下來核實。",steps:[
        ["先停止操作","先不要付款、點連結、安裝不明 APP 或提供驗證碼。若正在接可疑電話，先掛斷。"],
        ["自己找官方管道","從官方 APP、網站或卡背客服電話確認，不使用對方提供的號碼或連結。"],
        ["有疑慮就向 165 查證","可保存原訊息供查證；無搜尋結果也不等於安全。"]]},
      paid:{name:"已匯款／付款",desc:"款項已經轉出或支付",label:"先聯絡銀行，再報警",priority:"優先聯絡銀行",intro:"不要等待 AI 結果。及早聯絡金融機構與警方，追回款項仍須視實際狀況。",steps:[
        ["立即聯絡銀行或付款業者","使用自行查找的官方客服告知疑似詐騙付款，請對方協助確認交易與可行的攔阻、停卡或其他處置。"],
        ["儘快報警及向 165 求助","向警方如實說明事情經過；把匯款時間、交易通知等證據備好，不要等搜查結果才報案。"],
        ["保存證據，不再支付","保留交易紀錄、對話及通知等，不為追回款項另付手續費或保證金。"]]},
      data:{name:"已交出資料",desc:"個資、卡號、密碼或驗證碼",label:"先守住帳號及金融資料",priority:"優先保護帳戶",intro:"即使還沒匯款，也可能需要處置；依交出的資料種類採取相應措施。",steps:[
        ["停止聯繫，立即查證","掛斷可疑來電，不再提供資料；若是金融資料或驗證碼，立刻聯繫銀行官方客服。"],
        ["依資料種類保護帳戶","金融帳戶依銀行指示停卡、暫停功能或更改密碼；其他登入密碼從該服務官方管道修改並檢查登入紀錄。"],
        ["保存證據，向警方求助","保留對話及通知，若疑遭詐騙儘速報警，也可撥 165 查證。不要把敏感資訊交給不明人士。"]]}
    };
    const icon={
      before:'<path d="M7 3h10v18H7zM10 17h4M9 7h6M9 10h6"/>',
      paid:'<path d="M3 7h18v12H3zM3 10h18M7 15h4M17 15h1M6 7V4h15v3"/>',
      data:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>'
    };
    const svg=body=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+body+'</svg>';
    const triage=document.createElement("section");
    triage.id="mv3-triage";triage.className="mv3-triage";triage.setAttribute("aria-labelledby","ft-title");
    triage.innerHTML=`
      <header class="ft-head"><div class="ft-mark">${svg('<path d="M12 2 21 6v6c0 5-4 8-9 10C7 20 3 17 3 12V6z"/><path d="m7.5 12 3 3 6-6"/>')}</div><div><p class="ft-kicker">FRAUD LAB / NEXT STEP</p><h2 id="ft-title" tabindex="-1">情境求助工作台</h2><p>遇到疑似詐騙，先不用判斷真假。選擇你現在的情況，照著步驟行動。</p></div></header>
      <p class="ft-state-label" id="ft-state-label">01　選擇目前的情況</p><div class="ft-state-grid" role="group" aria-labelledby="ft-state-label">${Object.entries(routes).map(([key,r])=>`<button type="button" class="ft-state" data-ft-state="${key}" aria-pressed="false" aria-controls="ft-selected">${svg(icon[key])}<span><b>${r.name}</b><small>${r.desc}</small></span></button>`).join("")}</div>
      <p class="ft-multi">若已付款又交出資料，請分別查看兩個情境，先聯絡銀行。</p>
      <div id="ft-selected" class="ft-panel"><div class="ft-panel-head"><div><p class="ft-kicker">02　下一步</p><h3 tabindex="-1">先停下，選擇上面的情境</h3><p>已付款或交出金融資料？不用等快篩，立即聯絡你的銀行官方客服。</p></div></div><div class="ft-actions"><a class="ft-btn ft-btn-primary" href="tel:165">撥打 165 諮詢</a><a class="ft-btn" href="https://165.npa.gov.tw/" target="_blank" rel="noopener noreferrer">165 全民防騙網・線上查證</a></div></div>
      <details class="ft-sources"><summary>資料依據與使用說明</summary><a href="https://www.cib.npa.gov.tw/ch/app/news/view?id=1887&amp;module=news&amp;serno=cbbfb800-9afd-4151-9a7c-3e253c35522c" target="_blank" rel="noopener noreferrer">刑事警察局：提供個人、金融資料後的處置</a><a href="https://www.tpc.moj.gov.tw/292885/976681/661783/1469002/post" target="_blank" rel="noopener noreferrer">臺灣臺北地方檢察署：金融資料、轉出款項與保存證據</a><a href="https://md-fraud.police.gov.taipei/News_Content.aspx?n=BD99F0864A7983ED&amp;s=B95F06C4595DA010&amp;sms=25A240A82B494F61" target="_blank" rel="noopener noreferrer">臺北市政府警察局：165 線上查證管道</a><p>這些是一般處置指引，不是官方認定或個案診斷。勾選只存在目前頁面，不蒐集或儲存個人資料。</p></details>`;
    hero.after(triage);
    const heroActions=document.createElement("div");heroActions.className="ft-hero-actions";
    heroActions.innerHTML='<a class="ft-hero-link" href="#mv3-triage" data-triage-open><span>情境求助<small>依目前情況</small></span><span aria-hidden="true">›</span></a><a class="ft-hero-link ft-hero-quick" href="#mv3-quickcheck"><span>快速檢驗<small>貼訊息快篩</small></span><span aria-hidden="true">›</span></a>';
    hero.querySelector(".mv3-copy > p")?.after(heroActions);
    const quick=shell.querySelector(".mv3-quick");
    if(quick){quick.id="mv3-quickcheck";quick.tabIndex=-1;heroActions.querySelector(".ft-hero-quick").addEventListener("click",event=>{event.preventDefault();quick.focus({preventScroll:true});quick.scrollIntoView({behavior:"auto",block:"start"});});}
    const panel=triage.querySelector("#ft-selected");
    const done={before:new Set(),paid:new Set(),data:new Set()};
    const select=key=>{
      if(!routes[key])return;
      const r=routes[key];
      triage.querySelectorAll("[data-ft-state]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.ftState===key)));
      panel.innerHTML=`<div class="ft-panel-head"><div><p class="ft-kicker">02　你的下一步</p><h3 tabindex="-1">${r.label}</h3><p>${r.intro}</p></div><span class="ft-priority">${r.priority}</span></div>
        <div class="ft-progress"><div class="ft-progress-track" aria-hidden="true"><i></i></div><span id="ft-count" role="status" aria-live="polite"></span></div>
        <ol class="ft-steps">${r.steps.map(([title,detail],i)=>`<li class="ft-step"><label><input type="checkbox" data-ft-step="${i}" ${done[key].has(i)?"checked":""}><span><b>${i+1}　${title}</b><p>${detail}</p></span></label></li>`).join("")}</ol>
        <div class="ft-actions"><a class="ft-btn ft-btn-primary" href="tel:165">撥打 165 諮詢</a><a class="ft-btn" href="https://165.npa.gov.tw/" target="_blank" rel="noopener noreferrer">165 全民防騙網・線上查證</a><button type="button" class="ft-btn" id="ft-copy">複製「我的行動清單」</button><button type="button" class="ft-reset" id="ft-reset">清除本情境勾選</button></div><p class="ft-note">勾選只記錄你已完成的步驟，不表示風險解除。請勿等待所有項目勾完才求助。</p>`;
      const progress=()=>{const n=done[key].size;panel.querySelector("#ft-count").textContent=`已勾選 ${n} / ${r.steps.length}`;panel.querySelector(".ft-progress-track i").style.width=100*n/r.steps.length+"%";};
      panel.querySelectorAll("[data-ft-step]").forEach(input=>input.addEventListener("change",()=>{const i=Number(input.dataset.ftStep);if(input.checked)done[key].add(i);else done[key].delete(i);progress();}));
      panel.querySelector("#ft-reset").addEventListener("click",()=>{done[key].clear();panel.querySelectorAll("[data-ft-step]").forEach(x=>x.checked=false);progress();});
      panel.querySelector("#ft-copy").addEventListener("click",()=>copy(`【反詐實驗室・情境求助｜${r.name}】\n${r.steps.map(([t,d],i)=>`${i+1}. ${t}：${d}`).join("\n")}\n165 諮詢專線；線上查證：https://165.npa.gov.tw/\n這是一般行動指引，不代表風險解除。`));
      progress();
      panel.querySelector("h3").focus({preventScroll:true});panel.scrollIntoView({behavior:"auto",block:"nearest"});
    };
    triage.querySelectorAll("[data-ft-state]").forEach(button=>button.addEventListener("click",()=>select(button.dataset.ftState)));
    document.addEventListener("click",event=>{
      const a=event.target.closest("[data-triage-open]");
      if(!a)return;
      event.preventDefault();
      document.body.classList.remove("mv3-tools-open");
      if(a.dataset.triageState && Object.prototype.hasOwnProperty.call(routes,a.dataset.triageState)){select(a.dataset.triageState);return;}
      triage.querySelector("#ft-title").focus({preventScroll:true});triage.scrollIntoView({behavior:"auto",block:"start"});
    });
    // Link from rendered risk cards, preserving the existing 165 direct action.
    const addResultLink=()=>{
      for(const id of ["qOut","out"]){
        const body=document.querySelector("#"+id+" .report-body");
        if(!body || body.querySelector(".ft-result-link"))continue;
        const a=document.createElement("a");a.className="btn sm ghost ft-result-link";a.href="#mv3-triage";a.dataset.triageOpen="";a.textContent="依目前情況查看求助步驟";body.append(a);
      }
    };
    for(const id of ["qOut","out"]){const el=document.getElementById(id);if(el)new MutationObserver(addResultLink).observe(el,{childList:true,subtree:true});}
    addResultLink();
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
})();
