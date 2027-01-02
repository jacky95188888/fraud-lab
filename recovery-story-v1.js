/* Original fictional decision story. No requests, private data, score or payment. */
(()=>{
  const mount=()=>{
    const shell=document.querySelector(".mv3-shell"),clues=shell?.querySelector("#mv3-clues"),hero=shell?.querySelector(".mv3-copy");
    if(!clues||document.getElementById("mv3-recovery"))return;
    const chapters=[
      {nav:"收到訊息",title:"收到陌生的追回承諾",body:"虛構人物阿禾先前遭受金錢損失，心裡很難過。今天，一個陌生人聲稱可以幫忙追回款項。",question:"如果是阿禾，這時會怎麼想？",options:[
        ["先停下，自己查證來源","先給自己核對的時間，使用獨立查找的官方管道。陌生人的承諾還沒有得到證實。"],
        ["很想立即回覆對方","想追回損失很正常，不必責怪自己。先暫停回覆，不透過對方提供的聯絡方式查證，也不要先交資料。"]]},
      {nav:"出現要求",title:"要求先付費，還希望保密",body:"陌生人又提到要先付費，並希望這件事不要告訴其他人。阿禾開始有疑慮。",evidence:"先付費與阻止求證，都是值得警覺的訊號。",question:"接下來可以怎麼處理？",options:[
        ["停止付款，向獨立管道查證","先停止任何額外付款，不交金融或個人資料，自行聯絡銀行與警方。即使對方說得很有把握，也不能保證追回。"],
        ["擔心錯過追回款項的機會","想挽回損失是可以理解的。越是被催促，越需要先停下；不要因陌生人的承諾支付額外費用。"]]},
      {nav:"採取行動",title:"把主動權交回自己",body:"阿禾不再依照陌生人的要求做金錢或資料操作。現在可以把證據保留下來，向正式的求助管道詢問。",question:"哪個是你這刻想採取的行動？",options:[
        ["先聯絡銀行與警方，保存證據","使用自己查到的官方客服與警方管道：確認交易、保留通知與對話，儘快報案。追回款項仍取決於個案。"],
        ["想先整理心情，再請可信任的人陪同","不必獨自承擔，也不必因為曾受騙而自責。可以請可信任的人陪同；若已付款或交金融資料，仍請儘早聯絡銀行與警方。"]]}
    ];
    const icons=[
      '<path d="M3 5h18v12H9l-5 4v-4H3zM10 9a2 2 0 1 1 4 0c0 1-2 2-2 3M12 14h.01"/>',
      '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h5M8 16h3M17 14v3M17 19h.01"/>',
      '<path d="M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16l-8-4-8 4zM8 8h8M8 12h5"/>'
    ];
    const principles=["停止依陌生追討承諾付款或提供敏感資料。","透過自己找到的銀行、警方或 165 管道獨立查證。","保留相關證據，已付款請儘早聯絡銀行並報警。"];
    const paidLink='<a class="rs-link" href="#mv3-triage" data-triage-open data-triage-state="paid">已匯款？直接看求助步驟</a>';
    const section=document.createElement("section");section.className="mv3-recovery";section.id="mv3-recovery";section.setAttribute("aria-labelledby","rs-title");
    section.innerHTML=`<header class="rs-head"><p class="rs-kicker">FRAUD LAB / CASEBOOK · 01</p><h2 id="rs-title" tabindex="-1">第二次陷阱・追回款項？</h2><p>虛構情境・安全決策練習，任何時候都能離開，不用完成故事才可求助。</p></header>
    <div class="rs-urgent"><p>如你現在真的有損失，請直接聯絡銀行及警方，不必先做練習。</p>${paidLink}<a class="rs-link" href="tel:165">撥打 165</a></div>
    <div class="rs-layout"><aside class="rs-chapters" aria-label="事件簿章節"><p class="rs-kicker">事件簿 / TIMELINE</p><ol class="rs-progress"></ol><p>以暫停、獨立核對及求助為主，不評分，不保證追回。</p></aside><div id="rs-story" class="rs-panel"></div></div>
    <details class="rs-sources"><summary>教育來源及使用說明</summary><p>故事人物、對話與圖形均為原創虛構；本練習參考公開宣導與互動教育方式，並非原影展或桌遊重製，也未有成效或合作背書。</p><a href="https://www.cib.npa.gov.tw/ch/app/news/view?id=1887&amp;module=news&amp;serno=c0a370e4-4f3a-4558-8a8e-07f58d10199d" target="_blank" rel="noopener noreferrer">刑事警察局 2026/12/11：二次詐騙教育宣導</a><a href="https://www.cib.npa.gov.tw/ch/app/news/view?id=1887&amp;module=news&amp;serno=8bc582d7-4ad6-458e-bd1c-53b2b03879f1" target="_blank" rel="noopener noreferrer">刑事警察局 2026/12/10：及早查證與止損</a><a href="https://pr.ntnu.edu.tw/news2026/index.php?id=25224&amp;mode=data" target="_blank" rel="noopener noreferrer">臺師大 2026/12/14：防詐桌遊及影音教材成果</a><a href="https://consumer.ftc.gov/articles/refund-and-recovery-scams" target="_blank" rel="noopener noreferrer">美國 FTC：退款與追回型詐騙提醒</a><p>臺灣求助以 165、銀行官方客服及警方為主；本頁無需登入，不儲存或傳送你的選擇。</p></details>`;
    clues.after(section);
    const heroClue=hero?.querySelector(".fc-hero-link");
    if(heroClue){const group=document.createElement("div");group.className="rs-learning-links";heroClue.before(group);group.append(heroClue);const link=document.createElement("a");link.className="rs-hero-link";link.href="#mv3-recovery";link.dataset.recoveryOpen="";link.textContent="事件簿：追回款項的陷阱 ›";group.append(link);}
    const sourceLink=document.createElement("a");sourceLink.className="fc-help";sourceLink.href="#mv3-recovery";sourceLink.dataset.recoveryOpen="";sourceLink.textContent="進階故事：第二次陷阱";clues.querySelector(".fc-bottom")?.append(sourceLink);
    document.addEventListener("click",e=>{const a=e.target.closest("[data-recovery-open]");if(!a)return;e.preventDefault();document.body.classList.remove("mv3-tools-open");section.querySelector("#rs-title").focus({preventScroll:true});section.scrollIntoView({behavior:"auto",block:"start"});});
    const area=section.querySelector("#rs-story"),rail=section.querySelector(".rs-progress");
    let current=0,choices=[null,null,null];
    const timeline=()=>{rail.innerHTML=chapters.map((c,i)=>`<li ${i===current?"aria-current=step":""}><span class="rs-num">0${i+1}</span><span><b>${c.nav}</b><small>${current===chapters.length||i<current?"已閱讀":i===current?"現在位置":"接下來"}</small></span></li>`).join("");};
    const update=()=>{
      const chapter=chapters[current],n=choices[current];area.querySelectorAll("[data-rs-choice]").forEach((b,i)=>{b.setAttribute("aria-pressed",String(i===n));b.querySelector(".rs-selected").textContent=i===n?"你的選擇":"";});
      const feedback=area.querySelector(".rs-feedback");feedback.querySelector("strong").textContent=n===null?"先選一個想法":"可以採取的下一步";
      feedback.querySelector("p").textContent=n===null?"兩種選擇都能繼續，沒有分數或懲罰。":chapter.options[n][1];
      area.querySelector("#rs-next").disabled=n===null;
    };
    const reset=()=>{current=0;choices=[null,null,null];render(true);};
    const render=focus=>{
      timeline();const c=chapters[current];
      const context=current===1?(choices[0]===0?"阿禾先保留了核對時間。":"阿禾很想回覆，但也先停了下來。"):current===2?(choices[1]===0?"阿禾決定不再追加付款。":"阿禾仍想追回損失，先把額外付款暫停。"):"";
      area.innerHTML=`<div class="rs-scene"><div class="rs-scene-head"><span class="rs-illustration" aria-hidden="true"><svg viewBox="0 0 24 24">${icons[current]}</svg></span><div><p class="rs-kicker">ACT 0${current+1} / 03</p><h3 id="rs-current" tabindex="-1">${c.title}</h3></div></div><p>${c.body}</p>${context?`<p class="rs-context">${context}</p>`:""}${c.evidence?`<p class="rs-evidence">${c.evidence}</p>`:""}</div>
      <p class="rs-question">${c.question}</p><div class="rs-choices">${c.options.map(([label],i)=>`<button type="button" class="rs-choice" data-rs-choice="${i}" aria-pressed="false"><span class="rs-letter" aria-hidden="true">${i?"B":"A"}</span><span><b>${label}</b><small class="rs-selected"></small></span></button>`).join("")}</div>
      <div class="rs-feedback" role="status" aria-live="polite" aria-atomic="true"><strong></strong><p></p></div><div class="rs-actions"><button type="button" class="rs-btn" id="rs-prev" ${current===0?"disabled":""}>上一幕</button><button type="button" class="rs-btn rs-btn-primary" id="rs-next" disabled>${current===2?"看安全行動":"下一幕"} ›</button></div><button type="button" class="rs-replay" id="rs-reset">重新開始本故事</button>`;
      area.querySelectorAll("[data-rs-choice]").forEach(b=>b.addEventListener("click",()=>{choices[current]=Number(b.dataset.rsChoice);for(let i=current+1;i<choices.length;i++)choices[i]=null;update();}));
      area.querySelector("#rs-next").addEventListener("click",()=>{if(choices[current]===null)return;current++;if(current===chapters.length)complete();else render(true);});
      area.querySelector("#rs-prev").addEventListener("click",()=>{if(current>0){current--;render(true);}});
      area.querySelector("#rs-reset").addEventListener("click",reset);
      update();if(focus){area.querySelector("#rs-current").focus({preventScroll:true});area.scrollIntoView({behavior:"auto",block:"start"});}
    };
    const complete=()=>{
      timeline();area.innerHTML=`<p class="rs-kicker">CASEBOOK / 安全行動</p><h3 id="rs-done" tabindex="-1">現在可以怎麼做</h3><p>故事練習結束。這不是案件查核、能力測驗或追回款項的保證。實際發生損失，請直接求助。</p><ol class="rs-principles">${principles.map((p,i)=>`<li><b>0${i+1}</b><span>${p}</span></li>`).join("")}</ol><div class="rs-actions"><a class="rs-btn rs-btn-primary" href="#mv3-triage" data-triage-open data-triage-state="paid">已匯款求助工作台</a><a class="rs-btn" href="tel:165">撥打 165</a><a class="rs-btn" href="https://165.npa.gov.tw/" target="_blank" rel="noopener noreferrer">165 線上查證</a><button type="button" class="rs-btn" id="rs-share">複製安全提醒</button><button type="button" class="rs-btn" id="rs-restart">重新體驗故事</button></div>`;
      area.querySelector("#rs-restart").addEventListener("click",reset);
      area.querySelector("#rs-share").addEventListener("click",()=>copy("【反詐實驗室・防範二次詐騙】\n"+principles.join("\n")+"\n165 反詐諮詢；線上查證：https://165.npa.gov.tw/\n一般安全提醒，不保證追回款項。\n故事練習："+location.href.split(/[?#]/)[0]+"#mv3-recovery"));
      area.querySelector("#rs-done").focus({preventScroll:true});area.scrollIntoView({behavior:"auto",block:"start"});
    };
    render(false);
    if(location.hash==="#mv3-recovery")section.scrollIntoView({behavior:"auto",block:"start"});
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
})();
