const DASHBOARD_URL = 'https://jeffwang110.github.io/dashboard/';
const UPDATES_URL = 'https://julia-xingdong-dalou.web.app/#updates';
const BUILD_TIME = new Date().toISOString();
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function pad(n){ return String(n).padStart(2,'0'); }
function nowStamp(){ const d=new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`; }
function logLine(msg){ const box=$('#miniLog'); if(!box) return; const row=document.createElement('div'); row.innerHTML=`<time>${nowStamp()}</time>${esc(msg)}`; box.prepend(row); }
function setText(id, value){ const el=document.getElementById(id); if(el) el.textContent=value; }

function tick(){
  const d = new Date();
  const stamp = `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  const meta = $('#metaLine');
  if(meta) meta.textContent = `Vercel shell online · ${stamp}`;
}
setInterval(tick, 1000); tick();
setText('buildTime', BUILD_TIME);

function reveal(){
  const io = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('in'); }), {threshold:.08});
  $$('.reveal').forEach(el => io.observe(el));
}
function navActive(){
  const links = $$('.nav a[href^="#"]');
  const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(!entry.isIntersecting) return;
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
    });
  }, {rootMargin:'-40% 0px -50% 0px'});
  sections.forEach(s => io.observe(s));
}

function metricCard(label, value, note){
  return `<article class="metric"><span>${esc(label)}</span><strong>${esc(value)}</strong><em>${esc(note)}</em></article>`;
}
function pill(label, value){ return `<span class="pill"><b>${esc(value)}</b>${esc(label)}</span>`; }

async function loadDashboard(){
  logLine('fetch dashboard HTML');
  const url = `${DASHBOARD_URL}?v=vercel-${Date.now()}`;
  const res = await fetch(url, {cache:'no-store'});
  if(!res.ok) throw new Error(`dashboard HTTP ${res.status}`);
  const html = await res.text();
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const raw = doc.querySelector('#warroom-data')?.textContent;
  if(!raw) throw new Error('warroom-data JSON not found');
  const data = JSON.parse(raw);
  const m = data.metrics || {};
  setText('statSkills', m.hermesSkills ?? '—');
  setText('statRoutes', m.searchEntries ?? '—');
  setText('statSites', m.surgeOk ?? '—');
  setText('liveStatus', 'Dashboard JSON bridge connected');
  $('#dashboardSummary').innerHTML = `已讀取 NB Hermes 公開資料：<strong>${esc(m.hermesSkills)} Hermes skills</strong>、<strong>${esc(m.gardenThemes)} Garden themes</strong>、<strong>${esc(m.searchEntries)} search entries</strong>、<strong>${esc(m.studioAgents)} Studio agents</strong>。`;
  $('#dashboardPills').innerHTML = [
    pill('Hermes skills', m.hermesSkills), pill('Garden skills', m.gardenSkills), pill('Garden themes', m.gardenThemes),
    pill('ECC agents', m.eccAgents), pill('MCP configs', m.eccMcp), pill('Surge OK', `${m.surgeOk}/${m.surgeSites}`)
  ].join('');
  $('#metricGrid').innerHTML = [
    metricCard('Hermes 技能', m.hermesSkills, 'from dashboard JSON'),
    metricCard('任務路由', m.searchEntries, 'searchable entries'),
    metricCard('Studio Agents', m.studioAgents, 'department agents'),
    metricCard('公開部署健康', `${m.surgeOk}/${m.surgeSites}`, 'Surge / GitHub Pages monitor')
  ].join('');
  logLine(`dashboard connected: ${m.hermesSkills} skills / ${m.searchEntries} routes`);
  return data;
}

async function refresh(){
  try { await loadDashboard(); }
  catch(err){
    console.error(err);
    setText('liveStatus', 'Dashboard JSON bridge fallback');
    $('#dashboardSummary').textContent = `無法讀取 dashboard metadata：${err.message}。下方 iframe 仍會嘗試顯示完整原頁。`;
    logLine(`dashboard bridge error: ${err.message}`);
  }
}

function bindFrames(){
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-frame]');
    if(!btn) return;
    const frame = document.getElementById(btn.dataset.frame);
    if(frame){ frame.src = frame.src.split('#')[0].split('?')[0] + (frame.id === 'updatesFrame' ? '#updates' : `?embed=vercel-monitor&v=${Date.now()}`); logLine(`reload ${frame.id}`); }
  });
  $('#refreshBtn')?.addEventListener('click', refresh);
  $('#hermesFrame')?.addEventListener('load', () => logLine('NB Hermes iframe loaded'));
  $('#updatesFrame')?.addEventListener('load', () => logLine('Updates iframe loaded'));
}

reveal(); navActive(); bindFrames(); refresh();
