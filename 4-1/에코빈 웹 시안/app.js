/* 에코빈 공통 데이터와 동작 — 모든 화면이 같은 숫자를 쓰도록 여기서만 정의 */
const SITE = { name: '한국대학교 서울캠퍼스', bins: 48, updated: '13:52' };

/* 오늘 발생한 결함 10건: 만재 6 · 오분류 경고 4 · 기본 조치 완료 3 */
const DEFECTS = [
  { id:'ECB-A1-07', loc:'공학관 1층',   type:'full', time:'13:20', val:96, state:'수거 요청' },
  { id:'ECB-L2-03', loc:'도서관 2층',   type:'mis',  time:'13:05', val:18, state:'확인 중', fill:55 },
  { id:'ECB-S3-11', loc:'학생회관 3층', type:'full', time:'12:48', val:92, state:'수거 요청' },
  { id:'ECB-D1-02', loc:'기숙사 1동',   type:'mis',  time:'12:30', val:15, state:'조치 완료', fill:30 },
  { id:'ECB-H2-05', loc:'인문관 2층',   type:'full', time:'11:55', val:90, state:'조치 완료' },
  { id:'ECB-A3-02', loc:'공학관 3층',   type:'full', time:'11:20', val:94, state:'수거 요청' },
  { id:'ECB-S1-01', loc:'학생회관 1층', type:'full', time:'10:42', val:91, state:'조치 완료' },
  { id:'ECB-L1-06', loc:'도서관 1층',   type:'mis',  time:'10:15', val:12, state:'확인 중', fill:47 },
  { id:'ECB-D2-04', loc:'기숙사 2동',   type:'full', time:'09:58', val:93, state:'수거 요청' },
  { id:'ECB-H1-01', loc:'인문관 1층',   type:'mis',  time:'09:40', val:11, state:'확인 중', fill:38 },
];
/* 결함 없는 정상 수거함 일부 (대시보드 표에 함께 표시) */
const NORMAL = [
  { id:'ECB-A2-01', loc:'공학관 2층',   fill:68 },
  { id:'ECB-S2-02', loc:'학생회관 2층', fill:48 },
];
const TYPE = { full:{ label:'만재', cls:'full' }, mis:{ label:'오분류 경고', cls:'mis' } };
const ITEMS = [['종이',27],['플라스틱',24],['골판지',18],['금속',12],['일반',10],['유리',9]];
const AI = { chip:'ESP32-S3', sram:360, sramMax:512, flash:'2.55MB', input:'128×128', acc:'90.35%', today:1240 };

/* 조치 상태는 이 브라우저에만 저장 (데모용) */
const KEY = 'ecobin-defect-state-v1';
function loadState(){
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch(e) {}
  DEFECTS.forEach(d => { if (saved[d.id]) d.state = saved[d.id]; });
}
function saveState(){
  const o = {}; DEFECTS.forEach(d => o[d.id] = d.state);
  try { localStorage.setItem(KEY, JSON.stringify(o)); } catch(e) {}
}
const isDone = d => d.state === '조치 완료';
/* 현재 적재량: 만재는 수거 완료 시 비워진 것으로 표시 */
const curFill = d => d.type === 'full' ? (isDone(d) ? 6 : d.val) : d.fill;
loadState();

/* KO | EN 토글 (시안이라 표시만 바뀜) */
document.querySelectorAll('.lang').forEach(g => {
  g.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    g.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
  });
});

/* 좁은 화면에서 표 칸마다 열 이름을 붙여 세로로 읽히게 함 */
new MutationObserver(() => {
  for (const c of document.querySelectorAll('.stack td:not([data-l])')) {
    const t = c.closest('table'); c.dataset.l = t.tHead ? t.tHead.rows[0].cells[c.cellIndex].textContent : '';
  }
}).observe(document, { childList: true, subtree: true });

/* 전체 메뉴(사이트맵): 모든 화면의 "메뉴" 버튼으로 열고 ✕로 닫는 오버레이 */
(() => {
  const here = location.pathname.split('/').pop() || 'index.html';
  const G = [
    ['홈', 'index.html'],
    ['서비스', [['에코빈 수거함', 'index.html#service'], ['AI 분류 모듈', 'index.html#tech', 'ESP32-S3 · 360KB'], ['관제 플랫폼', 'dashboard.html']]],
    ['도입 분야', [['전체 도입 현장', 'sites.html', '5곳'], ['대학 캠퍼스', 'sites.html#univ'], ['오피스·사옥', 'sites.html#office'], ['아파트·주거단지', 'sites.html#apt'], ['지자체·공공시설', 'sites.html#gov'], ['기존 수거함 연동', 'sites.html#retrofit']]],
    ['관제', [['통합 관제 대시보드', 'dashboard.html', '한국대학교 서울캠퍼스'], ['수거함 결함 관리', 'defects.html', '미조치 ' + DEFECTS.filter(d => !isDone(d)).length + '건'], ['품목별 수거 통계', 'dashboard.html#items'], ['수거 동선·리포트', 'dashboard.html#route']]],
    ['회사 소개', [['회사 개요', 'index.html#about'], ['기술 노트', 'index.html#insight']]],
    ['인사이트', 'index.html#insight'],
    ['문의하기', 'index.html#contact'],
  ];
  /* 지금 보고 있는 화면이 속한 묶음을 펼쳐 둠 (메인은 관제) */
  const openIdx = Math.max(G.findIndex(g => Array.isArray(g[1]) && g[1].some(x => x[1].split('#')[0] === here && here !== 'index.html')), 3);
  const el = document.createElement('div');
  el.className = 'ovl'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', '전체 메뉴');
  el.innerHTML = `<div class="wrap">
    <div class="mtop"><div class="lang"><button class="on">KO</button><button>EN</button></div>
    <button class="close" type="button" aria-label="메뉴 닫기">✕</button></div>
    <ul class="acc">${G.map(([t, v], i) => Array.isArray(v)
      ? `<li class="${i === openIdx ? 'open' : ''}"><button class="h" type="button" aria-expanded="${i === openIdx}">${t}<span class="pm">${i === openIdx ? '–' : '+'}</span></button>
         <ul>${v.map(([l, h, s]) => `<li><a href="${h}">${l}${s ? ` <small>${s}</small>` : ''}</a></li>`).join('')}</ul></li>`
      : `<li><a class="h" href="${v}">${t}</a></li>`).join('')}</ul></div>`;
  document.body.appendChild(el);
  const acc = el.querySelector('.acc');
  let opener = null;
  const open = () => { opener = document.activeElement; el.classList.add('on'); document.body.classList.add('lock'); el.querySelector('.close').focus(); };
  const close = () => { el.classList.remove('on'); document.body.classList.remove('lock'); opener && opener.focus && opener.focus(); };
  document.querySelectorAll('.menu-btn').forEach(b => b.addEventListener('click', open));
  el.querySelector('.close').addEventListener('click', close);
  addEventListener('keydown', e => { if (e.key === 'Escape' && el.classList.contains('on')) close(); });
  acc.addEventListener('click', e => {
    const a = e.target.closest('a'); if (a) { close(); return; }  /* 같은 화면 안의 #이동도 메뉴를 닫음 */
    const b = e.target.closest('button.h'); if (!b) return;
    const li = b.parentElement, willOpen = !li.classList.contains('open');
    acc.querySelectorAll(':scope > li.open').forEach(x => { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); x.querySelector('.pm').textContent = '+'; });
    if (willOpen) { li.classList.add('open'); b.setAttribute('aria-expanded', 'true'); b.querySelector('.pm').textContent = '–'; }
  });
  el.querySelector('.lang').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    el.querySelectorAll('.lang button').forEach(x => x.classList.toggle('on', x === b));
  });
})();
