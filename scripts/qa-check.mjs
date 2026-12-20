import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');

const errors = [];
const warnings = [];
const stats = {};

function fail(msg) {
  errors.push(msg);
}
function warn(msg) {
  warnings.push(msg);
}

function isPng(filePath) {
  const buf = fs.readFileSync(filePath);
  return buf.length > 100 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
}

function runQa() {
  console.log('=== 万象命理学院 · 阶段 5 全面质量审计 (QA) ===\n');

  // 1. Core dist files
  const requiredFiles = [
    'index.html',
    'manifest.json',
    'sw.js',
    '.nojekyll',
    'styles/main.css',
    'scripts/app.js',
    'data/site-data.json',
    'icons/icon-192.png',
    'icons/icon-512.png',
    'icons/apple-touch-icon.png'
  ];
  for (const rel of requiredFiles) {
    const p = path.join(DIST, rel);
    if (!fs.existsSync(p)) fail(`Missing required dist file: ${rel}`);
  }

  const siteDataRaw = fs.readFileSync(path.join(DIST, 'data/site-data.json'), 'utf8');
  const siteData = JSON.parse(siteDataRaw);
  const indexHtml = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
  const cssText = fs.readFileSync(path.join(DIST, 'styles/main.css'), 'utf8');
  const swText = fs.readFileSync(path.join(DIST, 'sw.js'), 'utf8');
  const manifest = JSON.parse(fs.readFileSync(path.join(DIST, 'manifest.json'), 'utf8'));

  // 2. Check for placeholder / runtime corruption strings
  const forbiddenPatterns = [
    /\bundefined\b/,
    /\[object Object\]/,
    /\bTBD\b/,
    /TODO:/,
    /<img[^>]+src="https?:\/\//i
  ];
  for (const pat of forbiddenPatterns) {
    if (pat.test(siteDataRaw)) fail(`Forbidden pattern ${pat} found in site-data.json`);
    if (pat.test(indexHtml)) fail(`Forbidden pattern ${pat} found in index.html`);
  }

  // 3. Chapter completeness & pedagogy density
  const chapterIds = siteData.chapterOrder || [];
  stats.modules = siteData.modules.length;
  stats.chapters = chapterIds.length;
  if (stats.modules !== 6) fail(`Expected 6 modules, got ${stats.modules}`);
  if (stats.chapters !== 24) fail(`Expected 24 chapters, got ${stats.chapters}`);

  let totalCases = 0;
  let totalQuizzes = 0;
  let totalSvgs = 0;
  let totalImgs = 0;
  let totalRefs = 0;

  for (const id of chapterIds) {
    const ch = siteData.chapters[id];
    if (!ch) {
      fail(`Missing compiled chapter: ${id}`);
      continue;
    }
    if (!ch.coreConceptHtml?.summary || !ch.coreConceptHtml?.metaphor) {
      fail(`Chapter ${id} missing coreConcept summary or metaphor`);
    }
    if (!ch.sections || ch.sections.length < 2) {
      fail(`Chapter ${id} has too few sections (${ch.sections?.length || 0})`);
    }
    if (!ch.cases || ch.cases.length < 2) {
      fail(`Chapter ${id} has fewer than 2 worked cases (${ch.cases?.length || 0})`);
    }
    if (!ch.pitfallsHtml || ch.pitfallsHtml.length < 3) {
      fail(`Chapter ${id} has fewer than 3 pitfalls (${ch.pitfallsHtml?.length || 0})`);
    }
    if (!ch.quizzes || ch.quizzes.length < 3) {
      fail(`Chapter ${id} has fewer than 3 quizzes (${ch.quizzes?.length || 0})`);
    }
    if (!ch.references || ch.references.length < 1) {
      fail(`Chapter ${id} missing authoritative references`);
    }

    totalCases += ch.cases.length;
    totalQuizzes += ch.quizzes.length;
    totalRefs += ch.references.length;

    // Validate quizzes
    ch.quizzes.forEach((q, idx) => {
      if (!q.question || !Array.isArray(q.options) || q.options.length < 3) {
        fail(`Chapter ${id} quiz ${idx + 1} invalid options`);
      }
      if (typeof q.answerIndex !== 'number' || q.answerIndex < 0 || q.answerIndex >= q.options.length) {
        fail(`Chapter ${id} quiz ${idx + 1} answerIndex out of range`);
      }
      if (!q.explanationHtml) {
        fail(`Chapter ${id} quiz ${idx + 1} missing explanation`);
      }
    });

    // Validate visuals
    for (const v of ch.visuals || []) {
      if (v.type === 'image') {
        totalImgs++;
        const rel = v.src.replace(/^\.\//, '');
        const disk = path.join(DIST, rel);
        if (!fs.existsSync(disk)) fail(`Broken image in ${id}: ${v.src}`);
        else if (!isPng(disk)) fail(`Invalid PNG signature in ${id}: ${v.src}`);
      } else if (v.type === 'svg') {
        totalSvgs++;
        if (!v.svgHtml || !v.svgHtml.includes('<svg') || !v.svgHtml.includes('</svg>')) {
          fail(`Invalid SVG markup in ${id}: ${v.id}`);
        }
        if (/&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/.test(v.svgHtml)) {
          fail(`Unescaped ampersand in SVG ${v.id} (${id})`);
        }
      }
    }
  }

  stats.cases = totalCases;
  stats.quizzes = totalQuizzes;
  stats.svgs = totalSvgs;
  stats.images = totalImgs;
  stats.references = totalRefs;

  // 4. Tarot 78-card audit
  const cards = siteData.tarotCards || [];
  stats.tarotCards = cards.length;
  if (cards.length !== 78) fail(`Expected 78 Tarot cards, got ${cards.length}`);

  const uniqueCardIds = new Set(cards.map((c) => c.id));
  if (uniqueCardIds.size !== 78) fail(`Duplicate Tarot card IDs detected`);

  const major = cards.filter((c) => c.arcana === 'major');
  const minor = cards.filter((c) => c.arcana === 'minor');
  if (major.length !== 22) fail(`Expected 22 Major Arcana, got ${major.length}`);
  if (minor.length !== 56) fail(`Expected 56 Minor Arcana, got ${minor.length}`);

  // Verify 1909 RWS numbering: VIII = Strength (力量), XI = Justice (正义)
  const card8 = major.find((c) => c.numberLabel === 'VIII' || c.id === 'major-08');
  const card11 = major.find((c) => c.numberLabel === 'XI' || c.id === 'major-11');
  if (!card8 || !card8.nameZh.includes('力量')) fail(`RWS VIII should be Strength (力量), got ${card8?.nameZh}`);
  if (!card11 || !card11.nameZh.includes('正义')) fail(`RWS XI should be Justice (正义), got ${card11?.nameZh}`);

  const suitCounts = {};
  for (const c of cards) {
    suitCounts[c.suit] = (suitCounts[c.suit] || 0) + 1;
    const reqFields = ['nameZh', 'nameEn', 'symbols', 'coreMeaning', 'love', 'career', 'finance'];
    for (const f of reqFields) {
      if (!c[f] || String(c[f]).trim().length < 2) fail(`Tarot card ${c.id} missing ${f}`);
    }
    if (!Array.isArray(c.uprightKeywords) || c.uprightKeywords.length < 2) fail(`Tarot ${c.id} missing uprightKeywords`);
    if (!Array.isArray(c.reversedKeywords) || c.reversedKeywords.length < 2) fail(`Tarot ${c.id} missing reversedKeywords`);
  }
  for (const s of ['权杖', '圣杯', '宝剑', '星币']) {
    if (suitCounts[s] !== 14) fail(`Expected 14 cards in suit ${s}, got ${suitCounts[s] || 0}`);
  }

  // 5. Domain Knowledge Zero-Omission Keyword Spot-Checks
  // 4.5 Glossary audit
  const glossary = siteData.glossary || [];
  stats.glossaryTerms = glossary.length;
  if (glossary.length < 25) fail(`Expected >= 25 glossary terms, got ${glossary.length}`);
  for (const g of glossary) {
    if (!g.id || !g.term || !g.brief || !g.metaphor) fail(`Invalid glossary item: ${g.id || g.term}`);
    if (!siteData.chapters[g.targetChapter]) fail(`Glossary ${g.term} targetChapter not found: ${g.targetChapter}`);
  }
  const inlineTermMatches = (siteDataRaw.match(/class=\\"glossary-term\\"/g) || []).length;
  stats.inlineGlossaryLinks = inlineTermMatches;
  if (inlineTermMatches < 50) fail(`Too few inline glossary annotations generated: ${inlineTermMatches}`);

  const mustContain = [
    ['f0-wuxing-ganzhi', ['相生', '相克', '相乘', '相侮', '旺', '相', '休', '囚', '死', '真太阳时', '节气']],
    ['f0-bagua-time', ['先天八卦', '后天八卦', '火水未济', '四元素']],
    ['f0-astrology-basics', ['曜升', '落陷', '入垣', '逆行', '焦伤']],
    ['cn-face-basics', ['三停', '审辨', '监察', '保寿', '采听', '出纳', '十二宫', '五岳', '四渎']],
    ['cn-face-advanced', ['流年', '气色', '纹', '痣']],
    ['cn-palmistry', ['生命线', '智慧线', '感情线', '事业线', '成功线', '婚姻线', '健康线', '岛纹']],
    ['cn-bazi', ['天干', '地支', '藏干', '十神', '用神', '大运']],
    ['cn-ziwei', ['十四主星', '三方四正', '化禄', '化权', '化科', '化忌']],
    ['cn-liuyao', ['铜钱', '纳甲', '世应', '六亲', '六神', '空亡']],
    ['cn-meihua-qimen', ['先天八卦', '体用', '奇门遁甲', '大六壬']],
    ['in-jyotish-core', ['恒星黄道', '岁差', 'Lagna', 'Rahu', 'Ketu', 'Nakshatra']],
    ['in-jyotish-dasha', ['Vimshottari', '120', '北印度', '南印度']],
    ['in-palmistry-numerology', ['Hast Samudrika', '掌丘', '数字命理']],
    ['th-horasat', ['Horasat', 'มฤตยู']],
    ['th-lek-7-tua', ['เลข 7 ตัว', '九基', '21']],
    ['th-phra-pracham-wan', ['周三白天', '周三夜晚', '守护佛']],
    ['th-folk-divination', ['手机号', '暹罗签', '佛牌']],
    ['kr-saju', ['十二运星', '神煞', '궁합']],
    ['kr-tojeong', ['李之菡', '144', '上卦', '中卦', '下卦']],
    ['kr-gwansang-sinjeom', ['狐狸相', '小狗相', '虎相', '五方旗', '神占']],
    ['tr-foundations', ['78', '四元素', '正逆位']],
    ['tr-spreads-practice', ['时间之流', '二选一', '凯尔特十字']]
  ];

  for (const [cid, terms] of mustContain) {
    const ch = siteData.chapters[cid];
    const blob = JSON.stringify(ch);
    for (const t of terms) {
      if (!blob.includes(t)) fail(`Zero-omission check failed: "${t}" not found in ${cid}`);
    }
  }

  // 6. PWA & iPhone/iPad Responsive Checks
  if (!indexHtml.includes('viewport-fit=cover')) fail('index.html missing viewport-fit=cover for iPhone notch');
  if (!indexHtml.includes('apple-mobile-web-app-capable')) fail('index.html missing apple-mobile-web-app-capable');
  if (!indexHtml.includes('apple-touch-icon')) fail('index.html missing apple-touch-icon');
  if (manifest.display !== 'standalone') fail('manifest.json display is not standalone');
  for (const ico of manifest.icons || []) {
    const p = path.join(DIST, ico.src.replace(/^\.\//, ''));
    if (!fs.existsSync(p) || !isPng(p)) fail(`Manifest icon invalid: ${ico.src}`);
  }
  const cssChecks = ['@media (min-width: 768px)', 'safe-area-inset', 'data-theme="dark"', '.table-scroll', '.lightbox-dialog', '.flashcard'];
  for (const token of cssChecks) {
    if (!cssText.includes(token)) fail(`CSS missing responsive/PWA rule: ${token}`);
  }
  // Check SW cached paths
  const swMatches = [...swText.matchAll(/'(\.\/[^']*)'/g)].map((m) => m[1]);
  for (const asset of swMatches) {
    if (asset === './') continue;
    const p = path.join(DIST, asset.replace(/^\.\//, ''));
    if (!fs.existsSync(p)) fail(`Service Worker CORE_ASSETS points to missing file: ${asset}`);
  }

  console.log('Audit Summary:', JSON.stringify(stats, null, 2));
  console.log(`Warnings: ${warnings.length}`);
  warnings.forEach((w) => console.log('  [WARN]', w));
  console.log(`Errors: ${errors.length}`);
  errors.forEach((e) => console.error('  [FAIL]', e));

  if (errors.length > 0) {
    process.exit(1);
  }
  console.log('\n✅ ALL STAGE 5 QA CHECKS PASSED (0 ERRORS)!');
}

runQa();
