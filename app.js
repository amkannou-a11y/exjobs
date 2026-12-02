/* =========================================================
   EXjobs — site script
   Edit CONFIG below to set the webinar date and the team.
   ========================================================= */
const CONFIG = {
  instagram: 'https://www.instagram.com/ex_jobs_/',
  // Webinar date in ISO format with your timezone, e.g. '2026-12-18T18:00:00+01:00'. Leave null for "date to be announced".
  webinarDate: null,
  webinarLink: '', // e.g. a Google Meet / Zoom link, shown after the date
  // Optional: a Formspree endpoint (https://formspree.io) to receive form answers by email, e.g. 'https://formspree.io/f/abcdwxyz'.
  // Without it, on GitHub Pages the forms copy the message and open an Instagram DM to @ex_jobs_.
  formEndpoint: null,
  team: [
    { name: 'Amine Kannou', photo: 'images/team_amine.jpg' },
    { name: 'Mariem Nasralli', photo: 'images/team_mariem.jpg' },
    { name: 'Slim Trabelsi', photo: 'images/team_slim.jpg' },
    { name: 'Hala Derouiche', photo: 'images/team_hala.jpg' },
    { name: 'Yosr Ezaar', photo: 'images/team_yosr.jpg' },
    { name: 'Baya Mnif', photo: 'images/team_baya.jpg' }
  ]};

{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const IG = (id, reel) => 'https://www.instagram.com/ex_jobs_/' + (reel ? 'reel/' : 'p/') + id + '/';
const store = {
  get(k, d) { try { const v = localStorage.getItem('exjobs-' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('exjobs-' + k, JSON.stringify(v)); } catch (e) {} }
};
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 2400); }
async function copy(text, okMsg) {
  try { await navigator.clipboard.writeText(text); toast(okMsg || 'Copied'); }
  catch (e) { toast('Copy blocked by your browser — select the text instead'); }
}

/* ---------- DATA ---------- */
const OBITS = [
  { name: 'The Knocker-Upper', status: 'Forgotten', dates: 'c. 1780 – c. 1930', faded: 1930, era: '1930s',
    text: 'Woke the factory towns of Britain and Ireland before dawn, tapping on bedroom windows with a long pole — or shooting dried peas at the glass.',
    full: 'Before alarm clocks were cheap and reliable, workers in industrial Britain and Ireland paid a knocker-upper a few pence a week to make sure they made their shift. Armed with a long stick — or a pea-shooter — they went from house to house, rapping on upstairs windows until someone stirred.',
    fact: 'A few knocker-uppers were still doing the rounds in parts of England into the 1970s.',
    cause: 'cheap alarm clocks', heir: 'your snooze button', post: IG('Df43SIvjCVR'), img: 'knocker' },
  { name: 'The Town Crier', status: 'Forgotten', dates: 'Middle Ages – 19th c.', faded: 1880, era: '19th c.',
    text: 'Walked the streets ringing a bell to announce the news, government decisions and community events to anyone within earshot.',
    full: 'Before newspapers and social media, the town crier was the news. In a bright coat and hat, they rang a handbell, called for attention and read out proclamations, laws and local announcements in the market square.',
    fact: 'The cry “Oyez!” comes from Anglo-Norman French for “hear ye”.',
    cause: 'newspapers, then social media', heir: 'your news feed', post: IG('Df74eo0sU_O'), img: 'nolonger' },
  { name: 'The Telephone Operator', status: 'Missed', dates: '1878 – late 20th c.', faded: 1980, era: '1980s',
    text: 'Connected every call by hand on the switchboard. Want to talk to someone? You had to ask the operator first.',
    full: 'Every call went through a person. Operators sat in front of switchboards, plugging cords into jacks to connect callers — often hundreds of calls an hour — until automatic exchanges let us dial each other directly.',
    fact: 'Emma Nutt became the first woman telephone operator, in Boston, in 1878.',
    cause: 'automatic exchanges and smartphones', heir: 'direct dial', post: IG('Df74eo0sU_O'), img: 'nolonger' },
  { name: 'The Telegraph Operator', status: 'Forgotten', dates: '1840s – mid 20th c.', faded: 1960, era: '1960s',
    text: 'Turned words into electrical dots and dashes of Morse code, and read them back at the receiving station.',
    full: 'The telegraph was the internet of the 19th century. Operators tapped messages out in Morse code and decoded incoming ones by ear, often at remarkable speed, carrying news, business and family messages across continents.',
    fact: 'The first message on Samuel Morse’s Washington–Baltimore line in 1844 read “What hath God wrought”.',
    cause: 'the telephone and teleprinter', heir: 'the text message', post: IG('DgE1Wp_MZ0H'), img: 'before' },
  { name: 'The Letter Writer', status: 'Missed', dates: 'Antiquity – 20th c.', faded: 1950, era: '1950s',
    text: 'Wrote letters for people who could not write themselves — to family, to friends, to businesses.',
    full: 'When most people could not read or write, professional letter writers set up in markets and near post offices to write — and read — letters for a fee: love letters, business requests, news for family far away.',
    fact: 'Public letter writers can still be found at work in a few cities around the world.',
    cause: 'literacy, then email', heir: 'autocorrect', post: IG('DgE1Wp_MZ0H'), img: 'before' },
  { name: 'The Video Rental Clerk', status: 'Missed', dates: '1980s – 2010s', faded: 2013, era: '2010s',
    text: 'Helped you pick a film on VHS or DVD, managed the rentals and checked the returns. Be kind, rewind.',
    full: 'Friday night started at the video store. Clerks recommended films, handled rentals and late fees, and checked that tapes came back rewound — until streaming brought the whole shop into the living room.',
    fact: 'A single Blockbuster store, in Bend, Oregon, kept its doors open long after the rest of the chain closed.',
    cause: 'Netflix and streaming', heir: 'the recommendation algorithm', post: IG('Df74eo0sU_O'), img: 'nolonger' },
  { name: 'The Lamplighter', status: 'Missed', dates: 'c. 1800 – early 20th c.', faded: 1930, era: '1930s',
    text: 'Walked the streets at dusk with a ladder and a flame, lighting the gas lamps one by one, and came back at dawn to put them out.',
    full: 'Every evening, lamplighters made their rounds with a long pole, lighting each gas lamp in turn — and every morning they came back to put them out, clean the glass and trim the wicks.',
    fact: 'London still has around 1,500 gas street lamps, looked after by a small team.',
    cause: 'electric street lighting', heir: 'the timer switch', post: '', img: '' },
  { name: 'The Projectionist', status: 'Missed', dates: '1890s – 2010s', faded: 2013, era: '2010s',
    text: 'Threaded the film, watched for the cue marks and switched reels in the dark so the audience never noticed a thing.',
    full: 'Up in a hot little booth, projectionists threaded heavy reels, kept the image sharp and switched between two projectors on cue so the story never broke. Digital projection turned the booth into a server and a schedule.',
    fact: 'The small circles that flash in the top corner of old films are cue marks — the projectionist’s signal to change reels.',
    cause: 'digital projection', heir: 'a server and a schedule', post: IG('DgE24MIs02u'), img: 'projectionist' },
  { name: 'The Pinsetter', status: 'Better left in the past', dates: 'late 19th c. – 1950s', faded: 1955, era: '1950s',
    text: 'Crouched at the end of the bowling lane, often a teenage boy, resetting the pins by hand after every roll — and dodging the flying ones.',
    full: 'Pin boys sat in a pit at the end of the lane, clearing fallen pins, resetting them by hand and rolling the ball back — dangerous, badly paid work done mostly by teenagers, late into the night.',
    fact: 'Automatic pinsetters spread through bowling alleys in the 1950s.',
    cause: 'the automatic pinsetter', heir: 'a machine and a strike animation', post: '', img: '' },
  { name: 'The Elevator Operator', status: 'Missed', dates: 'c. 1900 – mid 20th c.', faded: 1960, era: '1960s',
    text: 'Ran the lift by hand: controlled the speed, levelled the car with the floor and called out every stop.',
    full: 'Early elevators needed a hand on the lever. Operators judged speed and stopping point, opened the gates and greeted every passenger — until push-button elevators made them unnecessary.',
    fact: 'A 1945 strike by elevator operators in New York City helped push buildings towards automatic elevators.',
    cause: 'push-button automatic elevators', heir: 'the “door close” button', post: '', img: '' },
  { name: 'The Human Computer', status: 'Missed', dates: '18th c. – 1960s', faded: 1965, era: '1960s',
    text: 'Worked out the long calculations of astronomy, navigation and space flight by hand, row after row.',
    full: 'Before the machines, “computer” was a job title. Teams of human computers — many of them women — did by hand the calculations behind star charts, navigation tables, engineering and early space flight.',
    fact: 'The word “computer” described people for centuries before it described machines.',
    cause: 'the electronic computer', heir: 'the device you are reading this on', post: '', img: '' },
  { name: 'The Ice Cutter', status: 'Better left in the past', dates: '19th c. – early 20th c.', faded: 1925, era: '1920s',
    text: 'Sawed great blocks of ice from frozen lakes each winter, packed them in sawdust and sold them through the summer.',
    full: 'Each winter, crews went out on frozen lakes and rivers with saws and hooks, cutting huge blocks of ice to store in insulated ice houses and ship — sometimes across oceans — to cool drinks and food all summer.',
    fact: 'Boston’s “Ice King”, Frederic Tudor, shipped New England ice all the way to Calcutta in 1833.',
    cause: 'mechanical refrigeration', heir: 'the freezer drawer', post: '', img: '' },
  { name: 'The Linotype Operator', status: 'Forgotten', dates: '1886 – 1970s', faded: 1978, era: '1970s',
    text: 'Typed on a 90-key keyboard that cast whole lines of hot metal type at once — the machine that set the newspapers.',
    full: 'For nearly a century, newspapers were set in hot metal. Linotype operators typed each line on a huge keyboard; the machine assembled brass moulds and cast the line in molten lead, ready for the press.',
    fact: 'The Linotype was first used commercially at the New York Tribune in 1886.',
    cause: 'phototypesetting, then computers', heir: 'the font menu', post: '', img: '' },
  { name: 'The Resurrectionist', status: 'Better left in the past', dates: '18th c. – 1830s', faded: 1832, era: '1830s',
    text: 'Dug up the freshly buried by night and sold them to anatomy schools. Grim, illegal, lucrative.',
    full: 'Medical schools needed bodies to teach anatomy, and the law supplied too few. Body snatchers — “resurrectionists” — raided graveyards at night and sold what they found to the anatomists.',
    fact: 'Britain’s Anatomy Act of 1832 gave medical schools a legal supply and put the body snatchers out of business.',
    cause: 'the Anatomy Act of 1832', heir: 'body donation programmes', post: '', img: '' },
  { name: 'The Leech Collector', status: 'Better left in the past', dates: '18th – 19th c.', faded: 1880, era: '19th c.',
    text: 'Waded bare-legged into ponds and let the leeches come to them, for doctors who prescribed bloodletting.',
    full: 'When bloodletting was standard medicine, demand for leeches was huge. Collectors waded into marshes and ponds, letting the leeches attach to their legs before picking them off to sell.',
    fact: 'Medicinal leeches are still used in some surgery today — but they’re farmed now.',
    cause: 'modern medicine', heir: 'the leech farm', post: '', img: '' },
  { name: 'The Powder Monkey', status: 'Better left in the past', dates: '17th – 19th c.', faded: 1870, era: '19th c.',
    text: 'Ran gunpowder from the magazine to the guns in the middle of naval battles — a job usually given to young boys.',
    full: 'On wooden warships, boys ran charges of gunpowder from the ship’s magazine up to the gun crews during battle, quick and small enough to move fast between decks.',
    fact: 'The job was usually given to boys of around twelve to fourteen.',
    cause: 'new guns and new ships', heir: 'automated ammunition hoists', post: '', img: '' }
].map((o, i) => ({ ...o, id: 'ob' + i, no: String(i + 1).padStart(2, '0') }));

const RISKS = [
  { name: 'Cashiers & retail workers', by: 'Self-checkout and online shopping', why: 'Shops want faster lines and lower costs, and more of us now buy from a screen.', next: 'Customer experience, store operations, e-commerce support.' },
  { name: 'Customer service agents', by: 'Chatbots and AI assistants', why: 'AI can now handle more and more inquiries instantly, at any hour.', next: 'Handling the hard cases, training and supervising AI support, client relations.' },
  { name: 'Data entry clerks', by: 'Automated systems', why: 'Software now does the typing faster and more accurately.', next: 'Data analysis, data quality, building the automations themselves.' },
  { name: 'Assembly line workers', by: 'Robots', why: 'Machines are taking over repetitive tasks, around the clock.', next: 'Robot maintenance, quality control, production technician roles.' },
  { name: 'Travel agents', by: 'Online platforms and AI trip planners', why: 'A whole trip can be planned in seconds from a phone.', next: 'Specialist trip design, group and business travel, tourism marketing.' },
  { name: 'Bank tellers', by: 'Digital banking', why: 'Most everyday banking now happens in an app, not at a counter.', next: 'Financial advice, customer relationship roles, digital banking support.' }
];

const POSTS = [
  { k: 'knocker', cat: 'Ex', t: 'Crazy old jobs that no longer exist', d: 'The knocker-upper and friends: the strangest jobs time erased.', url: IG('Df43SIvjCVR') },
  { k: 'nolonger', cat: 'Ex', t: 'Jobs that no longer exist', d: 'Town criers, video rental and telephone operators.', url: IG('Df74eo0sU_O') },
  { k: 'before', cat: 'Ex', t: 'Once upon a time, before…', d: 'Postal workers, letter writers and telegraph operators — before instant messaging.', url: IG('DgE1Wp_MZ0H') },
  { k: 'history', cat: 'Ex', t: 'Jobs that no longer exist throughout history', d: 'A journey through the work our ancestors did.', url: IG('DgE_PFYDIM7') },
  { k: 'projectionist', cat: 'Ex', t: 'The people behind our entertainment: the cinema projectionist', d: 'Before Netflix, movies and streaming, there were real people making it all happen.', url: IG('DgE24MIs02u') },
  { k: 'ballet', cat: 'Ex', t: 'The people behind our entertainment: ballet dancers', d: 'Royal courts, grand theatres and years of discipline.', url: IG('DgE4wp4M2g1') },
  { k: 'puppeteer', cat: 'Ex', t: 'The people behind our entertainment: the puppeteer', d: 'Strings, rods and imagination before animation.', url: IG('DgE5waJs1oR') },
  { k: 'strange', cat: 'Now', t: 'Strange jobs around the world', d: 'Bed warmer, snake milker, scuba-diving pizza driver, ostrich babysitter.', url: IG('Df-kuVCsNlW') },
  { k: 'lost', cat: 'Now', t: 'Jobs that might be lost forever', d: 'Which jobs are at risk, why it’s happening, and what’s next.', url: IG('Df6fsGwMse-') },
  { k: 'dream', cat: 'Now', t: 'Is my dream job becoming an ex?', d: 'What does the future of work look like?', url: IG('Df0HxBrMDC5') },
  { k: 'ai', cat: 'Now', t: 'Work smarter with AI', d: 'Discover the main AI-related jobs.', url: IG('DgH0rnvjDLM') },
  { k: 'top5', cat: 'Next', t: 'Top 5 jobs that might not exist in 10 years', d: 'Take a look at the jobs that might not exist in 10 years due to technological advancements.', url: IG('DgaCor6jITl') },
  { k: 'dearfuture', cat: 'Next', t: 'Dear future, who will be the next ex?', d: 'Some jobs leave, some survive, others are just getting started…', url: IG('Df-kYBHMaEy') },
  { k: 'nextex', cat: 'Next', t: 'Could this job be your next EX?', d: 'A letter from your future. Decline?', url: IG('Df-kMTSMRq5') },
  { k: 'reel_micro', cat: 'Reels', t: 'Micro-trottoir — MSB Edition', d: 'We took the mic around campus.', url: IG('DgIhLZHRbVd', 1) },
  { k: 'reel_highlight', cat: 'Reels', t: 'A little preview of what’s coming…', d: 'Highlight from campus.', url: IG('DgcOtHdRkBO', 1) },
  { k: 'reel_exnownext', cat: 'Reels', t: 'Ex · Now · Next', d: 'Would you have imagined that these jobs existed? Could your job be next?', url: IG('Df4IO6tsbCV', 1) }
];

/* ---------- THEME, MENU, PROGRESS, NAV ---------- */
const root = document.documentElement;
function isDark() { return root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; }
function syncTheme() { $('#theme').setAttribute('aria-label', isDark() ? 'Switch to day edition' : 'Switch to night edition'); }
$('#theme').addEventListener('click', () => { const t = isDark() ? 'light' : 'dark'; root.dataset.theme = t; store.set('theme', t); try { localStorage.setItem('exjobs-theme', t); } catch (e) {} syncTheme(); toast(t === 'dark' ? 'Night edition' : 'Day edition'); });
syncTheme();

const menuBtn = $('#menu'), mnav = $('#mnav');
menuBtn.addEventListener('click', () => { const open = mnav.hidden; mnav.hidden = !open; menuBtn.setAttribute('aria-expanded', String(open)); });
mnav.addEventListener('click', (e) => { if (e.target.closest('a')) { mnav.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); } });

const today = new Date();
$('#today').textContent = today.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

const prog = $('#progress'), totop = $('#totop');
function onScroll() {
  const h = document.documentElement.scrollHeight - innerHeight;
  prog.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
  totop.hidden = scrollY < 900;
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();
totop.addEventListener('click', () => scrollTo({ top: 0 }));

const navLinks = $$('#nav a');
const spy = new IntersectionObserver((ents) => {
  ents.forEach((en) => { if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id)); });
}, { rootMargin: '-45% 0px -50% 0px' });
navLinks.forEach((a) => { const s = $(a.getAttribute('href')); if (s) spy.observe(s); });

const reveal = new IntersectionObserver((ents) => { ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); reveal.unobserve(en.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
$$('.rv').forEach((el) => reveal.observe(el));

/* ---------- TICKER ---------- */
const tickText = OBITS.map((o) => o.name.replace('The ', '')).join(' ✝ ') + ' ✝';
$('#tick').innerHTML = '<span>' + esc(tickText) + '</span><span>' + esc(tickText) + '</span>';

/* ---------- ARCHIVE ---------- */
let filter = 'All', query = '', sortBy = 'no';
let candles = store.get('candles', []);
const candleSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2c1.5 2 2 3.2 2 4.2A2 2 0 0 1 12 8a2 2 0 0 1-2-1.8C10 5.2 10.5 4 12 2z"/><rect x="8" y="10" width="8" height="12" rx="1"/></svg>';
function renderFilters() {
  $('#filters').innerHTML = ['All', 'Forgotten', 'Missed', 'Better left in the past'].map((l) => {
    const n = l === 'All' ? OBITS.length : OBITS.filter((o) => o.status === l).length;
    return '<button type="button" class="chip" data-filter="' + esc(l) + '" aria-pressed="' + (filter === l) + '">' + esc(l) + ' · ' + n + '</button>';
  }).join('');
}
function renderObits() {
  const q = query.trim().toLowerCase();
  let list = OBITS.filter((o) => (filter === 'All' || o.status === filter) && (!q || (o.name + ' ' + o.text + ' ' + o.cause + ' ' + o.heir).toLowerCase().includes(q)));
  if (sortBy === 'old') list.sort((a, b) => a.faded - b.faded);
  if (sortBy === 'new') list.sort((a, b) => b.faded - a.faded);
  if (sortBy === 'az') list.sort((a, b) => a.name.replace('The ', '').localeCompare(b.name.replace('The ', '')));
  $('#obits').innerHTML = list.map((o) =>
    '<button type="button" class="ob" data-ob="' + o.id + '" aria-label="Read the obituary of ' + esc(o.name) + '">' +
    '<span class="top mono"><span>No. ' + o.no + '</span><span class="st">' + esc(o.status) + '</span></span>' +
    '<h3>' + esc(o.name) + '</h3><span class="mono" style="font-size:13px">' + esc(o.dates) + '</span>' +
    '<p>' + esc(o.text) + '</p>' +
    '<span class="rip"><em>Cause of death:</em> ' + esc(o.cause) + '.<br><em>Survived by:</em> ' + esc(o.heir) + '.</span>' +
    '<span class="more mono"><span>Read in full →</span>' + (candles.includes(o.id) ? '<span class="lit">' + candleSvg + ' Candle lit</span>' : '') + '</span>' +
    '</button>').join('');
  $('#obits').hidden = list.length === 0;
  $('#empty').hidden = list.length !== 0;
  $('#count').textContent = list.length === OBITS.length ? 'Showing all ' + list.length + ' obituaries' : 'Showing ' + list.length + ' of ' + OBITS.length + ' obituaries';
}
$('#filters').addEventListener('click', (e) => { const b = e.target.closest('[data-filter]'); if (!b) return; filter = b.dataset.filter; renderFilters(); renderObits(); });
$('#q').addEventListener('input', (e) => { query = e.target.value; renderObits(); });
$('#sort').addEventListener('change', (e) => { sortBy = e.target.value; renderObits(); });
$('#clearq').addEventListener('click', () => { query = ''; $('#q').value = ''; filter = 'All'; renderFilters(); renderObits(); $('#q').focus(); });
$('#obits').addEventListener('click', (e) => { const b = e.target.closest('[data-ob]'); if (b) openObit(b.dataset.ob); });
renderFilters(); renderObits();

/* ---------- TIMELINE ---------- */
const tl = $('#tl');
tl.innerHTML = [...OBITS].sort((a, b) => a.faded - b.faded).map((o) =>
  '<div class="tli"><div class="yr">' + esc(o.era) + '</div><h3>' + esc(o.name.replace('The ', '')) + '</h3><p>Gone with ' + esc(o.cause) + '.</p>' +
  '<button type="button" class="link" data-ob="' + o.id + '" style="border:0;background:none;padding:0;cursor:pointer">Obituary →</button></div>').join('');
tl.addEventListener('click', (e) => { const b = e.target.closest('[data-ob]'); if (b) openObit(b.dataset.ob); });
const tlStep = (d) => tl.scrollBy({ left: d * Math.max(260, tl.clientWidth * 0.6), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
$('#tlprev').addEventListener('click', () => tlStep(-1));
$('#tlnext').addEventListener('click', () => tlStep(1));
tl.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); tlStep(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); tlStep(-1); } });

/* ---------- MODAL (obituary + lightbox) ---------- */
const modal = $('#modal'), mbox = $('#mbox');
let lastFocus = null, lbList = [], lbIndex = 0;
function openModal(html) {
  lastFocus = document.activeElement;
  mbox.innerHTML = '<button class="icon mclose" type="button" data-close aria-label="Close">✕</button>' + html;
  modal.hidden = false; document.body.style.overflow = 'hidden';
  $('[data-close]', mbox).focus();
}
function closeModal() { modal.hidden = true; document.body.style.overflow = ''; lbList = []; if (lastFocus) lastFocus.focus(); }
modal.addEventListener('click', (e) => { if (e.target === modal || e.target.closest('[data-close]')) closeModal(); });
document.addEventListener('keydown', (e) => {
  if (modal.hidden) return;
  if (e.key === 'Escape') closeModal();
  if (lbList.length && e.key === 'ArrowRight') showLb(lbIndex + 1);
  if (lbList.length && e.key === 'ArrowLeft') showLb(lbIndex - 1);
  if (e.key === 'Tab') { const f = $$('button, a[href], input, select', mbox); if (!f.length) return; const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
});

function openObit(id) {
  const o = OBITS.find((x) => x.id === id); if (!o) return;
  lbList = [];
  const lit = candles.includes(o.id);
  openModal('<div class="obm">' +
    '<div class="mono" style="display:flex;justify-content:space-between;gap:12px;padding-right:56px"><span>Obituary No. ' + o.no + '</span><span style="color:var(--red)">' + esc(o.status) + '</span></div>' +
    '<h2 id="mtitle2">' + esc(o.name) + '</h2><p class="mono" style="margin:0 0 22px">' + esc(o.dates) + '</p>' +
    (o.img ? '<img src="images/' + o.img + '.jpg" alt="" style="width:100%;max-height:340px;object-fit:cover;object-position:top;border:1px solid var(--ink);margin-bottom:22px">' : '') +
    '<p class="body">' + esc(o.full) + '</p>' +
    '<p class="fact"><strong style="font-style:normal" class="mono">Did you know?</strong><br>' + esc(o.fact) + '</p>' +
    '<p style="margin:0"><em>Cause of death:</em> ' + esc(o.cause) + '. <em>Survived by:</em> ' + esc(o.heir) + '.</p>' +
    '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:26px">' +
      '<button class="btn ' + (lit ? 'red' : 'solid') + ' sm" type="button" data-candle="' + o.id + '">' + candleSvg + (lit ? ' Candle lit' : ' Light a candle') + '</button>' +
      '<button class="btn sm" type="button" data-write="' + o.id + '">Write a breakup letter</button>' +
      (o.post ? '<a class="btn sm" href="' + o.post + '">Read our post ↗</a>' : '') +
    '</div></div>');
}
mbox.addEventListener('click', (e) => {
  const c = e.target.closest('[data-candle]');
  if (c) { const id = c.dataset.candle; candles = candles.includes(id) ? candles.filter((x) => x !== id) : [...candles, id]; store.set('candles', candles);
    const lit = candles.includes(id); c.className = 'btn ' + (lit ? 'red' : 'solid') + ' sm'; c.innerHTML = candleSvg + (lit ? ' Candle lit' : ' Light a candle'); if (lit) toast('Rest in peace.'); renderObits(); }
  const w = e.target.closest('[data-write]');
  if (w) { closeModal(); setLetterJob('o:' + w.dataset.write); location.hash = 'letters'; $('#letters').scrollIntoView(); }
  const nb = e.target.closest('[data-lbgo]'); if (nb) showLb(lbIndex + Number(nb.dataset.lbgo));
});

function showLb(i) {
  lbIndex = (i + lbList.length) % lbList.length;
  const p = lbList[lbIndex];
  mbox.innerHTML = '<button class="icon mclose" type="button" data-close aria-label="Close">✕</button>' +
    '<div class="lb"><img src="images/' + p.k + '.jpg" alt="' + esc(p.t) + '"><div class="txt">' +
    '<p class="kicker">' + esc(p.cat) + ' · ' + (lbIndex + 1) + ' / ' + lbList.length + '</p><h2 id="mtitle2" class="h3">' + esc(p.t) + '</h2><p style="margin:0;color:var(--muted)">' + esc(p.d) + '</p>' +
    '<div class="nav2"><button class="btn sm" type="button" data-lbgo="-1" aria-label="Previous post">← Prev</button><button class="btn sm" type="button" data-lbgo="1" aria-label="Next post">Next →</button><a class="btn solid sm" href="' + p.url + '">Open on Instagram ↗</a></div></div></div>';
  $('[data-close]', mbox).focus();
}
function openLb(key, list) {
  lbList = list || POSTS; lbIndex = Math.max(0, lbList.findIndex((p) => p.k === key));
  lastFocus = document.activeElement; modal.hidden = false; document.body.style.overflow = 'hidden'; showLb(lbIndex);
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-lb]'); if (b) openLb(b.dataset.lb); });

/* ---------- FEED ---------- */
let feedCat = 'All';
function renderFeed() {
  const cats = ['All', 'Ex', 'Now', 'Next', 'Reels'];
  $('#tabs').innerHTML = cats.map((c) => '<button type="button" class="chip" data-cat="' + c + '" aria-pressed="' + (feedCat === c) + '">' + c + ' · ' + (c === 'All' ? POSTS.length : POSTS.filter((p) => p.cat === c).length) + '</button>').join('');
  const list = feedCat === 'All' ? POSTS : POSTS.filter((p) => p.cat === feedCat);
  $('#feedgrid').innerHTML = list.map((p) => '<button type="button" class="ph" data-feed="' + p.k + '" aria-label="Enlarge: ' + esc(p.t) + '"><span class="tag">' + esc(p.cat) + '</span><img loading="lazy" src="images/' + p.k + '.jpg" alt="' + esc(p.t) + '"' + (p.cat === 'Reels' ? ' style="object-position:50% 25%"' : '') + '></button>').join('');
}
$('#tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (b) { feedCat = b.dataset.cat; renderFeed(); } });
$('#feedgrid').addEventListener('click', (e) => { const b = e.target.closest('[data-feed]'); if (b) openLb(b.dataset.feed, feedCat === 'All' ? POSTS : POSTS.filter((p) => p.cat === feedCat)); });
renderFeed();

/* ---------- GUESS THE EX ---------- */
const ROUNDS = 8;
let g = null;
function shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function newGame() { g = { qs: shuffle(OBITS).slice(0, ROUNDS), i: 0, score: 0, answered: false }; best = store.get('best', 0); drawRound(); }
let best = 0;
function drawRound() {
  const o = g.qs[g.i];
  $('#gsteps').innerHTML = g.qs.map((_, k) => '<i class="' + (k < g.i || (k === g.i && g.answered) ? 'on' : '') + '"></i>').join('');
  $('#gscore').textContent = 'Score ' + g.score + ' / ' + (g.i + (g.answered ? 1 : 0)) + (best ? ' · Best ' + best : '');
  $('#gclue').textContent = '“' + o.dates + '. Cause of death: ' + o.cause + '. Survived by: ' + o.heir + '.”';
  const opts = shuffle([o, ...shuffle(OBITS.filter((x) => x.id !== o.id)).slice(0, 3)]);
  $('#gopts').innerHTML = opts.map((x) => '<button type="button" class="opt" data-g="' + x.id + '">' + esc(x.name.replace('The ', '')) + '</button>').join('');
  $('#gfb').textContent = ''; $('#gnext').hidden = true; $('#gshare').hidden = true; $('#gagain').hidden = true;
}
$('#gopts').addEventListener('click', (e) => {
  const b = e.target.closest('[data-g]'); if (!b || g.answered) return;
  const o = g.qs[g.i]; g.answered = true;
  const right = b.dataset.g === o.id; if (right) g.score++;
  $$('.opt', $('#gopts')).forEach((x) => { x.disabled = true; if (x.dataset.g === o.id) x.classList.add('ok'); else if (x === b) x.classList.add('no'); });
  $('#gfb').innerHTML = (right ? '<strong>Correct.</strong> ' : '<strong>Not quite — it was ' + esc(o.name.replace('The ', '')) + '.</strong> ') + esc(o.fact);
  const last = g.i === g.qs.length - 1;
  if (last) {
    if (g.score > best) { best = g.score; store.set('best', best); }
    $('#gfb').innerHTML += '<br><br><strong>Final score: ' + g.score + ' / ' + ROUNDS + '.</strong> ' + (g.score >= 7 ? 'You could write our obituaries.' : g.score >= 4 ? 'Not bad — you remember your exes.' : 'You’ve clearly moved on.');
    $('#gshare').hidden = false; $('#gagain').hidden = false;
  } else $('#gnext').hidden = false;
  $('#gsteps').innerHTML = g.qs.map((_, k) => '<i class="' + (k <= g.i ? 'on' : '') + '"></i>').join('');
  $('#gscore').textContent = 'Score ' + g.score + ' / ' + (g.i + 1) + (best ? ' · Best ' + best : '');
});
$('#gnext').addEventListener('click', () => { g.i++; g.answered = false; drawRound(); $('#gopts button').focus(); });
$('#gagain').addEventListener('click', newGame);
$('#gshare').addEventListener('click', () => copy('I scored ' + g.score + '/' + ROUNDS + ' on Guess the Ex by @ex_jobs_ — can you beat me? ' + location.href, 'Score copied'));
newGame();

/* ---------- EX-O-METER ---------- */
const MQ = [
  { q: 'How much of your day is the same task, repeated?', a: ['Almost none', 'Some of it', 'Most of it'] },
  { q: 'Could your work be done entirely on a computer?', a: ['No way', 'Partly', 'Yes, all of it'] },
  { q: 'How much does your job rely on trust, empathy or persuasion?', a: ['It’s the core', 'Sometimes', 'Rarely'] },
  { q: 'Do you work with your hands in unpredictable places?', a: ['Every day', 'Sometimes', 'Never'] },
  { q: 'How often do you invent something new — ideas, designs, strategies?', a: ['Constantly', 'Now and then', 'Rarely'] },
  { q: 'Is your work mostly about following clear rules?', a: ['Rarely', 'Partly', 'Almost always'] }
];
let mi = 0, ma = [];
function drawMQ() {
  const q = MQ[mi];
  $('#mstep').textContent = 'Question ' + (mi + 1) + ' / ' + MQ.length;
  $('#mq').innerHTML = '<div class="steps" aria-hidden="true">' + MQ.map((_, k) => '<i class="' + (k < mi ? 'on' : '') + '"></i>').join('') + '</div>' +
    '<p class="qn">' + esc(q.q) + '</p><div class="opts" style="grid-template-columns:1fr">' + q.a.map((t, k) => '<button type="button" class="opt" data-m="' + k + '">' + esc(t) + '</button>').join('') + '</div>' +
    (mi > 0 ? '<button type="button" class="link" data-mback style="border:0;background:none;cursor:pointer;padding:0;margin-top:8px">← Back</button>' : '');
  $('#mq').hidden = false; $('#mres').hidden = true;
}
$('#mq').addEventListener('click', (e) => {
  if (e.target.closest('[data-mback]')) { mi--; ma.pop(); drawMQ(); return; }
  const b = e.target.closest('[data-m]'); if (!b) return;
  ma.push(Number(b.dataset.m)); mi++;
  if (mi < MQ.length) { drawMQ(); $('#mq .opt').focus(); return; }
  const score = ma.reduce((s, v) => s + v, 0), pct = Math.round((score / (MQ.length * 2)) * 100);
  const tier = score <= 3 ? ['Still together.', 'Your job leans on judgement, people and the unexpected — the parts machines find hardest. Keep growing them.']
    : score <= 7 ? ['It’s complicated.', 'Some of your tasks are routine enough to automate. Hand those over, and double down on the human parts nobody can copy.']
    : ['It’s not you, it’s AI.', 'A lot of your work is repetitive, digital and rule-based — exactly what automation does best. Time to learn the skills that come next.'];
  $('#mtitle').textContent = tier[0]; $('#mtext').textContent = tier[1];
  $('#mmeter').setAttribute('aria-label', 'Ex-o-meter: ' + pct + ' percent');
  $('#mstep').textContent = 'Result';
  $('#mq').hidden = true; $('#mres').hidden = false; $('#mbar').style.width = '0';
  requestAnimationFrame(() => requestAnimationFrame(() => { $('#mbar').style.width = pct + '%'; }));
});
$('#mredo').addEventListener('click', () => { mi = 0; ma = []; drawMQ(); });
drawMQ();

/* ---------- NOW: CASE FILES ---------- */
let ri = 0;
function renderRisks() {
  const q = $('#rq').value.trim().toLowerCase();
  const list = RISKS.map((r, i) => ({ r, i })).filter(({ r }) => !q || (r.name + ' ' + r.by).toLowerCase().includes(q));
  $('#risks').innerHTML = list.map(({ r, i }) => '<button type="button" class="pick" data-r="' + i + '" aria-pressed="' + (ri === i) + '"><span>' + esc(r.name) + '</span><span aria-hidden="true">' + (ri === i ? '●' : '→') + '</span></button>').join('');
  $('#rnone').hidden = list.length > 0;
  const c = RISKS[ri];
  $('#fname').textContent = c.name; $('#fby').textContent = c.by + '.'; $('#fwhy').textContent = c.why; $('#fnext').textContent = c.next;
}
$('#risks').addEventListener('click', (e) => { const b = e.target.closest('[data-r]'); if (b) { ri = Number(b.dataset.r); renderRisks(); } });
$('#rq').addEventListener('input', () => { const q = $('#rq').value.trim().toLowerCase(); const hit = RISKS.findIndex((r) => (r.name + ' ' + r.by).toLowerCase().includes(q)); if (q && hit > -1) ri = hit; renderRisks(); });
$('#fletter').addEventListener('click', () => { setLetterJob('r:' + ri); $('#letters').scrollIntoView(); });
renderRisks();

/* ---------- BREAKUP LETTERS ---------- */
const TONES = { sweet: 'Sweet', savage: 'Savage', dramatic: 'Dramatic' };
let tone = 'sweet';
$('#ljob').innerHTML = '<optgroup label="Exes">' + OBITS.map((o) => '<option value="o:' + o.id + '">' + esc(o.name.replace('The ', '')) + '</option>').join('') + '</optgroup>' +
  '<optgroup label="On thin ice">' + RISKS.map((r, i) => '<option value="r:' + i + '">' + esc(r.name) + '</option>').join('') + '</optgroup>';
function drawTones() { $('#ltone').innerHTML = Object.entries(TONES).map(([k, v]) => '<button type="button" class="chip" data-tone="' + k + '" aria-pressed="' + (tone === k) + '">' + v + '</button>').join(''); }
function letterData() {
  const [kind, id] = $('#ljob').value.split(':');
  if (kind === 'o') { const o = OBITS.find((x) => x.id === id); return { name: o.name.replace('The ', ''), cause: o.cause, heir: o.heir, years: o.dates }; }
  const r = RISKS[Number(id)]; return { name: r.name, cause: r.by.toLowerCase(), heir: r.by.toLowerCase(), years: 'all these years' };
}
function letterText() {
  const d = letterData(), sign = ($('#lsign').value || 'The World').trim();
  if (tone === 'sweet') return 'Dear ' + d.name + ',\n\nI’ll never forget our time together (' + d.years + '). You were there before I even knew I needed you.\n\nBut then ' + d.cause + ' came along, and… I changed. It’s not you, it’s me. I’ve moved on with ' + d.heir + ', but some exes are missed — and you’re one of them.\n\nThank you for everything.\n\nForever yours,\n' + sign;
  if (tone === 'savage') return 'Dear ' + d.name + ',\n\nLet’s be honest: it was over the day ' + d.cause + ' walked in. Faster. Cheaper. Never late. Never tired.\n\nI’m with ' + d.heir + ' now and I’ve never been happier. Please don’t call.\n\nSome exes are better left in the past.\n\nNot yours anymore,\n' + sign;
  return 'My dearest ' + d.name + ',\n\nThe candles are out. The chairs are on the tables. After ' + d.years + ' of devotion, ' + d.cause + ' has torn us apart.\n\nI tried to fight it. I failed. They tell me ' + d.heir + ' will fill the silence you left behind. They are wrong.\n\nI will remember you in every quiet moment.\n\nWeeping into my sleeve,\n' + sign;
}
function drawLetter() { const t = letterText(); const i = t.lastIndexOf('\n'); $('#letter').innerHTML = esc(t.slice(0, i + 1)) + '<span class="sig">' + esc(t.slice(i + 1)) + '</span>'; }
function setLetterJob(v) { $('#ljob').value = v; drawLetter(); }
$('#ljob').addEventListener('change', drawLetter);
$('#lsign').addEventListener('input', drawLetter);
$('#ltone').addEventListener('click', (e) => { const b = e.target.closest('[data-tone]'); if (b) { tone = b.dataset.tone; drawTones(); drawLetter(); } });
$('#lcopy').addEventListener('click', () => copy(letterText() + '\n\n— written with @ex_jobs_', 'Letter copied — tag @ex_jobs_'));
$('#lrand').addEventListener('click', () => { const opts = $$('#ljob option'); $('#ljob').value = opts[Math.floor(Math.random() * opts.length)].value; tone = Object.keys(TONES)[Math.floor(Math.random() * 3)]; drawTones(); drawLetter(); });
drawTones(); drawLetter();

/* ---------- ENVELOPE ---------- */
function env(state) { $('#env-q').hidden = state !== ''; $('#env-yes').hidden = state !== 'yes'; $('#env-no').hidden = state !== 'no'; $('#env-reset').hidden = state === ''; }
$('#env-q').addEventListener('click', (e) => { const b = e.target.closest('[data-env]'); if (b) env(b.dataset.env); });
$('#env-reset').addEventListener('click', () => env(''));

/* ---------- WEBINAR ---------- */
const wd = CONFIG.webinarDate ? new Date(CONFIG.webinarDate) : null;
if (wd && !isNaN(wd)) {
  $('#wwhen').innerHTML = '<strong>' + esc(wd.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })) + '</strong> at ' + esc(wd.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })) + (CONFIG.webinarLink ? ' · <a href="' + esc(CONFIG.webinarLink) + '">Join link</a>' : '');
  const tickCd = () => { let s = Math.max(0, Math.floor((wd - new Date()) / 1000));
    if (s === 0) { $('#wwhen').innerHTML += '<br><strong>We’re live — or it’s already happened. Check @ex_jobs_.</strong>'; $('#wcd').hidden = true; clearInterval(cdTimer); return; }
    $('#cdd').textContent = Math.floor(s / 86400); $('#cdh').textContent = Math.floor(s % 86400 / 3600); $('#cdm').textContent = Math.floor(s % 3600 / 60); $('#cds').textContent = s % 60; };
  $('#wcd').hidden = false; tickCd(); var cdTimer = setInterval(tickCd, 1000);
} else {
  $('#wwhen').innerHTML = 'Date and time to be announced — <a href="' + CONFIG.instagram + '">follow @ex_jobs_</a> so you don’t miss it. Leave your details and we’ll let you know.';
}

/* ---------- FORMS ---------- */
// Netlify hosts: Netlify Forms. Formspree endpoint set: Formspree. Otherwise: copy + Instagram DM.
const onNetlify = /netlify\.app$/.test(location.hostname);
$$('form[data-netlify]').forEach((f) => f.addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg = $('[data-msg]', f), btn = $('button[type=submit]', f), kind = f.getAttribute('name');
  const data = new FormData(f); data.delete('bot-field');
  const okText = kind === 'webinar' ? '<strong>You’re on the list.</strong> We’ll send the details before the webinar.' : '<strong>Thank you.</strong> Your ex is in good hands — watch the feed.';
  btn.disabled = true; msg.hidden = true;
  if (!onNetlify && !CONFIG.formEndpoint) {
    const lines = [kind === 'webinar' ? 'Webinar sign-up' : 'My ex-job story'];
    for (const [k, v] of data.entries()) if (k !== 'form-name' && String(v).trim()) lines.push(k + ': ' + v);
    try { await navigator.clipboard.writeText(lines.join('\n')); msg.innerHTML = '<strong>Message copied.</strong> Paste it in a DM to us: <a href="https://ig.me/m/ex_jobs_">open Instagram @ex_jobs_ ↗</a>'; }
    catch (err) { msg.innerHTML = 'Send us these details by DM on Instagram: <a href="https://ig.me/m/ex_jobs_">@ex_jobs_ ↗</a>'; }
    msg.hidden = false; btn.disabled = false; return;
  }
  try {
    const res = onNetlify
      ? await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(data).toString() })
      : await fetch(CONFIG.formEndpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: data });
    if (!res.ok) throw new Error(res.status);
    msg.innerHTML = okText; f.reset();
  } catch (err) {
    msg.innerHTML = '<strong>That didn’t go through.</strong> Try again in a moment, or DM us on Instagram @ex_jobs_.';
  }
  msg.hidden = false; btn.disabled = false;
}));

/* ---------- TEAM ---------- */
$('#team').innerHTML = CONFIG.team.map((m) => '<figure>' + (m.photo ? '<img loading="lazy" src="' + esc(m.photo) + '" alt="Portrait of ' + esc(m.name) + '">' : '') + '<figcaption><b>' + esc(m.name) + '</b>' + (m.role ? '<span class="mono">' + esc(m.role) + '</span>' : '<span class="mono">EXjobs team</span>') + '</figcaption></figure>').join('');

/* ---------- SHARE ---------- */
$('#copylink').addEventListener('click', () => copy(location.href.split('#')[0], 'Link copied'));
$('#wa').href = 'https://wa.me/?text=' + encodeURIComponent('Jobs are just like exes… Discover EXjobs: ' + location.href.split('#')[0]);

/* ---------- COUNTERS ---------- */
const cio = new IntersectionObserver((ents) => { ents.forEach((en) => { if (!en.isIntersecting) return; const el = en.target, n = Number(el.dataset.count); cio.unobserve(el);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; let k = 0; const t = setInterval(() => { k++; el.textContent = Math.round(n * k / 24); if (k >= 24) clearInterval(t); }, 30); }); });
$$('[data-count]').forEach((el) => cio.observe(el));
}
