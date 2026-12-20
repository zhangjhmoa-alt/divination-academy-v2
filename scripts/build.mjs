import fs from 'node:fs';
import path from 'node:path';
import { renderSvgDiagram } from '../src/components/svg-diagrams.mjs';

const ROOT = process.cwd();
const CONTENT_DIR = path.join(ROOT, 'content');
const PUBLIC_DIR = path.join(ROOT, 'public');
const SRC_DIR = path.join(ROOT, 'src');
const DIST_DIR = path.join(ROOT, 'dist');

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeRegExp(s = '') {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function renderInline(text = '') {
  let s = escapeHtml(text);
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  return s;
}

function renderMarkdown(md = '') {
  const lines = String(md).replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const line = raw.trim();

    if (!line) {
      i++;
      continue;
    }

    // Table block
    if (line.startsWith('|') && i + 1 < lines.length && /^\|?[\s:-]+\|/.test(lines[i + 1].trim())) {
      const tableLines = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i].trim());
        i++;
      }
      const parseRow = (r) => r.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      const headers = parseRow(tableLines[0]);
      const bodyRows = tableLines.slice(2).map(parseRow);
      out.push(
        `<div class="table-scroll"><table><thead><tr>${headers.map((h) => `<th>${renderInline(h)}</th>`).join('')}</tr></thead><tbody>${bodyRows
          .map((row) => `<tr>${row.map((c) => `<td>${renderInline(c)}</td>`).join('')}</tr>`)
          .join('')}</tbody></table></div>`
      );
      continue;
    }

    // Blockquote
    if (line.startsWith('>')) {
      const bq = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        bq.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      out.push(`<blockquote>${bq.map(renderInline).join('<br>')}</blockquote>`);
      continue;
    }

    // Headings
    const hMatch = line.match(/^(#{2,4})\s+(.+)$/);
    if (hMatch) {
      const level = Math.min(4, hMatch[1].length + 1);
      out.push(`<h${level}>${renderInline(hMatch[2])}</h${level}>`);
      i++;
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      out.push(`<ol>${items.map((it) => `<li>${renderInline(it)}</li>`).join('')}</ol>`);
      continue;
    }

    // Unordered list
    if (/^[-*•]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*•]\s+/, ''));
        i++;
      }
      out.push(`<ul>${items.map((it) => `<li>${renderInline(it)}</li>`).join('')}</ul>`);
      continue;
    }

    // Paragraph
    const para = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('>') &&
      !lines[i].trim().startsWith('|') &&
      !/^(#{2,4})\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^[-*•]\s+/.test(lines[i].trim())
    ) {
      para.push(lines[i].trim());
      i++;
    }
    out.push(`<p>${para.map(renderInline).join('<br>')}</p>`);
  }

  return out.join('\n');
}

function buildGlossaryMatcher(glossary) {
  const tokenToId = new Map();
  for (const entry of glossary) {
    const candidates = [entry.term, ...(entry.aliases || [])].filter((t) => t && t.length >= 2);
    for (const c of candidates) {
      if (!tokenToId.has(c)) tokenToId.set(c, entry.id);
    }
  }
  const sortedTokens = [...tokenToId.keys()].sort((a, b) => b.length - a.length);
  const regex = sortedTokens.length
    ? new RegExp(`(${sortedTokens.map(escapeRegExp).join('|')})`, 'g')
    : null;
  return { tokenToId, regex };
}

function annotateGlossaryHtml(html, matcher, chapterId) {
  if (!html || !matcher.regex) return html;
  const seenIds = new Set();
  const skipTags = new Set(['a', 'code', 'button', 'svg', 'h2', 'h3', 'h4', 'th']);
  const stack = [];
  // Split into HTML tags and text segments
  const parts = html.split(/(<[^>]+>)/g);
  return parts
    .map((part) => {
      if (!part) return '';
      if (part.startsWith('<')) {
        const closeMatch = part.match(/^<\/([a-zA-Z0-9]+)/);
        if (closeMatch) {
          const tag = closeMatch[1].toLowerCase();
          if (stack.length && stack[stack.length - 1] === tag) stack.pop();
        } else {
          const openMatch = part.match(/^<([a-zA-Z0-9]+)/);
          if (openMatch && !part.endsWith('/>')) {
            const tag = openMatch[1].toLowerCase();
            if (skipTags.has(tag)) stack.push(tag);
          }
        }
        return part;
      }
      if (stack.length > 0) return part;
      return part.replace(matcher.regex, (matched) => {
        const id = matcher.tokenToId.get(matched);
        if (!id || seenIds.has(id)) return matched;
        seenIds.add(id);
        return `<button type="button" class="glossary-term" data-term-id="${id}" title="点击查看术语释义">${matched}</button>`;
      });
    })
    .join('');
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function build() {
  console.log('Building 万象命理学院 static site...');
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  fs.mkdirSync(path.join(DIST_DIR, 'data'), { recursive: true });
  fs.mkdirSync(path.join(DIST_DIR, 'styles'), { recursive: true });
  fs.mkdirSync(path.join(DIST_DIR, 'scripts'), { recursive: true });

  const map = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, 'curriculum-map.json'), 'utf8'));
  const tarotCards = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, '05-tarot/tarot-78-cards.json'), 'utf8'));
  const glossary = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, 'glossary.json'), 'utf8'));
  const glossaryMatcher = buildGlossaryMatcher(glossary);

  const chaptersById = {};
  const chapterOrder = [];

  for (const mod of map.modules) {
    for (const chMeta of mod.chapters) {
      const chPath = path.join(CONTENT_DIR, chMeta.dir, `${chMeta.id}.json`);
      const raw = JSON.parse(fs.readFileSync(chPath, 'utf8'));

      const visuals = (raw.visuals || []).map((v) => {
        if (v.type === 'svg') {
          const svgMarkup = renderSvgDiagram(v.id);
          if (!svgMarkup || !svgMarkup.includes('<svg')) {
            throw new Error(`Missing SVG diagram for id: ${v.id} in chapter ${chMeta.id}`);
          }
          return { ...v, svgHtml: svgMarkup };
        }
        return v;
      });

      const plainTextPool = [
        raw.title,
        raw.subtitle,
        ...(raw.tags || []),
        ...(chMeta.topics || []),
        raw.coreConcept?.summary || '',
        ...(raw.sections || []).map((s) => `${s.heading} ${s.content}`),
        ...(raw.specialCases || []).map((sc) => `${sc.title} ${sc.solution}`)
      ]
        .join(' ')
        .replace(/[*#>`|\n]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

      const compiled = {
        id: raw.id,
        moduleId: mod.id,
        moduleTitle: mod.title,
        moduleShort: mod.shortTitle,
        moduleIcon: mod.icon,
        order: raw.order,
        title: raw.title,
        subtitle: raw.subtitle || '',
        readingMinutes: raw.readingMinutes || 12,
        tags: raw.tags || [],
        topics: chMeta.topics || [],
        prerequisites: raw.prerequisites || [],
        coreConceptHtml: {
          summary: annotateGlossaryHtml(renderMarkdown(raw.coreConcept?.summary || ''), glossaryMatcher, raw.id),
          metaphor: annotateGlossaryHtml(renderMarkdown(raw.coreConcept?.metaphor || ''), glossaryMatcher, raw.id)
        },
        visuals,
        sections: (raw.sections || []).map((s) => ({
          heading: s.heading,
          html: annotateGlossaryHtml(renderMarkdown(s.content), glossaryMatcher, raw.id)
        })),
        sopSteps: raw.sopSteps
          ? {
              title: raw.sopSteps.title,
              stepsHtml: (raw.sopSteps.steps || []).map((st) =>
                annotateGlossaryHtml(renderInline(st), glossaryMatcher, raw.id)
              ),
              conflictRuleHtml: raw.sopSteps.conflictRule
                ? annotateGlossaryHtml(renderInline(raw.sopSteps.conflictRule), glossaryMatcher, raw.id)
                : ''
            }
          : null,
        specialCases: (raw.specialCases || []).map((sc) => ({
          title: sc.title,
          solutionHtml: annotateGlossaryHtml(renderInline(sc.solution), glossaryMatcher, raw.id)
        })),
        lookupSection: raw.lookupSection || null,
        cases: (raw.cases || []).map((c) => ({
          title: c.title,
          inputHtml: renderInline(c.input),
          analysisHtml: (c.analysis || []).map((step) =>
            annotateGlossaryHtml(renderInline(step), glossaryMatcher, raw.id)
          ),
          conclusionHtml: annotateGlossaryHtml(renderInline(c.conclusion), glossaryMatcher, raw.id)
        })),
        pitfallsHtml: (raw.pitfalls || []).map((p) =>
          annotateGlossaryHtml(renderInline(p), glossaryMatcher, raw.id)
        ),
        quizzes: (raw.quizzes || []).map((q, idx) => ({
          uid: `${raw.id}-q${idx + 1}`,
          question: q.question,
          options: q.options,
          answerIndex: q.answerIndex,
          explanationHtml: renderInline(q.explanation)
        })),
        references: raw.references || [],
        searchText: plainTextPool.slice(0, 6000)
      };

      chaptersById[raw.id] = compiled;
      chapterOrder.push(raw.id);
    }
  }

  const siteData = {
    siteTitle: map.siteTitle,
    subtitle: map.subtitle,
    builtAt: new Date().toISOString(),
    modules: map.modules,
    chapterOrder,
    chapters: chaptersById,
    tarotCards,
    glossary
  };

  fs.writeFileSync(path.join(DIST_DIR, 'data/site-data.json'), JSON.stringify(siteData));
  copyDir(PUBLIC_DIR, DIST_DIR);
  fs.copyFileSync(path.join(SRC_DIR, 'styles/main.css'), path.join(DIST_DIR, 'styles/main.css'));
  fs.copyFileSync(path.join(SRC_DIR, 'scripts/app.js'), path.join(DIST_DIR, 'scripts/app.js'));
  fs.writeFileSync(path.join(DIST_DIR, '.nojekyll'), '');

  const indexHtml = `<!DOCTYPE html>
<html lang="zh-CN" data-theme="light" data-font="md">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>万象命理学院 · 跨文化传统命理与占卜实战课程</title>
  <meta name="description" content="涵盖前置通识、中国相术与术数、印度吠陀、泰国占星与七数、韩国四柱与土亭秘诀、伟特塔罗78张全解析的零基础实战学习网站。" />
  <meta name="theme-color" content="#1E293B" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="default" />
  <meta name="apple-mobile-web-app-title" content="万象命理" />
  <link rel="manifest" href="./manifest.json" />
  <link rel="apple-touch-icon" href="./icons/apple-touch-icon.png" />
  <link rel="icon" type="image/png" sizes="192x192" href="./icons/icon-192.png" />
  <link rel="stylesheet" href="./styles/main.css" />
</head>
<body>
  <header class="topbar">
    <div class="topbar-left">
      <button id="menuToggleBtn" class="icon-btn" aria-label="切换目录" title="切换课程目录">☰</button>
      <button id="brandHomeBtn" class="brand-btn" aria-label="返回首页">
        <img src="./icons/icon-192.png" alt="万象命理学院" class="brand-logo" />
        <span>万象命理学院</span>
      </button>
    </div>
    <div class="topbar-actions">
      <button id="openSearchBtn" class="icon-btn" aria-label="全局搜索" title="搜索课程、术语与78张塔罗牌">🔍</button>
      <button id="fontCycleBtn" class="icon-btn" aria-label="调节字号" title="切换字号（小/中/大）">A</button>
      <button id="themeToggleBtn" class="icon-btn" aria-label="切换明暗模式" title="深色 / 浅色模式">☾</button>
    </div>
  </header>

  <div id="drawerBackdrop" class="drawer-backdrop"></div>

  <div class="app-shell">
    <aside id="sidebar" class="sidebar" aria-label="课程目录"></aside>
    <main id="mainContent" class="main-content">
      <div class="container">
        <div class="empty-state">正在加载万象命理学院课程数据…</div>
      </div>
    </main>
  </div>

  <nav class="mobile-tabbar" aria-label="底部快捷导航">
    <button class="tab-btn" data-tab="home"><span class="tab-ico">🏛</span><span>首页</span></button>
    <button class="tab-btn" data-tab="glossary"><span class="tab-ico">📖</span><span>词典</span></button>
    <button class="tab-btn" data-tab="flashcards"><span class="tab-ico">🃏</span><span>塔罗卡</span></button>
    <button class="tab-btn" data-tab="simulator"><span class="tab-ico">✦</span><span>抽牌</span></button>
    <button class="tab-btn" data-tab="progress"><span class="tab-ico">📊</span><span>进度</span></button>
  </nav>

  <!-- Global Search Modal -->
  <div id="searchModal" class="modal-overlay" role="dialog" aria-modal="true" aria-label="全局搜索">
    <div class="search-dialog">
      <div class="search-input-wrap">
        <span>🔍</span>
        <input id="searchInput" class="search-input" type="search" placeholder="搜索术语、星宿、面相部位、塔罗牌名（如：相侮、十神、罗睺、七数、愚者）…" autocomplete="off" />
        <button id="closeSearchBtn" class="icon-btn" aria-label="关闭搜索">✕</button>
      </div>
      <div id="searchResults" class="search-results"></div>
    </div>
  </div>

  <!-- Global Glossary Tooltip / Bottom-Sheet Modal -->
  <div id="glossaryModal" class="modal-overlay glossary-overlay" role="dialog" aria-modal="true" aria-label="术语即时释义">
    <div class="glossary-sheet">
      <div class="glossary-sheet-head">
        <div>
          <span id="glossaryCat" class="pill pill-accent"></span>
          <h3 id="glossaryTitle" class="glossary-sheet-title"></h3>
        </div>
        <button id="closeGlossaryBtn" class="icon-btn" aria-label="关闭释义">✕</button>
      </div>
      <div class="glossary-sheet-body">
        <p id="glossaryBrief" style="margin:0 0 12px;font-size:0.96rem;"></p>
        <div id="glossaryMetaphor" class="metaphor-box" style="margin:0 0 14px;"></div>
        <div id="glossaryAliases" style="font-size:0.82rem;color:var(--muted);margin-bottom:16px;"></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button id="glossaryJumpBtn" class="btn btn-primary" style="flex:1;">前往前置通识 / 专题详讲 →</button>
          <button id="glossaryAllBtn" class="btn btn-secondary">打开全站词典</button>
        </div>
      </div>
    </div>
  </div>

  <!-- Image & SVG Lightbox Modal -->
  <div id="lightboxModal" class="modal-overlay" role="dialog" aria-modal="true" aria-label="图片放大查看">
    <div class="lightbox-dialog">
      <div class="lightbox-toolbar">
        <strong id="lightboxTitle" style="font-size:0.95rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"></strong>
        <div style="display:flex;gap:6px;flex-shrink:0;">
          <button class="icon-btn" data-zoom="1">100%</button>
          <button class="icon-btn" data-zoom="1.5">150%</button>
          <button class="icon-btn" data-zoom="2">200%</button>
          <button id="closeLightboxBtn" class="icon-btn" aria-label="关闭">✕</button>
        </div>
      </div>
      <div class="lightbox-stage">
        <div id="lightboxInner" class="lightbox-inner"></div>
      </div>
      <div id="lightboxCaption" class="lightbox-caption"></div>
    </div>
  </div>

  <script type="module" src="./scripts/app.js"></script>
</body>
</html>
`;
  fs.writeFileSync(path.join(DIST_DIR, 'index.html'), indexHtml);

  const dataSizeKB = (fs.statSync(path.join(DIST_DIR, 'data/site-data.json')).size / 1024).toFixed(1);
  console.log(`Build complete! ${map.modules.length} modules, ${chapterOrder.length} chapters, ${tarotCards.length} tarot cards, ${glossary.length} glossary terms, site-data.json = ${dataSizeKB} KB`);
}

build();
