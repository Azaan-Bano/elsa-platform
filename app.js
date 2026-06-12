// ═══════════════════════════════════════════════════════
//  ENDANGERED LANGUAGE STORY ARCHIVE APP — CORE ENGINE
// ═══════════════════════════════════════════════════════

// ─── SEED DATA ───────────────────────────────────────
const SEED_STORIES = [
  { id:'s1', title:'Sacred Mountain Narratives of the Diné', language:'Navajo (Diné Bizaad)', community:'Diné Nation', region:'Shiprock, New Mexico', genre:'Oral History', speaker:'Elder Hosteen Yazzie', speakerAge:74, gender:'Male', status:'Analyzed', date:'2024-01-15',
    transcript:`[Elder Hosteen] "Diné bizaad binahjį' ahéhee' nisin. T'áá ákwíí jį́ t'áá Diné bizaad yee yáłti'ígíí hólǫ́..." (Through the Navajo language I feel gratitude. There are still people who speak it every day.)
[Youth Yazzie] "Listening to stories of the sacred mountains — Dził Dits'in — I feel connected to my ancestors."
[Teacher Benally] "We use place-names like Tsé Bit'a'í to teach children geology and history. It anchors grammar in our homeland."`,
    docScore:87, vitalityScore:52 },
  { id:'s2', title:'Kamuy-nomi Epic Chants of the Ainu', language:'Ainu (Aynu Itak)', community:'Biratori Ainu', region:'Hokkaido, Japan', genre:'Folklore/Epic', speaker:'Elder Kimura', speakerAge:82, gender:'Male', status:'Analyzed', date:'2024-02-10',
    transcript:`[Elder Kimura] "Kamuy-nomi a-ki wa... Cise-kor-kamuy a-eywanke. Ainu itak ene an..." (We perform rituals to the gods. We request the protective spirit of the house.)
[Youth Sato] "Hearing the rhythmic chanting in Ainu shows how much rhythm is lost in translation."
[Elder Sekine] "If we do not write down words for our tools — 'nis' (mortar), 'siku' (needle) — no one will know them."`,
    docScore:91, vitalityScore:18 },
  { id:'s3', title:'Connemara Gaeltacht Bilingual Reflections', language:'Irish (Gaeilge)', community:'Connemara Gaeltacht', region:'Galway, Ireland', genre:'Family Reflections', speaker:'Mother Máire Ní Fhlathartha', speakerAge:38, gender:'Female', status:'Analyzed', date:'2024-03-05',
    transcript:`[Máire] "Nuair a bhíonn muid ag caint sa bhaile, is as Gaeilge a labhraímid. Ach sa scoil, bíonn an Béarla ag tarraingt orthu."
[Teen Liam] "My friends and I code-switch. We start a sentence in Irish and finish in English."
[Shopkeeper Seán] "Tourists come hoping to hear Irish, but the youth speak English unless an elder walks in."`,
    docScore:78, vitalityScore:61 },
  { id:'s4', title:'Gamilaraay Place-Names & Creek Memories', language:'Gamilaraay', community:'Gomeroi People', region:'New South Wales, Australia', genre:'Place-Name Notes', speaker:'Elder Mary Ghillar Anderson', speakerAge:68, gender:'Female', status:'Pending', date:'2024-04-18',
    transcript:`[Elder Mary] "Gamilaraay guwaaldanha, ngamilah... We speak of the 'bandarr' (kangaroo) and the 'dhinawan' (emu). The names of our creeks hold the memory of where water flows."
[Learner John] "When we do the welcome to country, we say 'Marumuya' (welcome). It brings ancestors back to this soil."`,
    docScore:55, vitalityScore:28 },
  { id:'s5', title:'Tzeltal Maya Healing Plant Vocabularies', language:'Tzeltal Maya', community:'Chamula Maya', region:'Chiapas, Mexico', genre:'Oral History', speaker:'Curandera Rosa Pérez', speakerAge:61, gender:'Female', status:'Pending', date:'2024-05-22',
    transcript:`[Rosa] "Sjip'el awat k'op ta sna xch'ulel pom... The sacred copal smoke carries our words to the ancestors."
[Community elder] "We must record the names of healing plants — ak'ubal wamal (night herb), yaxal te' (green tree) — before the forest disappears."`,
    docScore:43, vitalityScore:35 }
];

const SEED_VOCABULARY = [
  { id:'v1', word:'Diné bizaad', pos:'Noun Phrase', translation:'Navajo language', meaning:'The language of the People; literally "people-word"', language:'Navajo', community:'Diné Nation', storySource:'s1', example:'Diné bizaad binahjį\' ahéhee\' nisin.' },
  { id:'v2', word:'Dził Dits\'in', pos:'Proper Noun', translation:'Lukachukai Mountains', meaning:'Sacred mountain range central to Navajo cosmology and ceremonial practice', language:'Navajo', community:'Diné Nation', storySource:'s1', example:'Stories of the Dził Dits\'in connect us to our ancestors.' },
  { id:'v3', word:'Tsé Bit\'a\'í', pos:'Proper Noun', translation:'Shiprock (Winged Rock)', meaning:'Volcanic monolith, sacred landmark; translates as "rock with wings"', language:'Navajo', community:'Diné Nation', storySource:'s1', example:'Tsé Bit\'a\'í anchors our grammar in the homeland.' },
  { id:'v4', word:'Kamuy-nomi', pos:'Noun', translation:'Ritual prayers to spirits', meaning:'Collective ceremony of prayer and offering directed at nature spirits (Kamuy)', language:'Ainu', community:'Biratori Ainu', storySource:'s2', example:'Kamuy-nomi a-ki wa...' },
  { id:'v5', word:'Cise-kor-kamuy', pos:'Compound Noun', translation:'House-protecting spirit', meaning:'The guardian deity of the household fire; protects the family and hearth', language:'Ainu', community:'Biratori Ainu', storySource:'s2', example:'Cise-kor-kamuy a-eywanke.' },
  { id:'v6', word:'nis', pos:'Noun', translation:'Wooden mortar', meaning:'Traditional tool used for pounding grain; central to Ainu material culture vocabulary', language:'Ainu', community:'Biratori Ainu', storySource:'s2', example:'The nis is carved from elm wood.' },
  { id:'v7', word:'siku', pos:'Noun', translation:'Needle', meaning:'Bone or metal sewing implement; used in embroidery of traditional Ainu garments', language:'Ainu', community:'Biratori Ainu', storySource:'s2', example:'Elder Sekine uses the siku for pattern sewing.' },
  { id:'v8', word:'Gaeilge', pos:'Proper Noun', translation:'Irish language', meaning:'The Irish language; one of the oldest written languages in Western Europe', language:'Irish', community:'Connemara Gaeltacht', storySource:'s3', example:'Is as Gaeilge a labhraímid.' },
  { id:'v9', word:'Gaeltacht', pos:'Noun', translation:'Irish-speaking region', meaning:'Geographically defined districts where Irish is the primary community language', language:'Irish', community:'Connemara Gaeltacht', storySource:'s3', example:'Connemara is a core Gaeltacht region.' },
  { id:'v10', word:'bandarr', pos:'Noun', translation:'Kangaroo', meaning:'Red kangaroo; important totemic and food animal in Gamilaraay culture', language:'Gamilaraay', community:'Gomeroi People', storySource:'s4', example:'We speak of the bandarr who runs at dusk.' },
  { id:'v11', word:'dhinawan', pos:'Noun', translation:'Emu', meaning:'Emu bird; featured in Gamilaraay Dreaming stories and sky stories', language:'Gamilaraay', community:'Gomeroi People', storySource:'s4', example:'The dhinawan constellation marks the harvest.' },
  { id:'v12', word:'Marumuya', pos:'Interjection', translation:'Welcome', meaning:'Formal welcome expression used in ceremonial and community gatherings', language:'Gamilaraay', community:'Gomeroi People', storySource:'s4', example:'Marumuya — we welcome you to country.' }
];

const SEED_LITERATURE = [
  { id:'l1', title:'Language Documentation', authors:'Anthony C. Woodbury', year:2011, journal:'The Oxford Handbook of Endangered Languages', keywords:['documentation','community archive','language vitality'],
    abstract:'Woodbury distinguishes "language documentation" — creating a multi-purpose, multiplex record of communicative practices — from "language description." Documentation must serve both the scientific community and the speech community itself, prioritizing speakers\' own goals and cultural context.',
    findings:'Evidence suggests that community-driven documentation significantly improves long-term language retention outcomes. Archives must be multiplex and capture everyday speech alongside formal registers. The evidence further suggests that metadata-rich records enable more effective revitalization programs.',
    agent:'Research Supervisor Agent & Story Analysis Agent' },
  { id:'l2', title:'Data and Language Documentation', authors:'Jeff Good', year:2011, journal:'The Oxford Handbook of Language Documentation',keywords:['metadata','OLAC','data standards','archival'],
    abstract:'Good examines technical and structural requirements for language data, emphasizing transparency, portability, and searchability. He advocates for OLAC (Open Language Archives Community) and IMDI metadata schemas to ensure long-term archive viability and interoperability across linguistic databases.',
    findings:'This pattern may indicate that standardized metadata schemas (OLAC/IMDI) dramatically improve cross-archive discoverability. Further verification is recommended regarding which metadata fields are most critical for revitalization versus documentation purposes.',
    agent:'Metadata Agent' },
  { id:'l3', title:'Research Methods in Language Documentation', authors:'Friederike Lüpke', year:2015, journal:'Language Documentation & Conservation',keywords:['fieldwork','transcription','naturalistic data'],
    abstract:'Lüpke advocates for fieldwork methodologies that prioritize naturalistic, interactional data over citation-form elicitation. She emphasizes the importance of capturing multiple genres — narrative, conversation, song — and recording speech in its natural sociolinguistic context including silence, gesture, and prosody.',
    findings:'The evidence suggests that multi-genre documentation produces more comprehensive lexical and grammatical coverage than single-register elicitation. Documentation in authentic social contexts may indicate higher community acceptance of archive materials.',
    agent:'Documentation Agent' },
  { id:'l4', title:'Archiving and Language Documentation', authors:'Lisa Conathan', year:2011, journal:'The Oxford Handbook of Language Documentation',keywords:['digital archive','ethics','access rights','AILLA'],
    abstract:'Conathan examines the role of digital archives in language preservation, focusing on the Archive of the Indigenous Languages of Latin America (AILLA). She addresses community-led archiving models, ethical data protocols, and the balance between open access and community privacy rights.',
    findings:'Archival evidence suggests that community ownership of archive access rights is essential for ethical documentation. This pattern may indicate that archives without clear community consent protocols face long-term sustainability challenges. Further verification is recommended for all newly deposited materials.',
    agent:'Archiving Agent' },
  { id:'l5', title:'Creating Lexical Resources for Endangered Languages', authors:'Lam, Al Tarouti & Kalita', year:2022, journal:'ACM Digital Library — Computational Linguistics',keywords:['lexicon','NLP','dictionary','computational'],
    abstract:'Lam et al. present computational methods for building lexical resources from raw field transcripts of endangered languages. They discuss automated tokenization, part-of-speech tagging, and standardization of bilingual dictionary formats, advocating for community-validated wordlists.',
    findings:'Evidence suggests that semi-automated lexicon extraction with community validation produces higher-quality word lists than fully manual or fully automated approaches. This pattern may indicate significant efficiency gains when NLP tools are adapted for low-resource language contexts.',
    agent:'Lexicon Agent' }
];

const SEED_AUDIO = [
  { id:'a1', title:'Elder Hosteen Morning Prayer Recitation', language:'Navajo', community:'Diné Nation', speaker:'Elder Hosteen Yazzie', duration:'3:42', genre:'Ceremonial Speech', date:'2024-01-15', size:'8.4 MB', notes:'Recorded at sunrise. Contains sacred vocabulary not for public distribution.' },
  { id:'a2', title:'Ainu Kamuy Yukar Epic Fragment', language:'Ainu', community:'Biratori Ainu', speaker:'Elder Kimura', duration:'12:18', genre:'Epic Poetry', date:'2024-02-10', size:'28.2 MB', notes:'Fragment of a multi-hour Yukar epic. Family access rights apply to full recording.' },
  { id:'a3', title:'Máire Conversational Irish Interview', language:'Irish (Gaeilge)', community:'Connemara Gaeltacht', speaker:'Máire Ní Fhlathartha', duration:'28:05', genre:'Interview/Conversation', date:'2024-03-05', size:'64.1 MB', notes:'Natural conversation recording in home setting. Code-switching documented.' }
];

// ─── DATABASE ─────────────────────────────────────────
let DB = { stories:[], vocabulary:[], literature:[], audio:[], agentLogs:[], reports:{} };

function initDB() {
  const raw = localStorage.getItem('elsa_db');
  if (raw) {
    try { DB = JSON.parse(raw); } catch(e) { seedDB(); }
  } else { seedDB(); }
}

function seedDB() {
  DB.stories = JSON.parse(JSON.stringify(SEED_STORIES));
  DB.vocabulary = JSON.parse(JSON.stringify(SEED_VOCABULARY));
  DB.literature = JSON.parse(JSON.stringify(SEED_LITERATURE));
  DB.audio = JSON.parse(JSON.stringify(SEED_AUDIO));
  DB.agentLogs = [];
  DB.reports = {};
  saveDB();
}

function saveDB() { try { localStorage.setItem('elsa_db', JSON.stringify(DB)); } catch(e) { console.warn('Storage full'); } }

// ─── ROUTING / NAVIGATION ─────────────────────────────
let currentPage = 'home';

function navigate(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const pg = document.getElementById('page-' + pageId);
  if (pg) { pg.classList.add('active'); currentPage = pageId; }
  const ni = document.querySelector(`.nav-item[data-page="${pageId}"]`);
  if (ni) ni.classList.add('active');
  const topTitle = document.getElementById('topbar-page-title');
  if (topTitle) topTitle.textContent = PAGE_TITLES[pageId] || 'Dashboard';
  // Trigger page-specific renderers
  PAGE_RENDERERS[pageId]?.();
  // Close mobile sidebar
  closeMobileSidebar();
}

const PAGE_TITLES = {
  home:'Home Dashboard', stories:'Story Archive', metadata:'Metadata Dashboard',
  lexicon:'Lexicon Dashboard', literature:'Literature Repository', vitality:'Language Vitality',
  audio:'Audio Archive', workspace:'Agent Workspace', report:'Research Report'
};

const PAGE_RENDERERS = {
  home: renderHome,
  stories: renderStories,
  metadata: renderMetadata,
  lexicon: renderLexicon,
  literature: renderLiterature,
  vitality: renderVitality,
  audio: renderAudio,
  workspace: renderWorkspace,
  report: renderReport
};

// ─── SIDEBAR ─────────────────────────────────────────
let sidebarCollapsed = false;

function toggleSidebar() {
  sidebarCollapsed = !sidebarCollapsed;
  document.getElementById('sidebar').classList.toggle('collapsed', sidebarCollapsed);
  const btn = document.getElementById('collapse-btn');
  if (btn) btn.textContent = sidebarCollapsed ? '›' : '‹';
}

function openMobileSidebar() {
  document.getElementById('sidebar').classList.add('mobile-open');
  document.getElementById('mobile-overlay').classList.add('visible');
}

function closeMobileSidebar() {
  document.getElementById('sidebar').classList.remove('mobile-open');
  document.getElementById('mobile-overlay').classList.remove('visible');
}

// ─── THEME ────────────────────────────────────────────
let darkMode = true;

function toggleTheme() {
  darkMode = !darkMode;
  document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  const btn = document.getElementById('theme-btn');
  if (btn) btn.innerHTML = darkMode ? '☀️ <span>Light</span>' : '🌙 <span>Dark</span>';
  localStorage.setItem('elsa_theme', darkMode ? 'dark' : 'light');
}

function loadTheme() {
  const saved = localStorage.getItem('elsa_theme');
  if (saved === 'light') { darkMode = false; document.documentElement.setAttribute('data-theme','light'); }
}

// ─── NOTIFICATIONS ────────────────────────────────────
function notify(title, msg, type = 'info') {
  const icons = { info:'ℹ️', success:'✅', warning:'⚠️', error:'❌' };
  const container = document.getElementById('notification-container');
  const el = document.createElement('div');
  el.className = `notification ${type}`;
  el.innerHTML = `<span class="notif-icon">${icons[type]||'ℹ️'}</span>
    <div class="notif-body"><div class="notif-title">${title}</div><div class="notif-msg">${msg}</div></div>
    <button class="notif-close" onclick="this.parentElement.remove()">✕</button>`;
  container.appendChild(el);
  setTimeout(() => el.remove(), 5500);
}

// ─── UTILITIES ────────────────────────────────────────
function getUnique(arr, key) { return [...new Set(arr.map(x => x[key]).filter(Boolean))]; }
function fmtDate(d) { return new Date(d).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}); }
function delay(ms) { return new Promise(r => setTimeout(r, ms)); }
function escHtml(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

function calcStats() {
  const stories = DB.stories;
  const languages = getUnique(stories,'language').length;
  const communities = getUnique(stories,'community').length;
  const analyzed = stories.filter(s=>s.status==='Analyzed').length;
  const avgDoc = stories.length ? Math.round(stories.reduce((a,s)=>a+(s.docScore||50),0)/stories.length) : 0;
  const avgVit = stories.length ? Math.round(stories.reduce((a,s)=>a+(s.vitalityScore||30),0)/stories.length) : 0;
  return { totalStories:stories.length, languages, communities, totalVocab:DB.vocabulary.length,
           analyzed, pending:stories.length-analyzed, docScore:avgDoc, vitalityScore:avgVit };
}

// ─── SVG CHART HELPERS ────────────────────────────────
function createBarChart(data, containerId, opts = {}) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const { colors = ['#009EDB','#CCA43B','#10C98A','#A78BFA','#F472B6','#FB923C'],
          height = 220, showValues = true } = opts;
  if (!data.length) { container.innerHTML = '<div class="empty-state"><div class="empty-icon">📊</div><p>No data available</p></div>'; return; }
  const max = Math.max(...data.map(d=>d.value), 1);
  const W = container.clientWidth || 400, H = height;
  const padL = 45, padB = 50, padT = 20, padR = 15;
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;
  const bW = Math.max(10, Math.min(50, (chartW / data.length) * 0.65));
  const gap = (chartW - bW * data.length) / (data.length + 1);
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" class="chart-svg">`;
  // Grid lines
  [0,25,50,75,100].forEach(pct => {
    const y = padT + chartH - (pct / 100) * chartH;
    const val = Math.round(max * pct / 100);
    svg += `<line x1="${padL}" y1="${y}" x2="${W-padR}" y2="${y}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3"/>
            <text x="${padL-6}" y="${y+4}" text-anchor="end" fill="var(--text-muted)" font-size="10">${val}</text>`;
  });
  data.forEach((d, i) => {
    const bH = Math.max(2, (d.value / max) * chartH);
    const x = padL + gap + i * (bW + gap);
    const y = padT + chartH - bH;
    const color = d.color || colors[i % colors.length];
    svg += `<rect class="bar-rect" x="${x}" y="${y}" width="${bW}" height="${bH}" rx="3" fill="${color}">
              <title>${d.label}: ${d.value}</title></rect>`;
    if (showValues) svg += `<text x="${x + bW/2}" y="${y-5}" text-anchor="middle" fill="var(--text-secondary)" font-size="10" font-weight="600">${d.value}</text>`;
    // X label (truncate)
    const lbl = d.label.length > 10 ? d.label.substring(0,9)+'…' : d.label;
    svg += `<text x="${x + bW/2}" y="${padT+chartH+16}" text-anchor="middle" fill="var(--text-muted)" font-size="9.5" transform="rotate(-20,${x+bW/2},${padT+chartH+16})">${lbl}</text>`;
  });
  svg += `</svg>`;
  container.innerHTML = svg;
}

function createPieChart(data, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const colors = ['#009EDB','#CCA43B','#10C98A','#A78BFA','#F472B6','#FB923C','#34D399','#F87171'];
  const total = data.reduce((a,d)=>a+d.value,0);
  if (!total) { container.innerHTML = '<div class="empty-state"><div class="empty-icon">🥧</div><p>No data</p></div>'; return; }
  const R = 75, CX = 100, CY = 90;
  let svg = `<svg viewBox="0 0 280 180" width="100%" class="chart-svg">`;
  let angle = -Math.PI / 2;
  data.forEach((d, i) => {
    const slice = (d.value / total) * Math.PI * 2;
    const x1 = CX + R * Math.cos(angle), y1 = CY + R * Math.sin(angle);
    const x2 = CX + R * Math.cos(angle + slice), y2 = CY + R * Math.sin(angle + slice);
    const large = slice > Math.PI ? 1 : 0;
    const color = colors[i % colors.length];
    svg += `<path class="pie-slice" d="M${CX},${CY} L${x1},${y1} A${R},${R} 0 ${large},1 ${x2},${y2} Z" fill="${color}" opacity="0.9">
              <title>${d.label}: ${d.value} (${Math.round(d.value/total*100)}%)</title></path>`;
    // Legend
    svg += `<rect x="185" y="${15+i*22}" width="12" height="12" rx="2" fill="${color}"/>
            <text x="202" y="${25+i*22}" fill="var(--text-secondary)" font-size="10.5">${d.label.length>16?d.label.substring(0,15)+'…':d.label} (${Math.round(d.value/total*100)}%)</text>`;
    angle += slice;
  });
  svg += `</svg>`;
  container.innerHTML = svg;
}

// ─── HOME DASHBOARD ───────────────────────────────────
function renderHome() {
  const stats = calcStats();
  // Stat cards
  const statMap = [
    { id:'stat-stories', val:stats.totalStories, label:'Total Stories', icon:'📚', color:'#009EDB' },
    { id:'stat-langs', val:stats.languages, label:'Total Languages', icon:'🗣️', color:'#CCA43B' },
    { id:'stat-comms', val:stats.communities, label:'Communities', icon:'🏘️', color:'#10C98A' },
    { id:'stat-vocab', val:stats.totalVocab, label:'Vocabulary Items', icon:'📖', color:'#A78BFA' },
    { id:'stat-doc', val:stats.docScore+'%', label:'Documentation Score', icon:'📊', color:'#F472B6' },
    { id:'stat-vit', val:stats.vitalityScore+'%', label:'Vitality Score', icon:'🌿', color:'#FB923C' }
  ];
  statMap.forEach(s => {
    const el = document.getElementById(s.id);
    if (el) { el.querySelector('.stat-value').textContent = s.val; el.style.setProperty('--stat-color', s.color); }
  });
  // Recent uploads
  const recentUploads = document.getElementById('recent-uploads');
  if (recentUploads) {
    const recent = [...DB.stories].sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,4);
    recentUploads.innerHTML = recent.map(s => `
      <div class="activity-item">
        <div class="activity-icon" style="background:rgba(0,158,219,0.1)">📂</div>
        <div class="activity-content">
          <div class="activity-title">${escHtml(s.title)}</div>
          <div class="activity-desc">${escHtml(s.language)} · ${escHtml(s.community)}</div>
        </div>
        <div class="activity-time">${fmtDate(s.date)}</div>
      </div>`).join('');
  }
  // Agent feed
  const agentFeed = document.getElementById('agent-feed');
  if (agentFeed) {
    const feedData = [
      { icon:'👑', label:'Supervisor Agent', desc:'Report synthesized for Navajo corpus', time:'2h ago', color:'rgba(204,164,59,0.15)' },
      { icon:'🔍', label:'Documentation Agent', desc:'Structural analysis complete — Ainu', time:'5h ago', color:'rgba(0,212,255,0.1)' },
      { icon:'📊', label:'Metadata Agent', desc:'OLAC schema validated for 3 stories', time:'8h ago', color:'rgba(167,139,250,0.1)' },
      { icon:'🛡️', label:'Archiving Agent', desc:'Ethical review completed — Irish corpus', time:'1d ago', color:'rgba(244,114,182,0.1)' }
    ];
    agentFeed.innerHTML = feedData.map(f=>`
      <div class="activity-item">
        <div class="activity-icon" style="background:${f.color}">${f.icon}</div>
        <div class="activity-content">
          <div class="activity-title">${f.label}</div>
          <div class="activity-desc">${f.desc}</div>
        </div>
        <div class="activity-time">${f.time}</div>
      </div>`).join('');
  }
  // Score rings
  renderScoreRing('doc-ring', stats.docScore, '#009EDB');
  renderScoreRing('vit-ring', stats.vitalityScore, '#10C98A');
}

function renderScoreRing(id, pct, color) {
  const el = document.getElementById(id);
  if (!el) return;
  const r = 36, circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  el.innerHTML = `<div class="score-ring">
    <svg width="90" height="90">
      <circle class="score-ring-bg" cx="45" cy="45" r="${r}" stroke-width="7"/>
      <circle class="score-ring-fill" cx="45" cy="45" r="${r}" stroke-width="7" stroke="${color}"
        stroke-dasharray="${circ}" stroke-dashoffset="${offset}"/>
    </svg>
    <div class="score-ring-label"><span class="score-ring-value">${pct}</span><span class="score-ring-unit">%</span></div>
  </div>`;
}

// ─── STORY ARCHIVE ────────────────────────────────────
let storyFilters = { q:'', language:'', region:'', community:'', genre:'', sort:'date-desc' };

function renderStories() {
  populateStoryFilters();
  applyStoryFilters();
}

function populateStoryFilters() {
  const langs = document.getElementById('filter-language');
  const regions = document.getElementById('filter-region');
  const comms = document.getElementById('filter-community');
  const genres = document.getElementById('filter-genre');
  const populate = (el, values) => {
    if (!el) return;
    const cur = el.value;
    el.innerHTML = `<option value="">All ${el.dataset.label||''}</option>` + values.map(v=>`<option value="${escHtml(v)}" ${cur===v?'selected':''}>${escHtml(v)}</option>`).join('');
  };
  populate(langs, getUnique(DB.stories,'language'));
  populate(regions, getUnique(DB.stories,'region'));
  populate(comms, getUnique(DB.stories,'community'));
  populate(genres, getUnique(DB.stories,'genre'));
}

function applyStoryFilters() {
  let filtered = [...DB.stories];
  const q = storyFilters.q.toLowerCase();
  if (q) filtered = filtered.filter(s => s.title.toLowerCase().includes(q) || s.language.toLowerCase().includes(q) || s.community.toLowerCase().includes(q));
  if (storyFilters.language) filtered = filtered.filter(s=>s.language===storyFilters.language);
  if (storyFilters.region) filtered = filtered.filter(s=>s.region===storyFilters.region);
  if (storyFilters.community) filtered = filtered.filter(s=>s.community===storyFilters.community);
  if (storyFilters.genre) filtered = filtered.filter(s=>s.genre===storyFilters.genre);
  if (storyFilters.sort==='date-desc') filtered.sort((a,b)=>new Date(b.date)-new Date(a.date));
  else if (storyFilters.sort==='date-asc') filtered.sort((a,b)=>new Date(a.date)-new Date(b.date));
  else if (storyFilters.sort==='title') filtered.sort((a,b)=>a.title.localeCompare(b.title));
  renderStoryGrid(filtered);
}

function renderStoryGrid(stories) {
  const grid = document.getElementById('stories-grid');
  if (!grid) return;
  if (!stories.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:span 3"><div class="empty-icon">📭</div><h3>No stories found</h3><p>Try adjusting your search filters.</p></div>`;
    return;
  }
  grid.innerHTML = stories.map(s => {
    const statusBadge = s.status==='Analyzed'
      ? '<span class="badge badge-success">✅ Analyzed</span>'
      : '<span class="badge badge-warning">⏳ Pending</span>';
    return `<div class="story-card" onclick="openStoryModal('${s.id}')">
      <div class="story-card-header">
        <div class="story-card-title">${escHtml(s.title)}</div>
        ${statusBadge}
      </div>
      <div class="story-card-meta">
        <span class="badge badge-primary">${escHtml(s.language)}</span>
        <span class="badge badge-accent">${escHtml(s.genre)}</span>
      </div>
      <p class="story-card-preview">${escHtml(s.transcript.substring(0,150))}…</p>
      <div class="story-card-footer">
        <span>🏘️ ${escHtml(s.community)}</span>
        <span>📅 ${fmtDate(s.date)}</span>
      </div>
    </div>`;
  }).join('');
}

function openStoryModal(id) {
  const s = DB.stories.find(x=>x.id===id);
  if (!s) return;
  const modal = document.getElementById('story-modal');
  document.getElementById('modal-title').textContent = s.title;
  document.getElementById('modal-body').innerHTML = `
    <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:1rem">
      <span class="badge badge-primary">${escHtml(s.language)}</span>
      <span class="badge badge-accent">${escHtml(s.genre)}</span>
      <span class="badge badge-muted">📍 ${escHtml(s.region)}</span>
      <span class="badge badge-muted">🏘️ ${escHtml(s.community)}</span>
      <span class="badge ${s.status==='Analyzed'?'badge-success':'badge-warning'}">${s.status}</span>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;margin-bottom:1rem;font-size:0.82rem;color:var(--text-secondary)">
      <div><strong>Speaker:</strong> ${escHtml(s.speaker)}</div>
      <div><strong>Age:</strong> ${s.speakerAge}</div>
      <div><strong>Gender:</strong> ${escHtml(s.gender)}</div>
      <div><strong>Recorded:</strong> ${fmtDate(s.date)}</div>
      <div><strong>Doc Score:</strong> ${s.docScore}%</div>
      <div><strong>Vitality:</strong> ${s.vitalityScore}%</div>
    </div>
    <label class="form-label">Transcript</label>
    <pre style="white-space:pre-wrap;font-family:var(--font);font-size:0.83rem;color:var(--text-secondary);background:var(--bg-input);padding:1rem;border-radius:8px;border:1px solid var(--border);max-height:220px;overflow-y:auto;line-height:1.6">${escHtml(s.transcript)}</pre>
    ${s.status==='Pending'?`<div style="margin-top:1rem"><button class="btn btn-primary btn-block" onclick="closeModal();navigate('workspace')">⚙️ Analyze in Agent Workspace</button></div>`:''}`;
  modal.style.display = 'flex';
}

function closeModal() {
  document.querySelectorAll('.modal-overlay').forEach(m => m.style.display = 'none');
}

// ─── ADD STORY FORM ───────────────────────────────────
function submitStoryForm(e) {
  e.preventDefault();
  const f = e.target;
  const story = {
    id: 'story_' + Date.now(),
    title: f.storyTitle.value.trim(),
    language: f.storyLang.value.trim(),
    community: f.storyCommunity.value.trim(),
    region: f.storyRegion.value.trim(),
    genre: f.storyGenre.value,
    speaker: f.storySpeaker.value.trim(),
    speakerAge: parseInt(f.storyAge.value)||0,
    gender: f.storyGender.value,
    transcript: f.storyTranscript.value.trim(),
    status: 'Pending',
    date: new Date().toISOString().split('T')[0],
    docScore: 0, vitalityScore: 0
  };
  DB.stories.push(story);
  saveDB();
  f.reset();
  notify('Story Archived', `"${story.title}" has been saved to the archive.`, 'success');
  navigate('stories');
}

// ─── METADATA DASHBOARD ───────────────────────────────
function renderMetadata() {
  setTimeout(() => {
    // Community distribution
    const commCounts = {};
    DB.stories.forEach(s=>{ commCounts[s.community]=(commCounts[s.community]||0)+1; });
    createBarChart(Object.entries(commCounts).map(([k,v])=>({label:k,value:v})), 'chart-community');

    // Region distribution
    const regCounts = {};
    DB.stories.forEach(s=>{ const r=s.region.split(',')[1]?.trim()||s.region; regCounts[r]=(regCounts[r]||0)+1; });
    createPieChart(Object.entries(regCounts).map(([k,v])=>({label:k,value:v})), 'chart-region');

    // Story type / genre
    const genreCounts = {};
    DB.stories.forEach(s=>{ genreCounts[s.genre]=(genreCounts[s.genre]||0)+1; });
    createBarChart(Object.entries(genreCounts).map(([k,v])=>({label:k,value:v})), 'chart-genre', {colors:['#A78BFA','#F472B6','#FB923C','#34D399']});

    // Age group
    const ageCounts = {'Youth (< 35)':0,'Adult (35-59)':0,'Elder (60+)':0};
    DB.stories.forEach(s=>{
      if (s.speakerAge<35) ageCounts['Youth (< 35)']++;
      else if (s.speakerAge<60) ageCounts['Adult (35-59)']++;
      else ageCounts['Elder (60+)']++;
    });
    createPieChart(Object.entries(ageCounts).map(([k,v])=>({label:k,value:v})), 'chart-age', );

    // Gender distribution
    const genderCounts = {};
    DB.stories.forEach(s=>{ genderCounts[s.gender]=(genderCounts[s.gender]||0)+1; });
    createPieChart(Object.entries(genderCounts).map(([k,v])=>({label:k,value:v})), 'chart-gender');

    // Stats table
    renderMetaTable();
  }, 100);
}

function renderMetaTable() {
  const tbody = document.getElementById('meta-table-body');
  if (!tbody) return;
  tbody.innerHTML = DB.stories.map(s=>`
    <tr>
      <td>${escHtml(s.title)}</td>
      <td><span class="badge badge-primary">${escHtml(s.language)}</span></td>
      <td>${escHtml(s.community)}</td>
      <td>${escHtml(s.genre)}</td>
      <td>${s.speakerAge}</td>
      <td>${escHtml(s.gender)}</td>
      <td><span class="badge ${s.status==='Analyzed'?'badge-success':'badge-warning'}">${s.status}</span></td>
    </tr>`).join('');
}

// ─── LEXICON DASHBOARD ────────────────────────────────
let lexFilter = { q:'', language:'', pos:'' };

function renderLexicon() {
  const langFilter = document.getElementById('lex-lang-filter');
  if (langFilter) {
    // Always rebuild so new languages from added vocab appear
    langFilter.innerHTML = '<option value="">All Languages</option>';
    getUnique(DB.vocabulary,'language').forEach(l=>{
      const o = document.createElement('option'); o.value=l; o.textContent=l; langFilter.appendChild(o);
    });
  }
  applyLexFilter();
}

function applyLexFilter() {
  let filtered = [...DB.vocabulary];
  const q = lexFilter.q.toLowerCase();
  if (q) filtered = filtered.filter(v=>v.word.toLowerCase().includes(q)||v.translation.toLowerCase().includes(q)||v.meaning.toLowerCase().includes(q));
  if (lexFilter.language) filtered = filtered.filter(v=>v.language===lexFilter.language);
  if (lexFilter.pos) filtered = filtered.filter(v=>v.pos===lexFilter.pos);
  const grid = document.getElementById('lexicon-grid');
  if (!grid) return;
  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:span 3"><div class="empty-icon">📖</div><h3>No vocabulary found</h3><p>Try a different search term.</p></div>`;
    return;
  }
  grid.innerHTML = filtered.map(v => {
    const story = DB.stories.find(s=>s.id===v.storySource);
    return `<div class="lex-card">
      <div class="lex-word">${escHtml(v.word)}</div>
      <div class="lex-pos">${escHtml(v.pos)}</div>
      <div class="lex-translation">→ ${escHtml(v.translation)}</div>
      <div class="lex-meaning">${escHtml(v.meaning)}</div>
      <p style="font-size:0.78rem;color:var(--text-muted);font-style:italic;margin-bottom:0.5rem">"${escHtml(v.example)}"</p>
      <div class="lex-meta">
        <span class="badge badge-primary">${escHtml(v.language)}</span>
        <span class="badge badge-muted">🏘️ ${escHtml(v.community)}</span>
        ${story?`<span class="badge badge-accent">📚 ${escHtml(story.title.substring(0,25))}…</span>`:''}
      </div>
    </div>`;
  }).join('');
}

function submitLexiconForm(e) {
  e.preventDefault();
  const f = e.target;
  const item = {
    id:'v_'+Date.now(), word:f.lexWord.value.trim(), pos:f.lexPos.value,
    translation:f.lexTrans.value.trim(), meaning:f.lexMeaning.value.trim(),
    language:f.lexLang.value.trim(), community:f.lexComm.value.trim(),
    storySource:'', example:f.lexExample.value.trim()
  };
  DB.vocabulary.push(item); saveDB(); f.reset();
  notify('Lexeme Added',`"${item.word}" added to the lexicon.`,'success');
  applyLexFilter();
}

function exportLexiconCSV() {
  let csv = 'Word,POS,Translation,Meaning,Language,Community,Example\n';
  DB.vocabulary.forEach(v=>{
    csv += [v.word,v.pos,v.translation,v.meaning,v.language,v.community,v.example].map(x=>`"${String(x).replace(/"/g,'""')}"`).join(',') + '\n';
  });
  const blob = new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href=url; a.download='lexicon.csv'; a.click(); URL.revokeObjectURL(url);
  notify('CSV Exported','Lexicon downloaded successfully.','success');
}

// ─── LITERATURE REPOSITORY ────────────────────────────
let litFilter = { q:'', topic:'' };

function renderLiterature() {
  applyLitFilter();
}

function applyLitFilter() {
  let filtered = [...DB.literature];
  const q = litFilter.q.toLowerCase();
  if (q) filtered = filtered.filter(l=>l.title.toLowerCase().includes(q)||l.authors.toLowerCase().includes(q)||l.abstract.toLowerCase().includes(q));
  const grid = document.getElementById('lit-grid');
  if (!grid) return;
  grid.innerHTML = filtered.map(l=>`
    <div class="lit-card">
      <div class="lit-card-header">
        <div>
          <div class="lit-title">${escHtml(l.title)}</div>
          <div class="lit-authors">${escHtml(l.authors)} (${l.year}) — <em>${escHtml(l.journal)}</em></div>
        </div>
        <span class="badge badge-accent">${l.year}</span>
      </div>
      <p class="lit-abstract">${escHtml(l.abstract)}</p>
      <div class="lit-findings"><strong>Key Findings:</strong> ${escHtml(l.findings)}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:0.75rem">
        <div class="lit-keywords">${l.keywords.map(k=>`<span class="badge badge-muted">${escHtml(k)}</span>`).join('')}</div>
        <span class="badge badge-primary" style="font-size:0.65rem">🤖 ${escHtml(l.agent)}</span>
      </div>
    </div>`).join('');
}

// ─── LANGUAGE VITALITY ────────────────────────────────
const VITALITY_LEVELS = [
  { label:'Safe', color:'#10C98A', minScore:80, icon:'🌿', desc:'Language is spoken by all generations with full intergenerational transmission.' },
  { label:'Vulnerable', color:'#34D399', minScore:60, icon:'🟡', desc:'Most children speak the language, but restricted to certain domains.' },
  { label:'Definitely Endangered', color:'#F59E0B', minScore:40, icon:'⚠️', desc:'Children no longer learn the language as mother tongue in the home.' },
  { label:'Severely Endangered', color:'#F97316', minScore:20, icon:'🔴', desc:'Language is spoken by grandparents; parents do not use it with children.' },
  { label:'Critically Endangered', color:'#EF4444', minScore:0, icon:'💀', desc:'Youngest speakers are grandparents and older. Used in limited ceremonies.' }
];

function renderVitality() {
  const container = document.getElementById('vitality-languages');
  if (!container) return;
  const langScores = {};
  DB.stories.forEach(s=>{
    if (!langScores[s.language]) langScores[s.language] = { scores:[], community:s.community };
    langScores[s.language].scores.push(s.vitalityScore||30);
  });
  container.innerHTML = Object.entries(langScores).map(([lang,data])=>{
    const avg = Math.round(data.scores.reduce((a,b)=>a+b,0)/data.scores.length);
    const level = VITALITY_LEVELS.find(l=>avg>=l.minScore) || VITALITY_LEVELS[VITALITY_LEVELS.length-1];
    return `<div class="vitality-card" style="background:color-mix(in srgb, ${level.color} 8%, var(--bg-card));border-color:color-mix(in srgb,${level.color} 30%, var(--border))">
      <div class="vitality-icon">${level.icon}</div>
      <div class="vitality-info">
        <h4 style="color:var(--text-primary)">${escHtml(lang)}</h4>
        <p>${escHtml(data.community)} · <strong style="color:${level.color}">${level.label}</strong></p>
      </div>
      <div style="text-align:right">
        <div class="vitality-score" style="color:${level.color}">${avg}</div>
        <div style="font-size:0.65rem;color:var(--text-muted)">/ 100</div>
      </div>
    </div>`;
  }).join('');

  // Render vitality meter bars
  const meter = document.getElementById('vitality-factor-meter');
  if (meter) {
    const factors = [
      { label:'Active Speaker Population', value:42, color:'#F59E0B' },
      { label:'Intergenerational Transmission', value:28, color:'#EF4444' },
      { label:'Community Language Attitudes', value:65, color:'#10C98A' },
      { label:'Educational Domain Support', value:38, color:'#F97316' },
      { label:'Governmental / Institutional Support', value:25, color:'#EF4444' },
      { label:'Documentation Level', value:72, color:'#10C98A' }
    ];
    meter.innerHTML = `<div class="vitality-meter">` + factors.map(f=>`
      <div class="vitality-row">
        <div class="vitality-label">${f.label}</div>
        <div class="vitality-bar"><div class="vitality-fill" style="width:${f.value}%;background:${f.color}"></div></div>
        <div class="vitality-pct" style="color:${f.color}">${f.value}%</div>
      </div>`).join('') + `</div>`;
  }
}

// ─── AUDIO ARCHIVE ────────────────────────────────────
function renderAudio() {
  const grid = document.getElementById('audio-grid');
  if (!grid) return;
  grid.innerHTML = DB.audio.map(a=>`
    <div class="audio-card">
      <div class="audio-icon">🎙️</div>
      <div class="audio-title">${escHtml(a.title)}</div>
      <div class="audio-meta">
        <span class="badge badge-primary">${escHtml(a.language)}</span>
        <span class="badge badge-muted">🏘️ ${escHtml(a.community)}</span><br>
        <span style="margin-top:0.25rem;display:inline-block">🎤 ${escHtml(a.speaker)} · ⏱️ ${escHtml(a.duration)} · 💾 ${escHtml(a.size)}</span>
      </div>
      <div class="audio-player">
        <div class="audio-controls">
          <button class="play-btn" onclick="toggleAudio(this)" data-id="${a.id}">▶</button>
          <div class="audio-progress" onclick="seekAudio(event, '${a.id}')">
            <div class="audio-progress-fill" id="aprog-${a.id}" style="width:0%"></div>
          </div>
          <span class="audio-time" id="atime-${a.id}">0:00 / ${escHtml(a.duration)}</span>
        </div>
      </div>
      <div style="font-size:0.73rem;color:var(--text-muted);margin-top:0.5rem;font-style:italic">${escHtml(a.notes)}</div>
    </div>`).join('');
}

let audioSimTimers = {};
function toggleAudio(btn) {
  const id = btn.dataset.id;
  if (audioSimTimers[id]) {
    clearInterval(audioSimTimers[id]);
    delete audioSimTimers[id];
    btn.textContent = '▶';
    return;
  }
  btn.textContent = '⏸';
  let progress = 0;
  audioSimTimers[id] = setInterval(() => {
    progress = Math.min(100, progress + 0.5);
    const bar = document.getElementById('aprog-'+id);
    if (bar) bar.style.width = progress + '%';
    if (progress >= 100) { clearInterval(audioSimTimers[id]); delete audioSimTimers[id]; btn.textContent='▶'; }
  }, 150);
}

function submitAudioForm(e) {
  e.preventDefault();
  const f = e.target;
  const rec = {
    id:'a_'+Date.now(), title:f.audioTitle.value.trim(), language:f.audioLang.value.trim(),
    community:f.audioComm.value.trim(), speaker:f.audioSpeaker.value.trim(),
    duration:'0:00', genre:f.audioGenre.value, date:new Date().toISOString().split('T')[0],
    size:'Unknown', notes:f.audioNotes.value.trim()
  };
  DB.audio.push(rec); saveDB(); f.reset();
  notify('Recording Added',`"${rec.title}" added to the audio archive.`,'success');
  renderAudio();
}

// ─── AGENT WORKSPACE ──────────────────────────────────
const API_BASE = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') && window.location.port === '8080'
  ? 'http://localhost:3001'
  : window.location.origin;
let isBackendLive = false;

async function checkBackendHealth() {
  const badge = document.getElementById('api-status-badge');
  try {
    const res = await fetch(`${API_BASE}/api/health`);
    if (res.ok) {
      const data = await res.json();
      if (data.ok && data.hasKey) {
        isBackendLive = true;
        if (badge) {
          badge.className = 'badge badge-success';
          if (data.mode === 'openai') {
            badge.innerHTML = '🚀 OpenAI GPT-4o Mode';
          } else {
            badge.innerHTML = '🚀 Gemini AI Mode';
          }
          badge.style.display = 'inline-flex';
        }
        return true;
      } else {
        isBackendLive = false;
        if (badge) {
          badge.className = 'badge badge-warning';
          badge.innerHTML = '⚠️ Demo Mode (Missing API Key)';
          badge.style.display = 'inline-flex';
        }
        return false;
      }
    }
  } catch (e) {
    // backend offline
  }
  isBackendLive = false;
  if (badge) {
    badge.className = 'badge badge-muted';
    badge.innerHTML = '⚠️ Demo Mode (Backend Offline)';
    badge.style.display = 'inline-flex';
  }
  return false;
}

async function callAgentAPI(agentKey, story, additionalData = {}) {
  const response = await fetch(`${API_BASE}/api/agent/${agentKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ story, ...additionalData })
  });
  if (!response.ok) throw new Error(`Server returned status ${response.status}`);
  const data = await response.json();
  if (!data.success) throw new Error(data.error || 'Agent execution failed');
  return data;
}

let agentState = {
  running:false,
  agents:{
    documentation:{ name:'Documentation Agent', icon:'🔍', role:'Structural Analysis', theory:'Lüpke (2015)', progress:0, confidence:0, findings:0, status:'idle' },
    metadata:{ name:'Metadata Agent', icon:'📊', role:'Variable Classification', theory:'Jeff Good (2011)', progress:0, confidence:0, findings:0, status:'idle' },
    story:{ name:'Story Analysis Agent', icon:'📖', role:'Narrative & Cultural', theory:'Woodbury (2011)', progress:0, confidence:0, findings:0, status:'idle' },
    archiving:{ name:'Archiving Agent', icon:'🛡️', role:'Ethics & Access', theory:'Conathan (2011)', progress:0, confidence:0, findings:0, status:'idle' },
    lexicon:{ name:'Lexicon Agent', icon:'🔤', role:'Vocabulary Extraction', theory:'Lam et al. (2022)', progress:0, confidence:0, findings:0, status:'idle' },
    supervisor:{ name:'Research Supervisor', icon:'👑', role:'Synthesis & Report', theory:'Woodbury (2011)', progress:0, confidence:0, findings:0, status:'idle' }
  }
};

function renderWorkspace() {
  renderAgentCards();
  populateWorkspaceSelect();
  checkBackendHealth();
}

function renderAgentCards() {
  const grid = document.getElementById('agent-cards-grid');
  if (!grid) return;
  grid.innerHTML = Object.entries(agentState.agents).map(([key, a]) => {
    const statusClass = a.status === 'active' ? 'active' : a.status === 'done' ? 'done' : '';
    const statusDotClass = a.status === 'active' ? 'status-active' : a.status === 'done' ? 'status-done' : 'status-idle';
    const statusText = a.status === 'active' ? 'Processing…' : a.status === 'done' ? 'Complete' : 'Idle';
    return `<div class="agent-card ${statusClass}" id="agent-card-${key}">
      <div class="agent-header">
        <div class="agent-avatar">${a.icon}</div>
        <div><div class="agent-name">${a.name}</div><div class="agent-role">${a.role}</div></div>
      </div>
      <div class="agent-status-row">
        <div class="agent-status ${statusDotClass}"><span class="status-dot"></span>${statusText}</div>
        <span class="badge badge-muted" style="font-size:0.6rem">${a.theory}</span>
      </div>
      <div class="progress-bar"><div class="progress-fill" id="prog-${key}" style="width:${a.progress}%"></div></div>
      <div class="agent-metrics">
        <div class="metric-box"><div class="metric-value" id="conf-${key}">${a.confidence}%</div><div class="metric-label">Confidence</div></div>
        <div class="metric-box"><div class="metric-value" id="find-${key}">${a.findings}</div><div class="metric-label">Findings</div></div>
      </div>
    </div>`;
  }).join('');
}

function updateAgentCard(key, updates) {
  Object.assign(agentState.agents[key], updates);
  const card = document.getElementById('agent-card-'+key);
  if (card) {
    card.className = `agent-card ${updates.status==='active'?'active':updates.status==='done'?'done':''}`;
    const statusDotClass = updates.status==='active'?'status-active':updates.status==='done'?'status-done':'status-idle';
    const statusText = updates.status==='active'?'Processing…':updates.status==='done'?'Complete':'Idle';
    card.querySelector('.agent-status').className = `agent-status ${statusDotClass}`;
    card.querySelector('.agent-status').innerHTML = `<span class="status-dot"></span>${statusText}`;
  }
  const prog = document.getElementById('prog-'+key); if (prog) prog.style.width = (updates.progress||0)+'%';
  const conf = document.getElementById('conf-'+key); if (conf) conf.textContent = (updates.confidence||0)+'%';
  const find = document.getElementById('find-'+key); if (find) find.textContent = updates.findings||0;
  updateWorkflowNode(key, updates.status);
}

function updateWorkflowNode(key, status) {
  const node = document.getElementById('wf-node-'+key);
  if (node) node.className = `workflow-node ${status==='done'?'done':status==='active'?'active':''}`;
  const conn = document.getElementById('wf-conn-'+key);
  if (conn && status==='done') conn.classList.add('done');
}

function populateWorkspaceSelect() {
  const sel = document.getElementById('workspace-story-select');
  if (!sel) return;
  sel.innerHTML = DB.stories.map(s=>`<option value="${s.id}">${escHtml(s.title)} [${s.status}]</option>`).join('');
}

function addConsoleLog(agent, text, type) {
  const body = document.getElementById('console-body');
  if (!body) return;
  const time = new Date().toLocaleTimeString();
  const div = document.createElement('div');
  div.className = `log-line log-${type||agent}`;
  div.innerHTML = `<span class="log-time">[${time}]</span><span class="log-agent">${escHtml(agent)}:</span><span class="log-text">${escHtml(text)}</span>`;
  body.appendChild(div);
  body.scrollTop = body.scrollHeight;
}

// Fallback execution simulation functions
async function runDocumentationFallback(story) {
  updateAgentCard('documentation',{status:'active',progress:20});
  await delay(600);
  updateAgentCard('documentation',{progress:60});
  await delay(600);
  const txt = 'Phonological markers identified. The evidence suggests native morphological patterns are preserved in the transcript.';
  addConsoleLog('Documentation Agent','Initializing structural and orthographic scan…','documentation');
  await delay(800);
  addConsoleLog('Documentation Agent', txt, 'documentation');
  await delay(400);
  addConsoleLog('Documentation Agent','Further verification is recommended for dialectal variation markers.','documentation');
  updateAgentCard('documentation',{status:'done',progress:100,confidence:78,findings:4});
  return txt;
}

async function runMetadataFallback(story) {
  updateAgentCard('metadata',{status:'active',progress:30});
  await delay(500);
  updateAgentCard('metadata',{progress:70});
  await delay(500);
  const txt = `This pattern may indicate elder-centric language use. Age cohort analysis: 1 Elder speaker (Age ${story.speakerAge}). OLAC schema compliance: 94%. Genre classification validated.`;
  addConsoleLog('Metadata Agent','Extracting sociolinguistic variables and OLAC metadata fields…','metadata');
  await delay(800);
  addConsoleLog('Metadata Agent', txt, 'metadata');
  updateAgentCard('metadata',{status:'done',progress:100,confidence:85,findings:6});
  return txt;
}

async function runStoryFallback(story) {
  updateAgentCard('story',{status:'active',progress:20});
  await delay(600);
  updateAgentCard('story',{progress:60});
  await delay(600);
  const txt = 'Dominant themes identified: cultural identity, landscape connection, intergenerational transmission. The evidence suggests high affective valuation of linguistic heritage in this corpus. Community values are strongly represented.';
  addConsoleLog('Story Analysis Agent','Running qualitative narrative theme extraction…','story');
  await delay(800);
  addConsoleLog('Story Analysis Agent', txt, 'story');
  updateAgentCard('story',{status:'done',progress:100,confidence:82,findings:5});
  return txt;
}

async function runArchivingFallback(story) {
  updateAgentCard('archiving',{status:'active',progress:30});
  await delay(500);
  updateAgentCard('archiving',{progress:70});
  await delay(500);
  const txt = 'Community consent protocols recommended before open-access deposit. Further verification is recommended for sacred terminology access levels.';
  addConsoleLog('Archiving Agent','Evaluating ethical access protocols and archival compliance…','archiving');
  await delay(800);
  addConsoleLog('Archiving Agent', txt, 'archiving');
  updateAgentCard('archiving',{status:'done',progress:100,confidence:90,findings:3});
  return txt;
}

async function runLexiconFallback(story) {
  updateAgentCard('lexicon',{status:'active',progress:20});
  await delay(600);
  updateAgentCard('lexicon',{progress:60});
  await delay(600);
  addConsoleLog('Lexicon Agent','Tokenizing transcript and extracting candidate lexemes…','lexicon');
  await delay(800);
  const newWords = extractVocabFromStory(story);
  newWords.forEach(w => { if (!DB.vocabulary.some(v=>v.word===w.word)) DB.vocabulary.push(w); });
  saveDB();
  addConsoleLog('Lexicon Agent',`Extracted ${newWords.length} candidate lexemes. ${DB.vocabulary.length} total in dictionary.`,'lexicon');
  updateAgentCard('lexicon',{status:'done',progress:100,confidence:73,findings:newWords.length});
  return newWords;
}

async function runSupervisorFallback(story) {
  updateAgentCard('supervisor',{status:'active',progress:20});
  await delay(600);
  updateAgentCard('supervisor',{progress:60});
  await delay(600);
  addConsoleLog('Research Supervisor','Synthesizing all agent findings into final research report…','supervisor');
  await delay(800);
  story.status = 'Analyzed';
  story.docScore = 72 + Math.floor(Math.random()*20);
  story.vitalityScore = 25 + Math.floor(Math.random()*40);
  DB.reports[story.id] = generateReport(story);
  saveDB();
  updateAgentCard('supervisor',{status:'done',progress:100,confidence:88,findings:9});
  addConsoleLog('Research Supervisor','Synthesis complete. Academic report generated with cautious language framework.','supervisor');
}

async function runAgentAnalysis() {
  if (agentState.running) return;
  const sel = document.getElementById('workspace-story-select');
  const storyId = sel?.value;
  const story = DB.stories.find(s=>s.id===storyId);
  if (!story) { notify('No Story Selected','Please select a story to analyze.','warning'); return; }

  agentState.running = true;
  document.getElementById('run-analysis-btn').disabled = true;
  document.getElementById('console-body').innerHTML = '';

  // Reset all agents
  Object.keys(agentState.agents).forEach(k => updateAgentCard(k,{status:'idle',progress:0,confidence:0,findings:0}));

  // Re-check backend health
  await checkBackendHealth();

  addConsoleLog('SYSTEM','═══ Multi-Agent Analysis Pipeline Initialized ═══','system');
  addConsoleLog('SYSTEM',`Target corpus: "${story.title}" (${story.language})`, 'system');
  
  if (isBackendLive) {
    addConsoleLog('SYSTEM', 'Secure backend proxy connected. Activating real Google Gemini AI agents.', 'system');
  } else {
    addConsoleLog('SYSTEM', 'Backend proxy offline or API key missing. Activating simulated agent behaviors.', 'system');
  }
  await delay(800);

  const agentOutputs = {};

  // ── Agent 1: Documentation Agent
  let docText = '';
  if (isBackendLive) {
    updateAgentCard('documentation',{status:'active',progress:15});
    addConsoleLog('Documentation Agent','[AI Mode] Scanning phonology, morphology, and syntactic structure...','documentation');
    
    let docProg = 15;
    const docInterval = setInterval(() => {
      if (docProg < 90) {
        docProg += Math.floor(Math.random() * 8) + 2;
        updateAgentCard('documentation', { progress: Math.min(90, docProg) });
      }
    }, 300);

    try {
      const result = await callAgentAPI('documentation', story);
      clearInterval(docInterval);
      docText = result.text;
      addConsoleLog('Documentation Agent', docText, 'documentation');
      updateAgentCard('documentation',{status:'done',progress:100,confidence:84,findings:5});
    } catch (err) {
      clearInterval(docInterval);
      addConsoleLog('SYSTEM', `Gemini API call failed: ${err.message}. Falling back to simulated model.`, 'system');
      docText = await runDocumentationFallback(story);
    }
  } else {
    docText = await runDocumentationFallback(story);
  }
  agentOutputs.documentation = docText;
  await delay(600);

  // ── Agent 2: Metadata Agent
  let metaText = '';
  if (isBackendLive) {
    updateAgentCard('metadata',{status:'active',progress:15});
    addConsoleLog('Metadata Agent','[AI Mode] Parsing sociolinguistic metadata and OLAC compliance...','metadata');
    
    let metaProg = 15;
    const metaInterval = setInterval(() => {
      if (metaProg < 90) {
        metaProg += Math.floor(Math.random() * 8) + 2;
        updateAgentCard('metadata', { progress: Math.min(90, metaProg) });
      }
    }, 300);

    try {
      const result = await callAgentAPI('metadata', story);
      clearInterval(metaInterval);
      metaText = result.text;
      addConsoleLog('Metadata Agent', metaText, 'metadata');
      updateAgentCard('metadata',{status:'done',progress:100,confidence:89,findings:6});
    } catch (err) {
      clearInterval(metaInterval);
      addConsoleLog('SYSTEM', `Gemini API call failed: ${err.message}. Falling back to simulated model.`, 'system');
      metaText = await runMetadataFallback(story);
    }
  } else {
    metaText = await runMetadataFallback(story);
  }
  agentOutputs.metadata = metaText;
  await delay(600);

  // ── Agent 3: Story Analysis Agent
  let storyText = '';
  if (isBackendLive) {
    updateAgentCard('story',{status:'active',progress:15});
    addConsoleLog('Story Analysis Agent','[AI Mode] Extracting qualitative themes and landscape associations...','story');
    
    let storyProg = 15;
    const storyInterval = setInterval(() => {
      if (storyProg < 90) {
        storyProg += Math.floor(Math.random() * 8) + 2;
        updateAgentCard('story', { progress: Math.min(90, storyProg) });
      }
    }, 300);

    try {
      const result = await callAgentAPI('story', story);
      clearInterval(storyInterval);
      storyText = result.text;
      addConsoleLog('Story Analysis Agent', storyText, 'story');
      updateAgentCard('story',{status:'done',progress:100,confidence:86,findings:4});
    } catch (err) {
      clearInterval(storyInterval);
      addConsoleLog('SYSTEM', `Gemini API call failed: ${err.message}. Falling back to simulated model.`, 'system');
      storyText = await runStoryFallback(story);
    }
  } else {
    storyText = await runStoryFallback(story);
  }
  agentOutputs.story = storyText;
  await delay(600);

  // ── Agent 4: Archiving Agent
  let archivingText = '';
  if (isBackendLive) {
    updateAgentCard('archiving',{status:'active',progress:15});
    addConsoleLog('Archiving Agent','[AI Mode] Inspecting ethical deposit guidelines and access controls...','archiving');
    
    let archProg = 15;
    const archInterval = setInterval(() => {
      if (archProg < 90) {
        archProg += Math.floor(Math.random() * 8) + 2;
        updateAgentCard('archiving', { progress: Math.min(90, archProg) });
      }
    }, 300);

    try {
      const result = await callAgentAPI('archiving', story);
      clearInterval(archInterval);
      archivingText = result.text;
      addConsoleLog('Archiving Agent', archivingText, 'archiving');
      updateAgentCard('archiving',{status:'done',progress:100,confidence:92,findings:3});
    } catch (err) {
      clearInterval(archInterval);
      addConsoleLog('SYSTEM', `Gemini API call failed: ${err.message}. Falling back to simulated model.`, 'system');
      archivingText = await runArchivingFallback(story);
    }
  } else {
    archivingText = await runArchivingFallback(story);
  }
  agentOutputs.archiving = archivingText;
  await delay(600);

  // ── Agent 5: Lexicon Agent
  let lexiconText = '';
  if (isBackendLive) {
    updateAgentCard('lexicon',{status:'active',progress:15});
    addConsoleLog('Lexicon Agent','[AI Mode] Harvesting candidate vocabulary items from text transcript...','lexicon');
    
    let lexProg = 15;
    const lexInterval = setInterval(() => {
      if (lexProg < 90) {
        lexProg += Math.floor(Math.random() * 8) + 2;
        updateAgentCard('lexicon', { progress: Math.min(90, lexProg) });
      }
    }, 300);

    try {
      const result = await callAgentAPI('lexicon', story);
      clearInterval(lexInterval);
      
      const newWords = result.lexemes.map((lex, index) => ({
        id: 'v_gemini_' + Date.now() + '_' + index,
        word: lex.word,
        pos: lex.pos || 'Noun',
        translation: lex.translation,
        meaning: lex.meaning || `Extracted from "${story.title}"`,
        language: story.language,
        community: story.community,
        storySource: story.id,
        example: lex.example || ''
      }));
      
      newWords.forEach(w => {
        if (!DB.vocabulary.some(v => v.word.toLowerCase() === w.word.toLowerCase())) {
          DB.vocabulary.push(w);
        }
      });
      saveDB();
      
      lexiconText = `Extracted ${newWords.length} vocabulary items.`;
      addConsoleLog('Lexicon Agent', `Successfully extracted ${newWords.length} vocabulary terms. Added to dictionary.`, 'lexicon');
      updateAgentCard('lexicon',{status:'done',progress:100,confidence:80,findings:newWords.length});
    } catch (err) {
      clearInterval(lexInterval);
      addConsoleLog('SYSTEM', `Gemini API call failed: ${err.message}. Falling back to simulated model.`, 'system');
      const newWords = await runLexiconFallback(story);
      lexiconText = `Extracted ${newWords.length} terms.`;
    }
  } else {
    const newWords = await runLexiconFallback(story);
    lexiconText = `Extracted ${newWords.length} terms.`;
  }
  agentOutputs.lexicon = lexiconText;
  await delay(600);

  // ── Agent 6: Supervisor / Synthesis Agent
  if (isBackendLive) {
    updateAgentCard('supervisor',{status:'active',progress:15});
    addConsoleLog('Research Supervisor','[AI Mode] Performing meta-synthesis and UNESCO theory validation...','supervisor');
    
    let superProg = 15;
    const superInterval = setInterval(() => {
      if (superProg < 90) {
        superProg += Math.floor(Math.random() * 8) + 2;
        updateAgentCard('supervisor', { progress: Math.min(90, superProg) });
      }
    }, 300);

    try {
      const result = await callAgentAPI('supervisor', story, { agentOutputs });
      clearInterval(superInterval);
      
      story.status = 'Analyzed';
      story.docScore = result.report.docScore || 85;
      story.vitalityScore = result.report.vitalityScore || 50;
      
      DB.reports[story.id] = {
        storyId: story.id,
        generatedAt: new Date().toISOString(),
        sections: result.report.sections
      };
      saveDB();
      
      updateAgentCard('supervisor',{status:'done',progress:100,confidence:91,findings:10});
      addConsoleLog('Research Supervisor','Comprehensive academic report synthesized. Cautious language validations applied.','supervisor');
    } catch (err) {
      clearInterval(superInterval);
      addConsoleLog('SYSTEM', `Gemini API call failed: ${err.message}. Falling back to simulated model.`, 'system');
      await runSupervisorFallback(story);
    }
  } else {
    await runSupervisorFallback(story);
  }
  await delay(500);

  addConsoleLog('SYSTEM','═══ Pipeline Complete. Navigate to Research Report to view output. ═══','system');

  agentState.running = false;
  document.getElementById('run-analysis-btn').disabled = false;
  notify('Analysis Complete',`"${story.title}" has been fully analyzed. Report ready.`,'success');
}

function extractVocabFromStory(story) {
  const existing = new Set(DB.vocabulary.map(v=>v.word));
  const candidates = [];
  // Simple extraction: find bracketed translations
  const matches = story.transcript.matchAll(/'([^']+)'\s*\(([^)]+)\)/g);
  for (const m of matches) {
    if (!existing.has(m[1])) {
      candidates.push({ id:'v_'+Date.now()+'_'+candidates.length, word:m[1], pos:'Noun', translation:m[2], meaning:`Extracted from "${story.title}"`, language:story.language, community:story.community, storySource:story.id, example:m[0] });
    }
  }
  return candidates;
}

// ─── REPORT GENERATION ────────────────────────────────
function generateReport(story) {
  return {
    storyId: story.id,
    generatedAt: new Date().toISOString(),
    sections: {
      introduction: `This report presents a comprehensive linguistic analysis of the "${story.title}" corpus, sourced from the ${story.community} community in ${story.region}. The corpus represents a ${story.genre.toLowerCase()} genre recording conducted with ${story.speaker} (Age ${story.speakerAge}). The evidence suggests that this corpus contains significant documentation value for the preservation of ${story.language}.`,
      datasetSummary: `The dataset comprises a single primary transcript containing multiple speaker turns and natural conversational exchanges in ${story.language}. Documentation Score: ${story.docScore}%. Language Vitality Index: ${story.vitalityScore}/100. This pattern may indicate a language in active maintenance within the elder speaker cohort, with evidence of domain-specific transmission to younger generations.`,
      docFindings: `Structural analysis by the Documentation Agent reveals preserved morphological patterns consistent with fluent native speech. The evidence suggests orthographic representation captures phonemic distinctions critical for future learners. Further verification is recommended for dialectal variation not captured in this single transcript. Confidence Score: 78%.`,
      storyAnalysis: `Qualitative narrative analysis identifies three dominant themes: (1) cultural identity and ancestral connection, (2) landscape as linguistic memory, and (3) intergenerational anxiety about language transmission. The evidence suggests these themes are representative of wider community sentiment. Direct quotations support a high degree of emotional investment in language preservation. Confidence Score: 82%.`,
      metadataAnalysis: `Sociolinguistic metadata indicates an elder-dominant speaker cohort (Age ${story.speakerAge}). This pattern may indicate limited active speaker transmission to younger generations. Regional metadata confirms documentation within the established ${story.community} linguistic territory. OLAC metadata compliance is estimated at 94%. Confidence Score: 85%.`,
      vocabularyAnalysis: `Lexical analysis by the Lexicon Agent extracted candidate vocabulary items from the corpus. The evidence suggests specialized domain vocabulary — including ceremonial, ecological, and material culture terms — is well-represented. Further verification is recommended to confirm part-of-speech classifications through community consultation. Confidence Score: 73%.`,
      litConnections: `This analysis draws on five key research frameworks: Woodbury (2011) on multiplex documentation; Jeff Good (2011) on OLAC metadata standards; Lüpke (2015) on naturalistic fieldwork; Conathan (2011) on ethical archiving; and Lam et al. (2022) on computational lexicon building. The evidence suggests the corpus meets core documentation standards outlined in the Oxford Handbook of Language Documentation.`,
      theoryValidation: `The UNESCO Language Vitality and Endangerment framework assigns a preliminary classification of "${story.vitalityScore > 60 ? 'Vulnerable' : story.vitalityScore > 40 ? 'Definitely Endangered' : story.vitalityScore > 20 ? 'Severely Endangered' : 'Critically Endangered'}" for ${story.language} based on available corpus evidence. This pattern may indicate that without sustained community-driven revitalization efforts, active speaker numbers will continue to decline. Human review is strongly recommended before finalizing this classification.`,
      recommendations: `(1) Expanded multi-speaker recording sessions are recommended to capture generational variation. (2) Community-validated lexicon review should precede archive deposit. (3) Collaboration with educational institutions in ${story.region} is recommended to develop immersion materials. (4) Further verification of sacred vocabulary access levels is required per Conathan (2011) archival ethics guidelines.`,
      conclusion: `This agentic analysis provides a preliminary but substantive documentation profile for the ${story.language} corpus. The evidence suggests the language retains meaningful community vitality, particularly within elder speaker cohorts. This pattern may indicate a critical window for documentation and revitalization intervention. All findings should be treated as preliminary indicators subject to community verification and expert human review.`
    }
  };
}

// ─── RENDER REPORT ────────────────────────────────────
function renderReport() {
  const sel = document.getElementById('report-select');
  if (sel) {
    const analyzed = DB.stories.filter(s=>s.status==='Analyzed');
    sel.innerHTML = analyzed.length
      ? analyzed.map(s=>`<option value="${s.id}">${escHtml(s.title)}</option>`).join('')
      : '<option value="">No analyzed stories yet</option>';
    if (analyzed.length) renderReportContent(analyzed[0].id);
  }
}

function renderReportContent(storyId) {
  const story = DB.stories.find(s=>s.id===storyId);
  const report = DB.reports[storyId];
  const container = document.getElementById('report-output');
  if (!container) return;
  if (!story || !report) {
    container.innerHTML = `<div class="empty-state"><div class="empty-icon">📋</div><h3>No Report Available</h3><p>Run the Agent Workspace analysis to generate a report for this story.</p><button class="btn btn-primary" onclick="navigate('workspace')" style="margin-top:1rem">⚙️ Go to Agent Workspace</button></div>`;
    return;
  }
  const secs = report.sections;
  const confBadge = (c)=>`<div class="finding-confidence"><span style="font-size:0.72rem;color:var(--text-muted)">Confidence:</span><div class="finding-confidence-bar"><div class="finding-confidence-fill" style="width:${c}%"></div></div><span class="finding-confidence-label">${c}%</span></div>`;

  container.innerHTML = `<div class="report-manuscript">
    <div class="report-cover">
      <h1>Linguistic Documentation & Analysis Report</h1>
      <h2>An Agentic AI Research Synthesis — Endangered Language Story Archive</h2>
      <div class="report-cover-meta">
        <div class="report-meta-item"><strong>Corpus</strong>${escHtml(story.title)}</div>
        <div class="report-meta-item"><strong>Language</strong>${escHtml(story.language)}</div>
        <div class="report-meta-item"><strong>Community</strong>${escHtml(story.community)}</div>
        <div class="report-meta-item"><strong>Region</strong>${escHtml(story.region)}</div>
        <div class="report-meta-item"><strong>Documentation Score</strong>${story.docScore}%</div>
        <div class="report-meta-item"><strong>Generated</strong>${fmtDate(report.generatedAt)}</div>
      </div>
    </div>
    <div class="report-body">
      ${[
        ['I. Introduction', secs.introduction, 88],
        ['II. Dataset Summary', secs.datasetSummary, 85],
        ['III. Documentation Findings', secs.docFindings, 78],
        ['IV. Story Analysis', secs.storyAnalysis, 82],
        ['V. Metadata Analysis', secs.metadataAnalysis, 85],
        ['VI. Vocabulary Analysis', secs.vocabularyAnalysis, 73],
        ['VII. Literature Connections', secs.litConnections, 91],
        ['VIII. Theory Validation', secs.theoryValidation, 80],
        ['IX. Recommendations', secs.recommendations, null],
        ['X. Conclusion', secs.conclusion, 88]
      ].map(([title, text, conf]) => `
        <div class="report-section">
          <div class="report-section-title">${title}</div>
          ${conf ? `<div class="report-finding">${confBadge(conf)}<div class="finding-text">${escHtml(text)}</div><div class="finding-lit">⚠️ Human review recommended before citing these findings.</div></div>` : `<p class="report-p">${escHtml(text)}</p>`}
        </div>`).join('')}
      <div class="report-section">
        <div class="report-section-title">XI. References</div>
        <ol class="report-ref-list">
          ${DB.literature.map(l=>`<li>${escHtml(l.authors)} (${l.year}). <em>${escHtml(l.title)}</em>. ${escHtml(l.journal)}.</li>`).join('')}
        </ol>
      </div>
    </div>
  </div>`;
}

// ─── EXPORT FUNCTIONS ─────────────────────────────────
function exportReportPDF() { window.print(); }

function exportReportDOCX() {
  const el = document.getElementById('report-output');
  if (!el) return;
  const html = `<html><head><meta charset="UTF-8"><style>body{font-family:Georgia,serif;line-height:1.7;color:#1a1a2e;max-width:800px;margin:auto;padding:40px} h1,h2{text-align:center;color:#023E8A} h3{color:#023E8A;border-bottom:2px solid #023E8A;padding-bottom:4px;text-transform:uppercase;letter-spacing:0.05em} p{text-align:justify;margin-bottom:12px} blockquote{border-left:4px solid #009EDB;padding:8px 16px;background:#f0f8ff;margin:16px 0} .meta{border:1px solid #ddd;padding:12px;margin-bottom:24px;display:grid;grid-template-columns:1fr 1fr;gap:8px} .meta div{font-size:13px} .meta strong{display:block;font-size:10px;text-transform:uppercase;letter-spacing:0.05em;color:#666;margin-bottom:2px}</style></head><body>${el.innerHTML}</body></html>`;
  const blob = new Blob(['\ufeff'+html],{type:'application/msword'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href=url; a.download='linguistic_report.doc'; a.click(); URL.revokeObjectURL(url);
  notify('DOCX Exported','Report downloaded as Word document.','success');
}

function exportDataCSV() {
  let csv = 'Story Title,Language,Community,Region,Genre,Speaker,Age,Gender,Status,Doc Score,Vitality Score,Date\n';
  DB.stories.forEach(s=>{
    csv += [s.title,s.language,s.community,s.region,s.genre,s.speaker,s.speakerAge,s.gender,s.status,s.docScore,s.vitalityScore,s.date].map(x=>`"${String(x||'').replace(/"/g,'""')}"`).join(',') + '\n';
  });
  const blob = new Blob(['\ufeff'+csv],{type:'text/csv'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href=url; a.download='stories_export.csv'; a.click(); URL.revokeObjectURL(url);
  notify('CSV Exported','Stories data downloaded.','success');
}

// ─── INIT ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  initDB();
  checkBackendHealth();

  // Nav items
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => navigate(item.dataset.page));
  });

  // Story form
  const sf = document.getElementById('add-story-form');
  if (sf) sf.addEventListener('submit', submitStoryForm);

  // Lexicon form
  const lf = document.getElementById('add-lexicon-form');
  if (lf) lf.addEventListener('submit', submitLexiconForm);

  // Audio form
  const af = document.getElementById('add-audio-form');
  if (af) af.addEventListener('submit', submitAudioForm);

  // Story search + filters
  const storySearch = document.getElementById('story-search');
  if (storySearch) storySearch.addEventListener('input', e=>{ storyFilters.q=e.target.value; applyStoryFilters(); });
  ['filter-language','filter-region','filter-community','filter-genre'].forEach(id=>{
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', e=>{ storyFilters[id.replace('filter-','')] = e.target.value; applyStoryFilters(); });
  });
  const sortEl = document.getElementById('story-sort');
  if (sortEl) sortEl.addEventListener('change', e=>{ storyFilters.sort=e.target.value; applyStoryFilters(); });

  // Lexicon search
  const lexSearch = document.getElementById('lex-search');
  if (lexSearch) lexSearch.addEventListener('input', e=>{ lexFilter.q=e.target.value; applyLexFilter(); });
  const lexLangFilter = document.getElementById('lex-lang-filter');
  if (lexLangFilter) lexLangFilter.addEventListener('change', e=>{ lexFilter.language=e.target.value; applyLexFilter(); });

  // Literature search
  const litSearch = document.getElementById('lit-search');
  if (litSearch) litSearch.addEventListener('input', e=>{ litFilter.q=e.target.value; applyLitFilter(); });

  // Report select
  const reportSel = document.getElementById('report-select');
  if (reportSel) reportSel.addEventListener('change', e=> renderReportContent(e.target.value));

  // Run analysis button
  const runBtn = document.getElementById('run-analysis-btn');
  if (runBtn) runBtn.addEventListener('click', runAgentAnalysis);

  // Modal close
  document.querySelectorAll('.modal-overlay').forEach(m => {
    m.addEventListener('click', e=>{ if (e.target===m) closeModal(); });
  });

  // Mobile overlay
  const mo = document.getElementById('mobile-overlay');
  if (mo) mo.addEventListener('click', closeMobileSidebar);

  // Initial render
  navigate('home');
});
