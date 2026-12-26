/* SELF / ARCHIVE — Phase 2 extension
   Load this file AFTER the original page's main <script> block.
   Updated: full-length audio, 6 choices, randomized clip segments.
*/
(() => {
  "use strict";
  const $ = (s, root=document) => root.querySelector(s);
  const ANSWER_B = 'Will Wood - Big Fat Bitchie’s Blueberry Pie, Christmas Tree, and Recreational Jell-O Emporium a.K.a. “Mr. Boy Is on the Roof Again” (From “B.F.B.\'s B-Sides Bagel Batches, Marsh-Mallows, & Barsh-Mallows)';
  // Pool of all song titles used for generating 6-choice distractors
  const titlePool = [
    "He’ll Use Me for His Needle Show",
    "The Rhumba of Death",
    "Under a Monochromatic Sky",
    "Venetian Blind Man",
    "1fish2fish",
    "The Better to Eat You With",
    "Mr. Fregoli and the Diathesis-Stress Supermodel",
    "You Liked This",
    "Destroy to Enjoy",
    "Ferryman",
    "The First Step",
    "Dr. Sunshine Is Dead",
    "Suburbia Overture",
    "BlackBoxWarrior - OKULTRA"
  ];
  const tracks = [
    {title:"He’ll Use Me for His Needle Show", accept:["He’ll Use Me for His Needle Show","Needle Show","He'll Use Me for His Needle Show"], clip:null},
    {title:"The Rhumba of Death", accept:["The Rhumba of Death","Rhumba of Death"], clip:null},
    {title:"Under a Monochromatic Sky", accept:["Under a Monochromatic Sky","Monochromatic Sky"], clip:null},
    {title:"Venetian Blind Man", accept:["Venetian Blind Man"], clip:null},
    {title:"1fish2fish", accept:["1fish2fish","One Fish Two Fish"], clip:null},
    {title:"The Better to Eat You With", accept:["The Better to Eat You With","Better to Eat You With"], clip:null},
    {title:"Mr. Fregoli and the Diathesis-Stress Supermodel, Or: How I Learned to Stop Worrying and Love the Con (An Untitled Track)", accept:["Mr. Fregoli","Mr. Fregoli and the Diathesis-Stress Supermodel","An Untitled Track"], clip:null},
    {title:"You Liked This", accept:["You Liked This","Okay, Computer!"], clip:null},
    {title:"Destroy to Enjoy", accept:["Destroy to Enjoy"], clip:null, bonus:true},
    {title:"Ferryman", accept:["Ferryman"], clip:null}
  ];
  const CLIP_SECONDS = 12; // length of randomized audio segment
  const stateKey = "sa_phase2_state";
  const completeKey = "sa_phase2_complete";
  let state = {route:null, index:0, score:0, plays:0, answers:[], bonus:false, clipStarts:{}};
  try { const saved=JSON.parse(localStorage.getItem(stateKey)||"null"); if(saved) state={...state,...saved}; } catch(_){}
  const originalFinish = window.finishArchive;
  let phase2Shown = false;

  // Fisher-Yates shuffle
  function shuffle(arr){
    const a=arr.slice();
    for(let i=a.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }

  // Build 6 choices: correct title + 5 random distractors from pool
  function buildChoices(correctTitle){
    const distractors = titlePool.filter(t => t !== correctTitle && !correctTitle.startsWith(t) && !t.startsWith(correctTitle.split(",")[0]));
    const picked = shuffle(distractors).slice(0,5);
    // Prefer short display name for long titles
    let displayCorrect = correctTitle;
    if(correctTitle.startsWith("Mr. Fregoli")) displayCorrect = "Mr. Fregoli and the Diathesis-Stress Supermodel";
    return shuffle([displayCorrect, ...picked]);
  }

  const style = document.createElement("style");
  style.textContent = `
  #phase2{position:fixed;inset:0;z-index:75;overflow:auto;background:radial-gradient(circle at 50% 0%,#20104c,#070414 72%);color:#f6f1e6;padding:clamp(18px,5vw,42px);display:flex;align-items:center;justify-content:center}
  #phase2.hidden{display:none!important} #phase2 .p2-card{width:min(720px,100%);margin:auto;border:1px solid #51458a;background:rgba(18,13,48,.96);padding:clamp(20px,5vw,38px);box-shadow:8px 8px 0 rgba(0,229,255,.16)}
  #phase2 .p2-kicker{font:11px/1.5 'DM Mono',monospace;letter-spacing:.18em;color:#00e5ff;text-transform:uppercase}
  #phase2 h2{font:700 clamp(2rem,8vw,4rem)/.98 'Space Grotesk',sans-serif;letter-spacing:-.07em;margin:12px 0}
  #phase2 p{color:#cfc9ee} #phase2 .p2-btn{min-height:48px;padding:12px 16px;border:1px solid #00e5ff;background:#00e5ff;color:#10082a;font:500 12px 'DM Mono',monospace;letter-spacing:.1em;text-transform:uppercase;cursor:pointer}
  #phase2 .p2-btn.alt{background:transparent;color:#f6f1e6;border-color:#51458a}
  #phase2 .p2-btn:disabled{opacity:.35;cursor:not-allowed}
  #phase2 .p2-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:24px}
  #phase2 .p2-choice{min-height:64px;padding:14px;text-align:left;background:#100b2b;color:#f6f1e6;border:1px solid #51458a;cursor:pointer;font:13px/1.45 'DM Mono',monospace}
  #phase2 .p2-choice.selected{border-color:#ffd600;background:#30234a;box-shadow:inset 0 0 0 1px #ffd600}
  #phase2 .p2-choice:disabled{opacity:.65;cursor:default}
  #phase2 .p2-audio{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:22px 0;padding:16px;border:1px solid #51458a;background:#0b0820}
  #phase2 .p2-input{width:100%;min-height:54px;margin:14px 0;padding:12px;background:#08051b;border:1px solid #7165a8;color:#fff;font:14px/1.5 'DM Mono',monospace}
  #phase2 .p2-feedback{min-height:28px;color:#ffd600;margin-top:12px}
  #phase2 .p2-small{font:11px/1.7 'DM Mono',monospace;color:#9a93c0}
  #phase2 .p2-score{font:500 12px 'DM Mono',monospace;color:#6dff5a;letter-spacing:.12em}
  #phase2 .p2-rule{border:0;border-top:1px solid #352c68;margin:22px 0}
  @media(max-width:520px){#phase2 .p2-grid{grid-template-columns:1fr}}
  `;
  document.head.appendChild(style);
  const overlay=document.createElement("div");
  overlay.id="phase2"; overlay.className="hidden"; overlay.setAttribute("role","dialog"); overlay.setAttribute("aria-modal","true");
  document.body.appendChild(overlay);

  function save(){ try{localStorage.setItem(stateKey,JSON.stringify(state));}catch(_){} }
  function show(html){ overlay.innerHTML=`<div class="p2-card">${html}</div>`; overlay.classList.remove("hidden"); }
  function hide(){ overlay.classList.add("hidden"); }
  function startHijack(){
    if(phase2Shown)return;
    phase2Shown=true;
    $("#final")?.classList.add("hidden");
    show(`<div class="p2-kicker">UNKNOWN PROCESS // SECONDARY OVERRIDE</div>
      <h2>NOT BAD.<br>NOT BAD AT ALL.</h2>
      <p>Ten fragments recovered. I’ll admit, you did better than expected.</p>
      <p>But the archive kept one final assessment. Two routes remain. Choose carefully.</p>
      <hr class="p2-rule">
      <div class="p2-grid">
        <button class="p2-choice" id="p2PathA"><strong>PATH A</strong><br><br>10 MULTIPLE-CHOICE QUESTIONS<br><span class="p2-small">Six choices. Randomized audio segments.</span></button>
        <button class="p2-choice" id="p2PathB"><strong>PATH B</strong><br><br>ONE WRITTEN SONG<br><span class="p2-small">One title. No choices. Exact answer.</span></button>
      </div>
      <p class="p2-small">BOTH ROUTES LEAD TO THE SAME FINAL RECORD.</p>`);
    $("#p2PathA").onclick=()=>{state.route="A";state.index=0;state.score=0;state.plays=0;state.answers=[];state.clipStarts={};save();renderA();};
    $("#p2PathB").onclick=()=>{state.route="B";save();renderB();};
  }
  function renderA(){
    const i=state.index, t=tracks[i];
    if(i>=tracks.length){renderAScore();return;}
    // Generate (or reuse) 6 shuffled choices for this track
    if(!t._choices) t._choices = buildChoices(t.title);
    const opts=t._choices.map((x,n)=>`<button class="p2-choice" data-opt="${n}">${String.fromCharCode(65+n)}. ${x}</button>`).join("");
    show(`<div class="p2-kicker">PATH A // AUDIO IDENTIFICATION</div>
      <div class="p2-score">QUESTION ${String(i+1).padStart(2,"0")} / 10 &nbsp; · &nbsp; SCORE ${state.score} / 20${state.bonus? " + BONUS":""}</div>
      <h2>Identify the recording.</h2>
      <p>A random ${CLIP_SECONDS}-second segment will play. You may play twice. Correct on first listen = 2 pts; after replay = 1 pt.</p>
      <div class="p2-audio"><button class="p2-btn" id="p2Play">${state.plays===0?"Play clip":"Replay clip"} (${state.plays}/2)</button><span class="p2-small">TRACK ${String(i+1).padStart(2,"0")} · randomized segment</span><audio id="p2Audio" preload="metadata" src="audio/track${String(i+1).padStart(2,"0")}.mp3"></audio></div>
      <div class="p2-grid">${opts}</div>
      <div class="p2-feedback" id="p2Feedback" aria-live="polite"></div>
      <button class="p2-btn" id="p2Submit" disabled>Lock answer</button>
      <p class="p2-small">No hints. The archive is listening.</p>`);
    let selected=null;
    const audio=$("#p2Audio");
    let stopTimer=null;
    function stopClip(){ if(stopTimer){clearTimeout(stopTimer);stopTimer=null;} try{audio.pause();}catch(_){} }
    $("#p2Play").onclick=async()=>{
      if(state.plays>=2)return;
      state.plays++;save();
      $("#p2Play").textContent=`Replay clip (${state.plays}/2)`;
      if(state.plays>=2)$("#p2Play").disabled=true;
      try{
        // Ensure metadata is available so we can seek into the full track
        if(!(audio.duration > 0)){
          audio.load();
          await new Promise((res)=>{
            const done=()=>{audio.removeEventListener("loadedmetadata",done);audio.removeEventListener("error",done);res();};
            audio.addEventListener("loadedmetadata",done);
            audio.addEventListener("error",done);
            setTimeout(done,4000);
          });
        }
        const dur = (audio.duration && isFinite(audio.duration)) ? audio.duration : 180;
        // Pick / reuse a random start time (leave room for the clip)
        const maxStart = Math.max(5, dur - CLIP_SECONDS - 5);
        if(state.clipStarts[i] === undefined){
          state.clipStarts[i] = 5 + Math.random() * Math.max(1, maxStart - 5);
          save();
        }
        const start = state.clipStarts[i];
        stopClip();
        // Seek, then play once the browser has reached the target time
        await new Promise((res)=>{
          const onSeeked=()=>{audio.removeEventListener("seeked",onSeeked);res();};
          audio.addEventListener("seeked",onSeeked);
          try{ audio.currentTime = start; }catch(_){ res(); }
          setTimeout(res,800);
        });
        await audio.play();
        stopTimer = setTimeout(()=>{ try{audio.pause();}catch(_){} }, CLIP_SECONDS * 1000);
      }catch(e){
        $("#p2Feedback").textContent="Audio could not play. Check that the audio folder is beside this page.";
      }
    };
    // Clean up timer when leaving
    overlay.addEventListener("click", e => { if(e.target.id==="p2Submit" || e.target.dataset.opt !== undefined) stopClip(); }, {once:false});
    overlay.querySelectorAll("[data-opt]").forEach(b=>b.onclick=()=>{
      selected=Number(b.dataset.opt);
      overlay.querySelectorAll("[data-opt]").forEach(x=>x.classList.toggle("selected",x===b));
      $("#p2Submit").disabled=state.plays===0;
    });
    $("#p2Submit").onclick=()=>{
      if(selected===null||state.plays===0)return;
      stopClip();
      const chosen = t._choices[selected];
      const correct = chosen === t.title ||
                      t.accept.some(a => chosen === a || chosen.startsWith(a) || a.startsWith(chosen)) ||
                      (t.title.startsWith("Mr. Fregoli") && chosen.startsWith("Mr. Fregoli"));
      if(correct){
        const earned=state.plays===1?2:1;state.score+=earned;
        state.answers.push({track:i+1,correct:true,points:earned});save();
        if(t.bonus){
          show(`<div class="p2-kicker">TRACK 09 // BONUS FRAGMENT</div><h2>Correct.</h2><p>One extra point: what is unusual about this track?</p><button class="p2-choice" id="p2Bonus">It is the hidden outro.</button><button class="p2-btn alt" id="p2NoBonus">Continue without bonus</button>`);
          $("#p2Bonus").onclick=()=>{state.score++;state.bonus=true;save();nextA();};
          $("#p2NoBonus").onclick=nextA;
        } else nextA();
      } else {
        state.answers.push({track:i+1,correct:false,points:0});save();
        $("#p2Feedback").textContent="Incorrect. The answer is locked. Moving on.";
        $("#p2Submit").disabled=true;
        overlay.querySelectorAll("[data-opt]").forEach(x=>x.disabled=true);
        setTimeout(nextA,1300);
      }
    };
  }
  function nextA(){state.index++;state.plays=0;save();renderA();}
  function renderAScore(){
    const s=state.score;
    const rank=s>=17?"CERTIFIED TOP 0.1% WILL WOOD DEMON":s>=12?"LEGIT TOP 4% GLOBAL FAN":s>=7?"SOLID TAPEWORMS ENJOYER":"STRICTLY MAIN-ALBUM LISTENER";
    show(`<div class="p2-kicker">PATH A // ASSESSMENT COMPLETE</div><h2>${s} POINTS</h2><p class="p2-small">OUT OF 20 + ${state.bonus?"1 BONUS POINT":"BONUS AVAILABLE ON TRACK 09"}</p><h3>${rank}</h3><p>Ten recordings evaluated. Your result has been archived.</p><button class="p2-btn" id="p2Finish">Continue</button>`);
    $("#p2Finish").onclick=complete;
  }
  function renderB(){
    show(`<div class="p2-kicker">PATH B // WRITTEN IDENTIFICATION</div><h2>One song.</h2>
      <p>Listen to the recording, then enter the complete answer exactly as provided in the archive's catalogue. Include the artist and album information.</p>
      <div class="p2-audio" style="display:block">
        <div class="p2-small" style="margin-bottom:10px">TRACK 11 // ORIGINAL RECORDING</div>
        <audio id="p2Track11" controls preload="metadata" style="display:block;width:100%;max-width:100%" src="audio/track11.mp3">
          Your browser does not support audio playback.
        </audio>
      </div>
      <input class="p2-input" id="p2Written" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Enter the complete title, artist and album…">
      <button class="p2-btn" id="p2WrittenSubmit">Submit final answer</button>
      <div class="p2-feedback" id="p2WrittenFeedback" aria-live="polite"></div>
      <p class="p2-small">Exact full text required. Capitalization is ignored; wording and punctuation must match.</p>`);
    $("#p2WrittenSubmit").onclick=()=>{
      const v=$("#p2Written").value.normalize("NFC").trim().replace(/\s+/g," ").toLocaleLowerCase();
      const a=ANSWER_B.normalize("NFC").trim().replace(/\s+/g," ").toLocaleLowerCase();
      if(v===a){$("#p2WrittenFeedback").textContent="MATCH CONFIRMED.";setTimeout(complete,900);}
      else $("#p2WrittenFeedback").textContent="NO MATCH. THE COMPLETE CATALOGUE ENTRY IS REQUIRED.";
    };
    $("#p2Written").addEventListener("keydown",e=>{if(e.key==="Enter")$("#p2WrittenSubmit").click();});
  }
  function complete(){
    state.route=null;save();
    try{localStorage.setItem(completeKey,"1");}catch(_){}
    hide();
    // Prefer Phase 3/4 examination when available; fall through to the original ending otherwise.
    if(typeof window.startPhase3==="function") window.startPhase3(window.__saOriginalFinish || originalFinish);
    else if(typeof (window.__saOriginalFinish || originalFinish)==="function") (window.__saOriginalFinish || originalFinish)();
    else { $("#final")?.classList.remove("hidden"); }
  }
  // Preserve the real ending function before we overwrite the global hook.
  // Phase 3/4 (and any resume-after-refresh path) must call this, not startHijack.
  window.__saOriginalFinish = originalFinish || window.__saOriginalFinish || null;
  // Replace the original completion hook: the old ending now waits until a route is complete.
  window.finishArchive = startHijack;
  // Reset the phase-two progress along with the original reset button.
  $("#reset")?.addEventListener("click",()=>{try{localStorage.removeItem(stateKey);localStorage.removeItem(completeKey);localStorage.removeItem("sa_exam_state_v1");localStorage.removeItem("sa_exam_complete_v1");}catch(_){}});
  // If the original page already restored question 10 before this extension loaded,
  // suppress the old recovery overlay and show the new branch instead.
  if($("#recovery") && !$("#recovery").classList.contains("hidden")){
    $("#recovery").classList.add("hidden");
    const black=$("#endingBlackout"); if(black)black.remove();
    document.body.style.overflow="";
  }
  // Only start Path A/B if Phase 2 is incomplete AND Phase 3/4 is not already finished.
  try {
    const p2done = localStorage.getItem("sa_phase2_complete")==="1";
    const examDone = localStorage.getItem("sa_exam_complete_v1")==="1";
    if(!p2done && !examDone && localStorage.getItem("sa_started")==="1" && Number(localStorage.getItem("sa_progress"))>=10) startHijack();
  } catch(_) {}
})();
