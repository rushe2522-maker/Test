/* SELF / ARCHIVE — Phases 3 & 4
   Additive extension: loaded after phase2.js. Text-only discography challenges;
   live recordings are intentionally excluded.
*/
(() => {
  "use strict";
  const $ = (s, root=document) => root.querySelector(s);
  const STORE = "sa_exam_state_v1";
  const DONE = "sa_exam_complete_v1";
  const BANK = [{"cat": "The Normality Test", "phase": 3, "q": "Which release contains “Skeleton Appreciation Day in Vestal, NY (Bones)”?", "a": "Everything Is a Lot", "opts": ["Everything Is a Lot", "SELF-iSH", "The Normal Album", "In case I make it,"]}, {"cat": "The Normality Test", "phase": 3, "q": "Which album contains both “Tomcat Disposables” and “White Noise”?", "a": "In case I make it,", "opts": ["In case I make it,", "The Normal Album", "SELF-iSH", "Everything Is a Lot"]}, {"cat": "The Normality Test", "phase": 3, "q": "Which project released “1fish2fish” on Bigger Than Yours?", "a": "The Stereosexuals", "opts": ["The Stereosexuals", "A Verbal Equinox", "Will Wood and the Tapeworms", "Camp Here & There"]}, {"cat": "The Normality Test", "phase": 3, "q": "Which release includes “We Killed Amanda Palmer, Mystery Solved”?", "a": "And the Ringmaster Is Pleased to Introduce...", "opts": ["And the Ringmaster Is Pleased to Introduce...", "Bigger Than Yours", "SELF-iSH", "The New Normal!"]}, {"cat": "SELF-iSH: Identity Crisis", "phase": 3, "q": "Which SELF-iSH track is listed immediately after “Self-”?", "a": "2012", "opts": ["2012", "-Ish", "Dr. Sunshine Is Dead", "Cotard's Solution"]}, {"cat": "SELF-iSH: Identity Crisis", "phase": 3, "q": "Which SELF-iSH track title contains the phrase “Five Names”?", "a": "The Song with Five Names a.k.a. Soapbox Tao...", "opts": ["The Song with Five Names a.k.a. Soapbox Tao...", "Mr. Capgras Encounters a Secondhand Vanity...", "Hand Me My Shovel, I'm Going In!", "Cotard's Solution"]}, {"cat": "SELF-iSH: Identity Crisis", "phase": 3, "q": "Which song appears on both Everything Is a Lot and the Bigger Than Yours EP?", "a": "The Better to Eat You With", "opts": ["The Better to Eat You With", "Cut/Clap", "Front Street", "Red Moon"]}, {"cat": "SELF-iSH: Identity Crisis", "phase": 3, "q": "Which pseudonym is specified for Will Wood's A Verbal Equinox credit?", "a": "William Sunshine", "opts": ["William Sunshine", "Mr. Fregoli", "The Ringmaster", "Willard"]}, {"cat": "Everything Is a Lot: Deep Cuts", "phase": 3, "q": "Which Everything Is a Lot song has “Wayne, NJ” in its subtitle?", "a": "Jimmy Mushrooms' Last Drink: Bedtime in Wayne, NJ", "opts": ["Jimmy Mushrooms' Last Drink: Bedtime in Wayne, NJ", "The First Step", "Red Moon", "Lysergide Daydream"]}, {"cat": "Everything Is a Lot: Deep Cuts", "phase": 3, "q": "Which track follows “The First Step” on Everything Is a Lot?", "a": "Jimmy Mushrooms' Last Drink: Bedtime in Wayne, NJ", "opts": ["Jimmy Mushrooms' Last Drink: Bedtime in Wayne, NJ", "Chemical Overreaction / Compound Fracture", "Lysergide Daydream", "Red Moon"]}, {"cat": "Everything Is a Lot: Deep Cuts", "phase": 3, "q": "Which title appears as a hidden track on the original Everything Is a Lot release?", "a": "Destroy to Enjoy", "opts": ["Destroy to Enjoy", "Cut/Clap", "The First Step", "White Knuckle Jerk"]}, {"cat": "Everything Is a Lot: Deep Cuts", "phase": 3, "q": "Which Bigger Than Yours track features Michael Hovsepian?", "a": "The Better To Eat You With", "opts": ["The Better To Eat You With", "1fish2fish", "Cut/Clap", "Doctors & Dealers"]}, {"cat": "The Last Will: Release History", "phase": 3, "q": "Which came first according to the supplied release years?", "a": "And the Ringmaster Is Pleased to Introduce... (2013)", "opts": ["And the Ringmaster Is Pleased to Introduce... (2013)", "Bigger Than Yours (2014)", "Everything Is a Lot (2015)", "SELF-iSH (2016)"]}, {"cat": "The Last Will: Release History", "phase": 3, "q": "Which release is dated 2020 in the supplied discography?", "a": "The Normal Album", "opts": ["The Normal Album", "SELF-iSH", "Everything Is a Lot", "In case I make it,"]}, {"cat": "The Last Will: Release History", "phase": 3, "q": "Which release is listed as a 2024 edit of The Normal Album?", "a": "The New Normal!", "opts": ["The New Normal!", "SELF-iSH 2026", "IN CASE I DIE:", "Slouching Towards Branson"]}, {"cat": "The Last Will: Release History", "phase": 3, "q": "Which soundtrack is listed with a 2021 / 2022 release date?", "a": "Camp Here & There: Campfire Songs Edition", "opts": ["Camp Here & There: Campfire Songs Edition", "éalú", "The Real Will Wood", "The New Normal!"]}, {"cat": "Production Detective", "phase": 4, "q": "Which supplied release is explicitly described as a 2024 edit of The Normal Album?", "a": "The New Normal!", "opts": ["The New Normal!", "SELF-iSH 2026", "The Real Will Wood", "Campfire Songs Edition"]}, {"cat": "Production Detective", "phase": 4, "q": "Which SELF-iSH 2026 bonus item is labeled “2015 Demo/Pre-Mix”?", "a": "2012", "opts": ["2012", "Self-", "-Ish", "Dr. Sunshine Is Dead"]}, {"cat": "The Deep Cut", "phase": 4, "q": "Which A Verbal Equinox title is marked as omitted on some digital streaming editions?", "a": "Nüburbåtizé!", "opts": ["Nüburbåtizé!", "Bleüctipie", "Acta Est Fabula, Plaudite!", "Doctors & Dealers"]}, {"cat": "The Deep Cut", "phase": 4, "q": "Which A Verbal Equinox track appears directly before “He'll Use Me for His Needle Show”?", "a": "Drugs Ain't Cheap in Poughkeepsie", "opts": ["Drugs Ain't Cheap in Poughkeepsie", "Doctors & Dealers", "Bleüctipie", "Recurring Nightmare #432"]}, {"cat": "The Deep Cut", "phase": 4, "q": "Which title belongs to the éalú Original Game Soundtrack?", "a": "What's the Moon Made Of", "opts": ["What's the Moon Made Of", "Your Body, My Temple", "Under a Technicolor Sky", "Morning Announcements"]}, {"cat": "The Deep Cut", "phase": 4, "q": "Which title is listed on the Bigger Than Yours EP?", "a": "Cut/Clap", "opts": ["Cut/Clap", "Front Street", "Red Moon", "The First Step"]}, {"cat": "The Timeline Incident", "phase": 4, "q": "Arrange the supplied early releases: which is the earliest?", "a": "And the Ringmaster Is Pleased to Introduce... (2013)", "opts": ["And the Ringmaster Is Pleased to Introduce... (2013)", "Bigger Than Yours (2014)", "Everything Is a Lot (2015)", "SELF-iSH (2016)"]}, {"cat": "The Timeline Incident", "phase": 4, "q": "Which release is dated 2025 in the supplied list?", "a": "Slouching Towards Branson (Audio Version)", "opts": ["Slouching Towards Branson (Audio Version)", "The New Normal!", "SELF-iSH 2026", "IN CASE I DIE:"]}, {"cat": "The Timeline Incident", "phase": 4, "q": "Which 2022 album track has the parenthetical subtitle “Okay, Computer!”?", "a": "You Liked This", "opts": ["You Liked This", "Tomcat Disposables", "White Noise", "Becoming the Lastnames"]}, {"cat": "The Connection", "phase": 4, "q": "Which project is described as a duo with Jonathon Maisto?", "a": "The Stereosexuals", "opts": ["The Stereosexuals", "A Verbal Equinox", "Will Wood and the Tapeworms", "Camp Here & There"]}, {"cat": "The Connection", "phase": 4, "q": "Which soundtrack is associated with the game éalú?", "a": "éalú (Original Game Soundtrack)", "opts": ["éalú (Original Game Soundtrack)", "Camp Here & There: Campfire Songs Edition", "The New Normal!", "IN CASE I DIE:"]}, {"cat": "The Connection", "phase": 4, "q": "Which track title appears in both the supplied Everything Is a Lot list and The Real Will Wood live album list?", "a": "The First Step", "opts": ["The First Step", "Lysergide Daydream", "Red Moon", "Jimmy Mushrooms' Last Drink"]}, {"cat": "The Connection", "phase": 4, "q": "Which title is a track on both SELF-iSH and The Real Will Wood, according to the supplied lists?", "a": "Cotard's Solution", "opts": ["Cotard's Solution", "Self-", "-Ish", "2012"]}, {"cat": "The False Discography", "phase": 4, "q": "Which title is NOT listed on the supplied SELF-iSH tracklist?", "a": "Front Street", "opts": ["Front Street", "Self-", "Cotard's Solution", "Dr. Sunshine Is Dead"]}, {"cat": "The False Discography", "phase": 4, "q": "Which title is NOT listed on the supplied Camp Here & There soundtrack?", "a": "Ferryman", "opts": ["Ferryman", "Venetian Blind Man", "Your Body, My Temple", "When Somebody Needs You"]}, {"cat": "The Tapeworm Examination", "phase": 3, "q": "Which two studio albums in the supplied list are explicitly credited to Will Wood and the Tapeworms?", "a": "Everything Is a Lot and SELF-iSH", "opts": ["Everything Is a Lot and SELF-iSH", "The Normal Album and In case I make it,", "SELF-iSH and The New Normal!", "Everything Is a Lot and The Normal Album"]}, {"cat": "The Tapeworm Examination", "phase": 3, "q": "Which release is credited to Will Wood and the Tapeworms and dated 2018 / reissued 2020?", "a": "The Real Will Wood", "opts": ["The Real Will Wood", "IN CASE I DIE:", "Everything Is a Lot", "The Normal Album"]}, {"cat": "The Tapeworm Examination", "phase": 3, "q": "Which supplied album is credited to Will Wood and the Tapeworms and contains “-Ish”?", "a": "SELF-iSH", "opts": ["SELF-iSH", "The Normal Album", "In case I make it,", "The New Normal!"]}];
  const categories = {
    3:["The Normality Test","SELF-iSH: Identity Crisis","Everything Is a Lot: Deep Cuts","The Last Will: Release History","The Tapeworm Examination"],
    4:["Production Detective","The Deep Cut","The Timeline Incident","The Connection","The False Discography"]
  };
  const games = ["reboot","memory","corrupt","windows"];
  const style = document.createElement("style");
  style.textContent = `
  #saExam{position:fixed;inset:0;z-index:90;overflow:auto;background:radial-gradient(ellipse at 50% 0%,#28145b 0%,#0b0820 55%,#05040e 100%);color:#f4efff;font:15px/1.55 system-ui,sans-serif;padding:clamp(16px,4vw,38px);display:flex;align-items:center;justify-content:center}
  #saExam *{box-sizing:border-box} #saExam .panel{width:min(760px,100%);margin:auto;border:1px solid #8f6bca66;background:#0b0920eF;box-shadow:0 0 55px #6b32bb22;padding:clamp(20px,4vw,38px);position:relative}
  #saExam .kicker{font:700 11px/1.4 ui-monospace,monospace;letter-spacing:.2em;color:#bca0ff;text-transform:uppercase}
  #saExam h1{font-size:clamp(25px,5vw,40px);line-height:1.1;margin:12px 0 16px;letter-spacing:-.03em}
  #saExam p{color:#c9c0df} #saExam .progress{height:4px;background:#29203e;margin:20px 0 26px}#saExam .progress span{display:block;height:100%;background:linear-gradient(90deg,#9a68ff,#52e4d0);width:0}
  #saExam .choice,#saExam .action{display:block;width:100%;text-align:left;margin:9px 0;padding:13px 15px;background:#17112e;color:#f5f0ff;border:1px solid #59477f;border-radius:3px;font:inherit;cursor:pointer;min-height:46px}
  #saExam .choice:hover,#saExam .action:hover{border-color:#b69aff;background:#21183c}#saExam button:focus-visible{outline:2px solid #64e7d5;outline-offset:3px}
  #saExam .action.primary{background:#6042a3;border-color:#a68ae5;text-align:center;font-weight:700}
  #saExam .muted{font-size:12px;color:#9288ae}#saExam .feedback{padding:12px;margin-top:14px;border-left:2px solid #8d6be0;background:#17112e}
  #saExam .gameGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:18px 0}
  #saExam .gameGrid button{min-height:64px;text-align:center;font-size:19px}
  #saExam .moving{position:relative;min-height:190px;border:1px dashed #715b9d;margin:18px 0;overflow:hidden}
  #saExam .moving button{position:absolute;width:110px;min-height:44px}
  #saExam .window{padding:12px;border:1px solid #a68ae5;background:#1a1530;margin:8px 0;display:flex;justify-content:space-between;align-items:center;gap:10px}
  #saExam .window button{width:auto;margin:0;min-height:38px;padding:6px 12px}
  #saExam .symbol{font-size:27px;letter-spacing:.15em;text-align:center;padding:14px}
  @media(max-width:520px){#saExam{padding:10px}#saExam .panel{padding:19px 15px}.gameGrid{gap:6px}}
  `;
  document.head.appendChild(style);
  let state = null, finishOriginal = null, mounted = false;
  const shuffle = a => { const x=a.slice(); for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];} return x; };
  const esc = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function makeQuestions(){
    const out=[];
    [3,4].forEach(phase=>{
      categories[phase].forEach(cat=>{
        const pool=shuffle(BANK.filter(x=>x.phase===phase&&x.cat===cat));
        out.push(...pool.slice(0,2).map(x=>({...x,opts:shuffle(x.opts)})));
      });
    });
    return out;
  }
  function newState(){
    const questions=makeQuestions();
    const count=2+Math.floor(Math.random()*3);
    const positions=shuffle(Array.from({length:16},(_,i)=>i+2)).slice(0,count).sort((a,b)=>a-b);
    const gameTypes=shuffle(games).slice(0,count);
    return {questions,idx:0,score:0,breakPositions:positions,breakTypes:gameTypes,breakDone:[],phase:3,attempts:0,game:null,gameData:null};
  }
  function save(){try{localStorage.setItem(STORE,JSON.stringify(state));}catch(_){}}
  function mount(){
    if(mounted)return;mounted=true;
    const root=document.createElement("div");root.id="saExam";root.innerHTML='<div class="panel" id="saExamPanel"></div>';document.body.appendChild(root);
    document.body.style.overflow="hidden";
  }
  function panel(html){mount();$("#saExamPanel").innerHTML=html;}
  function header(k,title,sub=""){
    const pct=Math.round((state.idx/state.questions.length)*100);
    return `<div class="kicker">${esc(k)} // ARCHIVE ASSESSMENT</div><h1>${esc(title)}</h1>${sub?`<p>${esc(sub)}</p>`:""}<div class="progress"><span style="width:${pct}%"></span></div>`;
  }
  function begin(original){
    finishOriginal=original||finishOriginal;
    try{state=JSON.parse(localStorage.getItem(STORE)||"null");}catch(_){state=null;}
    if(!state||!Array.isArray(state.questions)||!state.questions.length)state=newState();
    save();if(state.game)renderGame();else renderQuestion();
  }
  function renderQuestion(){
    if(state.idx>=state.questions.length){complete();return;}
    state.phase=state.questions[state.idx].phase;
    if(state.breakPositions.includes(state.idx)&&!state.breakDone.includes(state.idx)){
      const n=state.breakPositions.indexOf(state.idx);
      state.breakDone.push(state.idx);state.game=state.breakTypes[n];state.attempts=0;save();renderGame();return;
    }
    save();
    const item=state.questions[state.idx];
    const label=state.phase===3?"PHASE 3 — THE WILL WOOD TRIALS":"PHASE 4 — THE FINAL EXAMINATION";
    panel(`${header(label,`Assessment ${state.idx+1} / ${state.questions.length}`,item.cat)}<h2 style="font-size:21px;line-height:1.35">${esc(item.q)}</h2><div id="saChoices">${item.opts.map((o,i)=>`<button class="choice" data-answer="${i}">${String.fromCharCode(65+i)}. ${esc(o)}</button>`).join("")}</div><p class="muted">No live recordings are used in this examination. Score: ${state.score}</p>`);
    $("#saChoices").querySelectorAll("button").forEach(b=>b.onclick=()=>answer(Number(b.dataset.answer)));
  }
  function answer(n){
    const item=state.questions[state.idx],chosen=item.opts[n],ok=chosen===item.a;
    if(ok)state.score+=2;
    save();
    panel(`${header(item.cat,ok?"MATCH CONFIRMED":"RECORD MISMATCH",`Assessment ${state.idx+1} / ${state.questions.length}`)}<div class="feedback">${ok?"Correct. Two points archived.":`Incorrect. Correct record: <b>${esc(item.a)}</b>.`}</div><p class="muted">Current score: ${state.score}</p><button class="action primary" id="saNext">Continue</button>`);
    $("#saNext").onclick=()=>{state.idx++;save();renderQuestion();};
  }
  function gameSkip(){state.attempts=0;save();renderQuestion();}
  function failOrSkip(){state.attempts++;save();const el=$("#saGameHelp");if(el)el.innerHTML=`<p class="muted">Recovery protocol available after three failed attempts.</p>${state.attempts>=3?'<button class="action" id="saSkip">Use recovery override</button>':""}`;$("#saSkip")?.addEventListener("click",gameSkip);}
  function gameShell(title,desc,body){panel(`${header("UNSCHEDULED INTERRUPTION",title,desc)}${body}<div id="saGameHelp"></div><p class="muted">Progress is saved. A recovery override appears after repeated attempts.</p>`);}
  function finishGame(){state.game=null;state.gameData=null;save();renderQuestion();}
  function renderGame(){
    const g=state.game;
    if(g==="reboot"){
      const target=5+Math.floor(state.idx/6);
      state.gameData={clicks:0,target};save();
      gameShell("SYSTEM REBOOT",`The moving control must be activated ${target} times.`,`<div class="moving" id="saMove"><button class="action primary" id="saMovingBtn">REBOOT</button></div><p class="muted" id="saGameCount">0 / ${target}</p>`);
      const area=$("#saMove"),btn=$("#saMovingBtn");function move(){const x=Math.max(0,Math.random()*(area.clientWidth-115)),y=Math.max(0,Math.random()*(area.clientHeight-55));btn.style.left=x+"px";btn.style.top=y+"px";}
      move();btn.onclick=()=>{state.gameData.clicks++;$("#saGameCount").textContent=state.gameData.clicks+" / "+state.gameData.target;if(state.gameData.clicks>=state.gameData.target)finishGame();else move();};
    } else if(g==="memory"){
      const seq=Array.from({length:Math.min(7,3+Math.floor(state.idx/4))},()=>Math.floor(Math.random()*4));state.gameData={seq,step:0,showing:true};save();
      gameShell("MEMORY FRAGMENT","Memorize the sequence, then repeat it.",`<div class="symbol" id="saSequence">${seq.map(x=>"◆●▲■"[x]).join(" ")}</div><button class="action primary" id="saReveal">I'M READY</button><div class="gameGrid" id="saMemBtns" style="display:none">${["◆","●","▲","■"].map((s,i)=>`<button class="choice" data-v="${i}">${s}</button>`).join("")}</div>`);
      $("#saReveal").onclick=()=>{$("#saSequence").textContent="REPEAT THE SEQUENCE";$("#saReveal").remove();$("#saMemBtns").style.display="grid";};
      $("#saMemBtns").querySelectorAll("button").forEach(b=>b.onclick=()=>{const d=state.gameData;if(Number(b.dataset.v)===d.seq[d.step]){d.step++;if(d.step===d.seq.length)finishGame();else save();}else{d.step=0;save();failOrSkip();}});
    } else if(g==="corrupt"){
      const target=Math.floor(Math.random()*4),symbols=["📁","📄","📁","📁"];symbols[target]="🧩";state.gameData={target};save();
      gameShell("FILE CORRUPTION","One file fragment does not belong. Isolate it.",`<div class="gameGrid">${symbols.map((s,i)=>`<button class="choice" data-v="${i}">${s}<br><span class="muted">FRAGMENT ${i+1}</span></button>`).join("")}</div>`);
      $("#saExamPanel").querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{if(Number(b.dataset.v)===target)finishGame();else failOrSkip();});
    } else if(g==="windows"){
      const target=Math.floor(Math.random()*4);state.gameData={target};save();
      gameShell("WINDOW OVERLOAD","Close the three false alerts. Leave the archive's real notice untouched.",`<div>${["CACHE ERROR","ARCHIVE NOTICE","MEMORY FAULT","INDEX FAILURE"].map((s,i)=>`<div class="window"><span>${s}</span>${i===target?'<b>KEEP</b>':`<button class="action" data-v="${i}">CLOSE</button>`}</div>`).join("")}</div>`);
      $("#saExamPanel").querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{b.closest(".window").remove();if(!$("#saExamPanel [data-v]"))finishGame();});
    }
  }
  function complete(){
    try{localStorage.setItem(DONE,"1");}catch(_){}
    panel(`${header("PHASE 4 // COMPLETE","EXAMINATION CLOSED","All assessment records have been processed.")}<h2 style="font-size:28px">${state.score} POINTS</h2><p>The archive has exhausted its available tests.</p><p class="muted">No further interruptions are scheduled.</p><button class="action primary" id="saFinal">Proceed to recovery</button>`);
    $("#saFinal").onclick=()=>{
      try{localStorage.removeItem(STORE);}catch(_){}
      $("#saExam")?.remove();document.body.style.overflow="";
      // Always prefer the real original ending stored by phase2 (not the Path A/B hijack).
      const end = finishOriginal || window.__saOriginalFinish;
      if(typeof end==="function") end();
      else $("#final")?.classList.remove("hidden");
    };
  }
  window.startPhase3 = begin;
  // Phase 2 completion resumes this extension after refresh; the final reveal stays locked
  // until both randomized examinations are complete.
  // IMPORTANT: pass the preserved original ending — never window.finishArchive (that is Path A/B).
  try{
    if(localStorage.getItem("sa_phase2_complete")==="1" && localStorage.getItem("sa_started")==="1" && localStorage.getItem(DONE)!=="1"){
      begin(window.__saOriginalFinish || null);
    }
  }catch(_){}
  $("#reset")?.addEventListener("click",()=>{try{localStorage.removeItem(STORE);localStorage.removeItem(DONE);}catch(_){}});
})();
