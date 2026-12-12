/* Zaino in Spalla — sfide online: profilo, squadre, sfida della settimana, classifiche */
(function(){
"use strict";
const SB='https://lxmbtbdotdeqgpmyxcoe.supabase.co';
const KEY='sb_publishable_9nzNgWFYvZbX2RykHx5nwQ_ZcGSjpKt';
const PK=()=>'zaino_online_'+PL.cur;
const SITE='https://fandelfanta.github.io/zaino-in-spalla/';
let ME=null;
function loadMe(){ME=null;try{ME=JSON.parse(localStorage.getItem(PK())||'null')}catch(e){}}
loadMe();
const saveMe=()=>{try{ME?localStorage.setItem(PK(),JSON.stringify(ME)):localStorage.removeItem(PK())}catch(e){}};

async function rpc(fn,args){
 let r;try{r=await fetch(`${SB}/rest/v1/rpc/${fn}`,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(args||{})})}
 catch(e){const x=new Error('OFFLINE');throw x}
 const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch(e){}
 if(!r.ok){const x=new Error((j&&(j.message||j.hint))||('HTTP '+r.status));throw x}
 return j}
const auth=a=>Object.assign({p_id:ME.id,p_token:ME.token},a||{});
const ERR={OFFLINE:'Serve internet per le sfide 📶',PROFILO_NON_VALIDO:'Il tuo profilo non esiste più: creane uno nuovo.',CODICE_SBAGLIATO:'Codice sbagliato: controlla le lettere 🔍',
 SQUADRA_PIENA:'Questa squadra è al completo.',TENTATIVI_FINITI:'Hai già usato i 3 tentativi di questa settimana!',TROPPE_SQUADRE:'Hai già creato 5 squadre.',
 NON_SEI_NELLA_SQUADRA:'Non fai più parte di questa squadra.',TROPPI_DUELLI:'Hai lanciato tanti duelli oggi: riprova domani!',
 DUELLO_NON_VALIDO:'Questo duello non è più valido.',GIA_GIOCATO:'Hai già giocato questo duello.'};
function errMsg(e){const m=String(e&&e.message||'');for(const k in ERR)if(m.includes(k)){if(k==='PROFILO_NON_VALIDO'){ME=null;saveMe()}return ERR[k]}return 'Qualcosa non ha funzionato, riprova tra poco.'}

const AVATARS=['🦊','🐼','🐯','🦁','🐨','🐸','🐵','🦄','🐙','🐧','🦉','🐢','🐬','🦖','🐝','🦋','🐱','🐶','🐰','🐻','🐲','🦜','🐳','🦔'];
const THEMES=[
 {t:'Province d\'Italia',ico:'🧭',cfg:{w:'it',mode:'mista',area:'Tutta Italia'}},
 {t:'Nazioni d\'Europa',ico:'🌍',cfg:{w:'eu',mode:'nazioni',area:'-'}},
 {t:'Capitali d\'Europa',ico:'🏛️',cfg:{w:'eu',mode:'capitali',area:'-'}},
 {t:'Bandiere d\'Europa',ico:'🚩',cfg:{w:'eu',mode:'bandiere',area:'-'}},
 {t:'Nazioni del mondo',ico:'🌐',cfg:{w:'mo',mode:'nazioni',area:'Tutto il mondo',diff:'facile'}},
 {t:'Capitali del mondo',ico:'🏛️',cfg:{w:'mo',mode:'capitali',area:'Tutto il mondo',diff:'facile'}},
 {t:'Bandiere del mondo',ico:'🚩',cfg:{w:'mo',mode:'bandiere',area:'Tutto il mondo',diff:'facile'}},
 {t:'Italia fisica',ico:'⛰️',cfg:{w:'fi',mode:'fmista',area:'Tutto'}},
 {t:'Europa fisica',ico:'🏔️',cfg:{w:'fe',mode:'fmista',area:'Tutto'}},
 {t:'Africa fisica',ico:'🦁',cfg:{w:'fAF',mode:'fmista',area:'Tutto'}},
 {t:'Asia fisica',ico:'🐼',cfg:{w:'fAS',mode:'fmista',area:'Tutto'}},
 {t:'Nord America fisico',ico:'🗽',cfg:{w:'fNA',mode:'fmista',area:'Tutto'}},
 {t:'Sud America fisico',ico:'🦜',cfg:{w:'fSA',mode:'fmista',area:'Tutto'}},
 {t:'Oceania fisica',ico:'🦘',cfg:{w:'fOC',mode:'fmista',area:'Tutto'}},
 {t:'Storia antica',ico:'🏛️',cfg:{w:'st',mode:'quiz',area:'Tutto'}},
 {t:'Linea del tempo',ico:'⏳',cfg:{w:'st',mode:'tempo',area:'Tutto'}},
 {t:'Parole inglesi',ico:'💂',cfg:{w:'en',mode:'parole',area:'Tutto'}},
 {t:'Grammatica',ico:'🏷️',cfg:{w:'it',mode:'gram',area:'-'}},
 {t:'Calcolo veloce',ico:'⚡',cfg:{w:'ma',mode:'calc',area:'Tutto'}},
 {t:'Animali',ico:'🐾',cfg:{w:'sc',mode:'animali',area:'-'}}];
const NQ=12;
// fino alla settimana 50 del 2026 giravano 7 temi; dalla 51 girano tutti, partendo dall'Italia fisica
const themeOf=week=>{const y=parseInt(week,10)||0,w=parseInt(String(week).split('W')[1],10)||0;
 return y*100+w<202651?THEMES[w%7]:THEMES[ROT[(((y-2026)*53+w-51)%ROT.length+ROT.length)%ROT.length]]};
// ordine di rotazione: temi fisici alternati a quelli classici (indici di THEMES)
const ROT=[7,14,18,8,16,0,19,9,17,1,15,10,2,11,3,12,4,13,5,6];
const loadTh=th=>loadFor(th.cfg);
const mmss=ms=>{const s=Math.round((ms||0)/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const medal=i=>['🥇','🥈','🥉'][i]||`<span class="pos">${i+1}</span>`;

/* ---------- stile ---------- */
const css=document.createElement('style');css.textContent=`
.world.sfide{background:linear-gradient(150deg,#ffb238,#ff7a2f);width:100%;flex-direction:row;justify-content:center;gap:18px;padding:20px}
.world.sfide .wico{width:auto;height:auto;font-size:60px}
.world.sfide span.tx{display:flex;flex-direction:column;align-items:flex-start;text-align:left}
.sf-me{display:flex;align-items:center;gap:14px}
.sf-av{font-size:46px;width:72px;height:72px;border-radius:22px;background:#fff1d6;display:grid;place-items:center;flex:0 0 72px}
.sf-me b{font-size:24px}
.sf-week{background:linear-gradient(150deg,#5a8dff,#3a5fe0);color:#fff}
.sf-week h3{color:#fff;font-size:24px}
.sf-week p{margin:6px 0 12px;font-weight:700;opacity:.95}
.sf-best{display:inline-block;background:rgba(255,255,255,.2);padding:6px 12px;border-radius:12px;font-weight:900;margin:0 6px 10px 0}
.sf-list{display:flex;flex-direction:column;gap:10px}
.sf-squad{border:0;background:#f2f7ff;border-radius:18px;padding:14px;display:flex;align-items:center;gap:12px;text-align:left;box-shadow:0 4px 0 #d3dfec;font-weight:800;font-size:19px}
.sf-squad small{display:block;color:var(--soft);font-size:14px}
.sf-squad .go{margin-left:auto;font-size:22px}
.sf-input{width:100%;font:inherit;font-size:24px;font-weight:800;padding:14px 16px;border-radius:16px;border:3px solid #d3dfec;outline:none;text-align:center}
.sf-input:focus{border-color:var(--blue)}
.sf-avgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:8px;margin-top:10px}
.sf-avgrid button{border:0;font-size:36px;height:64px;border-radius:16px;background:#f2f7ff;box-shadow:0 3px 0 #d3dfec}
.sf-avgrid button.on{background:var(--yellow);box-shadow:0 3px 0 #d9a91d;transform:scale(1.06)}
.sf-gender{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.sf-gender button{border:0;padding:14px;border-radius:16px;background:#f2f7ff;font-weight:900;font-size:19px;box-shadow:0 3px 0 #d3dfec}
.sf-gender button.on{background:var(--yellow);box-shadow:0 3px 0 #d9a91d}
.sf-note{color:var(--soft);font-weight:700;font-size:15px;margin:8px 0 0}
.sf-err{background:#ffe9ec;color:#b3261e;border-radius:14px;padding:10px 14px;font-weight:800;margin-top:10px}
.sf-code{font-size:40px;font-weight:900;letter-spacing:6px;background:#fff7d1;border:3px dashed #e9c64a;border-radius:16px;padding:8px 16px;display:inline-block;margin:8px 0}
.sf-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px}
.sf-tabs button{border:0;padding:12px 6px;border-radius:14px;background:#eef4fb;font-weight:900;font-size:15px;box-shadow:0 3px 0 #d3dfec}
.sf-tabs button.on{background:var(--blue);color:#fff;box-shadow:0 3px 0 var(--blue2)}
.sf-podium{display:grid;grid-template-columns:1fr 1fr 1fr;align-items:end;gap:8px;margin:6px 0 14px;text-align:center}
.sf-podium div{background:#fff7d1;border-radius:16px 16px 6px 6px;padding:10px 4px;font-weight:900}
.sf-podium .a{font-size:40px;display:block}
.sf-podium .p1{min-height:150px;background:linear-gradient(#ffe27a,#ffcf3a)}.sf-podium .p2{min-height:120px;background:linear-gradient(#eef2f7,#c9d3df)}.sf-podium .p3{min-height:100px;background:linear-gradient(#f3d2b4,#e0a26a)}
.sf-podium small{display:block;font-size:14px;color:var(--ink);opacity:.8}
.sf-row{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;background:#f7faff;font-weight:800;font-size:18px}
.sf-row.me{background:#fff1d6;outline:3px solid #ffcf3a}
.sf-row .pos{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#e3ebf3;font-size:15px}
.sf-row .med{font-size:26px;width:34px;text-align:center}
.sf-row .av{font-size:28px}
.sf-row .val{margin-left:auto;font-weight:900;white-space:nowrap}
.sf-row .kick{border:0;background:none;font-size:18px;opacity:.5;padding:4px}
.sf-row.wait{opacity:.6}
.sf-champ{background:linear-gradient(150deg,#ffe27a,#ffbf3a);border-radius:18px;padding:12px 16px;font-weight:900;font-size:18px;display:flex;align-items:center;gap:12px;margin-bottom:12px}
.sf-champ .a{font-size:40px}
`;document.head.appendChild(css);

/* ---------- comuni ---------- */
function screen(title,back,body){
 app.innerHTML=`<div class="screen">${clouds()}<div class="wrap" style="z-index:1;max-width:760px">
  <div class="topnav"><button class="iconbtn" id="sfback">←</button><h2>${title}</h2></div><div id="sfbody">${body||'<div class="card" style="text-align:center">⏳ Un attimo…</div>'}</div></div></div>`;
 app.querySelector('#sfback').onclick=()=>{SFX.tap();back()};
 return app.querySelector('#sfbody')}
const errBox=m=>`<div class="sf-err">${esc(m)}</div>`;
function offlineCard(e){return `<div class="card" style="text-align:center"><div style="font-size:50px">📶</div><h3>${esc(errMsg(e))}</h3><button class="btn" id="sfretry">Riprova</button></div>`}
function wireRetry(fn){const b=app.querySelector('#sfretry');if(b)b.onclick=()=>{SFX.tap();fn()}}
async function share(code,name){
 const url=SITE+'?squadra='+code;const text=`Entra nella mia squadra "${name}" su Zaino in Spalla 🎒! Codice: ${code}`;
 try{if(navigator.share){await navigator.share({title:'Zaino in Spalla',text,url});return}}catch(e){return}
 try{await navigator.clipboard.writeText(text+' '+url);alert('Messaggio copiato! Incollalo su WhatsApp.')}catch(e){prompt('Copia questo messaggio:',text+' '+url)}}

/* ---------- profilo ---------- */
function profile(edit){
 let av=(ME&&ME.avatar)||SAVE.avatar||AVATARS[Math.random()*AVATARS.length|0],g=SAVE.g||'f';
 const b=screen(edit?'✏️ Il mio profilo':'🎒 Crea il tuo profilo',()=>edit?go(hub):go(home),`
  <div class="card"><h3>Come ti chiamano gli amici?</h3>
   <input class="sf-input" id="nick" maxlength="16" placeholder="Soprannome" value="${esc((ME&&ME.nick)||SAVE.name||'')}" autocomplete="off">
   <p class="sf-note">🔒 Usa un soprannome, non nome e cognome: lo vedranno gli altri giocatori della tua squadra.</p></div>
  <div class="card"><h3>Scegli il tuo animale</h3><div class="sf-avgrid">${AVATARS.map(a=>`<button data-a="${a}" class="${a===av?'on':''}">${a}</button>`).join('')}</div></div>
  <div class="card"><h3>Sei…</h3><div class="sf-gender"><button data-g="f" class="${g==='f'?'on':''}">👧 un'esploratrice</button><button data-g="m" class="${g==='m'?'on':''}">👦 un esploratore</button></div></div>
  <div id="sferr"></div>
  <div class="row"><button class="btn green" id="ok">${edit?'💾 Salva':'🚀 Iniziamo!'}</button></div>
  ${edit?'<div class="row" style="margin-top:22px"><button class="btn white small" id="del">🗑️ Cancella il mio profilo</button></div>':''}`);
 b.querySelectorAll('.sf-avgrid button').forEach(x=>x.onclick=()=>{SFX.tap();av=x.dataset.a;b.querySelectorAll('.sf-avgrid button').forEach(y=>y.classList.toggle('on',y===x))});
 b.querySelectorAll('.sf-gender button').forEach(x=>x.onclick=()=>{SFX.tap();g=x.dataset.g;b.querySelectorAll('.sf-gender button').forEach(y=>y.classList.toggle('on',y===x))});
 b.querySelector('#ok').onclick=async e=>{const nick=b.querySelector('#nick').value.trim();const er=b.querySelector('#sferr');
  if(nick.length<2){er.innerHTML=errBox('Scrivi almeno 2 lettere 🙂');return}
  e.target.disabled=true;
  try{if(edit){await rpc('update_profile',auth({p_nick:nick,p_avatar:av}));ME.nick=nick;ME.avatar=av}
   else{ME=await rpc('register',{p_nick:nick,p_avatar:av})}
   saveMe();SAVE.g=g;SAVE.name=nick;SAVE.avatar=av;save();SFX.ok();
   const pend=sessionStorage.getItem('zaino_join');if(pend){sessionStorage.removeItem('zaino_join');go(joinScreen,pend)}else go(hub)}
  catch(x){er.innerHTML=errBox(errMsg(x));e.target.disabled=false}};
 const d=b.querySelector('#del');if(d)d.onclick=async()=>{if(!confirm('Vuoi cancellare il profilo? Spariranno i tuoi punti dalle classifiche delle squadre.'))return;
  try{await rpc('delete_player',auth());ME=null;saveMe();go(home)}catch(x){b.querySelector('#sferr').innerHTML=errBox(errMsg(x))}};
}

/* ---------- pagina principale delle sfide ---------- */
async function hub(){
 if(!ME)return profile(false);
 const b=screen('🏆 Sfide',()=>go(home));
 let st,sq,du;
 try{[st,sq,du]=await Promise.all([rpc('weekly_status',auth()),rpc('my_squads',auth()),rpc('my_duels',auth())])}
 catch(e){if(!ME)return profile(false);b.innerHTML=offlineCard(e);wireRetry(()=>go(hub));return}
 const th=themeOf(st.week),left=st.max-st.used;
 const ends=new Date(st.ends);const days=Math.max(0,Math.ceil((ends-Date.now())/864e5));
 b.innerHTML=`
  <div class="card sf-me"><div class="sf-av">${esc(ME.avatar)}</div><div style="flex:1"><b>${esc(ME.nick)}</b><br><small style="color:var(--soft);font-weight:700">${rankT().ico} ${rankT().t}</small></div><button class="iconbtn" id="edit">✏️</button></div>
  <div class="card sf-week"><h3>${th.ico} Sfida della settimana: ${esc(th.t)}</h3>
   <p>${NQ} domande uguali per tutti. Hai 3 tentativi e conta il migliore. A parità di risposte giuste vince chi è più veloce. Si chiude ${days<=1?'stanotte a mezzanotte':`tra ${days} giorni`}.</p>
   ${st.best?`<span class="sf-best">⭐ Il tuo migliore: ${st.best.correct}/${st.best.total} in ${mmss(st.best.ms)}</span>`:''}
   <span class="sf-best">🎟️ Tentativi rimasti: ${left}</span><br>
   <button class="btn white" id="play" ${left<=0?'disabled style="opacity:.5"':''}>${left<=0?'Tentativi finiti, ci vediamo lunedì!':st.used?'🔁 Riprova la sfida':'▶️ Gioca la sfida!'}</button></div>
  ${duelCard(du,sq)}
  <div class="card"><h3>👫 Le mie squadre</h3><div class="sf-list">${sq.length?sq.map(s=>`<button class="sf-squad" data-id="${s.id}"><span style="font-size:30px">${s.owner?'🚩':'🏳️'}</span><span>${esc(s.name)}<small>${s.count} ${s.count==1?'giocatore':'giocatori'} · codice ${s.code}</small></span><span class="go">›</span></button>`).join('')
   :'<p class="sf-note" style="margin:0 0 6px">Non sei ancora in una squadra. Creane una e invita cugini e compagni, oppure entra con un codice!</p>'}</div>
   <div class="row" style="margin-top:12px"><button class="btn green small" id="new">➕ Crea una squadra</button><button class="btn small" id="join">🔑 Entra con un codice</button></div></div>`;
 b.querySelector('#edit').onclick=()=>{SFX.tap();go(profile,true)};
 const p=b.querySelector('#play');if(left>0)p.onclick=()=>startWeekly(p);
 b.querySelector('#new').onclick=()=>{SFX.tap();go(newSquad)};
 b.querySelector('#join').onclick=()=>{SFX.tap();go(joinScreen,'')};
 b.querySelectorAll('.sf-squad').forEach(x=>x.onclick=()=>{SFX.tap();go(board,x.dataset.id,'week')});
 b.querySelectorAll('[data-duel]').forEach(x=>x.onclick=()=>playDuel(x));
 const dg=b.querySelector('#duelgo');if(dg)dg.onclick=()=>{SFX.tap();sq.length===1?go(board,sq[0].id,'week'):b.querySelector('.sf-squad').scrollIntoView({behavior:'smooth'})};
}

/* ---------- duelli ---------- */
const DN=10;
function duelCard(du,sq){
 const row=d=>{const th=THEMES[d.theme]||THEMES[0];const who=`${esc(d.avatar)} ${esc(d.nick)}`;
  if(d.stato==='tocca')return `<div class="sf-row" style="background:#fff1d6"><span class="av">⚔️</span><span>${who} ti sfida!<small style="display:block;color:var(--soft);font-size:14px">${th.ico} ${esc(th.t)}</small></span><button class="btn green small" style="margin-left:auto" data-duel="${d.id}" data-th="${d.theme}">Gioca ▶</button></div>`;
  if(d.stato==='attesa')return `<div class="sf-row wait"><span class="av">⏳</span><span>Aspetti ${who}<small style="display:block;font-size:14px">${th.ico} ${esc(th.t)} · tu ${d.my_correct}/${DN}</small></span></div>`;
  if(d.stato==='scaduto')return `<div class="sf-row wait"><span class="av">⌛</span><span>Duello con ${who} non finito</span></div>`;
  const res=d.winner==='io'?'🏆 Hai vinto':d.winner==='altro'?'😅 Ha vinto':'🤝 Pareggio';
  return `<div class="sf-row ${d.winner==='io'?'me':''}"><span class="av">${d.winner==='io'?'🏆':d.winner==='altro'?'🥈':'🤝'}</span><span>${res} ${d.winner==='altro'?who:'contro '+who}<small style="display:block;color:var(--soft);font-size:14px">${th.ico} ${esc(th.t)}</small></span><span class="val">${d.my_correct} – ${d.his_correct}</span></div>`};
 const todo=du.filter(d=>d.stato==='tocca'),rest=du.filter(d=>d.stato!=='tocca').slice(0,6);
 return `<div class="card"><h3>⚔️ Duelli</h3><div class="sf-list">${todo.concat(rest).map(row).join('')||''}</div>
  <p class="sf-note" style="margin-top:${du.length?10:0}px">${sq.length?`Per sfidare qualcuno apri una squadra e tocca ⚔️ accanto al suo nome: ${DN} domande uguali per tutti e due, vince chi ne indovina di più (a parità, il più veloce).`:'Entra in una squadra per sfidare cugini e amici!'}</p>
  ${sq.length?'<div class="row" style="margin-top:10px"><button class="btn small" id="duelgo">⚔️ Sfida qualcuno</button></div>':''}</div>`}
function duelCfg(th,seed,ch){return Object.assign({diff:'medio',area:'-'},th.cfg,{n:DN,tries:1,seed,challenge:ch})}
async function playDuel(btn){btn.disabled=true;
 try{const d=await rpc('start_duel',auth({p_duel:+btn.dataset.duel}));const th=THEMES[d.theme]||THEMES[0];await loadTh(th);
  const c=duelCfg(th,d.seed,{type:'duel',id:d.id});go(gameFor(c),c)}
 catch(e){btn.disabled=false;alert(errMsg(e))}}
function duelNew(squad,to){
 const b=screen('⚔️ Nuovo duello',()=>go(board,squad,'week'),`<div class="card" style="text-align:center"><div style="font-size:54px">${esc(to.avatar)}</div><h3>Sfidi ${esc(to.nick)}!</h3>
  <p class="sf-note">Giochi tu per primo: ${DN} domande, una sola risposta per domanda. Poi tocca a ${esc(to.nick)} con le stesse domande.</p></div>
  <div class="card"><h3>Su cosa vi sfidate?</h3><div class="sf-list">${THEMES.map((th,i)=>`<button class="sf-squad" data-t="${i}"><span style="font-size:30px">${th.ico}</span><span>${esc(th.t)}</span><span class="go">›</span></button>`).join('')}</div><div id="sferr"></div></div>`);
 b.querySelectorAll('[data-t]').forEach(x=>x.onclick=async()=>{if(b.dataset.busy)return;b.dataset.busy=1;SFX.tap();
  try{const th=THEMES[+x.dataset.t];await loadTh(th);
   const d=await rpc('create_duel',auth({p_squad:squad,p_to:to.id,p_theme:+x.dataset.t}));
   const c=duelCfg(th,d.seed,{type:'duel',id:d.id,vs:to.nick});go(gameFor(c),c)}
  catch(e){delete b.dataset.busy;b.querySelector('#sferr').innerHTML=errBox(errMsg(e))}})}

async function startWeekly(btn){
 btn.disabled=true;
 try{const a=await rpc('start_weekly',auth());const th=themeOf(a.week);await loadTh(th);
  const c=Object.assign({diff:'medio',n:NQ,tries:1,seed:hashStr('zaino|'+a.week),challenge:{type:'weekly',attempt:a.attempt,week:a.week}},th.cfg);go(gameFor(c),c)}
 catch(e){btn.disabled=false;alert(errMsg(e))}}

/* ---------- squadre ---------- */
function newSquad(){
 const b=screen('➕ Nuova squadra',()=>go(hub),`<div class="card"><h3>Come si chiama la squadra?</h3>
  <input class="sf-input" id="nm" maxlength="24" placeholder="Es. I Cugini Viaggiatori" autocomplete="off"><div id="sferr"></div>
  <div class="row" style="margin-top:14px"><button class="btn green" id="ok">Crea la squadra</button></div></div>`);
 b.querySelector('#ok').onclick=async e=>{const n=b.querySelector('#nm').value.trim();if(n.length<2){b.querySelector('#sferr').innerHTML=errBox('Scrivi un nome di almeno 2 lettere');return}
  e.target.disabled=true;
  try{const s=await rpc('create_squad',auth({p_name:n}));SFX.win();confetti(80);
   b.innerHTML=`<div class="card" style="text-align:center"><div style="font-size:60px">🎉</div><h3>La squadra "${esc(s.name)}" è pronta!</h3>
    <p class="sf-note">Manda questo codice a cugini e compagni: con il codice entrano nella squadra.</p><div class="sf-code">${s.code}</div>
    <div class="row" style="margin-top:10px"><button class="btn green" id="sh">📤 Invita</button><button class="btn white" id="go">Vai alla squadra ›</button></div></div>`;
   b.querySelector('#sh').onclick=()=>share(s.code,s.name);b.querySelector('#go').onclick=()=>go(board,s.id,'week')}
  catch(x){e.target.disabled=false;b.querySelector('#sferr').innerHTML=errBox(errMsg(x))}};
}
function joinScreen(code){
 if(!ME){try{sessionStorage.setItem('zaino_join',code||'')}catch(e){}return profile(false)}
 const b=screen('🔑 Entra in una squadra',()=>go(hub),`<div class="card"><h3>Scrivi il codice della squadra</h3>
  <input class="sf-input" id="cd" maxlength="6" placeholder="ABC123" style="letter-spacing:6px;text-transform:uppercase" value="${esc(code||'')}" autocomplete="off"><div id="sferr"></div>
  <div class="row" style="margin-top:14px"><button class="btn green" id="ok">Entra!</button></div></div>`);
 const go2=async e=>{const c=b.querySelector('#cd').value.trim().toUpperCase();if(c.length!==6){b.querySelector('#sferr').innerHTML=errBox('Il codice ha 6 caratteri');return}
  e&&e.target&&(e.target.disabled=true);
  try{const s=await rpc('join_squad',auth({p_code:c}));SFX.win();go(board,s.id,'week')}
  catch(x){if(e&&e.target)e.target.disabled=false;b.querySelector('#sferr').innerHTML=errBox(errMsg(x))}};
 b.querySelector('#ok').onclick=go2;
}

async function board(id,tab){
 const b=screen('🏆 Classifica',()=>go(hub));
 let d;try{d=await rpc('squad_board',auth({p_squad:id}))}catch(e){b.innerHTML=offlineCard(e);wireRetry(()=>go(board,id,tab));return}
 app.querySelector('.topnav h2').textContent='👫 '+d.squad.name;
 const M=d.members;const th=themeOf(d.week);
 const lists={
  week:{t:'Sfida',sort:M.filter(m=>m.w_total!=null).sort((a,b)=>b.w_correct-a.w_correct||a.w_ms-b.w_ms),val:m=>`${m.w_correct}/${m.w_total} · ${mmss(m.w_ms)}`,
   wait:M.filter(m=>m.w_total==null),head:`${th.ico} ${esc(th.t)}`},
  xp:{t:'Punti settimana',sort:M.slice().sort((a,b)=>b.week_xp-a.week_xp),val:m=>`${m.week_xp} ⭐`,head:'Chi ha giocato di più questa settimana'},
  all:{t:'Di sempre',sort:M.slice().sort((a,b)=>b.crowns-a.crowns||(b.duels||0)-(a.duels||0)||b.total_xp-a.total_xp),val:m=>`${m.crowns?'👑×'+m.crowns+' · ':''}${m.duels?'⚔️×'+m.duels+' · ':''}${m.total_xp} ⭐`,head:'Corone 👑, duelli vinti ⚔️ e punti totali'}};
 const L=lists[tab]||lists.week;const s=L.sort;
 const pod=s.length>=2?`<div class="sf-podium">${[1,0,2].map(i=>s[i]?`<div class="p${i+1}"><span class="a">${esc(s[i].avatar)}</span>${['🥇','🥈','🥉'][i]} ${esc(s[i].nick)}<small>${L.val(s[i])}</small></div>`:'<div style="background:none"></div>').join('')}</div>`:'';
 const row=(m,i)=>`<div class="sf-row ${m.me?'me':''}"><span class="med">${i==null?'⏳':medal(i)}</span><span class="av">${esc(m.avatar)}</span><span>${esc(m.nick)}${m.owner?' <small style="color:var(--soft);font-size:13px">(capo)</small>':''}</span>
   <span class="val">${i==null?'non ha ancora giocato':L.val(m)}</span>${!m.me?`<button class="kick duel" data-to="${m.id}" title="Sfida a duello" style="opacity:1;font-size:22px">⚔️</button>`:''}${d.squad.owner&&!m.me?`<button class="kick" data-id="${m.id}" data-n="${esc(m.nick)}" title="Togli dalla squadra">✕</button>`:''}</div>`;
 b.innerHTML=`
  ${d.champion?`<div class="sf-champ"><span class="a">${esc(d.champion.avatar)}</span><span>👑 Campione della settimana scorsa:<br>${esc(d.champion.nick)} · ${d.champion.correct}/${d.champion.total} in ${mmss(d.champion.ms)}</span></div>`:''}
  <div class="card"><div class="sf-tabs">${Object.keys(lists).map(k=>`<button data-t="${k}" class="${lists[k]===L?'on':''}">${lists[k].t}</button>`).join('')}</div>
   <p class="sf-note" style="margin:0 0 10px;text-align:center">${L.head}</p>
   ${pod}<div class="sf-list">${s.map((m,i)=>row(m,i)).join('')}${(L.wait||[]).map(m=>row(m,null)).join('')}</div></div>
  <div class="card" style="text-align:center"><h3>Invita nella squadra</h3><div class="sf-code">${d.squad.code}</div><br>
   <button class="btn green" id="sh">📤 Manda il codice</button></div>
  <div class="row"><button class="btn white small" id="leave">🚪 Esci dalla squadra</button></div>`;
 b.querySelectorAll('.sf-tabs button').forEach(x=>x.onclick=()=>{SFX.tap();go(board,id,x.dataset.t)});
 b.querySelector('#sh').onclick=()=>share(d.squad.code,d.squad.name);
 b.querySelector('#leave').onclick=async()=>{if(!confirm(`Vuoi uscire dalla squadra "${d.squad.name}"?`))return;try{await rpc('leave_squad',auth({p_squad:id}));go(hub)}catch(e){alert(errMsg(e))}};
 b.querySelectorAll('.duel').forEach(x=>x.onclick=()=>{SFX.tap();const m=M.find(y=>y.id===x.dataset.to);go(duelNew,id,{id:m.id,nick:m.nick,avatar:m.avatar})});
 b.querySelectorAll('.kick:not(.duel)').forEach(x=>x.onclick=async()=>{if(!confirm(`Togliere ${x.dataset.n} dalla squadra?`))return;try{await rpc('kick_member',auth({p_squad:id,p_player:x.dataset.id}));go(board,id,tab)}catch(e){alert(errMsg(e))}});
}

/* ---------- fine di una sfida ---------- */
async function finish(G){
 const ch=G.cfg.challenge;if(CUR&&CUR.destroy)CUR.destroy();CUR=null;dragLayer.innerHTML='';
 addPts(G);save();
 const good=G.correct,tot=G.total;
 const b=screen('🏁 Sfida finita!',()=>go(hub),`<div class="card" style="text-align:center"><div style="font-size:60px">⏳</div><h3>Invio il risultato…</h3></div>`);
 let st=null,err=null;
 if(ch.type==='duel')return finishDuel(G,b);
 try{st=await rpc('finish_weekly',auth({p_attempt:ch.attempt,p_correct:good,p_total:tot,p_ms:G.ms}))}catch(e){err=e}
 xp(G);
 const isBest=st&&st.best&&st.best.correct===good&&st.best.ms===G.ms;
 b.innerHTML=`<div class="card" style="text-align:center">${mascot(good>=tot*.6?'happy':'sad',110)}
   <div class="bigscore" style="color:var(--ink);text-shadow:none">${good}/${tot}</div>
   <p style="font-size:20px;font-weight:800;margin:4px 0">risposte giuste in ${mmss(G.ms)}</p>
   ${isBest?'<div class="record">🏅 È il tuo miglior risultato della settimana!</div>':''}
   ${st?`<p class="sf-note">Tentativi rimasti: ${st.max-st.used}</p>`:''}
   ${err?errBox(errMsg(err)+' Il risultato non è stato salvato.'):''}
   ${G.missed.length?`<div class="review" style="box-shadow:none;margin:10px auto 0"><h3>📚 Da ripassare</h3><div class="chips" style="justify-content:center">${uniq(G.missed).map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</div></div>`:''}
   <div class="row" style="margin-top:14px"><button class="btn green" id="cl">🏆 Guarda le classifiche</button></div></div>`;
 if(good>=tot*.75){SFX.win();confetti()}
 b.querySelector('#cl').onclick=()=>go(hub);
}

async function finishDuel(G,b){
 const ch=G.cfg.challenge,good=G.correct,tot=G.total;let r=null,err=null;
 try{r=await rpc('finish_duel',auth({p_duel:ch.id,p_correct:good,p_total:tot,p_ms:G.ms}))}catch(e){err=e}
 xp(G);
 const title=!r?'':!r.done?`Ora tocca a ${esc(ch.vs||'chi hai sfidato')}! ⏳`:r.winner==='io'?'🏆 Hai vinto il duello!':r.winner==='altro'?'😅 Questa volta hai perso… rivincita?':'🤝 Pareggio perfetto!';
 b.innerHTML=`<div class="card" style="text-align:center">${mascot(!r||r.winner!=='altro'?'happy':'sad',110)}
   <div class="bigscore" style="color:var(--ink);text-shadow:none">${good}/${tot}</div>
   <p style="font-size:20px;font-weight:800;margin:4px 0">risposte giuste in ${mmss(G.ms)}</p>
   ${r?`<h3 style="font-size:24px;margin:10px 0">${title}</h3>`:''}${r&&!r.done?'<p class="sf-note">Vedrai il risultato nella pagina Sfide appena avrà giocato.</p>':''}
   ${err?errBox(errMsg(err)+' Il risultato non è stato salvato.'):''}
   ${G.missed.length?`<div class="review" style="box-shadow:none;margin:10px auto 0"><h3>📚 Da ripassare</h3><div class="chips" style="justify-content:center">${uniq(G.missed).map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</div></div>`:''}
   <div class="row" style="margin-top:14px"><button class="btn green" id="cl">⚔️ Torna alle sfide</button></div></div>`;
 if(r&&r.winner==='io'){SFX.win();confetti()}
 b.querySelector('#cl').onclick=()=>go(hub)}

function xp(G){if(!ME||!G.score)return;rpc('add_xp',auth({p_points:Math.round(G.score),p_mode:G.cfg.w+'/'+G.cfg.mode})).catch(()=>{})}

window.SFIDE={
 home:hub,finish,xp,reload:loadMe,
 homeCard(){if(ME)setTimeout(()=>rpc('my_duels',auth()).then(du=>{const n=du.filter(d=>d.stato==='tocca').length,el=document.getElementById('sfcard');if(n&&el)el.innerHTML=`<b style="background:#fff;color:#e0435a;border-radius:99px;padding:2px 10px">⚔️ ${n} ${n==1?'duello ti aspetta':'duelli ti aspettano'}!</b>`}).catch(()=>{}),50);
  return `<button class="world sfide" onclick="SFX.tap();go(SFIDE.home)"><span class="wico">🏆</span><span class="tx"><b>Sfide</b><small id="sfcard">${ME?esc(ME.avatar+' '+ME.nick)+' · squadre, duelli e classifiche':'Gioca con cugini e amici!'}</small></span></button>`}
};

/* link di invito: ?squadra=CODICE */
window.addEventListener('load',()=>{const c=new URLSearchParams(location.search).get('squadra');
 if(c){history.replaceState(null,'',location.pathname);go(joinScreen,c.toUpperCase().slice(0,6))}});
})();
