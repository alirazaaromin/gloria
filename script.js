/* ========== Ali 💙🩷 Gloria ========== */

/* ⚙️ The day we started talking */
const ANNIVERSARY = "2025-11-08";

/* ---------- Floating hearts ---------- */
(function hearts(){
  const box = document.getElementById('hearts');
  const emojis = ['💗','💙','🩷','💕','🌸','✨'];
  for(let i=0;i<22;i++){
    const s = document.createElement('span');
    s.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    s.style.left = Math.random()*100 + 'vw';
    s.style.fontSize = (12 + Math.random()*18) + 'px';
    s.style.animationDuration = (12 + Math.random()*18) + 's';
    s.style.animationDelay = (-Math.random()*20) + 's';
    box.appendChild(s);
  }
})();

/* ---------- Navigation ---------- */
function go(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({top:0,behavior:'smooth'});
}

/* ---------- Clocks ---------- */
function fmtTime(d){
  return d.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit',hour12:true,timeZone:d._tz});
}
function fmtDate(d){
  return d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',timeZone:d._tz});
}
function zoned(tz){
  const d = new Date();
  d._tz = tz;
  return d;
}
function tick(){
  const hk = zoned('Asia/Hong_Kong');
  const ph = zoned('Asia/Manila');
  document.getElementById('timeHK').textContent = fmtTime(hk);
  document.getElementById('timePH').textContent = fmtTime(ph);
  document.getElementById('dateHK').textContent = fmtDate(hk) + ' • Tsing Yi';
  document.getElementById('datePH').textContent = fmtDate(ph) + ' • Alcala';
}
setInterval(tick,1000); tick();

/* ---------- Days together ---------- */
(function days(){
  const start = new Date(ANNIVERSARY + "T00:00:00");
  const diff = Math.floor((Date.now() - start.getTime())/86400000);
  const tag = document.getElementById('daysTag');
  if(diff >= 0){
    tag.innerHTML = `💗 Day <b>${diff}</b> of knowing you (since Nov 8)`;
  } else {
    tag.innerHTML = `💗 ${Math.abs(diff)} days until Day 1 💗`;
  }
})();

/* ---------- Countdowns ---------- */
function daysUntil(month, day){
  const now = new Date();
  let year = now.getFullYear();
  let target = new Date(year, month-1, day);
  // normalize to midnight
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if(target < today) target = new Date(year+1, month-1, day);
  return Math.round((target - today) / 86400000);
}
function monthsaryDays(){
  const start = new Date(ANNIVERSARY + "T00:00:00");
  const now = new Date();
  let next = new Date(now.getFullYear(), now.getMonth(), start.getDate());
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if(next < today) next = new Date(now.getFullYear(), now.getMonth()+1, start.getDate());
  return Math.round((next - today) / 86400000);
}
(function renderCountdowns(){
  const items = [
    { emoji:'🎄', label:'Christmas',     days: daysUntil(12,25) },
    { emoji:'💘', label:"Valentine's",   days: daysUntil(2,14)  },
    { emoji:'💗', label:'Monthsary',     days: monthsaryDays()  },
    { emoji:'🎆', label:'New Year',      days: daysUntil(1,1)   },
  ];
  const g = document.getElementById('cdGrid');
  g.innerHTML = items.map(i=>`
    <div class="cd">
      <div class="cd-em">${i.emoji}</div>
      <div class="cd-num">${i.days}</div>
      <div class="cd-lbl">${i.days===1?'day':'days'} to<br/>${i.label}</div>
    </div>`).join('');
})();

/* ---------- Daily notes ---------- */
const NOTES = [
  "Gloria, kahit malayo, ikaw pa rin ang unang iniisip ko pagkagising. 💗",
  "Gloria, you make Hong Kong feel smaller and the Philippines feel closer.",
  "Pinapangako ko, Gloria: I'll keep choosing you, every single day. 💙",
  "Gloria, you're the sweetest notification my phone has ever received. 📱🩷",
  "If hearts had passports, mine would live in Alcala with you, Gloria.",
  "Gloria, remember: distance is just a number, pero tayo? forever.",
  "Somewhere in the Philippines, the most beautiful girl is reading this. Hi, Gloria. 🥰",
  "Ikaw ang paborito kong tao sa buong mundo, Gloria. Walang kapantay.",
  "One day, no more screens. Just you, me, and no goodbyes. ✈️💗",
  "You're not just my girlfriend, Gloria — you're my home.",
  "I fall in love with you a little more each day, Gloria. Even on the hard ones.",
  "Kahit anong mangyari, Gloria, lagi kitang pipiliin. Promise. 💙🩷"
];
function newNote(){
  const i = Math.floor(Math.random()*NOTES.length);
  document.getElementById('dailyNote').textContent = NOTES[i];
}
(function todayNote(){
  const day = Math.floor(Date.now()/86400000);
  document.getElementById('dailyNote').textContent = NOTES[day % NOTES.length];
})();

/* ---------- Mood ---------- */
const MOOD_REPLIES = {
  happy: "Yay, Gloria! Your smile is my favorite sight in the world 😊💗",
  love:  "I feel it too, Gloria. Minamahal kita nang sobra-sobra. 🥰",
  miss:  "Miss na miss din kita, Gloria. Soon, no more goodbyes. 🥲✈️",
  sad:   "Okay lang, Gloria. Cry it out. I'm right here. Try Our Story page 💙",
  tired: "Rest, Gloria. I'll watch over your dreams from Tsing Yi 🌙"
};
function mood(k){
  document.getElementById('moodReply').textContent = MOOD_REPLIES[k];
}

/* ---------- OPEN WHEN (Tagalog) ---------- */
const LETTERS = [
  { title:"Buksan kapag namimiss mo ako",
    body:"Gloria, kung binubuksan mo 'to, ibig sabihin miss na miss mo na 'ko. Alam mo ba? Ganun din ako sa'yo — araw-araw. Pumikit ka saglit, hingang malalim... yan, parang yakap ko yan, galing pa Tsing Yi. 💙"},
  { title:"Buksan kapag malungkot ka",
    body:"Gloria, okay lang maiyak. Hindi ka mahina, tao ka lang na may puso. Pero tandaan mo: may isang lalaki sa Hong Kong na handang gawin ang lahat para lang mapangiti ka. Ikaw ang reason ko. Mahal kita. 🩷"},
  { title:"Buksan kapag 'di ka makatulog",
    body:"Hoy Gloria, matulog ka na, haha. Pero kung gising ka talaga, isipin mo 'ko. Imagine na nakayakap ako sa'yo, hinihimas-himas ang buhok mo, bumubulong na 'you're safe, Gloria.' Goodnight, aking mundo. 🌙"},
  { title:"Buksan kapag kailangan mo ng tawa",
    body:"Reminder, Gloria: ikaw yung tao na natatawa sa sariling joke BAGO pa tapusin. At ako? Natutuwa lang na makita kang ganyan ka-saya. Ngiti mo = araw ko. Haha, corny 'no? Deal with it. 😆💗"},
  { title:"Buksan sa monthsary natin",
    body:"Happy monthsary, Gloria! Isa na namang buwan ng pagmamahalan, kahit malayo. Proud ako sa'tin. Salamat sa pagpili sa'kin kahit mahirap. Forever tayo, okay? 💙🩷"},
  { title:"Buksan kapag nag-aalinlangan ka",
    body:"Gloria, pakinggan mo 'ko: ikaw ang pinili ko, pinipili, at pipiliin. Walang distansya, walang oras, walang bagay ang magpapabago nun. You are enough. More than enough. Ikaw na ikaw. 💗"},
  { title:"Buksan kapag may masamang araw ka",
    body:"Sorry, Gloria, na hindi ako diyan para yakapin ka. Pero narito ako, laging nakikinig. Kwento mo lahat sa'kin mamaya, ha? For now: huminga, uminom ng tubig, at alalahanin — minamahal ka ng isang tao nang buong-buo. 🫂"},
  { title:"Buksan kapag namimiss mo ang pamilya",
    body:"Alam kong mahirap, Gloria. Ang lapit mo sa kanila, parang ako rin naman. Pero ang pagmamahal mo sa pamilya mo? Isa sa mga rason kung bakit kita minahal. Pwede kang umiyak, tawagan natin sila sabay. 💗"},
  { title:"Buksan kapag ulan sa Alcala",
    body:"Ulan diyan, Gloria? Sana nasa tabi mo lang ako, may kape, may kumot, may tahimik na music. Someday soon. Promise. For now, imagine mo — nakayakap tayo, nakikinig sa ulan. 🌧️💙"},
  { title:"Buksan bago ang video call natin",
    body:"Excited na ako makita ka, Gloria! Ayusin mo kahit ano — hindi ko pansin kasi ang ganda mo palagi. Prepare ka, kakantahin kita ulit haha. See you in a few, love of my life. 📱💗"}
];

(function renderEnv(){
  const grid = document.getElementById('envGrid');
  const emojis = ['💗','🥺','🌙','😆','💙','🫂','☔','🌸','📱','💌'];
  LETTERS.forEach((l,i)=>{
    const el = document.createElement('div');
    el.className = 'envelope';
    el.innerHTML = `<div class="em">${emojis[i%emojis.length]}</div><div class="lbl">${l.title}</div>`;
    el.onclick = ()=>openLetter(i);
    grid.appendChild(el);
  });
})();

function openLetter(i){
  document.getElementById('letterTitle').textContent = LETTERS[i].title;
  document.getElementById('letterBody').textContent = LETTERS[i].body;
  document.getElementById('letterOverlay').classList.add('open');
}
function closeLetter(e){
  if(e && e.target.closest && e.target.closest('.letter') && e.type!=='click') return;
  document.getElementById('letterOverlay').classList.remove('open');
}

/* ---------- Storybook ---------- */
const STORY = [
  { art:"✨", text:"Noong una, dalawa lang kami — magkalayo, magkaibang bansa. Pero ang puso, alam na niya kaagad." },
  { art:"📱", text:"Nov 8, 2025. Isang mensahe. Isang 'hi.' Yun lang ang simula. Pero sa gabing yun, natulog si Ali na nakangiti." },
  { art:"💗", text:"Gloria, hindi ko akalain na may tao palang kayang gawing magaan ang araw ko kahit hindi ko pa nahahawakan ang kamay." },
  { art:"🇭🇰✈️🇵🇭", text:"1,078 kilometers. Pero kahit gaano kalayo, ramdam ko lagi — tayo ay magkalapit, puso sa puso." },
  { art:"🌙", text:"May mga gabing mahirap. Namimiss kita, Gloria, namimiss mo ako. Pero tingnan mo ang buwan — iisa lang yan para sa'tin." },
  { art:"🫂", text:"Yung mga tawa natin sa video call. Yung mga 'goodnight' na hindi natin gustong sabihin. Yung mga pangako. Sagrado lahat yan sa'kin." },
  { art:"💙🩷", text:"Gloria, kung nalulungkot ka ngayon, basahin mo ulit 'to. Pinili kita. Pipiliin pa rin. Walang araw na hindi." },
  { art:"🏡", text:"Isang araw, walang screen. Walang 'see you next call.' Ikaw, ako, isang bahay, isang kinabukasan. Soon, Gloria. Promise." },
  { art:"💗💗💗", text:"Mahal na mahal kita, Gloria. Yan lang. Yan na. — Ali" }
];
let page = 0;
function renderPage(){
  document.getElementById('bookArt').textContent = STORY[page].art;
  document.getElementById('bookText').textContent = STORY[page].text;
  document.getElementById('pageNum').textContent = `${page+1} / ${STORY.length}`;
  const bp = document.getElementById('bookPage');
  bp.style.animation = 'none'; void bp.offsetWidth; bp.style.animation = '';
}
function turnPage(d){
  page = (page + d + STORY.length) % STORY.length;
  renderPage();
}
renderPage();

/* ================================================
   ABOUT ALI + GET TO KNOW GLORIA
   Stored in localStorage so Gloria can add items
   from her phone and they persist.
   ================================================ */

const DEFAULT_ALI = [
  "🛹 I used to skateboard back in the day",
  "💻 I work in IT",
  "☕ I love Starbucks (ask me my fav drink 😉)",
  "🇭🇰 I live in Tsing Yi, Hong Kong",
  "💙 My favorite color is blue… but now also pink 🩷"
];
const DEFAULT_GLORIA = [
  "❓ Gloria's favorite food — add it here 🩷",
  "❓ Her go-to lambing word — ?",
  "❓ Dream date with Ali — ?",
  "❓ Favorite song lately — 🎶",
  "❓ What makes her laugh the hardest — 😆"
];

function loadList(key, fallback){
  try {
    const raw = localStorage.getItem(key);
    if(!raw) return [...fallback];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [...fallback];
  } catch { return [...fallback]; }
}
function saveList(key, list){
  try { localStorage.setItem(key, JSON.stringify(list)); } catch {}
}

let aliFacts = loadList('aliFacts', DEFAULT_ALI);
let gloriaFacts = loadList('gloriaFacts', DEFAULT_GLORIA);

function renderFacts(){
  const a = document.getElementById('aliFacts');
  a.innerHTML = aliFacts.map((t,i)=>`
    <li><span>${escapeHtml(t)}</span>
    <button class="x" onclick="removeFact('ali',${i})" title="remove">✕</button></li>
  `).join('');
  const g = document.getElementById('gloriaFacts');
  g.innerHTML = gloriaFacts.map((t,i)=>`
    <li><span>${escapeHtml(t)}</span>
    <button class="x" onclick="removeFact('gloria',${i})" title="remove">✕</button></li>
  `).join('');
}
function escapeHtml(s){
  return s.replace(/[&<>"']/g, c => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }[c]));
}
function addAliFact(){
  const el = document.getElementById('aliInput');
  const v = el.value.trim();
  if(!v) return;
  aliFacts.push(v);
  saveList('aliFacts', aliFacts);
  el.value = '';
  renderFacts();
}
function addGloriaFact(){
  const el = document.getElementById('gloriaInput');
  const v = el.value.trim();
  if(!v) return;
  gloriaFacts.push(v);
  saveList('gloriaFacts', gloriaFacts);
  el.value = '';
  renderFacts();
}
function removeFact(who, i){
  if(who==='ali'){ aliFacts.splice(i,1); saveList('aliFacts',aliFacts); }
  else { gloriaFacts.splice(i,1); saveList('gloriaFacts',gloriaFacts); }
  renderFacts();
}
// enter to submit
document.getElementById('aliInput').addEventListener('keydown',e=>{if(e.key==='Enter')addAliFact();});
document.getElementById('gloriaInput').addEventListener('keydown',e=>{if(e.key==='Enter')addGloriaFact();});
renderFacts();
