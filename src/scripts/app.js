/* 万象命理学院 · 前端交互与学习状态引擎 */
const STORAGE_KEY = 'divination_academy_state_v1';

const SPREADS = [
  {
    id: 'single',
    name: '单张牌 · 每日指引 / 快速定调',
    count: 1,
    desc: '适合日常聚焦、快速捕捉当下核心能量或一件事的总体基调。',
    positions: ['核心能量与当下建议']
  },
  {
    id: 'three',
    name: '时间之流 / 圣三角（3张）',
    count: 3,
    desc: '最经典的新手实用牌阵，清晰呈现事情的来龙去脉或“现状-障碍-建议”。',
    positions: ['1. 过去 / 根源', '2. 现在 / 核心现状', '3. 未来趋势 / 行动建议']
  },
  {
    id: 'choice',
    name: '二选一牌阵（5张）',
    count: 5,
    desc: '面临两难选择（如跳槽与留任、两个城市或两种方案）时对比路径与结果。',
    positions: [
      '1. 当下心态与核心议题',
      '2. 选项 A 的过程体验',
      '3. 选项 A 的可能结果',
      '4. 选项 B 的过程体验',
      '5. 选项 B 的可能结果'
    ]
  },
  {
    id: 'love',
    name: '爱情 / 关系互动牌阵（5张）',
    count: 5,
    desc: '客观拆解双方的真实想法、互动课题与关系走向。',
    positions: [
      '1. 你对这段关系的态度',
      '2. 对方的真实想法与状态',
      '3. 双方互动现状',
      '4. 关系面临的核心课题',
      '5. 未来发展与相处建议'
    ]
  },
  {
    id: 'celtic',
    name: '凯尔特十字牌阵（10张）',
    count: 10,
    desc: '深度全景牌阵，适合重大人生决策或复杂事件的多维度剖析。',
    positions: [
      '1. 核心现状',
      '2. 交叉影响（助力或阻力）',
      '3. 潜意识根基',
      '4. 近期过去',
      '5. 显意识目标/理想',
      '6. 近期未来',
      '7. 自身立场与态度',
      '8. 外部环境与人际影响',
      '9. 内心希望或恐惧',
      '10. 综合最终走向'
    ]
  }
];

let SITE = null;
let state = loadState();
let fcFilter = 'all';
let fcIndex = 0;
let fcFlipped = false;
let simSpreadId = 'three';
let simAllowReversed = true;
let simQuestion = '';
let simDrawn = [];
let glossaryCatFilter = 'all';
let glossarySearchQuery = '';
let activeGlossaryTerm = null;

function loadState() {
  const defaults = {
    theme: window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
    font: 'md',
    readChapters: [],
    bookmarks: [],
    mistakes: {}, // uid -> { chapterId, chapterTitle, question, options, answerIndex, explanationHtml, selectedIndex }
    masteredCards: [],
    lastChapter: null
  };
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return { ...defaults, ...raw, mistakes: raw.mistakes || {} };
  } catch {
    return defaults;
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

function applyPrefs() {
  document.documentElement.setAttribute('data-theme', state.theme);
  document.documentElement.setAttribute('data-font', state.font);
  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) themeBtn.textContent = state.theme === 'dark' ? '☀' : '☾';
  const fontBtn = document.getElementById('fontCycleBtn');
  const fontLabels = { sm: 'A-', md: 'A', lg: 'A+' };
  if (fontBtn) fontBtn.textContent = fontLabels[state.font] || 'A';
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function closeDrawer() {
  document.getElementById('sidebar')?.classList.remove('open');
  document.getElementById('drawerBackdrop')?.classList.remove('open');
}

function toggleDrawer() {
  if (window.innerWidth >= 768) {
    document.body.classList.toggle('sidebar-collapsed');
  } else {
    const sb = document.getElementById('sidebar');
    const bd = document.getElementById('drawerBackdrop');
    const open = sb.classList.toggle('open');
    bd.classList.toggle('open', open);
  }
}

function navigate(hash) {
  window.location.hash = hash;
}

function getRoute() {
  const h = (window.location.hash || '#home').replace(/^#/, '');
  if (h.startsWith('chapter/')) return { view: 'chapter', id: h.slice(8) };
  if (h === 'flashcards' || h === 'simulator' || h === 'progress' || h === 'glossary' || h === 'tarot-all') {
    return { view: h };
  }
  return { view: 'home' };
}

function renderSidebar() {
  const sb = document.getElementById('sidebar');
  if (!sb || !SITE) return;
  const route = getRoute();
  const total = SITE.chapterOrder.length;
  const doneCount = state.readChapters.length;
  const pct = Math.round((doneCount / total) * 100);

  let html = `
    <div class="sidebar-progress">
      <div class="sidebar-progress-top">
        <span>总学习进度</span>
        <strong>${doneCount} / ${total} 章 (${pct}%)</strong>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
    </div>
    <div class="sidebar-tools">
      <button class="sidebar-tool-btn ${route.view === 'home' ? 'active' : ''}" data-nav="#home">🏛 课程首页</button>
      <button class="sidebar-tool-btn ${route.view === 'progress' ? 'active' : ''}" data-nav="#progress">📊 收藏与错题</button>
      <button class="sidebar-tool-btn ${route.view === 'flashcards' ? 'active' : ''}" data-nav="#flashcards">🃏 78张记忆卡</button>
      <button class="sidebar-tool-btn ${route.view === 'simulator' ? 'active' : ''}" data-nav="#simulator">✦ 抽牌模拟</button>
      <button class="sidebar-tool-btn ${route.view === 'glossary' ? 'active' : ''}" data-nav="#glossary" style="grid-column:1 / -1;">📖 全局术语词典（即时速查）</button>
    </div>
  `;

  for (const mod of SITE.modules) {
    html += `
      <div class="nav-module">
        <div class="nav-module-header">
          <span>${mod.icon} ${escapeHtml(mod.shortTitle)}</span>
          <span style="font-size:0.76rem;color:var(--muted)">${mod.chapters.filter((c) => state.readChapters.includes(c.id)).length}/${mod.chapters.length}</span>
        </div>
        <ul class="nav-chapter-list">
          ${mod.chapters
            .map((c) => {
              const isRead = state.readChapters.includes(c.id);
              const isActive = route.view === 'chapter' && route.id === c.id;
              return `
                <li>
                  <button class="nav-chapter-btn ${isActive ? 'active' : ''}" data-nav="#chapter/${c.id}">
                    <span class="nav-status-dot ${isRead ? 'done' : ''}">${isRead ? '✓' : ''}</span>
                    <span>${escapeHtml(c.title)}</span>
                  </button>
                </li>
              `;
            })
            .join('')}
        </ul>
      </div>
    `;
  }

  sb.innerHTML = html;
  sb.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigate(btn.dataset.nav);
      closeDrawer();
    });
  });
}

function updateTabbar() {
  const route = getRoute();
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    const t = btn.dataset.tab;
    const active =
      (t === 'home' && (route.view === 'home' || route.view === 'chapter')) ||
      t === route.view;
    btn.classList.toggle('active', active);
  });
}

function renderHome() {
  const total = SITE.chapterOrder.length;
  const done = state.readChapters.length;
  const pct = Math.round((done / total) * 100);
  const mistakeCount = Object.keys(state.mistakes).length;
  const resumeId = state.lastChapter || SITE.chapterOrder[0];
  const resumeTitle = SITE.chapters[resumeId]?.title || '开始第一章学习';

  const moduleCards = SITE.modules
    .map((mod) => {
      const modDone = mod.chapters.filter((c) => state.readChapters.includes(c.id)).length;
      return `
        <article class="module-card">
          <div class="module-card-top">
            <div style="display:flex;align-items:center;gap:10px;">
              <span class="module-icon">${mod.icon}</span>
              <div>
                <h3>${escapeHtml(mod.title)}</h3>
                <div style="font-size:0.8rem;color:var(--muted)">已完成 ${modDone} / ${mod.chapters.length} 章</div>
              </div>
            </div>
          </div>
          <div class="module-chapter-pills">
            ${mod.chapters
              .map((c) => {
                const isDone = state.readChapters.includes(c.id);
                return `
                  <button class="chapter-link-row" data-nav="#chapter/${c.id}">
                    <span>${escapeHtml(c.title)}</span>
                    <span style="color:${isDone ? 'var(--success)' : 'var(--muted)'};font-weight:700;flex-shrink:0;">${isDone ? '✓ 已读' : '→'}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
        </article>
      `;
    })
    .join('');

  return `
    <section class="hero-card">
      <div class="hero-badge">✦ 前置通识 + 5 大命理体系 · 24 章实战课程 · 78 张塔罗全库</div>
      <h1 class="hero-title">${escapeHtml(SITE.siteTitle)}</h1>
      <p class="hero-desc">从零开始的跨国命理与占卜权威教程：先讲底层逻辑与生活比喻，再配高清插画、精准矢量星盘、完整实战案例与即时互动测验。</p>
      <div class="hero-actions">
        <button class="btn btn-primary" data-nav="#chapter/${resumeId}">${state.lastChapter ? '继续学习：' : '开始学习：'}${escapeHtml(resumeTitle.slice(0, 18))}${resumeTitle.length > 18 ? '…' : ''}</button>
        <button class="btn btn-secondary" data-nav="#flashcards">🃏 78张塔罗记忆卡</button>
        <button class="btn btn-secondary" data-nav="#simulator">✦ 随机抽牌模拟器</button>
        <button class="btn btn-secondary" data-nav="#glossary">📖 术语即时词典</button>
      </div>
    </section>

    <section class="stats-grid">
      <div class="stat-card">
        <div class="stat-num">${pct}%</div>
        <div class="stat-label">课程完成度 (${done}/${total} 章)</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">${state.masteredCards.length}/78</div>
        <div class="stat-label">塔罗记忆卡已掌握</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">${state.bookmarks.length}</div>
        <div class="stat-label">已收藏重点章节</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">${mistakeCount}</div>
        <div class="stat-label">错题本待复习</div>
      </div>
    </section>

    <section class="module-grid">${moduleCards}</section>
  `;
}

function renderTarotDeckSection(filterArcana) {
  const cards =
    filterArcana === 'major'
      ? SITE.tarotCards.filter((c) => c.arcana === 'major')
      : SITE.tarotCards.filter((c) => c.arcana === 'minor');
  const suits = filterArcana === 'minor' ? ['全部(56)', '权杖', '圣杯', '宝剑', '星币'] : [];

  return `
    <section class="chapter-block" id="embeddedTarotDeck">
      <h2 class="block-heading">🃏 ${filterArcana === 'major' ? '22 张大阿卡纳完整速查表（0 愚者 — XXI 世界）' : '56 张小阿卡纳完整速查表（权杖 / 圣杯 / 宝剑 / 星币）'}</h2>
      ${
        suits.length
          ? `<div class="filter-bar">${suits
              .map(
                (s, idx) =>
                  `<button class="filter-chip ${idx === 0 ? 'active' : ''}" data-suit-filter="${idx === 0 ? 'all' : s}">${s}</button>`
              )
              .join('')}</div>`
          : ''
      }
      <div class="tarot-grid" id="embeddedTarotGrid">
        ${cards.map((c) => renderTarotEncyclopediaCard(c)).join('')}
      </div>
    </section>
  `;
}

function renderTarotEncyclopediaCard(c) {
  const sc = c.scenarios || null;
  const rd = c.reversedDims || null;
  const scHtml = sc ? `
    <div class="tarot-subblock">
      <div class="tarot-subblock-title">✨ 11 大全场景正位实战解析</div>
      <ul class="tarot-sc-list">
        <li><strong>单身：</strong>${escapeHtml(sc.single)}</li>
        <li><strong>有伴：</strong>${escapeHtml(sc.partnered)}</li>
        <li><strong>复合/旧情：</strong>${escapeHtml(sc.ex)}</li>
        <li><strong>职场：</strong>${escapeHtml(sc.career)}</li>
        <li><strong>创业/求财：</strong>${escapeHtml(sc.business)}</li>
        <li><strong>学业/考证：</strong>${escapeHtml(sc.study)}</li>
        <li><strong>人际社交：</strong>${escapeHtml(sc.social)}</li>
        <li><strong>身心提示：</strong>${escapeHtml(sc.health)}</li>
        <li><strong>对方想法：</strong>${escapeHtml(sc.asThoughts)}</li>
        <li><strong>行动建议：</strong>${escapeHtml(sc.advice)}</li>
        <li><strong>核心阻碍：</strong>${escapeHtml(sc.obstacle)}</li>
      </ul>
    </div>
  ` : `
    <p><strong>感情：</strong>${escapeHtml(c.love)}</p>
    <p><strong>事业：</strong>${escapeHtml(c.career)}</p>
    <p><strong>财运：</strong>${escapeHtml(c.finance)}</p>
  `;
  const rdHtml = rd ? `
    <div class="tarot-subblock tarot-rev-block">
      <div class="tarot-subblock-title">🔄 四维逆位深度解读（过度 / 阻塞 / 内化 / 延迟）</div>
      <ul class="tarot-sc-list">
        <li><strong>能量过度：</strong>${escapeHtml(rd.excessive)}</li>
        <li><strong>能量阻塞：</strong>${escapeHtml(rd.blocked)}</li>
        <li><strong>能量内化：</strong>${escapeHtml(rd.internalized)}</li>
        <li><strong>延迟/转机：</strong>${escapeHtml(rd.delayed)}</li>
      </ul>
    </div>
  ` : '';

  return `
    <div class="tarot-card-item" data-suit="${escapeHtml(c.suit)}">
      <div class="tarot-card-head">
        <span class="tarot-card-name">${escapeHtml(c.numberLabel)} · ${escapeHtml(c.nameZh)}</span>
        <span class="pill pill-gold">${escapeHtml(c.suit)} · ${escapeHtml(c.element)}</span>
      </div>
      <div class="tarot-card-en">${escapeHtml(c.nameEn)}</div>
      <div class="tarot-kw"><strong>正位：</strong>${c.uprightKeywords.map(escapeHtml).join(' / ')}</div>
      <div class="tarot-kw" style="color:var(--muted)"><strong>逆位：</strong>${c.reversedKeywords.map(escapeHtml).join(' / ')}</div>
      <button class="tarot-detail-toggle" data-toggle-card="${c.id}">展开牌面象征、11 场景正位与四维逆位全解 ▾</button>
      <div class="tarot-detail-body" id="card-body-${c.id}">
        <p><strong>牌面象征：</strong>${escapeHtml(c.symbols)}</p>
        <p><strong>核心牌义：</strong>${escapeHtml(c.coreMeaning)}</p>
        ${scHtml}
        ${rdHtml}
      </div>
    </div>
  `;
}


function renderLookupSection(lookup) {
  if (!lookup || !Array.isArray(lookup.items) || !lookup.items.length) return '';
  const cats = ['all', ...new Set(lookup.items.map((it) => it.category))];
  return `
    <section class="chapter-block" id="chapterLookupWidget">
      <div class="lookup-widget-head">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <h2 class="block-heading" style="margin:0;">🔎 ${escapeHtml(lookup.title || '实战速查词典')}（共 ${lookup.items.length} 条）</h2>
          <span class="pill pill-jade">支持关键词 + 分类秒查</span>
        </div>
        <input id="lookupSearchInput" class="input-field" type="search" placeholder="${escapeHtml(lookup.placeholder || '输入形态、特征或场景关键词筛选（如：事业、感情、健康、断眉、断掌）…')}" />
        <div class="filter-bar" style="margin-bottom:0;">
          ${cats.map((c, idx) => `<button class="filter-chip ${idx === 0 ? 'active' : ''}" data-lookup-cat="${escapeHtml(c)}">${c === 'all' ? `全部 (${lookup.items.length})` : escapeHtml(c)}</button>`).join('')}
        </div>
      </div>
      <div class="lookup-grid" id="chapterLookupGrid">
        ${lookup.items.map((it) => `
          <div class="lookup-card" data-lcat="${escapeHtml(it.category)}" data-ltext="${escapeHtml(`${it.name} ${it.category} ${it.features} ${it.meaning} ${it.manifestation} ${it.visualTip || ''}`.toLowerCase())}">
            <div class="lookup-card-top">
              <span class="lookup-card-name">${escapeHtml(it.name)}</span>
              <span class="pill pill-gold">${escapeHtml(it.category)}</span>
            </div>
            <div class="lookup-row"><strong>特征：</strong>${escapeHtml(it.features)}</div>
            <div class="lookup-row"><strong>核心含义：</strong>${escapeHtml(it.meaning)}</div>
            <div class="lookup-row" style="color:var(--muted);"><strong>实战表现：</strong>${escapeHtml(it.manifestation)}</div>
            ${it.visualTip ? `<div class="lookup-tip">👁 辨认要点：${escapeHtml(it.visualTip)}</div>` : ''}
          </div>
        `).join('')}
      </div>
    </section>
  `;
}


// =========================================================================
// 《土亭秘诀》144 卦交互式排算器 & 全量可检索速查表（Batch 6 新增）
// =========================================================================
const TOJEONG_UPPER = {
  1: { gua: '乾', title: '乾天开泰', score: 3, theme: '刚健开创、格局抬升、宜主动担当', career: '易获高层赏识或掌舵核心项目，适合立项与晋升。', wealth: '正财稳步放大，重信用与大局收益。', love: '主动沟通可升温，忌大男子/大女子主义。', seasons: '春启大局 · 夏势最旺 · 秋收硕果 · 冬宜巩固' },
  2: { gua: '兑', title: '兑泽喜庆', score: 3, theme: '口才人脉、合作顺畅、喜事盈门', career: '极利谈判、销售、公关与跨界联盟。', wealth: '靠口碑与人脉带动财源，防面子消费。', love: '桃花与互动甜蜜，忌背后口舌是非。', seasons: '春结善缘 · 夏防口舌 · 秋财最丰 · 冬享人和' },
  3: { gua: '离', title: '离火明照', score: 2, theme: '才华曝光、名声显达、戒虚火急躁', career: '利考试、答辩、发布作品与品牌出圈。', wealth: '名气带动收益，但忌盲目扩张烧钱。', love: '热烈耀眼，需防脾气来得快去得快。', seasons: '春蓄文采 · 夏迎高光 · 秋稳内功 · 冬防过劳' },
  4: { gua: '震', title: '震雷惊蛰', score: 2, theme: '先惊后喜、变动破局、抢占先机', career: '易有调岗、外派、搬迁或跨行机会，顺变则赢。', wealth: '动态求财，异地或新赛道机会大于原地守株。', love: '易遇意外邂逅或关系升级，忌一时冲动争执。', seasons: '春多变动 · 夏见新机 · 秋趋明朗 · 冬稳新局' },
  5: { gua: '巽', title: '巽风渐进', score: 2, theme: '柔韧渗透、口碑裂变、忌优柔寡断', career: '利外贸、咨询、传播、副业与长线布局。', wealth: '细水长流、积少成多，定好决策截止期。', love: '细水长流、温柔体贴，切忌摇摆试探。', seasons: '春风化雨 · 夏拓渠道 · 秋见长效 · 冬防犹豫' },
  6: { gua: '坎', title: '坎水涉险', score: 0, theme: '审慎风控、深潜修技、忌加杠杆豪赌', career: '外部阻力增多，守稳本业并深挖专业护城河。', wealth: '严控现金流，不担保、不借贷追高，保本即赢。', love: '易感压抑或误会，坦诚沟通、少冷战。', seasons: '春宜低调 · 夏严风控 · 秋得转机 · 冬渐回暖' },
  7: { gua: '艮', title: '艮山蓄力', score: 1, theme: '止损沉淀、不动如山、筑底待发', career: '推进节奏偏缓，最宜考证、复盘与优化系统。', wealth: '宜守财、整理不动产与降负债，忌急功近利。', love: '偏慢热沉稳，多给彼此安全感与耐心。', seasons: '春宜停顿 · 夏重充电 · 秋稳根基 · 冬待新机' },
  8: { gua: '坤', title: '坤地载物', score: 2, theme: '厚德包容、借势团队、踏实丰收', career: '依托大平台或默契合伙人最易出彩，忌抢风头。', wealth: '稳健积累、房产与长线收益逐步增厚。', love: '温暖顾家、适合谈婚论嫁与长期安稳经营。', seasons: '春播善因 · 夏勤耕耘 · 秋获丰收 · 冬安家宅' }
};
const TOJEONG_MID = {
  1: { name: '初爻萌芽', score: 1, pace: '先慢后起，宜小步试水、夯实基础。' },
  2: { name: '二爻中正', score: 3, pace: '得中得正，贵人相助、推进最稳妥顺畅。' },
  3: { name: '三爻转折', score: 0, pace: '内外交替，多劳多磨，细心跨坎即升级。' },
  4: { name: '四爻蓄跃', score: 2, pace: '临门待发，面临关键抉择，审时度势可跃迁。' },
  5: { name: '五爻君位', score: 3, pace: '全爻尊位，资源聚焦、核心目标高光兑现。' },
  6: { name: '上爻满盈', score: 1, pace: '盛极宜收，见好就收、及时落袋为安防回撤。' }
};
const TOJEONG_LOW = {
  1: { name: '天时贵人', score: 2, key: '破局抓手：顺应大势与行业风口，主动链接资深导师与高层贵人。' },
  2: { name: '地利实干', score: 2, key: '破局抓手：靠硬核交付、产品壁垒与稳健现金流取胜，少听浮夸空谈。' },
  3: { name: '人和变通', score: 1, key: '破局抓手：把沟通协作与家庭/合伙默契放第一位，人和则阻消。' }
};

const TOJEONG_ALL_144 = [];
for (let u = 1; u <= 8; u++) {
  for (let m = 1; m <= 6; m++) {
    for (let l = 1; l <= 3; l++) {
      const U = TOJEONG_UPPER[u];
      const M = TOJEONG_MID[m];
      const L = TOJEONG_LOW[l];
      const total = U.score + M.score + L.score;
      let tier = '平稳中吉';
      let tierKey = 'mid';
      if (total >= 7) { tier = '上吉顺遂'; tierKey = 'high'; }
      else if (total >= 5) { tier = '中吉向好'; tierKey = 'good'; }
      else if (total >= 3) { tier = '先难后易'; tierKey = 'turn'; }
      else { tier = '宜守慎行'; tierKey = 'guard'; }
      const code = `${u}-${m}-${l}`;
      TOJEONG_ALL_144.push({
        code,
        num: `${u}${m}${l}`,
        u, m, l,
        title: `${code} · ${U.title}（${M.name} · ${L.name}）`,
        tier,
        tierKey,
        summary: `${U.theme}；节奏上属【${M.name}】，${M.pace}`,
        action: L.key,
        career: U.career,
        wealth: U.wealth,
        love: U.love,
        seasons: U.seasons
      });
    }
  }
}

let tjState = {
  age: 32,
  taesu: 16,
  monthDays: 29,
  wolgeon: 15,
  lunarDay: 10,
  iljin: 14,
  selectedCode: '8-2-3',
  filterU: 'all',
  filterTier: 'all',
  search: ''
};

function calcTojeongCode() {
  const u = (Number(tjState.age) + Number(tjState.taesu)) % 8 || 8;
  const m = (Number(tjState.monthDays) + Number(tjState.wolgeon)) % 6 || 6;
  const l = (Number(tjState.lunarDay) + Number(tjState.iljin)) % 3 || 3;
  return `${u}-${m}-${l}`;
}

function renderTojeongLab() {
  const activeHex = TOJEONG_ALL_144.find((h) => h.code === tjState.selectedCode) || TOJEONG_ALL_144[0];
  const filtered = TOJEONG_ALL_144.filter((h) => {
    if (tjState.filterU !== 'all' && String(h.u) !== tjState.filterU) return false;
    if (tjState.filterTier !== 'all' && h.tierKey !== tjState.filterTier) return false;
    if (tjState.search.trim()) {
      const q = tjState.search.trim().toLowerCase();
      return (h.code + ' ' + h.num + ' ' + h.title + ' ' + h.summary + ' ' + h.tier).toLowerCase().includes(q);
    }
    return true;
  });

  const uSum = Number(tjState.age) + Number(tjState.taesu);
  const mSum = Number(tjState.monthDays) + Number(tjState.wolgeon);
  const lSum = Number(tjState.lunarDay) + Number(tjState.iljin);
  const uRes = uSum % 8 || 8;
  const mRes = mSum % 6 || 6;
  const lRes = lSum % 3 || 3;

  return `
    <section class="chapter-block tojeong-lab" id="tojeongLabSection">
      <h2 class="block-heading">🧮 交互实战工具：《土亭秘诀》144 卦在线排算器 & 全量速查表</h2>
      <p class="tojeong-intro">输入当年虚岁与太玄数（或直接点选下方 144 卦任意卦象），实时演示三步取余（整除取 8/6/3）并展开全年总断与四季建议。</p>

      <div class="tojeong-calc-grid">
        <label class="tj-field">
          <span>① 当年虚岁（流年 − 出生年 + 1）</span>
          <input type="number" id="tjAge" min="1" max="120" value="${tjState.age}" />
        </label>
        <label class="tj-field">
          <span>当年太岁数（快捷选流年干支）</span>
          <select id="tjTaesu">
            <option value="14" ${tjState.taesu === 14 ? 'selected' : ''}>2024 甲辰 / 2027 丁未（太岁数 14）</option>
            <option value="12" ${tjState.taesu === 12 ? 'selected' : ''}>2025 乙巳 / 2028 戊申（太岁数 12）</option>
            <option value="16" ${tjState.taesu === 16 ? 'selected' : ''}>2026 丙午（太岁数 16）</option>
            <option value="15" ${tjState.taesu === 15 ? 'selected' : ''}>2029 己酉（太岁数 15）</option>
            <option value="13" ${tjState.taesu === 13 ? 'selected' : ''}>2030 庚戌（太岁数 13）</option>
          </select>
        </label>
        <label class="tj-field">
          <span>② 出生农历月天数（大小月）</span>
          <select id="tjMonthDays">
            <option value="30" ${tjState.monthDays === 30 ? 'selected' : ''}>大月（30 天）</option>
            <option value="29" ${tjState.monthDays === 29 ? 'selected' : ''}>小月（29 天）</option>
          </select>
        </label>
        <label class="tj-field">
          <span>当年该月月建太玄数（8–18）</span>
          <input type="number" id="tjWolgeon" min="8" max="18" value="${tjState.wolgeon}" />
        </label>
        <label class="tj-field">
          <span>③ 出生农历日期（初一=1 … 三十=30）</span>
          <input type="number" id="tjLunarDay" min="1" max="30" value="${tjState.lunarDay}" />
        </label>
        <label class="tj-field">
          <span>当年该日日辰太玄数（8–18）</span>
          <input type="number" id="tjIljin" min="8" max="18" value="${tjState.iljin}" />
        </label>
      </div>

      <div class="tojeong-formula-bar">
        <span>上卦：(${tjState.age}+${tjState.taesu})÷8 → <strong>${uRes}</strong></span>
        <span>中卦：(${tjState.monthDays}+${tjState.wolgeon})÷6 → <strong>${mRes}</strong></span>
        <span>下卦：(${tjState.lunarDay}+${tjState.iljin})÷3 → <strong>${lRes}</strong></span>
        <button class="btn-primary" id="tjCalcBtn" type="button">按公式排算 → ${uRes}-${mRes}-${lRes}</button>
      </div>

      <div class="tojeong-result-card tier-${activeHex.tierKey}">
        <div class="tj-res-head">
          <div class="tj-res-title">${escapeHtml(activeHex.title)}</div>
          <span class="tj-tier-badge tier-${activeHex.tierKey}">${escapeHtml(activeHex.tier)}</span>
        </div>
        <div class="tj-res-body">
          <p><strong>全年总断：</strong>${escapeHtml(activeHex.summary)}</p>
          <p><strong>核心抓手：</strong>${escapeHtml(activeHex.action)}</p>
          <div class="tj-res-grid">
            <div><strong>💼 事业：</strong>${escapeHtml(activeHex.career)}</div>
            <div><strong>💰 财运：</strong>${escapeHtml(activeHex.wealth)}</div>
            <div><strong>💞 感情：</strong>${escapeHtml(activeHex.love)}</div>
            <div><strong>🗓️ 四季节奏：</strong>${escapeHtml(activeHex.seasons)}</div>
          </div>
        </div>
      </div>

      <div class="tojeong-lookup-controls">
        <input type="search" id="tjSearchInput" class="lookup-search" placeholder="搜索全部 144 卦（如：1-5-2、611、坎水、上吉、宜守）..." value="${escapeHtml(tjState.search)}" />
        <div class="tj-filter-row">
          <button class="pill-btn ${tjState.filterU === 'all' ? 'active' : ''}" data-tj-u="all">全部上卦 (144)</button>
          ${[1,2,3,4,5,6,7,8].map((u) => `<button class="pill-btn ${tjState.filterU === String(u) ? 'active' : ''}" data-tj-u="${u}">${u}·${TOJEONG_UPPER[u].gua}</button>`).join('')}
        </div>
        <div class="tj-filter-row">
          <button class="pill-btn ${tjState.filterTier === 'all' ? 'active' : ''}" data-tj-tier="all">全部评级</button>
          <button class="pill-btn ${tjState.filterTier === 'high' ? 'active' : ''}" data-tj-tier="high">上吉顺遂</button>
          <button class="pill-btn ${tjState.filterTier === 'good' ? 'active' : ''}" data-tj-tier="good">中吉向好</button>
          <button class="pill-btn ${tjState.filterTier === 'turn' ? 'active' : ''}" data-tj-tier="turn">先难后易</button>
          <button class="pill-btn ${tjState.filterTier === 'guard' ? 'active' : ''}" data-tj-tier="guard">宜守慎行</button>
        </div>
      </div>

      <div class="tojeong-grid-count">当前匹配 <strong>${filtered.length}</strong> / 144 卦（点击任意卡片立即查看详细总断与四季建议）：</div>
      <div class="tojeong-144-grid">
        ${filtered.map((h) => `
          <button type="button" class="tj-mini-card ${h.code === activeHex.code ? 'active' : ''} tier-${h.tierKey}" data-tj-pick="${h.code}">
            <div class="tj-mini-code">${h.code}</div>
            <div class="tj-mini-name">${TOJEONG_UPPER[h.u].gua}·${TOJEONG_MID[h.m].name.slice(0,2)}</div>
            <div class="tj-mini-tier">${h.tier}</div>
          </button>
        `).join('')}
      </div>
    </section>
  `;
}

function renderChapter(id) {
  const ch = SITE.chapters[id];
  if (!ch) return `<div class="empty-state">未找到该章节，请返回首页选择。</div>`;

  state.lastChapter = id;
  saveState();

  const isRead = state.readChapters.includes(id);
  const isBookmarked = state.bookmarks.includes(id);
  const idx = SITE.chapterOrder.indexOf(id);
  const prevId = idx > 0 ? SITE.chapterOrder[idx - 1] : null;
  const nextId = idx < SITE.chapterOrder.length - 1 ? SITE.chapterOrder[idx + 1] : null;

  const visualsHtml = ch.visuals.length
    ? `
      <section class="chapter-block">
        <h2 class="block-heading">🗺 图解原理（点击可高清放大）</h2>
        <div class="visual-grid">
          ${ch.visuals
            .map(
              (v, vIdx) => `
              <figure class="figure-card" style="margin:0;">
                <div class="figure-media" data-lightbox-idx="${vIdx}">
                  ${
                    v.type === 'svg'
                      ? v.svgHtml
                      : `<img src="${escapeHtml(v.src)}" alt="${escapeHtml(v.title)}" loading="lazy" />`
                  }
                  <span class="zoom-hint">🔍 点击放大</span>
                </div>
                <figcaption class="figure-caption">
                  <div class="figure-title">${escapeHtml(v.title)}</div>
                  <div class="figure-desc">${escapeHtml(v.caption || '')}</div>
                </figcaption>
              </figure>
            `
            )
            .join('')}
        </div>
      </section>
    `
    : '';

  const embeddedTarot =
    id === 'tr-major-arcana'
      ? renderTarotDeckSection('major')
      : id === 'tr-minor-arcana'
      ? renderTarotDeckSection('minor')
      : '';

  return `
    <article>
      <header class="chapter-header">
        <div class="chapter-meta">
          <span class="pill pill-accent">${ch.moduleIcon} ${escapeHtml(ch.moduleShort)}</span>
          <span class="pill">⏱ 预计阅读 ${ch.readingMinutes} 分钟</span>
          ${ch.tags.slice(0, 4).map((t) => `<span class="pill">${escapeHtml(t)}</span>`).join('')}
        </div>
        <h1 class="chapter-title">${escapeHtml(ch.title)}</h1>
        <p class="chapter-subtitle">${escapeHtml(ch.subtitle)}</p>
        ${ch.prerequisites && ch.prerequisites.length ? `<div class="prereq-bar"><strong>🧭 前置知识依赖：</strong>${ch.prerequisites.map((pr) => `<button class="prereq-link" data-nav="#chapter/${pr.chapterId}">${escapeHtml(pr.label)} →</button>`).join('')}</div>` : ''}
        <div class="chapter-actions" style="margin-top:12px;">
          <button id="toggleReadBtn" class="btn ${isRead ? 'btn-jade' : 'btn-primary'}">${isRead ? '✓ 已读完本章' : '标记本章已读'}</button>
          <button id="toggleBookmarkBtn" class="btn btn-secondary">${isBookmarked ? '★ 已收藏' : '☆ 收藏本章'}</button>
        </div>
      </header>

      <section class="chapter-block">
        <h2 class="block-heading">💡 核心概念（1 分钟看懂）</h2>
        <div class="prose">${ch.coreConceptHtml.summary}</div>
        <div class="metaphor-box prose">${ch.coreConceptHtml.metaphor}</div>
      </section>

      ${visualsHtml}

      ${ch.sections
        .map(
          (sec) => `
          <section class="chapter-block">
            <h2 class="block-heading">${escapeHtml(sec.heading)}</h2>
            <div class="prose">${sec.html}</div>
          </section>
        `
        )
        .join('')}

      ${renderLookupSection(ch.lookupSection)}

      ${embeddedTarot}

      ${ch.sopSteps ? `
      <section class="chapter-block">
        <h2 class="block-heading">📋 实战判断 SOP：${escapeHtml(ch.sopSteps.title)}</h2>
        <ul class="sop-list">${ch.sopSteps.stepsHtml.map((s) => `<li class="sop-step">${s}</li>`).join('')}</ul>
        ${ch.sopSteps.conflictRuleHtml ? `<div class="conflict-box">${ch.sopSteps.conflictRuleHtml}</div>` : ''}
      </section>` : ''}

      ${ch.specialCases && ch.specialCases.length ? `
      <section class="chapter-block">
        <h2 class="block-heading">🧩 特殊情况、罕见形态与边界应对指南</h2>
        <div class="special-case-list">
          ${ch.specialCases.map((sc) => `
            <div class="special-case-card">
              <div class="special-case-title">${escapeHtml(sc.title)}</div>
              <div style="font-size:0.93rem;">${sc.solutionHtml}</div>
            </div>
          `).join('')}
        </div>
      </section>` : ''}

      <section class="chapter-block">
        <h2 class="block-heading">🧭 典型实战案例拆解</h2>
        ${ch.cases
          .map(
            (c) => `
            <div class="case-card">
              <h3 class="case-title">${escapeHtml(c.title)}</h3>
              <div class="case-input"><strong>原始盘面 / 信息：</strong>${c.inputHtml}</div>
              <ul class="case-steps">${c.analysisHtml.map((s) => `<li>${s}</li>`).join('')}</ul>
              <div class="case-conclusion"><strong>综合结论与建议：</strong>${c.conclusionHtml}</div>
            </div>
          `
          )
          .join('')}
      </section>

      <section class="chapter-block">
        <h2 class="block-heading">⚠ 常见新手误区</h2>
        <ul class="pitfall-list">
          ${ch.pitfallsHtml.map((p) => `<li class="pitfall-item">${p}</li>`).join('')}
        </ul>
      </section>

      <section class="chapter-block" id="quizSection">
        <h2 class="block-heading">✍ 本章互动自测（共 ${ch.quizzes.length} 题 · 即时判分）</h2>
        ${ch.quizzes
          .map(
            (q, qIdx) => `
            <div class="quiz-item" data-quiz-idx="${qIdx}">
              <div class="quiz-q">${qIdx + 1}. ${escapeHtml(q.question)}</div>
              <div class="quiz-options">
                ${q.options
                  .map(
                    (opt, oIdx) => `
                    <button class="quiz-opt" data-q="${qIdx}" data-o="${oIdx}">
                      <strong>${String.fromCharCode(65 + oIdx)}.</strong>
                      <span>${escapeHtml(opt)}</span>
                    </button>
                  `
                  )
                  .join('')}
              </div>
              <div class="quiz-exp" id="quiz-exp-${qIdx}">
                <strong>标准答案：${String.fromCharCode(65 + q.answerIndex)}</strong><br/>
                ${q.explanationHtml}
              </div>
            </div>
          `
          )
          .join('')}
      </section>

      <section class="chapter-block">
        <h2 class="block-heading">📚 参考权威书目与资料来源</h2>
        <ol class="ref-list">
          ${ch.references.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
        </ol>
      </section>

      <nav class="chapter-pager">
        ${
          prevId
            ? `<button class="pager-btn" data-nav="#chapter/${prevId}"><span class="pager-label">← 上一章</span><span class="pager-title">${escapeHtml(SITE.chapters[prevId].title)}</span></button>`
            : '<div></div>'
        }
        ${
          nextId
            ? `<button class="pager-btn next" data-nav="#chapter/${nextId}"><span class="pager-label">下一章 →</span><span class="pager-title">${escapeHtml(SITE.chapters[nextId].title)}</span></button>`
            : `<button class="pager-btn next" data-nav="#flashcards"><span class="pager-label">前往实战工具 →</span><span class="pager-title">78 张塔罗记忆卡</span></button>`
        }
      </nav>
    </article>
  `;
}

function getFilteredFlashcards() {
  if (!SITE) return [];
  return SITE.tarotCards.filter((c) => {
    if (fcFilter === 'all') return true;
    if (fcFilter === 'unmastered') return !state.masteredCards.includes(c.id);
    if (fcFilter === 'major') return c.arcana === 'major';
    return c.suit === fcFilter;
  });
}

function renderFlashcards() {
  const list = getFilteredFlashcards();
  if (fcIndex >= list.length) fcIndex = 0;
  const card = list[fcIndex];

  const filters = [
    { key: 'all', label: '全部 (78)' },
    { key: 'major', label: '大阿卡纳 (22)' },
    { key: '权杖', label: '权杖 (14)' },
    { key: '圣杯', label: '圣杯 (14)' },
    { key: '宝剑', label: '宝剑 (14)' },
    { key: '星币', label: '星币 (14)' },
    { key: 'unmastered', label: `待掌握 (${78 - state.masteredCards.length})` }
  ];

  const isMastered = card && state.masteredCards.includes(card.id);

  return `
    <section class="chapter-block">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        <h1 class="block-heading" style="margin:0;">🃏 伟特塔罗 78 张翻牌记忆卡</h1>
        <span class="pill pill-jade">已掌握 ${state.masteredCards.length} / 78 张</span>
      </div>
      <div class="filter-bar">
        ${filters
          .map(
            (f) => `<button class="filter-chip ${fcFilter === f.key ? 'active' : ''}" data-fc-filter="${f.key}">${f.label}</button>`
          )
          .join('')}
      </div>

      ${
        !card
          ? `<div class="empty-state">恭喜！当前筛选范围内的塔罗牌已全部掌握 🎉</div>`
          : `
          <div style="text-align:center;font-size:0.86rem;color:var(--muted);margin-bottom:8px;">
            第 ${fcIndex + 1} / ${list.length} 张 · 点击卡片翻转查看正逆位解析
          </div>
          <div class="flashcard-stage">
            <div class="flashcard ${fcFlipped ? 'flipped' : ''}" id="flashcardEl">
              <div class="flashcard-face">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span class="pill pill-gold">${escapeHtml(card.suit)} · ${escapeHtml(card.element)}</span>
                  <span class="pill">${isMastered ? '✓ 已掌握' : '学习中'}</span>
                </div>
                <div style="text-align:center;padding:18px 0;">
                  <div style="font-size:0.9rem;color:var(--muted);letter-spacing:0.12em;">${escapeHtml(card.numberLabel)}</div>
                  <div style="font-family:var(--font-serif);font-size:2rem;font-weight:700;margin:6px 0;">${escapeHtml(card.nameZh)}</div>
                  <div style="font-size:0.95rem;color:var(--accent);margin-bottom:14px;">${escapeHtml(card.nameEn)}</div>
                  <p style="font-size:0.88rem;color:var(--muted);margin:0;"><strong>画面线索：</strong>${escapeHtml(card.symbols)}</p>
                </div>
                <div style="text-align:center;font-size:0.82rem;color:var(--muted);">👆 轻触卡片翻转看答案</div>
              </div>
              <div class="flashcard-face flashcard-back">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                    <strong>${escapeHtml(card.numberLabel)} · ${escapeHtml(card.nameZh)}</strong>
                    <span class="pill pill-accent">${escapeHtml(card.element)}元素</span>
                  </div>
                  <p style="font-size:0.88rem;margin:0 0 8px;"><strong>正位关键词：</strong>${card.uprightKeywords.map(escapeHtml).join('、')}</p>
                  <p style="font-size:0.88rem;margin:0 0 8px;"><strong>逆位关键词：</strong>${card.reversedKeywords.map(escapeHtml).join('、')}</p>
                  <p style="font-size:0.88rem;margin:0 0 8px;"><strong>核心牌义：</strong>${escapeHtml(card.coreMeaning)}</p>
                  <p style="font-size:0.84rem;color:var(--muted);margin:0 0 4px;"><strong>感情：</strong>${escapeHtml(card.love)}</p>
                  <p style="font-size:0.84rem;color:var(--muted);margin:0 0 4px;"><strong>事业：</strong>${escapeHtml(card.career)}</p>
                  <p style="font-size:0.84rem;color:var(--muted);margin:0;"><strong>财运：</strong>${escapeHtml(card.finance)}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="fc-controls">
            <button class="btn btn-secondary" id="fcPrevBtn">← 上一张</button>
            <button class="btn ${isMastered ? 'btn-jade' : 'btn-primary'}" id="fcMasterBtn">${isMastered ? '✓ 已掌握（点击取消）' : '标记已掌握'}</button>
            <button class="btn btn-secondary" id="fcRandomBtn">🎲 随机抽一张</button>
            <button class="btn btn-secondary" id="fcNextBtn">下一张 →</button>
          </div>
        `
      }
    </section>
  `;
}

function renderSimulator() {
  const spread = SPREADS.find((s) => s.id === simSpreadId) || SPREADS[1];

  let statsHtml = '';
  if (simDrawn.length && simDrawn.every((d) => d.revealed)) {
    const counts = { 火: 0, 水: 0, 风: 0, 土: 0, major: 0, reversed: 0 };
    simDrawn.forEach((d) => {
      if (counts[d.card.element] !== undefined) counts[d.card.element]++;
      if (d.card.arcana === 'major') counts.major++;
      if (d.reversed) counts.reversed++;
    });
    statsHtml = `
      <div class="metaphor-box" style="margin-top:16px;">
        <strong>📊 元素与牌面能量统计：</strong>
        火（行动/热情）${counts.火} 张 · 水（情感/关系）${counts.水} 张 · 风（思维/沟通）${counts.风} 张 · 土（现实/财务）${counts.土} 张
        ｜ 大阿卡纳占比：<strong>${counts.major}/${simDrawn.length}</strong> ｜ 逆位：<strong>${counts.reversed}</strong> 张。
      </div>
    `;
  }

  return `
    <section class="chapter-block">
      <h1 class="block-heading">✦ 伟特塔罗随机抽牌练习器</h1>
      <p style="font-size:0.92rem;color:var(--muted);margin-top:0;">先输入一个具体、开放式的问题（如“未来三个月我该如何推进这次转岗？”），再选择牌阵洗牌抽牌，结合元素分布练习多牌串联解牌。</p>

      <div style="display:flex;flex-direction:column;gap:12px;margin-top:14px;">
        <div>
          <label style="display:block;font-size:0.84rem;font-weight:600;margin-bottom:6px;">1. 你的提问（可选）</label>
          <input id="simQuestionInput" class="input-field" type="text" value="${escapeHtml(simQuestion)}" placeholder="例如：接下来一个月我在新项目上最需要注意什么？" />
        </div>
        <div>
          <label style="display:block;font-size:0.84rem;font-weight:600;margin-bottom:6px;">2. 选择实战牌阵</label>
          <div class="filter-bar" style="margin-bottom:4px;">
            ${SPREADS.map(
              (s) => `<button class="filter-chip ${s.id === simSpreadId ? 'active' : ''}" data-spread="${s.id}">${escapeHtml(s.name)}</button>`
            ).join('')}
          </div>
          <div style="font-size:0.84rem;color:var(--muted);">${escapeHtml(spread.desc)}</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;">
          <label style="display:inline-flex;align-items:center;gap:6px;font-size:0.9rem;cursor:pointer;">
            <input type="checkbox" id="simRevCheck" ${simAllowReversed ? 'checked' : ''} /> 启用逆位（约 35% 概率）
          </label>
          <button class="btn btn-primary" id="simDrawBtn">✨ 洗牌并抽取 ${spread.count} 张牌</button>
          ${simDrawn.length ? `<button class="btn btn-secondary" id="simRevealAllBtn">全部翻开</button>` : ''}
        </div>
      </div>

      ${
        simDrawn.length
          ? `
          <div class="spread-cards">
            ${simDrawn
              .map((d, idx) => {
                if (!d.revealed) {
                  return `
                    <div class="drawn-card unrevealed" data-reveal-idx="${idx}">
                      <div style="font-size:1.5rem;margin-bottom:6px;">✦</div>
                      <div style="font-weight:700;font-size:0.9rem;margin-bottom:4px;">${escapeHtml(d.position)}</div>
                      <div style="font-size:0.8rem;color:var(--muted);">点击翻开这张牌</div>
                    </div>
                  `;
                }
                const c = d.card;
                return `
                  <div class="drawn-card">
                    <div style="font-size:0.8rem;color:var(--muted);margin-bottom:6px;">${escapeHtml(d.position)}</div>
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
                      <strong style="font-family:var(--font-serif);font-size:1.05rem;">${escapeHtml(c.numberLabel)} · ${escapeHtml(c.nameZh)}</strong>
                      <span class="${d.reversed ? 'reversed-badge' : 'upright-badge'}">${d.reversed ? '逆位 ↓' : '正位 ↑'}</span>
                    </div>
                    <div style="font-size:0.78rem;color:var(--muted);margin-bottom:8px;">${escapeHtml(c.nameEn)} · ${escapeHtml(c.suit)}（${escapeHtml(c.element)}）</div>
                    <div style="font-size:0.84rem;margin-bottom:6px;"><strong>当下关键词：</strong>${(d.reversed ? c.reversedKeywords : c.uprightKeywords).map(escapeHtml).join('、')}</div>
                    <div style="font-size:0.83rem;color:var(--muted);">${escapeHtml(c.coreMeaning)}</div>
                  </div>
                `;
              })
              .join('')}
          </div>
          ${statsHtml}
        `
          : ''
      }
    </section>
  `;
}

function renderProgress() {
  const total = SITE.chapterOrder.length;
  const done = state.readChapters.length;
  const pct = Math.round((done / total) * 100);
  const mistakes = Object.entries(state.mistakes);

  return `
    <section class="chapter-block">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <h1 class="block-heading" style="margin:0;">📊 我的学习进度、收藏与错题本</h1>
        <button class="btn btn-secondary" id="resetProgressBtn" style="font-size:0.82rem;padding:7px 12px;">重置本地记录</button>
      </div>
      <div style="margin:14px 0;">
        <div class="sidebar-progress-top"><span>总体进度</span><strong>${done} / ${total} 章 (${pct}%)</strong></div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;margin-top:14px;">
        ${SITE.modules
          .map((m) => {
            const mDone = m.chapters.filter((c) => state.readChapters.includes(c.id)).length;
            const mPct = Math.round((mDone / m.chapters.length) * 100);
            return `
              <div style="padding:12px;border-radius:10px;background:var(--surface-2);">
                <div style="font-weight:700;font-size:0.88rem;margin-bottom:6px;">${m.icon} ${escapeHtml(m.shortTitle)} (${mDone}/${m.chapters.length})</div>
                <div class="progress-track"><div class="progress-fill" style="width:${mPct}%"></div></div>
              </div>
            `;
          })
          .join('')}
      </div>
    </section>

    <section class="chapter-block">
      <h2 class="block-heading">★ 已收藏章节（${state.bookmarks.length}）</h2>
      ${
        state.bookmarks.length
          ? `<div class="module-chapter-pills">${state.bookmarks
              .map((id) => {
                const c = SITE.chapters[id];
                if (!c) return '';
                return `<button class="chapter-link-row" data-nav="#chapter/${id}"><span>${escapeHtml(c.title)}</span><span>前往 →</span></button>`;
              })
              .join('')}</div>`
          : `<div class="empty-state" style="padding:18px;">暂无收藏章节。阅读任意章节时点击“☆ 收藏本章”即可加入。</div>`
      }
    </section>

    <section class="chapter-block">
      <h2 class="block-heading">📝 我的错题本（${mistakes.length} 题待攻克）</h2>
      ${
        mistakes.length
          ? mistakes
              .map(
                ([uid, m]) => `
                <div class="quiz-item">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                    <span class="pill pill-accent">${escapeHtml(m.chapterTitle)}</span>
                    <button class="btn btn-secondary" data-remove-mistake="${uid}" style="padding:4px 10px;font-size:0.78rem;">✓ 已掌握，移出</button>
                  </div>
                  <div class="quiz-q">${escapeHtml(m.question)}</div>
                  <div style="font-size:0.88rem;color:var(--success);font-weight:600;margin-bottom:6px;">标准答案：${String.fromCharCode(65 + m.answerIndex)}. ${escapeHtml(m.options[m.answerIndex])}</div>
                  <div style="font-size:0.86rem;color:var(--muted);">${m.explanationHtml}</div>
                </div>
              `
              )
              .join('')
          : `<div class="empty-state" style="padding:18px;">太棒了！目前错题本为空。做章节自测时答错的题目会自动收录到这里。</div>`
      }
    </section>
  `;
}


function renderGlossaryView() {
  const list = SITE.glossary || [];
  const cats = ['all', ...new Set(list.map((g) => g.category))];
  const q = glossarySearchQuery.trim().toLowerCase();
  const filtered = list.filter((g) => {
    const catOk = glossaryCatFilter === 'all' || g.category === glossaryCatFilter;
    if (!catOk) return false;
    if (!q) return true;
    return `${g.term} ${(g.aliases || []).join(' ')} ${g.brief} ${g.metaphor}`.toLowerCase().includes(q);
  });

  return `
    <section class="chapter-block">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        <h1 class="block-heading" style="margin:0;">📖 全局命理术语词典（共 ${list.length} 条）</h1>
        <span class="pill pill-jade">正文中点击虚线词亦可随时弹出</span>
      </div>
      <div style="margin-bottom:12px;">
        <input id="glossaryViewSearch" class="input-field" type="search" value="${escapeHtml(glossarySearchQuery)}" placeholder="筛选术语（如：相侮、真太阳时、庙旺、空亡、罗睺、逆位）…" />
      </div>
      <div class="filter-bar">
        ${cats.map((c) => `<button class="filter-chip ${glossaryCatFilter === c ? 'active' : ''}" data-gcat="${escapeHtml(c)}">${c === 'all' ? '全部类别' : escapeHtml(c)}</button>`).join('')}
      </div>
      <div class="glossary-grid">
        ${filtered.length ? filtered.map((g) => `
          <div class="glossary-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <strong style="font-family:var(--font-serif);font-size:1.05rem;">${escapeHtml(g.term)}</strong>
              <span class="pill pill-accent">${escapeHtml(g.category)}</span>
            </div>
            <div style="font-size:0.9rem;">${escapeHtml(g.brief)}</div>
            <div style="font-size:0.84rem;color:var(--jade);background:var(--jade-soft);padding:7px 10px;border-radius:8px;">💡 ${escapeHtml(g.metaphor)}</div>
            <div style="margin-top:4px;">
              <button class="prereq-link" data-nav="#chapter/${g.targetChapter}">前往详讲章节 →</button>
            </div>
          </div>
        `).join('') : '<div class="empty-state">没有匹配的术语，换个关键词试试吧。</div>'}
      </div>
    </section>
  `;
}

function openGlossaryModal(termId) {
  if (!SITE || !SITE.glossary) return;
  const entry = SITE.glossary.find((g) => g.id === termId);
  if (!entry) return;
  activeGlossaryTerm = entry;
  document.getElementById('glossaryCat').textContent = entry.category;
  document.getElementById('glossaryTitle').textContent = entry.term;
  document.getElementById('glossaryBrief').textContent = entry.brief;
  document.getElementById('glossaryMetaphor').innerHTML = `<strong>生活化比喻：</strong>${escapeHtml(entry.metaphor)}`;
  const aliasesEl = document.getElementById('glossaryAliases');
  aliasesEl.textContent = entry.aliases && entry.aliases.length ? `相关词 / 别名：${entry.aliases.join('、')}` : '';
  const targetCh = SITE.chapters[entry.targetChapter];
  const jumpBtn = document.getElementById('glossaryJumpBtn');
  if (jumpBtn) {
    jumpBtn.textContent = targetCh ? `前往详讲：${targetCh.title.slice(0, 16)}${targetCh.title.length > 16 ? '…' : ''} →` : '前往前置通识详讲 →';
  }
  document.getElementById('glossaryModal')?.classList.add('open');
}

function closeGlossaryModal() {
  document.getElementById('glossaryModal')?.classList.remove('open');
}

/* Lightbox */
let currentZoom = 1;
function openLightbox(visual) {
  const modal = document.getElementById('lightboxModal');
  const titleEl = document.getElementById('lightboxTitle');
  const inner = document.getElementById('lightboxInner');
  const capEl = document.getElementById('lightboxCaption');
  currentZoom = 1;
  titleEl.textContent = visual.title || '';
  capEl.textContent = visual.caption || '';
  inner.style.transform = 'scale(1)';
  if (visual.type === 'svg') {
    inner.innerHTML = visual.svgHtml;
    const svg = inner.querySelector('svg');
    if (svg) svg.style.width = 'min(860px, 88vw)';
  } else {
    inner.innerHTML = `<img src="${escapeHtml(visual.src)}" alt="${escapeHtml(visual.title)}" style="max-height:74dvh;border-radius:10px;" />`;
  }
  modal.classList.add('open');
}

function closeLightbox() {
  document.getElementById('lightboxModal')?.classList.remove('open');
}

/* Global Search */
function openSearch() {
  const modal = document.getElementById('searchModal');
  const input = document.getElementById('searchInput');
  modal.classList.add('open');
  setTimeout(() => input.focus(), 40);
  renderSearchResults(input.value);
}

function closeSearch() {
  document.getElementById('searchModal')?.classList.remove('open');
}

function renderSearchResults(query = '') {
  const box = document.getElementById('searchResults');
  if (!box || !SITE) return;
  const q = query.trim().toLowerCase();
  if (!q) {
    box.innerHTML = `<div class="empty-state" style="padding:24px;">输入关键词实时检索全部 21 章课程与 78 张伟特塔罗牌。<br/>试试搜索：<strong>三停</strong>、<strong>十神</strong>、<strong>罗睺</strong>、<strong>七数</strong>、<strong>土亭</strong>、<strong>高塔</strong></div>`;
    return;
  }

  const hits = [];
  for (const id of SITE.chapterOrder) {
    const ch = SITE.chapters[id];
    const hay = ch.searchText.toLowerCase();
    const pos = hay.indexOf(q);
    if (pos !== -1) {
      const start = Math.max(0, pos - 24);
      const snippet = ch.searchText.slice(start, pos + 72);
      hits.push({
        type: '章节',
        title: ch.title,
        sub: `${ch.moduleShort} · …${snippet}…`,
        nav: `#chapter/${id}`
      });
    }
  }

  for (const g of (SITE.glossary || [])) {
    const hay = `${g.term} ${(g.aliases || []).join(' ')} ${g.brief}`.toLowerCase();
    if (hay.includes(q)) {
      hits.push({
        type: '术语',
        title: g.term,
        sub: `${g.category} · ${g.brief}`,
        nav: `#chapter/${g.targetChapter}`,
        termId: g.id
      });
    }
  }

  for (const c of SITE.tarotCards) {
    const hay = `${c.nameZh} ${c.nameEn} ${c.suit} ${c.element} ${c.uprightKeywords.join(' ')} ${c.reversedKeywords.join(' ')} ${c.coreMeaning}`.toLowerCase();
    if (hay.includes(q)) {
      hits.push({
        type: '塔罗牌',
        title: `${c.numberLabel} · ${c.nameZh} (${c.nameEn})`,
        sub: `${c.suit}/${c.element} · 正位：${c.uprightKeywords.join('、')}`,
        nav: c.arcana === 'major' ? '#chapter/tr-major-arcana' : '#chapter/tr-minor-arcana',
        cardId: c.id
      });
    }
  }

  if (!hits.length) {
    box.innerHTML = `<div class="empty-state" style="padding:24px;">未找到与“${escapeHtml(query)}”相关的内容，换个关键词试试吧。</div>`;
    return;
  }

  box.innerHTML = hits
    .slice(0, 30)
    .map(
      (h, i) => `
      <button class="search-hit" data-hit-idx="${i}">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:3px;">
          <span class="pill ${h.type === '塔罗牌' ? 'pill-gold' : 'pill-accent'}">${h.type}</span>
          <strong style="font-size:0.93rem;">${escapeHtml(h.title)}</strong>
        </div>
        <div style="font-size:0.82rem;color:var(--muted);">${escapeHtml(h.sub)}</div>
      </button>
    `
    )
    .join('');

  box.querySelectorAll('.search-hit').forEach((btn) => {
    btn.addEventListener('click', () => {
      const hit = hits[Number(btn.dataset.hitIdx)];
      closeSearch();
      navigate(hit.nav);
      if (hit.termId) {
        openGlossaryModal(hit.termId);
        return;
      }
      if (hit.cardId) {
        setTimeout(() => {
          const el = document.getElementById(`card-body-${hit.cardId}`);
          if (el) {
            el.classList.add('open');
            el.parentElement?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 120);
      }
    });
  });
}

function bindViewEvents(route) {
  const main = document.getElementById('mainContent');

  main.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.dataset.nav));
  });

  if (route.view === 'chapter') {
    const ch = SITE.chapters[route.id];
    if (!ch) return;

    document.getElementById('toggleReadBtn')?.addEventListener('click', () => {
      const i = state.readChapters.indexOf(ch.id);
      if (i === -1) state.readChapters.push(ch.id);
      else state.readChapters.splice(i, 1);
      saveState();
      renderApp();
    });

    document.getElementById('toggleBookmarkBtn')?.addEventListener('click', () => {
      const i = state.bookmarks.indexOf(ch.id);
      if (i === -1) state.bookmarks.push(ch.id);
      else state.bookmarks.splice(i, 1);
      saveState();
      renderApp();
    });

    main.querySelectorAll('[data-lightbox-idx]').forEach((el) => {
      el.addEventListener('click', () => {
        const v = ch.visuals[Number(el.dataset.lightboxIdx)];
        if (v) openLightbox(v);
      });
    });

    // Chapter embedded lookup widget filter & search
    const lookupWidget = document.getElementById('chapterLookupWidget');
    if (lookupWidget) {
      let activeCat = 'all';
      const searchInp = document.getElementById('lookupSearchInput');
      const applyLookupFilter = () => {
        const q = (searchInp?.value || '').trim().toLowerCase();
        lookupWidget.querySelectorAll('#chapterLookupGrid .lookup-card').forEach((card) => {
          const catOk = activeCat === 'all' || card.dataset.lcat === activeCat;
          const textOk = !q || (card.dataset.ltext || '').includes(q);
          card.style.display = catOk && textOk ? '' : 'none';
        });
      };
      lookupWidget.querySelectorAll('[data-lookup-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          lookupWidget.querySelectorAll('[data-lookup-cat]').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          activeCat = btn.dataset.lookupCat;
          applyLookupFilter();
        });
      });
      searchInp?.addEventListener('input', applyLookupFilter);
    }

    // Embedded Tarot deck toggles & suit filter
    main.querySelectorAll('[data-toggle-card]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const body = document.getElementById(`card-body-${btn.dataset.toggleCard}`);
        if (body) {
          const open = body.classList.toggle('open');
          btn.textContent = open ? '收起解析 ▴' : '展开牌面象征与感情/事业/财运解析 ▾';
        }
      });
    });

    main.querySelectorAll('[data-suit-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        main.querySelectorAll('[data-suit-filter]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const suit = btn.dataset.suitFilter;
        main.querySelectorAll('#embeddedTarotGrid .tarot-card-item').forEach((cardEl) => {
          cardEl.style.display = suit === 'all' || cardEl.dataset.suit === suit ? '' : 'none';
        });
      });
    });

    // Tojeong Bigyeol 144-Hexagram Lab Events
    if (ch.id === 'kr-tojeong') {
      const bindInput = (id, key) => {
        document.getElementById(id)?.addEventListener('change', (e) => {
          tjState[key] = Number(e.target.value) || tjState[key];
          tjState.selectedCode = calcTojeongCode();
          renderApp();
        });
      };
      bindInput('tjAge', 'age');
      bindInput('tjTaesu', 'taesu');
      bindInput('tjMonthDays', 'monthDays');
      bindInput('tjWolgeon', 'wolgeon');
      bindInput('tjLunarDay', 'lunarDay');
      bindInput('tjIljin', 'iljin');

      document.getElementById('tjCalcBtn')?.addEventListener('click', () => {
        tjState.selectedCode = calcTojeongCode();
        renderApp();
      });

      const tjSearch = document.getElementById('tjSearchInput');
      tjSearch?.addEventListener('input', (e) => {
        tjState.search = e.target.value;
        renderApp();
        const again = document.getElementById('tjSearchInput');
        if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
      });

      main.querySelectorAll('[data-tj-u]').forEach((btn) => {
        btn.addEventListener('click', () => {
          tjState.filterU = btn.dataset.tjU;
          renderApp();
        });
      });

      main.querySelectorAll('[data-tj-tier]').forEach((btn) => {
        btn.addEventListener('click', () => {
          tjState.filterTier = btn.dataset.tjTier;
          renderApp();
        });
      });

      main.querySelectorAll('[data-tj-pick]').forEach((btn) => {
        btn.addEventListener('click', () => {
          tjState.selectedCode = btn.dataset.tjPick;
          renderApp();
          document.getElementById('tojeongLabSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    }

    // Interactive Quiz
    main.querySelectorAll('.quiz-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qIdx = Number(btn.dataset.q);
        const oIdx = Number(btn.dataset.o);
        const q = ch.quizzes[qIdx];
        const container = btn.closest('.quiz-item');
        const buttons = container.querySelectorAll('.quiz-opt');
        buttons.forEach((b, idx) => {
          b.disabled = true;
          if (idx === q.answerIndex) b.classList.add('correct');
          else if (idx === oIdx && oIdx !== q.answerIndex) b.classList.add('wrong');
        });
        const exp = document.getElementById(`quiz-exp-${qIdx}`);
        if (exp) exp.classList.add('show');

        if (oIdx !== q.answerIndex) {
          state.mistakes[q.uid] = {
            chapterId: ch.id,
            chapterTitle: ch.title,
            question: q.question,
            options: q.options,
            answerIndex: q.answerIndex,
            explanationHtml: q.explanationHtml
          };
          saveState();
        } else if (state.mistakes[q.uid]) {
          delete state.mistakes[q.uid];
          saveState();
        }
      });
    });
  }

  if (route.view === 'flashcards') {
    const list = getFilteredFlashcards();
    main.querySelectorAll('[data-fc-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        fcFilter = btn.dataset.fcFilter;
        fcIndex = 0;
        fcFlipped = false;
        renderApp();
      });
    });
    document.getElementById('flashcardEl')?.addEventListener('click', () => {
      fcFlipped = !fcFlipped;
      document.getElementById('flashcardEl')?.classList.toggle('flipped', fcFlipped);
    });
    document.getElementById('fcPrevBtn')?.addEventListener('click', () => {
      fcIndex = (fcIndex - 1 + list.length) % list.length;
      fcFlipped = false;
      renderApp();
    });
    document.getElementById('fcNextBtn')?.addEventListener('click', () => {
      fcIndex = (fcIndex + 1) % list.length;
      fcFlipped = false;
      renderApp();
    });
    document.getElementById('fcRandomBtn')?.addEventListener('click', () => {
      fcIndex = Math.floor(Math.random() * list.length);
      fcFlipped = false;
      renderApp();
    });
    document.getElementById('fcMasterBtn')?.addEventListener('click', () => {
      const card = list[fcIndex];
      if (!card) return;
      const i = state.masteredCards.indexOf(card.id);
      if (i === -1) state.masteredCards.push(card.id);
      else state.masteredCards.splice(i, 1);
      saveState();
      renderApp();
    });
  }

  if (route.view === 'simulator') {
    document.getElementById('simQuestionInput')?.addEventListener('input', (e) => {
      simQuestion = e.target.value;
    });
    document.getElementById('simRevCheck')?.addEventListener('change', (e) => {
      simAllowReversed = e.target.checked;
    });
    main.querySelectorAll('[data-spread]').forEach((btn) => {
      btn.addEventListener('click', () => {
        simSpreadId = btn.dataset.spread;
        simDrawn = [];
        renderApp();
      });
    });
    document.getElementById('simDrawBtn')?.addEventListener('click', () => {
      const spread = SPREADS.find((s) => s.id === simSpreadId) || SPREADS[1];
      const pool = [...SITE.tarotCards];
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      simDrawn = spread.positions.map((pos, idx) => ({
        position: pos,
        card: pool[idx],
        reversed: simAllowReversed ? Math.random() < 0.35 : false,
        revealed: false
      }));
      renderApp();
    });
    document.getElementById('simRevealAllBtn')?.addEventListener('click', () => {
      simDrawn.forEach((d) => (d.revealed = true));
      renderApp();
    });
    main.querySelectorAll('[data-reveal-idx]').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.revealIdx);
        if (simDrawn[idx]) {
          simDrawn[idx].revealed = true;
          renderApp();
        }
      });
    });
  }

  if (route.view === 'glossary') {
    main.querySelectorAll('[data-gcat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        glossaryCatFilter = btn.dataset.gcat;
        renderApp();
      });
    });
    const inp = document.getElementById('glossaryViewSearch');
    inp?.addEventListener('input', (e) => {
      glossarySearchQuery = e.target.value;
      renderApp();
      const again = document.getElementById('glossaryViewSearch');
      if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
    });
  }

  if (route.view === 'progress') {
    main.querySelectorAll('[data-remove-mistake]').forEach((btn) => {
      btn.addEventListener('click', () => {
        delete state.mistakes[btn.dataset.removeMistake];
        saveState();
        renderApp();
      });
    });
    document.getElementById('resetProgressBtn')?.addEventListener('click', () => {
      if (confirm('确定要清空所有已读记录、收藏、塔罗掌握进度与错题本吗？')) {
        state.readChapters = [];
        state.bookmarks = [];
        state.mistakes = {};
        state.masteredCards = [];
        state.lastChapter = null;
        saveState();
        renderApp();
      }
    });
  }
}

function renderApp() {
  if (!SITE) return;
  const route = getRoute();
  renderSidebar();
  updateTabbar();

  const main = document.getElementById('mainContent');
  let innerHtml = '';
  if (route.view === 'home') innerHtml = renderHome();
  else if (route.view === 'chapter') innerHtml = renderChapter(route.id);
  else if (route.view === 'flashcards') innerHtml = renderFlashcards();
  else if (route.view === 'simulator') innerHtml = renderSimulator();
  else if (route.view === 'progress') innerHtml = renderProgress();
  else if (route.view === 'glossary') innerHtml = renderGlossaryView();

  main.innerHTML = `<div class="container">${innerHtml}</div>`;
  bindViewEvents(route);
  window.scrollTo({ top: 0, behavior: 'instant' });
}

async function init() {
  applyPrefs();

  document.getElementById('menuToggleBtn')?.addEventListener('click', toggleDrawer);
  document.getElementById('drawerBackdrop')?.addEventListener('click', closeDrawer);
  document.getElementById('brandHomeBtn')?.addEventListener('click', () => {
    navigate('#home');
    closeDrawer();
  });
  document.getElementById('openSearchBtn')?.addEventListener('click', openSearch);
  document.getElementById('closeSearchBtn')?.addEventListener('click', closeSearch);
  document.getElementById('searchModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'searchModal') closeSearch();
  });
  document.getElementById('searchInput')?.addEventListener('input', (e) => {
    renderSearchResults(e.target.value);
  });

  document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyPrefs();
  });

  document.getElementById('fontCycleBtn')?.addEventListener('click', () => {
    const order = ['sm', 'md', 'lg'];
    state.font = order[(order.indexOf(state.font) + 1) % order.length];
    saveState();
    applyPrefs();
  });

  document.getElementById('closeGlossaryBtn')?.addEventListener('click', closeGlossaryModal);
  document.getElementById('glossaryModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'glossaryModal') closeGlossaryModal();
  });
  document.getElementById('glossaryJumpBtn')?.addEventListener('click', () => {
    if (activeGlossaryTerm) {
      const target = activeGlossaryTerm.targetChapter;
      closeGlossaryModal();
      navigate(`#chapter/${target}`);
    }
  });
  document.getElementById('glossaryAllBtn')?.addEventListener('click', () => {
    closeGlossaryModal();
    navigate('#glossary');
  });
  document.addEventListener('click', (e) => {
    const termBtn = e.target.closest?.('.glossary-term');
    if (termBtn && termBtn.dataset.termId) {
      e.preventDefault();
      openGlossaryModal(termBtn.dataset.termId);
    }
  });

  document.getElementById('closeLightboxBtn')?.addEventListener('click', closeLightbox);
  document.getElementById('lightboxModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'lightboxModal') closeLightbox();
  });
  document.querySelectorAll('[data-zoom]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentZoom = Number(btn.dataset.zoom);
      const inner = document.getElementById('lightboxInner');
      if (inner) inner.style.transform = `scale(${currentZoom})`;
    });
  });

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = btn.dataset.tab;
      if (t === 'search') openSearch();
      else navigate(`#${t}`);
    });
  });

  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    } else if (e.key === 'Escape') {
      closeSearch();
      closeLightbox();
      closeGlossaryModal();
      closeDrawer();
    }
  });

  window.addEventListener('hashchange', renderApp);

  try {
    const res = await fetch('./data/site-data.json');
    SITE = await res.json();
    renderApp();
  } catch (err) {
    document.getElementById('mainContent').innerHTML = `<div class="container"><div class="empty-state">加载课程数据失败：${escapeHtml(err.message)}</div></div>`;
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

init();
