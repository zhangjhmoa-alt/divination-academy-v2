// 高精度教学矢量 SVG 图解库（全部 23 张，适配浅色/深色模式与 Retina 缩放）
export function renderSvgDiagram(id) {
  const map = {
    "svg-face-san-ting-12-palaces": `
      <svg viewBox="0 0 680 430" class="diagram-svg" role="img" aria-label="面相三停与十二宫精准定位图">
        <defs>
          <linearGradient id="faceGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--svg-warm-1)"/>
            <stop offset="100%" stop-color="var(--svg-warm-2)"/>
          </linearGradient>
        </defs>
        <!-- 三停背景色带 -->
        <rect x="20" y="38" width="165" height="106" rx="10" fill="var(--svg-tint-1)" stroke="var(--svg-border)" stroke-dasharray="4 3"/>
        <text x="102" y="78" text-anchor="middle" class="svg-title-sm">上停（15–30岁）</text>
        <text x="102" y="102" text-anchor="middle" class="svg-sub">发际线 → 眉毛</text>
        <text x="102" y="122" text-anchor="middle" class="svg-sub">天 · 早年与思考</text>

        <rect x="20" y="150" width="165" height="122" rx="10" fill="var(--svg-tint-2)" stroke="var(--svg-border)" stroke-dasharray="4 3"/>
        <text x="102" y="198" text-anchor="middle" class="svg-title-sm">中停（31–50岁）</text>
        <text x="102" y="222" text-anchor="middle" class="svg-sub">眉毛 → 鼻尖准头</text>
        <text x="102" y="242" text-anchor="middle" class="svg-sub">人 · 中年事业聚财</text>

        <rect x="20" y="278" width="165" height="114" rx="10" fill="var(--svg-tint-3)" stroke="var(--svg-border)" stroke-dasharray="4 3"/>
        <text x="102" y="324" text-anchor="middle" class="svg-title-sm">下停（51岁以后）</text>
        <text x="102" y="348" text-anchor="middle" class="svg-sub">鼻尖 → 下巴地阁</text>
        <text x="102" y="368" text-anchor="middle" class="svg-sub">地 · 晚年与资产</text>

        <!-- 三停虚线 -->
        <line x1="185" y1="44" x2="545" y2="44" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="5 4" opacity="0.65"/>
        <line x1="185" y1="147" x2="545" y2="147" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="5 4" opacity="0.65"/>
        <line x1="185" y1="275" x2="545" y2="275" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="5 4" opacity="0.65"/>
        <line x1="185" y1="388" x2="545" y2="388" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="5 4" opacity="0.65"/>

        <!-- 人脸经典轮廓 -->
        <path d="M 300 205 C 282 205, 280 265, 304 270" fill="url(#faceGrad)" stroke="var(--ink)" stroke-width="2"/>
        <path d="M 500 205 C 518 205, 520 265, 496 270" fill="url(#faceGrad)" stroke="var(--ink)" stroke-width="2"/>
        <path d="M 305 130 C 305 55, 495 55, 495 130 C 498 220, 492 315, 455 362 C 430 390, 370 390, 345 362 C 308 315, 302 220, 305 130 Z" fill="url(#faceGrad)" stroke="var(--ink)" stroke-width="2.2"/>
        <!-- 眉眼鼻口简笔 -->
        <path d="M 332 152 Q 360 140 385 150" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>
        <path d="M 415 150 Q 440 140 468 152" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="360" cy="184" rx="20" ry="9" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.8"/>
        <circle cx="360" cy="184" r="5" fill="var(--ink)"/>
        <ellipse cx="440" cy="184" rx="20" ry="9" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.8"/>
        <circle cx="440" cy="184" r="5" fill="var(--ink)"/>
        <path d="M 400 175 L 400 258 M 384 260 Q 400 274 416 260" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/>
        <path d="M 368 318 Q 400 308 432 318 Q 400 335 368 318 Z" fill="none" stroke="var(--ink)" stroke-width="1.8"/>

        <!-- 十二宫精准圆点标注 -->
        ${[
          [400, 92, "官禄宫", 565, 68],
          [358, 96, "父母宫", 232, 68],
          [322, 114, "迁移宫", 232, 108],
          [466, 128, "福德宫", 565, 114],
          [400, 152, "命宫(印堂)", 565, 156],
          [358, 146, "兄弟宫(眉)", 232, 156],
          [442, 168, "田宅宫", 565, 198],
          [482, 184, "夫妻宫(奸门)", 565, 240],
          [400, 192, "疾厄宫(山根)", 232, 206],
          [360, 204, "子女宫(泪堂)", 232, 250],
          [400, 260, "财帛宫(鼻)", 565, 286],
          [464, 336, "奴仆宫(腮)", 565, 338]
        ].map(([x, y, label, lx, ly]) => `
          <line x1="${x}" y1="${y}" x2="${lx > 400 ? lx - 48 : lx + 48}" y2="${ly}" stroke="var(--accent)" stroke-width="1.1" opacity="0.8"/>
          <circle cx="${x}" cy="${y}" r="4.2" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5"/>
          <rect x="${lx - 48}" y="${ly - 12}" width="96" height="22" rx="6" fill="var(--surface)" stroke="var(--svg-border)"/>
          <text x="${lx}" y="${ly + 3}" text-anchor="middle" class="svg-label">${label}</text>
        `).join("")}
      </svg>`,

    "svg-face-liunian-100": `
      <svg viewBox="0 0 680 410" class="diagram-svg" role="img" aria-label="麻衣神相流年百岁图核心节点">
        <rect x="16" y="16" width="648" height="378" rx="14" fill="var(--svg-tint-1)" stroke="var(--svg-border)"/>
        <text x="340" y="44" text-anchor="middle" class="svg-title">《麻衣神相》流年百岁图 · 七大黄金岁数锚点</text>
        <!-- 人脸剪影 -->
        <path d="M 248 145 C 248 75, 432 75, 432 145 C 435 230, 428 308, 392 350 C 368 374, 312 374, 288 350 C 252 308, 245 230, 248 145 Z" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
        <path d="M 245 190 C 228 192, 228 248, 248 250" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
        <path d="M 435 190 C 452 192, 452 248, 432 250" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
        <!-- 眉眼鼻口 -->
        <path d="M 278 166 Q 305 154 328 164" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
        <path d="M 352 164 Q 375 154 402 166" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
        <ellipse cx="304" cy="196" rx="18" ry="8" fill="none" stroke="var(--ink)" stroke-width="1.6"/>
        <ellipse cx="376" cy="196" rx="18" ry="8" fill="none" stroke="var(--ink)" stroke-width="1.6"/>
        <path d="M 340 190 L 340 264 M 325 266 Q 340 278 355 266" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
        <path d="M 310 312 Q 340 304 370 312 Q 340 326 310 312 Z" fill="none" stroke="var(--ink)" stroke-width="1.6"/>
        ${[
          [236, 218, "1–14岁 双耳", 112, 110, "#B45309"],
          [340, 108, "15–30岁 额头(19天庭/28印堂)", 548, 96, "#0369A1"],
          [304, 162, "31–34岁 双眉(31凌云)", 112, 168, "#047857"],
          [376, 196, "35–40岁 双眼(35太阳)", 548, 162, "#6D28D9"],
          [340, 200, "41岁 山根 · 48岁 准头", 548, 232, "#B91C1C"],
          [340, 290, "51岁 人中 · 60岁 水星(口)", 112, 275, "#C2410C"],
          [340, 360, "61–75+岁 下巴(71地阁)", 548, 326, "#0F766E"]
        ].map(([x, y, txt, lx, ly, col]) => `
          <line x1="${x}" y1="${y}" x2="${lx > 340 ? lx - 96 : lx + 82}" y2="${ly}" stroke="${col}" stroke-width="1.4"/>
          <circle cx="${x}" cy="${y}" r="5" fill="${col}"/>
          <rect x="${lx > 340 ? lx - 96 : lx - 82}" y="${ly - 15}" width="${lx > 340 ? 196 : 164}" height="28" rx="8" fill="var(--surface)" stroke="${col}" stroke-width="1.3"/>
          <text x="${lx > 340 ? lx + 2 : lx}" y="${ly + 3}" text-anchor="middle" class="svg-label" style="fill:${col};font-weight:700">${txt}</text>
        `).join("")}
      </svg>`,

    "svg-palm-bagua-lines": `
      <svg viewBox="0 0 680 430" class="diagram-svg" role="img" aria-label="中国手相八卦九宫与主辅线精准定位图">
        <!-- 手掌优雅简图（左手掌心朝己） -->
        <g transform="translate(150, 20)">
          <path d="M 95 250 L 62 190 C 52 170, 74 155, 88 172 L 114 210 L 112 95 C 112 72, 140 72, 140 95 L 146 175 L 154 68 C 154 44, 184 44, 184 68 L 188 172 L 200 84 C 200 60, 228 60, 228 84 L 226 182 L 244 120 C 248 100, 274 104, 270 126 L 254 225 C 254 295, 240 355, 195 375 L 130 375 C 95 355, 86 300, 95 250 Z" fill="var(--svg-warm-1)" stroke="var(--ink)" stroke-width="2.2"/>
          <!-- 三大主线与辅线 -->
          <path d="M 112 222 Q 158 262 146 364" fill="none" stroke="#DC2626" stroke-width="3" stroke-linecap="round"/>
          <path d="M 114 222 Q 178 238 242 268" fill="none" stroke="#2563EB" stroke-width="3" stroke-linecap="round"/>
          <path d="M 255 215 Q 200 202 142 188" fill="none" stroke="#16A34A" stroke-width="3" stroke-linecap="round"/>
          <path d="M 176 365 Q 178 280 172 192" fill="none" stroke="#9333EA" stroke-width="2.2" stroke-dasharray="5 3"/>
          <path d="M 216 320 Q 214 252 214 196" fill="none" stroke="#D97706" stroke-width="2" stroke-dasharray="4 3"/>
          <!-- 八卦九宫标注 -->
          ${[
            [132, 188, "巽"], [172, 184, "离"], [224, 195, "坤"],
            [106, 246, "震"], [174, 266, "明堂"], [238, 255, "兑"],
            [122, 315, "艮"], [176, 355, "坎"], [224, 326, "乾"]
          ].map(([x, y, g]) => `
            <circle cx="${x}" cy="${y}" r="14" fill="var(--surface)" fill-opacity="0.92" stroke="var(--accent)" stroke-width="1.2"/>
            <text x="${x}" y="${y + 4}" text-anchor="middle" class="svg-label" style="font-weight:700">${g}</text>
          `).join("")}
        </g>
        <!-- 图例 -->
        <g transform="translate(468, 52)">
          <rect x="0" y="0" width="194" height="318" rx="12" fill="var(--surface)" stroke="var(--svg-border)"/>
          <text x="97" y="28" text-anchor="middle" class="svg-title-sm">主辅纹路图例</text>
          <line x1="16" y1="54" x2="48" y2="54" stroke="#DC2626" stroke-width="3"/><text x="58" y="58" class="svg-label">生命线（地纹）</text>
          <line x1="16" y1="86" x2="48" y2="86" stroke="#2563EB" stroke-width="3"/><text x="58" y="90" class="svg-label">智慧线（人纹）</text>
          <line x1="16" y1="118" x2="48" y2="118" stroke="#16A34A" stroke-width="3"/><text x="58" y="122" class="svg-label">感情线（天纹）</text>
          <line x1="16" y1="150" x2="48" y2="150" stroke="#9333EA" stroke-width="2.5" stroke-dasharray="5 3"/><text x="58" y="154" class="svg-label">事业线（玉柱纹）</text>
          <line x1="16" y1="182" x2="48" y2="182" stroke="#D97706" stroke-width="2.2" stroke-dasharray="4 3"/><text x="58" y="186" class="svg-label">成功线（太阳线）</text>
          <line x1="16" y1="210" x2="178" y2="210" stroke="var(--svg-border)"/>
          <text x="16" y="236" class="svg-sub">巽(食指下)：财运野心</text>
          <text x="16" y="258" class="svg-sub">离(中指下)：名誉心智</text>
          <text x="16" y="280" class="svg-sub">艮(大鱼际)：体力家族</text>
          <text x="16" y="302" class="svg-sub">乾(月丘)：远行想象力</text>
        </g>
      </svg>`,

    "svg-bazi-chart-structure": `
      <svg viewBox="0 0 680 340" class="diagram-svg" role="img" aria-label="四柱八字排盘与十神关系图">
        <text x="340" y="30" text-anchor="middle" class="svg-title">四柱八字标准排盘结构（案例一：阳男身强甲木盘）</text>
        ${[
          { x: 40, col: "年柱", sub: "祖荫 · 1–16岁", ss: "偏印", tg: "壬", dz: "申", cg: "庚·壬·戊", hl: false },
          { x: 195, col: "月柱（提纲）", sub: "父母 · 17–32岁", ss: "偏印", tg: "壬", dz: "寅", cg: "甲·丙·戊", hl: false },
          { x: 350, col: "日柱（核心）", sub: "自己与配偶 · 33–48岁", ss: "日主(我)", tg: "甲", dz: "卯", cg: "乙", hl: true },
          { x: 505, col: "时柱", sub: "子女晚年 · 49岁+", ss: "食神", tg: "丙", dz: "寅", cg: "甲·丙·戊", hl: false }
        ].map(c => `
          <rect x="${c.x}" y="50" width="136" height="252" rx="12" fill="${c.hl ? 'var(--svg-tint-2)' : 'var(--surface)'}" stroke="${c.hl ? 'var(--accent)' : 'var(--svg-border)'}" stroke-width="${c.hl ? 2.4 : 1.4}"/>
          <text x="${c.x + 68}" y="76" text-anchor="middle" class="svg-title-sm">${c.col}</text>
          <text x="${c.x + 68}" y="94" text-anchor="middle" class="svg-sub">${c.sub}</text>
          <rect x="${c.x + 22}" y="106" width="92" height="24" rx="12" fill="${c.hl ? 'var(--accent)' : 'var(--svg-tint-1)'}"/>
          <text x="${c.x + 68}" y="122" text-anchor="middle" class="svg-label" style="${c.hl ? 'fill:#fff;font-weight:700' : ''}">${c.ss}</text>
          <text x="${c.x + 68}" y="176" text-anchor="middle" style="font-size:34px;font-weight:800;fill:var(--ink)">${c.tg}</text>
          <line x1="${c.x + 20}" y1="194" x2="${c.x + 116}" y2="194" stroke="var(--svg-border)"/>
          <text x="${c.x + 68}" y="242" text-anchor="middle" style="font-size:34px;font-weight:800;fill:var(--ink)">${c.dz}</text>
          <text x="${c.x + 68}" y="274" text-anchor="middle" class="svg-sub">藏干：${c.cg}</text>
        `).join("")}
        <text x="340" y="326" text-anchor="middle" class="svg-sub">断盘核心：以日干【甲木】为坐标原点 → 月支寅木得令 + 卯寅通根 → 身强喜【丙火食神】泄秀生财</text>
      </svg>`,

    "svg-ziwei-12-palaces": `
      <svg viewBox="0 0 680 420" class="diagram-svg" role="img" aria-label="紫微斗数十二宫方盘与三方四正连线图">
        <!-- 4x4 格子（中间 2x2 为中宫） -->
        ${[
          [0,0,"巳 · 迁移宫","对宫",true],[1,0,"午 · 交友宫","",false],[2,0,"未 · 官禄宫","三合",true],[3,0,"申 · 田宅宫","",false],
          [0,1,"辰 · 疾厄宫","",false],[3,1,"酉 · 福德宫","",false],
          [0,2,"卯 · 财帛宫","三合",true],[3,2,"戌 · 父母宫","",false],
          [0,3,"寅 · 子女宫","",false],[1,3,"丑 · 夫妻宫","",false],[2,3,"子 · 兄弟宫","",false],[3,3,"亥 · 命宫","本宫",true]
        ].map(([col, row, title, tag, hl]) => {
          const x = 60 + col * 140, y = 20 + row * 95;
          return `
            <rect x="${x}" y="${y}" width="136" height="90" rx="8" fill="${hl ? 'var(--svg-tint-2)' : 'var(--surface)'}" stroke="${hl ? 'var(--accent)' : 'var(--svg-border)'}" stroke-width="${hl ? 2 : 1.2}"/>
            <text x="${x + 68}" y="${y + 38}" text-anchor="middle" class="svg-title-sm">${title}</text>
            ${tag ? `<rect x="${x + 42}" y="${y + 52}" width="52" height="20" rx="10" fill="var(--accent)"/><text x="${x + 68}" y="${y + 66}" text-anchor="middle" style="font-size:11px;fill:#fff;font-weight:700">${tag}</text>` : ""}
          `;
        }).join("")}
        <!-- 中宫与三方四正连线 -->
        <rect x="200" y="115" width="276" height="185" rx="10" fill="var(--svg-tint-1)" stroke="var(--svg-border)"/>
        <line x1="520" y1="320" x2="185" y2="105" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"/>
        <line x1="520" y1="320" x2="408" y2="105" stroke="var(--accent)" stroke-width="2"/>
        <line x1="520" y1="320" x2="185" y2="255" stroke="var(--accent)" stroke-width="2"/>
        <line x1="185" y1="255" x2="408" y2="105" stroke="var(--accent)" stroke-width="1.5" opacity="0.7"/>
        <text x="338" y="192" text-anchor="middle" class="svg-title">紫微斗数 · 三方四正</text>
        <text x="338" y="218" text-anchor="middle" class="svg-sub">看【命宫】必联动：</text>
        <text x="338" y="240" text-anchor="middle" class="svg-label" style="fill:var(--accent);font-weight:700">对宫迁移 + 三合官禄 &amp; 财帛</text>
        <text x="338" y="264" text-anchor="middle" class="svg-sub">十二宫按逆时针方向固定排布</text>
      </svg>`,

    "svg-liuyao-gua-structure": `
      <svg viewBox="0 0 680 350" class="diagram-svg" role="img" aria-label="六爻装卦结构解剖图">
        <text x="340" y="28" text-anchor="middle" class="svg-title">六爻装卦实例：坎宫《水火既济》→《水雷屯》（午月 申日）</text>
        <rect x="26" y="44" width="628" height="32" rx="6" fill="var(--svg-tint-2)"/>
        <text x="68" y="65" text-anchor="middle" class="svg-label" style="font-weight:700">爻位</text>
        <text x="132" y="65" text-anchor="middle" class="svg-label" style="font-weight:700">六神</text>
        <text x="206" y="65" text-anchor="middle" class="svg-label" style="font-weight:700">伏神</text>
        <text x="346" y="65" text-anchor="middle" class="svg-label" style="font-weight:700">本卦《水火既济》</text>
        <text x="466" y="65" text-anchor="middle" class="svg-label" style="font-weight:700">世应/动</text>
        <text x="576" y="65" text-anchor="middle" class="svg-label" style="font-weight:700">变卦《水雷屯》</text>
        ${[
          ["六爻", "玄武", "", "兄弟 戊子水", "⚋", "应", "兄弟 戊子水", false],
          ["五爻", "白虎", "", "官鬼 戊戌土", "⚊", "", "官鬼 戊戌土", false],
          ["四爻", "螣蛇", "", "父母 戊申金", "⚋", "", "父母 戊申金", false],
          ["三爻", "勾陈", "妻财午火", "兄弟 己亥水", "⚊ O", "世·动", "官鬼 庚辰土", true],
          ["二爻", "朱雀", "", "官鬼 己丑土", "⚋", "", "子孙 庚寅木", false],
          ["初爻", "青龙", "", "子孙 己卯木", "⚊", "", "兄弟 庚子水", false]
        ].map((r, i) => {
          const y = 84 + i * 40;
          return `
            <rect x="26" y="${y}" width="628" height="36" rx="6" fill="${r[7] ? 'var(--svg-tint-3)' : 'var(--surface)'}" stroke="${r[7] ? '#DC2626' : 'var(--svg-border)'}"/>
            <text x="68" y="${y + 23}" text-anchor="middle" class="svg-sub">${r[0]}</text>
            <text x="132" y="${y + 23}" text-anchor="middle" class="svg-label">${r[1]}</text>
            <text x="206" y="${y + 23}" text-anchor="middle" class="svg-label" style="fill:#B45309;font-weight:700">${r[2]}</text>
            <text x="322" y="${y + 23}" text-anchor="middle" class="svg-label" style="font-weight:700">${r[3]}</text>
            <text x="404" y="${y + 24}" text-anchor="middle" style="font-size:16px;font-weight:700;fill:${r[7] ? '#DC2626' : 'var(--ink)'}">${r[4]}</text>
            <text x="466" y="${y + 23}" text-anchor="middle" class="svg-label" style="fill:${r[7] ? '#DC2626' : 'var(--accent)'};font-weight:700">${r[5]}</text>
            <text x="576" y="${y + 23}" text-anchor="middle" class="svg-label" style="${r[7] ? 'fill:#DC2626;font-weight:700' : ''}">${r[6]}</text>
          `;
        }).join("")}
      </svg>`,

    "svg-meihua-bagua-matrix": `
      <svg viewBox="0 0 680 320" class="diagram-svg" role="img" aria-label="梅花易数先天八卦数与体用生克图">
        <text x="340" y="28" text-anchor="middle" class="svg-title">梅花易数 · 先天八卦数（乾1–坤8）与体用五断诀</text>
        ${[
          ["1 乾 ☰","金","天·父·领导"],["2 兑 ☱","金","泽·口舌·喜"],["3 离 ☲","火","火·文书·目"],["4 震 ☳","木","雷·行动·车"],
          ["5 巽 ☴","木","风·传播·商"],["6 坎 ☵","水","水·智慧·险"],["7 艮 ☶","土","山·停止·房"],["8 坤 ☷","土","地·母·大众"]
        ].map((g, i) => {
          const x = 24 + (i % 4) * 162, y = 46 + Math.floor(i / 4) * 84;
          return `
            <rect x="${x}" y="${y}" width="150" height="72" rx="10" fill="var(--surface)" stroke="var(--svg-border)"/>
            <text x="${x + 75}" y="${y + 26}" text-anchor="middle" class="svg-title-sm" style="fill:var(--accent)">${g[0]} (${g[1]})</text>
            <text x="${x + 75}" y="${y + 52}" text-anchor="middle" class="svg-sub">${g[2]}</text>
          `;
        }).join("")}
        <rect x="24" y="224" width="632" height="78" rx="12" fill="var(--svg-tint-2)" stroke="var(--accent)"/>
        <text x="340" y="248" text-anchor="middle" class="svg-title-sm">体用生克核心口诀（静卦为体=我 · 动卦为用=事）</text>
        <text x="340" y="276" text-anchor="middle" class="svg-label">用生体【大吉】 · 比和【吉】 · 体克用【可得费力】 · 体生用【泄气耗财】 · 用克体【大凶受阻】</text>
      </svg>`,

    "svg-qimen-liuren-framework": `
      <svg viewBox="0 0 680 320" class="diagram-svg" role="img" aria-label="奇门遁甲与大六壬核心框架图">
        <rect x="20" y="20" width="308" height="280" rx="12" fill="var(--surface)" stroke="var(--svg-border)"/>
        <text x="174" y="48" text-anchor="middle" class="svg-title-sm">奇门遁甲 · 洛书九宫五层叠盘</text>
        ${[
          ["巽4","离9","坤2"],
          ["震3","中5","兑7"],
          ["艮8","坎1","乾6"]
        ].map((row, r) => row.map((cell, c) => `
          <rect x="${54 + c * 82}" y="${66 + r * 54}" width="76" height="48" rx="6" fill="${r===1&&c===1?'var(--svg-tint-2)':'var(--svg-tint-1)'}" stroke="var(--svg-border)"/>
          <text x="${92 + c * 82}" y="${95 + r * 54}" text-anchor="middle" class="svg-label" style="font-weight:700">${cell}</text>
        `).join("")).join("")}
        <text x="174" y="248" text-anchor="middle" class="svg-sub">每宫叠加：三奇六仪 + 八门 + 九星 + 八神</text>
        <text x="174" y="272" text-anchor="middle" class="svg-label" style="fill:var(--accent)">三奇：乙丙丁 · 三吉门：开休生</text>

        <rect x="352" y="20" width="308" height="280" rx="12" fill="var(--surface)" stroke="var(--svg-border)"/>
        <text x="506" y="48" text-anchor="middle" class="svg-title-sm">大六壬 · 时空推理四步架构</text>
        ${[
          [76, "1. 天地盘", "月将加占时顺转十二地支"],
          [130, "2. 演四课", "日干/日支与天盘上神定现状"],
          [184, "3. 发三传", "初传(因) → 中传(程) → 末传(果)"],
          [238, "4. 十二天将", "贵人/六合/青龙/白虎细断象意"]
        ].map(([y, t, s]) => `
          <rect x="378" y="${y}" width="256" height="44" rx="8" fill="var(--svg-tint-1)" stroke="var(--svg-border)"/>
          <text x="394" y="${y + 20}" class="svg-label" style="font-weight:700;fill:var(--accent)">${t}</text>
          <text x="394" y="${y + 36}" class="svg-sub">${s}</text>
        `).join("")}
      </svg>`,

    "svg-vedic-sidereal-vs-tropical": `
      <svg viewBox="0 0 680 310" class="diagram-svg" role="img" aria-label="恒星黄道与回归黄道岁差原理图">
        <text x="340" y="28" text-anchor="middle" class="svg-title">西方回归黄道（Tropical）vs 印度恒星黄道（Sidereal）</text>
        <circle cx="215" cy="172" r="108" fill="none" stroke="#2563EB" stroke-width="18" opacity="0.22"/>
        <circle cx="215" cy="172" r="82" fill="none" stroke="#D97706" stroke-width="18" opacity="0.32"/>
        <circle cx="215" cy="172" r="24" fill="var(--accent)" opacity="0.85"/>
        <text x="215" y="177" text-anchor="middle" style="fill:#fff;font-size:12px;font-weight:700">地球</text>
        <line x1="215" y1="172" x2="323" y2="172" stroke="#2563EB" stroke-width="2.2"/>
        <line x1="215" y1="172" x2="312" y2="128" stroke="#D97706" stroke-width="2.2"/>
        <text x="332" y="176" class="svg-label" style="fill:#2563EB;font-weight:700">春分点 0° (西方白羊)</text>
        <text x="318" y="124" class="svg-label" style="fill:#D97706;font-weight:700">真实恒星 0° (印度白羊)</text>
        <rect x="442" y="68" width="214" height="200" rx="12" fill="var(--surface)" stroke="var(--svg-border)"/>
        <text x="549" y="96" text-anchor="middle" class="svg-title-sm">岁差 Ayanamsa ≈ 24°</text>
        <text x="458" y="128" class="svg-sub">• 西方看四季回归周期</text>
        <text x="458" y="154" class="svg-sub">• 印度锚定真实背景恒星</text>
        <text x="458" y="180" class="svg-sub">• Lahiri 岁差为印度主流</text>
        <text x="458" y="210" class="svg-label" style="fill:var(--accent);font-weight:700">例：西方白羊 15°</text>
        <text x="458" y="232" class="svg-label" style="fill:var(--accent);font-weight:700">→ 印度退回双鱼 21°</text>
      </svg>`,

    "svg-vedic-north-south-charts": `
      <svg viewBox="0 0 680 340" class="diagram-svg" role="img" aria-label="北印度钻石盘与南印度方格盘对照图">
        <!-- 北印度盘 -->
        <g transform="translate(36, 44)">
          <text x="130" y="-14" text-anchor="middle" class="svg-title-sm">北印度钻石盘（宫位固定 · 逆时针）</text>
          <rect x="0" y="0" width="260" height="260" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
          <line x1="0" y1="0" x2="260" y2="260" stroke="var(--ink)" stroke-width="1.5"/>
          <line x1="260" y1="0" x2="0" y2="260" stroke="var(--ink)" stroke-width="1.5"/>
          <polygon points="130,0 260,130 130,260 0,130" fill="none" stroke="var(--ink)" stroke-width="1.6"/>
          <polygon points="130,0 195,65 130,130 65,65" fill="var(--svg-tint-2)"/>
          <text x="130" y="62" text-anchor="middle" class="svg-label" style="fill:var(--accent);font-weight:800">第1宫(Lagna)</text>
          <text x="130" y="80" text-anchor="middle" class="svg-sub">格内数字=星座</text>
          <text x="65" y="28" text-anchor="middle" class="svg-sub">2宫</text>
          <text x="26" y="68" text-anchor="middle" class="svg-sub">3宫</text>
          <text x="65" y="135" text-anchor="middle" class="svg-sub">4宫</text>
          <text x="26" y="198" text-anchor="middle" class="svg-sub">5宫</text>
          <text x="65" y="242" text-anchor="middle" class="svg-sub">6宫</text>
          <text x="130" y="200" text-anchor="middle" class="svg-sub">7宫</text>
          <text x="195" y="242" text-anchor="middle" class="svg-sub">8宫</text>
          <text x="234" y="198" text-anchor="middle" class="svg-sub">9宫</text>
          <text x="195" y="135" text-anchor="middle" class="svg-sub">10宫</text>
          <text x="234" y="68" text-anchor="middle" class="svg-sub">11宫</text>
          <text x="195" y="28" text-anchor="middle" class="svg-sub">12宫</text>
        </g>
        <!-- 南印度盘 -->
        <g transform="translate(384, 44)">
          <text x="130" y="-14" text-anchor="middle" class="svg-title-sm">南印度方格盘（星座固定 · 顺时针）</text>
          <rect x="0" y="0" width="260" height="260" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
          ${[
            [0,0,"双鱼",false],[1,0,"白羊(起)",true],[2,0,"金牛",false],[3,0,"双子",false],
            [0,1,"水瓶",false],[3,1,"巨蟹",false],
            [0,2,"摩羯",false],[3,2,"狮子",false],
            [0,3,"射手",false],[1,3,"天蝎",false],[2,3,"天秤",false],[3,3,"处女",false]
          ].map(([c,r,s,hl]) => `
            <rect x="${c*65}" y="${r*65}" width="65" height="65" fill="${hl?'var(--svg-tint-2)':'none'}" stroke="var(--ink)" stroke-width="1.2"/>
            <text x="${c*65+32.5}" y="${r*65+37}" text-anchor="middle" class="svg-sub" style="${hl?'fill:var(--accent);font-weight:700':''}">${s}</text>
          `).join("")}
          <text x="130" y="124" text-anchor="middle" class="svg-label" style="font-weight:700">顺时针数宫位</text>
          <text x="130" y="146" text-anchor="middle" class="svg-sub">标 Asc 处即 1 宫</text>
        </g>
      </svg>`,

    "svg-vedic-dasha-timeline": `
      <svg viewBox="0 0 680 200" class="diagram-svg" role="img" aria-label="Vimshottari Dasha 120年九曜大运循环图">
        <text x="340" y="30" text-anchor="middle" class="svg-title">Vimshottari Dasha · 120 年九曜大运精确年限比例轴</text>
        ${(() => {
          const items = [
            ["计都",7,"#64748B"],["金星",20,"#EC4899"],["太阳",6,"#F59E0B"],["月亮",10,"#38BDF8"],
            ["火星",7,"#EF4444"],["罗睺",18,"#7C3AED"],["木星",16,"#D97706"],["土星",19,"#334155"],["水星",17,"#10B981"]
          ];
          let curX = 24;
          const totalW = 632;
          return items.map(([name, yr, col]) => {
            const w = (yr / 120) * totalW;
            const out = `
              <rect x="${curX.toFixed(1)}" y="58" width="${(w - 3).toFixed(1)}" height="68" rx="6" fill="${col}"/>
              <text x="${(curX + w/2 - 1.5).toFixed(1)}" y="88" text-anchor="middle" style="fill:#fff;font-size:12px;font-weight:700">${name}</text>
              <text x="${(curX + w/2 - 1.5).toFixed(1)}" y="110" text-anchor="middle" style="fill:#fff;font-size:11px">${yr}年</text>
            `;
            curX += w;
            return out;
          }).join("");
        })()}
        <text x="340" y="156" text-anchor="middle" class="svg-label">合计：7 + 20 + 6 + 10 + 7 + 18 + 16 + 19 + 17 = 120 年（按出生月亮星宿决定起步大运）</text>
        <text x="340" y="180" text-anchor="middle" class="svg-sub">小运时长公式：Antardasha = (大运主星年限 × 小运主星年限) ÷ 120</text>
      </svg>`,

    "svg-indian-palm-mounts": `
      <svg viewBox="0 0 680 370" class="diagram-svg" role="img" aria-label="印度手相行星掌丘分布图">
        <text x="340" y="28" text-anchor="middle" class="svg-title">印度手相（Hast Samudrika）七大行星掌丘对照图</text>
        <g transform="translate(80, 38)">
          <path d="M 88 225 L 54 166 C 46 148, 66 135, 80 152 L 106 188 L 104 78 C 104 56, 130 56, 130 78 L 136 154 L 144 52 C 144 30, 172 30, 172 52 L 176 150 L 188 68 C 188 46, 214 46, 214 68 L 212 162 L 230 104 C 234 86, 258 90, 254 110 L 238 202 C 238 265, 224 304, 184 316 L 122 316 C 88 300, 80 262, 88 225 Z" fill="var(--svg-warm-1)" stroke="var(--ink)" stroke-width="2"/>
          ${[
            [120, 166, "木星丘", "#D97706"], [158, 162, "土星丘", "#475569"], [196, 170, "太阳丘", "#DC2626"], [228, 186, "水星丘", "#059669"],
            [106, 214, "内火星", "#EA580C"], [222, 224, "外火星", "#EA580C"], [118, 272, "金星丘", "#DB2777"], [206, 278, "月丘", "#2563EB"]
          ].map(([x,y,t,c]) => `
            <circle cx="${x}" cy="${y}" r="18" fill="${c}" fill-opacity="0.18" stroke="${c}" stroke-width="1.3"/>
            <text x="${x}" y="${y + 4}" text-anchor="middle" style="font-size:10px;font-weight:700;fill:${c}">${t}</text>
          `).join("")}
        </g>
        <g transform="translate(382, 58)">
          <rect x="0" y="0" width="272" height="278" rx="12" fill="var(--surface)" stroke="var(--svg-border)"/>
          <text x="136" y="28" text-anchor="middle" class="svg-title-sm">印式掌丘 ↔ 中式八卦速查</text>
          ${[
            ["木星丘（食指下）","巽宫 · 领导与野心"],
            ["土星丘（中指下）","离宫 · 严谨与哲思"],
            ["太阳丘（无名指下）","坤宫 · 名望与艺术"],
            ["水星丘（小指下）","坤宫 · 商业与口才"],
            ["金星丘（大鱼际）","艮宫 · 热情与活力"],
            ["太阴/月丘（外掌底）","乾宫 · 想象与远行"],
            ["内外火星丘","震/兑宫 · 勇气定力"]
          ].map(([a,b], i) => `
            <text x="16" y="${62 + i * 31}" class="svg-label" style="font-weight:700">${a}</text>
            <text x="138" y="${62 + i * 31}" class="svg-sub">${b}</text>
          `).join("")}
        </g>
      </svg>`,

    "svg-thai-horasat-wheel": `
      <svg viewBox="0 0 680 360" class="diagram-svg" role="img" aria-label="泰式占星标准圆形十二宫星盘">
        <text x="340" y="28" text-anchor="middle" class="svg-title">泰式占星（Horasat）标准圆形十二宫星盘（白羊居顶 · 逆时针）</text>
        <g transform="translate(205, 198)">
          <circle cx="0" cy="0" r="142" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.2"/>
          <circle cx="0" cy="0" r="96" fill="var(--svg-tint-1)" stroke="var(--accent)" stroke-width="1.4"/>
          <circle cx="0" cy="0" r="40" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.4"/>
          <text x="0" y="-3" text-anchor="middle" class="svg-label" style="font-weight:700">จักราศี</text>
          <text x="0" y="14" text-anchor="middle" class="svg-sub">泰式圆盘</text>
          ${["白羊","金牛","双子","巨蟹(ล)","狮子","处女","天秤","天蝎","射手","摩羯","水瓶","双鱼"].map((z, i) => {
            const deg = -90 - i * 30;
            const rad = (deg * Math.PI) / 180;
            const radLine = ((deg - 15) * Math.PI) / 180;
            const x1 = Math.cos(radLine) * 40, y1 = Math.sin(radLine) * 40;
            const x2 = Math.cos(radLine) * 142, y2 = Math.sin(radLine) * 142;
            const tx = Math.cos(rad) * 119, ty = Math.sin(rad) * 119;
            const px = Math.cos(rad) * 68, py = Math.sin(rad) * 68;
            const samplePlanet = i === 0 ? "1 5 9" : (i === 3 ? "ล" : (i === 7 ? "4 8" : ""));
            return `
              <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--svg-border)" stroke-width="1.2"/>
              <text x="${tx.toFixed(1)}" y="${(ty+4).toFixed(1)}" text-anchor="middle" style="font-size:10.5px;fill:var(--ink);font-weight:${i===0||i===3?700:500}">${z}</text>
              ${samplePlanet ? `<text x="${px.toFixed(1)}" y="${(py+4).toFixed(1)}" text-anchor="middle" style="font-size:12px;fill:var(--accent);font-weight:800">${samplePlanet}</text>` : ""}
            `;
          }).join("")}
        </g>
        <g transform="translate(384, 58)">
          <rect x="0" y="0" width="272" height="276" rx="12" fill="var(--surface)" stroke="var(--svg-border)"/>
          <text x="136" y="28" text-anchor="middle" class="svg-title-sm">泰式行星数字代号（1–9 与 0）</text>
          ${[
            ["1 太阳 · 权威名声","6 金星 · 钱财爱情"],
            ["2 月亮 · 温柔人缘","7 土星 · 房产耐力"],
            ["3 火星 · 行动竞争","8 罗睺 · 野心偏财"],
            ["4 水星 · 口才商业","9 计都 · 灵性增幅"],
            ["5 木星 · 智慧贵人","0 天王 · 突变创新"]
          ].map(([l,r], i) => `
            <text x="14" y="${64 + i * 32}" class="svg-sub" style="font-weight:600">${l}</text>
            <text x="144" y="${64 + i * 32}" class="svg-sub" style="font-weight:600">${r}</text>
          `).join("")}
          <line x1="14" y1="214" x2="258" y2="214" stroke="var(--svg-border)"/>
          <text x="136" y="238" text-anchor="middle" class="svg-label" style="fill:var(--accent);font-weight:700">四大挚友星：1+5 · 2+4 · 3+6 · 7+8</text>
          <text x="136" y="260" text-anchor="middle" class="svg-sub">四大宿敌星：1+3 · 2+5 · 4+8 · 6+7</text>
        </g>
      </svg>`,

    "svg-thai-lek7tua-grid": `
      <svg viewBox="0 0 680 330" class="diagram-svg" role="img" aria-label="泰国七数命理三行四基标准排盘图">
        <text x="340" y="28" text-anchor="middle" class="svg-title">七数命理（เลข 7 ตัว）案例排盘：周二(3) · 泰历5月(5) · 龙年(5)</text>
        ${[
          { label: "日行(1)", y: 48, vals: [3,4,5,6,7,1,2], names: ["อัตตะ 自我","หินะ 短板","ธนัง 大财","ปิตา 父/上","มาตา 母/女","โภคา 房产","มัชฌิมา 平衡"] },
          { label: "月行(2)", y: 112, vals: [5,6,7,1,2,3,4], names: ["ตนุ 体态","กดุมภะ 现金","สหัชชะ 社交","พันธุ 家族","ปุตตะ 创意","อริ 阻碍","ปัตนิ 配偶"] },
          { label: "年行(3)", y: 176, vals: [5,6,7,1,2,3,4], names: ["มรณะ 远行","ศุภะ 贵人","กัมมะ 事业","ลาภะ 收益","พยายะ 隐忧","ทาสี 助/劳","ทาสา 奔波"] }
        ].map(row => `
          <text x="48" y="${row.y + 34}" text-anchor="middle" class="svg-label" style="font-weight:700">${row.label}</text>
          ${row.vals.map((v, c) => `
            <rect x="${86 + c * 82}" y="${row.y}" width="76" height="56" rx="8" fill="${v===5?'var(--svg-tint-2)':'var(--surface)'}" stroke="${v===5?'var(--accent)':'var(--svg-border)'}" stroke-width="${v===5?2:1.2}"/>
            <text x="${124 + c * 82}" y="${row.y + 24}" text-anchor="middle" style="font-size:18px;font-weight:800;fill:${v===5?'var(--accent)':'var(--ink)'}">${v}</text>
            <text x="${124 + c * 82}" y="${row.y + 44}" text-anchor="middle" style="font-size:10px;fill:var(--muted)">${row.names[c]}</text>
          `).join("")}
        `).join("")}
        <text x="48" y="274" text-anchor="middle" class="svg-label" style="fill:var(--accent);font-weight:700">第4基</text>
        ${[[13,"爆发"],[16,"圆满吉"],[19,"木星贵"],[8,"火星拼"],[11,"帝王福"],[7,"平稳"],[10,"土星稳"]].map(([sum, note], c) => `
          <rect x="${86 + c * 82}" y="244" width="76" height="50" rx="8" fill="var(--svg-tint-3)" stroke="var(--accent)"/>
          <text x="${124 + c * 82}" y="268" text-anchor="middle" style="font-size:17px;font-weight:800;fill:var(--accent)">${sum}</text>
          <text x="${124 + c * 82}" y="285" text-anchor="middle" style="font-size:10px;fill:var(--ink)">${note}</text>
        `).join("")}
        <text x="340" y="316" text-anchor="middle" class="svg-sub">同数连线示例（高亮数字 5）：ตนุ(自我) + ธนัง(大财·19基) + มรณะ(远行·13基) → 离乡跨界凭智慧赚大财</text>
      </svg>`,

    "svg-thai-8-days-chart": `
      <svg viewBox="0 0 680 300" class="diagram-svg" role="img" aria-label="泰国星期守护佛与Taksa八星环">
        <text x="340" y="28" text-anchor="middle" class="svg-title">泰国 Taksa（ทักษา）八星顺行环 · 一秒查星期色与忌讳色</text>
        <g transform="translate(210, 168)">
          <circle cx="0" cy="0" r="98" fill="none" stroke="var(--svg-border)" stroke-width="2" stroke-dasharray="5 4"/>
          <text x="0" y="-4" text-anchor="middle" class="svg-label" style="font-weight:700">顺时针排列</text>
          <text x="0" y="16" text-anchor="middle" class="svg-sub">前一位 = 忌日/忌色</text>
          ${[
            ["1 周日", "#DC2626", "红"], ["2 周一", "#EAB308", "黄"], ["3 周二", "#EC4899", "粉"], ["4 周三日", "#16A34A", "绿"],
            ["7 周六", "#7C3AED", "紫"], ["5 周四", "#EA580C", "橙"], ["8 周三夜", "#475569", "灰黑"], ["6 周五", "#0284C7", "蓝"]
          ].map(([txt, col, cName], i) => {
            const rad = ((-90 + i * 45) * Math.PI) / 180;
            const x = Math.cos(rad) * 98, y = Math.sin(rad) * 98;
            return `
              <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="26" fill="${col}"/>
              <text x="${x.toFixed(1)}" y="${(y - 2).toFixed(1)}" text-anchor="middle" style="fill:#fff;font-size:10px;font-weight:700">${txt}</text>
              <text x="${x.toFixed(1)}" y="${(y + 12).toFixed(1)}" text-anchor="middle" style="fill:#fff;font-size:10px">${cName}</text>
            `;
          }).join("")}
        </g>
        <rect x="366" y="64" width="290" height="202" rx="12" fill="var(--surface)" stroke="var(--svg-border)"/>
        <text x="511" y="92" text-anchor="middle" class="svg-title-sm">速算口诀演示</text>
        <text x="384" y="124" class="svg-sub">• 星期日(1) 前一位是 6(周五蓝) → 忌蓝色</text>
        <text x="384" y="152" class="svg-sub">• 星期一(2) 前一位是 1(周日红) → 忌红色</text>
        <text x="384" y="180" class="svg-sub">• 周三拆为：白天(06–18 水星) / 夜晚(罗睺)</text>
        <text x="384" y="210" class="svg-label" style="fill:var(--accent);font-weight:700">重要：清晨 06:00 日出才算换日！</text>
        <text x="384" y="238" class="svg-sub">凌晨 00:00–05:59 出生按前一天星期算</text>
      </svg>`,

    "svg-thai-phone-pairs": `
      <svg viewBox="0 0 680 220" class="diagram-svg" role="img" aria-label="泰国手机号后7位两两配对拆解图">
        <text x="340" y="28" text-anchor="middle" class="svg-title">泰国手机号（เบอร์มงคล）后 7 位相邻配对拆解示例</text>
        <text x="340" y="66" text-anchor="middle" style="font-size:26px;font-weight:800;letter-spacing:8px;fill:var(--ink)">089 - <tspan fill="var(--accent)">4 5 6 2 4 1 5</tspan></text>
        ${[
          ["45","水木·智慧贵人",54],["56","木金·财顺和谐",154],["62","金月·审美魅力",254],
          ["24","月水·人缘口才",354],["41","水日·逻辑表达",454],["15","日木·权威收尾★",554]
        ].map(([pair, desc, x], i) => `
          <rect x="${x - 24}" y="98" width="92" height="72" rx="10" fill="${i===5?'var(--svg-tint-2)':'var(--surface)'}" stroke="${i===5?'var(--accent)':'var(--svg-border)'}" stroke-width="${i===5?2:1.2}"/>
          <text x="${x + 22}" y="128" text-anchor="middle" style="font-size:20px;font-weight:800;fill:var(--accent)">${pair}</text>
          <text x="${x + 22}" y="152" text-anchor="middle" style="font-size:10.5px;fill:var(--ink)">${desc}</text>
        `).join("")}
        <text x="340" y="198" text-anchor="middle" class="svg-sub">核心原则：看后 7 位相邻 6 组数字对，越靠末尾（如尾对 15）收尾权重越高</text>
      </svg>`,

    "svg-kr-saju-12stages": `
      <svg viewBox="0 0 680 290" class="diagram-svg" role="img" aria-label="韩国四柱十二运星生命能量周期图">
        <text x="340" y="28" text-anchor="middle" class="svg-title">韩国四柱（Saju）十二运星（십이운성）能量波峰与现代心理画像</text>
        <path d="M 48 210 C 120 180, 190 74, 276 74 C 362 74, 440 226, 540 226 C 590 226, 616 205, 636 184" fill="none" stroke="var(--accent)" stroke-width="3"/>
        ${[
          [56,204,"胎","构想"],[108,178,"养","蓄力"],[160,136,"长生","好学"],[212,96,"沐浴","魅力"],
          [264,76,"冠带","独立"],[316,80,"建禄","实干"],[368,104,"帝旺","顶峰"],[420,144,"衰","稳健"],
          [472,188,"病","共情"],[524,218,"死","深思"],[576,218,"墓","攒财"],[628,192,"绝","跨界"]
        ].map(([x,y,k,d]) => `
          <circle cx="${x}" cy="${y}" r="6" fill="var(--accent)" stroke="var(--surface)" stroke-width="2"/>
          <text x="${x}" y="${y - 12}" text-anchor="middle" class="svg-label" style="font-weight:700">${k}</text>
          <text x="${x}" y="${y + 22}" text-anchor="middle" class="svg-sub">${d}</text>
        `).join("")}
        <text x="340" y="272" text-anchor="middle" class="svg-sub">韩国 Saju 将“病/死/墓/绝”现代解读为共情力、深度思考、理财储蓄与跨界灵感，绝非吉凶恐吓</text>
      </svg>`,

    "svg-kr-tojeong-formula": `
      <svg viewBox="0 0 680 270" class="diagram-svg" role="img" aria-label="土亭秘诀144卦排算流程图">
        <text x="340" y="28" text-anchor="middle" class="svg-title">《土亭秘诀》144 卦（8 × 6 × 3）三步取余排算流程</text>
        ${[
          { x: 26, title: "第一步：求上卦（百位 1–8）", eq: "(虚岁 + 当年太岁数) ÷ 8", zero: "整除余 0 → 取 8", ex: "例：(30+14)÷8 = 5 余 4" },
          { x: 238, title: "第二步：求中卦（十位 1–6）", eq: "(出生大小月数 + 月建数) ÷ 6", zero: "整除余 0 → 取 6", ex: "例：(30+17)÷6 = 7 余 5" },
          { x: 450, title: "第三步：求下卦（个位 1–3）", eq: "(农历生日数 + 日辰数) ÷ 3", zero: "整除余 0 → 取 3", ex: "例：(15+15)÷3 = 10 余 0→3" }
        ].map(b => `
          <rect x="${b.x}" y="48" width="204" height="148" rx="12" fill="var(--surface)" stroke="var(--svg-border)"/>
          <text x="${b.x + 102}" y="76" text-anchor="middle" class="svg-title-sm" style="fill:var(--accent)">${b.title}</text>
          <text x="${b.x + 102}" y="108" text-anchor="middle" class="svg-label" style="font-weight:700">${b.eq}</text>
          <rect x="${b.x + 28}" y="122" width="148" height="24" rx="12" fill="var(--svg-tint-2)"/>
          <text x="${b.x + 102}" y="138" text-anchor="middle" class="svg-sub" style="font-weight:700">${b.zero}</text>
          <text x="${b.x + 102}" y="176" text-anchor="middle" class="svg-sub">${b.ex}</text>
        `).join("")}
        <rect x="140" y="212" width="400" height="42" rx="21" fill="var(--accent)"/>
        <text x="340" y="238" text-anchor="middle" style="fill:#fff;font-size:14px;font-weight:700">合成三位卦码【453 卦】→ 查全年总论与农历 1–12 月逐月诗</text>
      </svg>`,

    "svg-kr-obanggi-flags": `
      <svg viewBox="0 0 680 250" class="diagram-svg" role="img" aria-label="韩国神占五方神将旗五色含义图">
        <text x="340" y="28" text-anchor="middle" class="svg-title">韩国神占“五方神将旗（오방신장기）”五色文化象征</text>
        ${[
          ["红旗 (南)", "#DC2626", "#fff", "재수 · 财运喜事", "大吉"],
          ["白旗 (西)", "#F8FAFC", "#1E293B", "천신 · 天神贵人", "吉"],
          ["黄旗 (中)", "#FACC15", "#1E293B", "조상 · 祖先庇佑", "吉"],
          ["青旗 (东)", "#2563EB", "#fff", "우환 · 忧患变动", "警示"],
          ["黑旗 (北)", "#1E293B", "#fff", "액운 · 阻滞考验", "强警示"]
        ].map(([name, bg, fg, mean, tag], i) => {
          const x = 32 + i * 126;
          return `
            <line x1="${x + 18}" y1="62" x2="${x + 18}" y2="190" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>
            <rect x="${x + 20}" y="66" width="88" height="62" rx="4" fill="${bg}" stroke="var(--svg-border)" stroke-width="1.5"/>
            <text x="${x + 64}" y="94" text-anchor="middle" style="fill:${fg};font-size:13px;font-weight:800">${name}</text>
            <text x="${x + 64}" y="114" text-anchor="middle" style="fill:${fg};font-size:11px;font-weight:700">${tag}</text>
            <text x="${x + 56}" y="214" text-anchor="middle" class="svg-sub">${mean}</text>
          `;
        }).join("")}
      </svg>`,

    "svg-tarot-78-structure": `
      <svg viewBox="0 0 680 290" class="diagram-svg" role="img" aria-label="伟特塔罗78张牌结构图">
        <text x="340" y="28" text-anchor="middle" class="svg-title">伟特塔罗（RWS）78 张牌完整架构</text>
        <rect x="28" y="48" width="210" height="214" rx="12" fill="var(--svg-tint-2)" stroke="var(--accent)" stroke-width="1.8"/>
        <text x="133" y="82" text-anchor="middle" class="svg-title-sm">大阿卡纳（22 张）</text>
        <text x="133" y="108" text-anchor="middle" class="svg-label" style="fill:var(--accent);font-weight:700">0 愚者 — XXI 世界</text>
        <text x="133" y="142" text-anchor="middle" class="svg-sub">人生重大课题与转折</text>
        <text x="133" y="168" text-anchor="middle" class="svg-sub">RWS 编号特征：</text>
        <text x="133" y="192" text-anchor="middle" class="svg-label" style="font-weight:700">VIII 力量 · XI 正义</text>
        <text x="133" y="232" text-anchor="middle" class="svg-sub">（占总牌数 28.2%）</text>

        <rect x="256" y="48" width="396" height="214" rx="12" fill="var(--surface)" stroke="var(--svg-border)"/>
        <text x="454" y="78" text-anchor="middle" class="svg-title-sm">小阿卡纳（56 张 = 4 花色 × 14 张）</text>
        ${[
          ["权杖 Wands", "火 · 行动创意", "#EA580C", 274, 96],
          ["圣杯 Cups", "水 · 情感直觉", "#0284C7", 464, 96],
          ["宝剑 Swords", "风 · 思维沟通", "#475569", 274, 174],
          ["星币 Pentacles", "土 · 财务落地", "#059669", 464, 174]
        ].map(([t, s, c, x, y]) => `
          <rect x="${x}" y="${y}" width="174" height="68" rx="10" fill="var(--svg-tint-1)" stroke="${c}" stroke-width="1.5"/>
          <text x="${x + 87}" y="${y + 26}" text-anchor="middle" class="svg-label" style="fill:${c};font-weight:800">${t}</text>
          <text x="${x + 87}" y="${y + 44}" text-anchor="middle" class="svg-sub">${s}</text>
          <text x="${x + 87}" y="${y + 60}" text-anchor="middle" style="font-size:10px;fill:var(--muted)">Ace–10 (10张) + 宫廷(4张)</text>
        `).join("")}
      </svg>`,

    "svg-tarot-fools-journey": `
      <svg viewBox="0 0 680 260" class="diagram-svg" role="img" aria-label="大阿卡纳愚人之旅三阶段成长图">
        <text x="340" y="28" text-anchor="middle" class="svg-title">大阿卡纳“愚人之旅”三阶段（0 序幕 + 3 × 7 阶梯）</text>
        <rect x="24" y="54" width="110" height="176" rx="12" fill="var(--svg-tint-2)" stroke="var(--accent)"/>
        <text x="79" y="128" text-anchor="middle" class="svg-title-sm">0 愚者</text>
        <text x="79" y="154" text-anchor="middle" class="svg-sub">纯真起点</text>
        <text x="79" y="174" text-anchor="middle" class="svg-sub">无限潜能</text>
        ${[
          { x: 152, col: "#D97706", t: "第一阶段（I–VII）", sub: "世俗启蒙与自我建立", list: "魔术师·女祭司·皇后·皇帝·教皇·恋人·战车" },
          { x: 326, col: "#0284C7", t: "第二阶段（VIII–XIV）", sub: "内在觉醒与命运试炼", list: "力量·隐士·命运之轮·正义·吊人·死神·节制" },
          { x: 500, col: "#7C3AED", t: "第三阶段（XV–XXI）", sub: "阴影突破与灵魂圆满", list: "恶魔·高塔·星星·月亮·太阳·审判·世界" }
        ].map((s, idx) => `
          <rect x="${s.x}" y="${108 - idx * 26}" width="160" height="${122 + idx * 26}" rx="12" fill="var(--surface)" stroke="${s.col}" stroke-width="1.8"/>
          <text x="${s.x + 80}" y="${136 - idx * 26}" text-anchor="middle" class="svg-label" style="fill:${s.col};font-weight:800">${s.t}</text>
          <text x="${s.x + 80}" y="${158 - idx * 26}" text-anchor="middle" class="svg-sub" style="font-weight:600">${s.sub}</text>
          <text x="${s.x + 80}" y="${186 - idx * 26}" text-anchor="middle" style="font-size:10.5px;fill:var(--muted)">${s.list.slice(0, 12)}</text>
          <text x="${s.x + 80}" y="${206 - idx * 26}" text-anchor="middle" style="font-size:10.5px;fill:var(--muted)">${s.list.slice(12)}</text>
        `).join("")}
      </svg>`,

    "svg-tarot-court-matrix": `
      <svg viewBox="0 0 680 310" class="diagram-svg" role="img" aria-label="16张宫廷牌四元素×四职级矩阵图">
        <text x="340" y="28" text-anchor="middle" class="svg-title">16 张宫廷牌“四元素 × 四职级”速查矩阵</text>
        ${["侍从 (消息/学徒)","骑士 (冲锋/推进)","王后 (内在/滋养)","国王 (外在/权威)"].map((h, c) => `
          <rect x="${112 + c * 138}" y="44" width="132" height="32" rx="6" fill="var(--svg-tint-2)"/>
          <text x="${178 + c * 138}" y="64" text-anchor="middle" class="svg-sub" style="font-weight:700">${h}</text>
        `).join("")}
        ${[
          ["权杖·火", "#EA580C", ["热情探索","疾驰行动","自信魅力","远见创业"]],
          ["圣杯·水", "#0284C7", ["浪漫讯息","优雅邀约","共情疗愈","情绪大师"]],
          ["宝剑·风", "#475569", ["敏锐情报","犀利破局","独立清醒","顶级理性"]],
          ["星币·土", "#059669", ["务实好学","极度可靠","精明居家","商业大亨"]]
        ].map(([suit, col, cells], r) => {
          const y = 84 + r * 54;
          return `
            <rect x="20" y="${y}" width="84" height="46" rx="8" fill="${col}"/>
            <text x="62" y="${y + 28}" text-anchor="middle" style="fill:#fff;font-size:12px;font-weight:700">${suit}</text>
            ${cells.map((txt, c) => `
              <rect x="${112 + c * 138}" y="${y}" width="132" height="46" rx="8" fill="var(--surface)" stroke="var(--svg-border)"/>
              <text x="${178 + c * 138}" y="${y + 28}" text-anchor="middle" class="svg-label">${txt}</text>
            `).join("")}
          `;
        }).join("")}
      </svg>`,

    "svg-tarot-5-spreads": `
      <svg viewBox="0 0 680 340" class="diagram-svg" role="img" aria-label="五大经典塔罗牌阵布局图示">
        <text x="340" y="26" text-anchor="middle" class="svg-title">五大经典塔罗实战牌阵布局速查</text>
        <!-- 1. 圣三角 -->
        <rect x="18" y="42" width="198" height="134" rx="10" fill="var(--surface)" stroke="var(--svg-border)"/>
        <text x="117" y="64" text-anchor="middle" class="svg-title-sm">圣三角 / 时间之流 (3张)</text>
        ${[[46,84,"1"],[99,84,"2"],[152,84,"3"]].map(([x,y,n]) => `<rect x="${x}" y="${y}" width="36" height="54" rx="4" fill="var(--svg-tint-2)" stroke="var(--accent)"/><text x="${x+18}" y="${y+32}" text-anchor="middle" class="svg-label" style="font-weight:700">${n}</text>`).join("")}
        <text x="117" y="160" text-anchor="middle" class="svg-sub">过去/现状 · 阻碍 · 未来/建议</text>

        <!-- 2. 二选一 -->
        <rect x="232" y="42" width="212" height="134" rx="10" fill="var(--surface)" stroke="var(--svg-border)"/>
        <text x="338" y="64" text-anchor="middle" class="svg-title-sm">二选一牌阵 (5张)</text>
        ${[[322,126,"1"],[282,98,"2"],[252,70,"4"],[362,98,"3"],[392,70,"5"]].map(([x,y,n]) => `<rect x="${x}" y="${y}" width="30" height="42" rx="4" fill="var(--svg-tint-2)" stroke="var(--accent)"/><text x="${x+15}" y="${y+25}" text-anchor="middle" style="font-size:11px;font-weight:700;fill:var(--ink)">${n}</text>`).join("")}

        <!-- 3. 爱情关系 -->
        <rect x="460" y="42" width="202" height="134" rx="10" fill="var(--surface)" stroke="var(--svg-border)"/>
        <text x="561" y="64" text-anchor="middle" class="svg-title-sm">爱情 / 关系镜像 (5张)</text>
        ${[[482,86,"1你"],[602,86,"2他"],[542,74,"3现"],[542,124,"4阻"],[542,124,""]].slice(0,4).map(([x,y,n]) => `<rect x="${x}" y="${y}" width="38" height="42" rx="4" fill="var(--svg-tint-2)" stroke="var(--accent)"/><text x="${x+19}" y="${y+25}" text-anchor="middle" style="font-size:10.5px;font-weight:700;fill:var(--ink)">${n}</text>`).join("")}
        <text x="561" y="172" text-anchor="middle" style="font-size:9.5px;fill:var(--muted)">第5张置于上方看未来走势</text>

        <!-- 4. 凯尔特十字 -->
        <rect x="18" y="190" width="644" height="136" rx="10" fill="var(--surface)" stroke="var(--svg-border)"/>
        <text x="136" y="218" text-anchor="middle" class="svg-title-sm">凯尔特十字全景阵 (10张)</text>
        <text x="136" y="242" text-anchor="middle" class="svg-sub">1现状 · 2交叉阻碍/助力</text>
        <text x="136" y="262" text-anchor="middle" class="svg-sub">3目标 · 4根基 · 5过去 · 6未来</text>
        <text x="136" y="282" text-anchor="middle" class="svg-sub">7自身 · 8环境 · 9希冀 · 10结果</text>
        <!-- 十字示意 -->
        <rect x="336" y="236" width="28" height="42" rx="3" fill="var(--svg-tint-2)" stroke="var(--accent)"/><text x="350" y="261" text-anchor="middle" style="font-size:10px;font-weight:700;fill:var(--ink)">1</text>
        <rect x="328" y="246" width="44" height="22" rx="3" fill="var(--accent)" fill-opacity="0.28" stroke="var(--accent)"/><text x="350" y="261" text-anchor="middle" style="font-size:10px;font-weight:800;fill:var(--accent)">2</text>
        <rect x="336" y="196" width="28" height="34" rx="3" fill="var(--svg-tint-1)" stroke="var(--svg-border)"/><text x="350" y="217" text-anchor="middle" style="font-size:10px;fill:var(--ink)">3</text>
        <rect x="336" y="284" width="28" height="34" rx="3" fill="var(--svg-tint-1)" stroke="var(--svg-border)"/><text x="350" y="305" text-anchor="middle" style="font-size:10px;fill:var(--ink)">4</text>
        <rect x="292" y="238" width="28" height="38" rx="3" fill="var(--svg-tint-1)" stroke="var(--svg-border)"/><text x="306" y="261" text-anchor="middle" style="font-size:10px;fill:var(--ink)">5</text>
        <rect x="380" y="238" width="28" height="38" rx="3" fill="var(--svg-tint-1)" stroke="var(--svg-border)"/><text x="394" y="261" text-anchor="middle" style="font-size:10px;fill:var(--ink)">6</text>
        <!-- 右侧4张权杖列 -->
        ${[[500,290,"7"],[500,260,"8"],[500,230,"9"],[500,200,"10"]].map(([x,y,n]) => `<rect x="${x}" y="${y}" width="34" height="24" rx="3" fill="${n==='10'?'var(--accent)':'var(--svg-tint-2)'}" stroke="var(--accent)"/><text x="${x+17}" y="${y+16}" text-anchor="middle" style="font-size:10px;font-weight:700;fill:${n==='10'?'#fff':'var(--ink)'}">${n}</text>`).join("")}
      </svg>`
,
    "svg-f0-wuxing-relations": `
      <svg viewBox="0 0 680 390" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="五行生克乘侮与四季旺相休囚死总图">
        <rect x="8" y="8" width="664" height="374" rx="14" fill="var(--surface)" stroke="var(--svg-border)"/>
        <text x="340" y="34" text-anchor="middle" class="svg-title">五行生克制化 · 相乘相侮 · 四季旺相休囚死</text>
        <!-- Outer pentagon (相生顺时针: 木→火→土→金→水) -->
        <circle cx="215" cy="188" r="106" fill="none" stroke="var(--jade)" stroke-width="2" stroke-dasharray="6 4" opacity="0.65"/>
        <!-- Inner star (相克: 木克土 土克水 水克火 火克金 金克木) -->
        <polygon points="215,82 277,274 114,155 316,155 153,274" fill="none" stroke="var(--accent)" stroke-width="1.8" opacity="0.78"/>
        <!-- 5 Element Nodes -->
        <circle cx="215" cy="82" r="28" fill="var(--svg-tint-2)" stroke="var(--jade)" stroke-width="2.2"/>
        <text x="215" y="81" text-anchor="middle" class="svg-title">木</text>
        <text x="215" y="96" text-anchor="middle" class="svg-small">春·东·青</text>

        <circle cx="316" cy="155" r="28" fill="var(--svg-warm-1)" stroke="var(--accent)" stroke-width="2.2"/>
        <text x="316" y="154" text-anchor="middle" class="svg-title">火</text>
        <text x="316" y="169" text-anchor="middle" class="svg-small">夏·南·赤</text>

        <circle cx="277" cy="274" r="28" fill="var(--svg-tint-3)" stroke="var(--gold)" stroke-width="2.2"/>
        <text x="277" y="273" text-anchor="middle" class="svg-title">土</text>
        <text x="277" y="288" text-anchor="middle" class="svg-small">季末·中·黄</text>

        <circle cx="153" cy="274" r="28" fill="var(--svg-tint-1)" stroke="var(--muted)" stroke-width="2.2"/>
        <text x="153" y="273" text-anchor="middle" class="svg-title">金</text>
        <text x="153" y="288" text-anchor="middle" class="svg-small">秋·西·白</text>

        <circle cx="114" cy="155" r="28" fill="var(--svg-tint-2)" stroke="var(--ink)" stroke-width="2.2"/>
        <text x="114" y="154" text-anchor="middle" class="svg-title">水</text>
        <text x="114" y="169" text-anchor="middle" class="svg-small">冬·北·黑</text>

        <text x="215" y="330" text-anchor="middle" class="svg-sub">绿虚线外圈 = 顺时针相生（滋养）｜ 红五角星 = 隔位相克（制约）</text>
        <text x="215" y="352" text-anchor="middle" class="svg-small">克过度 = 相乘（以强凌弱）｜ 被克极强反伤克星 = 相侮（反克）</text>

        <!-- Right panel: 四季旺相休囚死 -->
        <rect x="382" y="58" width="272" height="298" rx="12" fill="var(--bg)" stroke="var(--svg-border)"/>
        <text x="518" y="84" text-anchor="middle" class="svg-label" style="font-weight:700">四季能量五级阶梯（旺→死）</text>
        <text x="518" y="104" text-anchor="middle" class="svg-small">当令者旺 · 我生者相 · 生我者休 · 克我者囚 · 我克者死</text>
        <line x1="396" y1="116" x2="640" y2="116" stroke="var(--svg-border)"/>
        <text x="404" y="144" class="svg-label"><tspan style="font-weight:700;fill:var(--jade)">春（寅卯）</tspan>：木旺 · 火相 · 水休 · 金囚 · 土死</text>
        <text x="404" y="182" class="svg-label"><tspan style="font-weight:700;fill:var(--accent)">夏（巳午）</tspan>：火旺 · 土相 · 木休 · 水囚 · 金死</text>
        <text x="404" y="220" class="svg-label"><tspan style="font-weight:700;fill:var(--gold)">季末（四库）</tspan>：土旺 · 金相 · 火休 · 木囚 · 水死</text>
        <text x="404" y="258" class="svg-label"><tspan style="font-weight:700;fill:var(--muted)">秋（申酉）</tspan>：金旺 · 水相 · 土休 · 火囚 · 木死</text>
        <text x="404" y="296" class="svg-label"><tspan style="font-weight:700;fill:var(--ink)">冬（亥子）</tspan>：水旺 · 木相 · 金休 · 土囚 · 火死</text>
        <text x="518" y="336" text-anchor="middle" class="svg-small">实战铁律：先看月令定旺衰，再论生克成败</text>
      </svg>`,

    "svg-f0-dizhi-wheel": `
      <svg viewBox="0 0 680 390" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="十二地支方位六冲六合与三合局速查圆盘">
        <rect x="8" y="8" width="664" height="374" rx="14" fill="var(--surface)" stroke="var(--svg-border)"/>
        <text x="340" y="34" text-anchor="middle" class="svg-title">十二地支方位 · 六冲（180°）· 六合 · 三合局速查盘</text>
        <circle cx="215" cy="205" r="126" fill="var(--bg)" stroke="var(--svg-border)" stroke-width="1.6"/>
        <!-- Six clashes cross lines -->
        <line x1="215" y1="88" x2="215" y2="322" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.55"/>
        <line x1="98" y1="205" x2="332" y2="205" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.55"/>
        <!-- 12 branches clockwise from 午(top/south) -->
        <circle cx="215" cy="84" r="22" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/><text x="215" y="85" text-anchor="middle" class="svg-label" style="font-weight:700">午</text><text x="215" y="97" text-anchor="middle" style="font-size:8.5px;fill:var(--muted)">南·火</text><circle cx="275" cy="100" r="22" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/><text x="275" y="101" text-anchor="middle" class="svg-label" style="font-weight:700">未</text><text x="275" y="113" text-anchor="middle" style="font-size:8.5px;fill:var(--muted)">西南</text><circle cx="319" cy="144" r="22" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/><text x="319" y="145" text-anchor="middle" class="svg-label" style="font-weight:700">申</text><text x="319" y="157" text-anchor="middle" style="font-size:8.5px;fill:var(--muted)">西南</text><circle cx="335" cy="205" r="22" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/><text x="335" y="206" text-anchor="middle" class="svg-label" style="font-weight:700">酉</text><text x="335" y="218" text-anchor="middle" style="font-size:8.5px;fill:var(--muted)">西·金</text><circle cx="319" cy="266" r="22" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/><text x="319" y="267" text-anchor="middle" class="svg-label" style="font-weight:700">戌</text><text x="319" y="279" text-anchor="middle" style="font-size:8.5px;fill:var(--muted)">西北</text><circle cx="275" cy="310" r="22" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/><text x="275" y="311" text-anchor="middle" class="svg-label" style="font-weight:700">亥</text><text x="275" y="323" text-anchor="middle" style="font-size:8.5px;fill:var(--muted)">西北</text><circle cx="215" cy="326" r="22" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/><text x="215" y="327" text-anchor="middle" class="svg-label" style="font-weight:700">子</text><text x="215" y="339" text-anchor="middle" style="font-size:8.5px;fill:var(--muted)">北·水</text><circle cx="155" cy="310" r="22" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/><text x="155" y="311" text-anchor="middle" class="svg-label" style="font-weight:700">丑</text><text x="155" y="323" text-anchor="middle" style="font-size:8.5px;fill:var(--muted)">东北</text><circle cx="111" cy="266" r="22" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/><text x="111" y="267" text-anchor="middle" class="svg-label" style="font-weight:700">寅</text><text x="111" y="279" text-anchor="middle" style="font-size:8.5px;fill:var(--muted)">东北</text><circle cx="95" cy="205" r="22" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/><text x="95" y="206" text-anchor="middle" class="svg-label" style="font-weight:700">卯</text><text x="95" y="218" text-anchor="middle" style="font-size:8.5px;fill:var(--muted)">东·木</text><circle cx="111" cy="144" r="22" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/><text x="111" y="145" text-anchor="middle" class="svg-label" style="font-weight:700">辰</text><text x="111" y="157" text-anchor="middle" style="font-size:8.5px;fill:var(--muted)">东南</text><circle cx="155" cy="100" r="22" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/><text x="155" y="101" text-anchor="middle" class="svg-label" style="font-weight:700">巳</text><text x="155" y="113" text-anchor="middle" style="font-size:8.5px;fill:var(--muted)">东南</text>
        <text x="215" y="201" text-anchor="middle" class="svg-label" style="font-weight:700">对角线 = 六冲</text>
        <text x="215" y="218" text-anchor="middle" class="svg-small">（传统上南下北排布）</text>

        <!-- Right Cheat Sheet -->
        <rect x="382" y="58" width="272" height="302" rx="12" fill="var(--bg)" stroke="var(--svg-border)"/>
        <text x="518" y="84" text-anchor="middle" class="svg-label" style="font-weight:700">实战高频关系速查</text>
        <text x="398" y="114" class="svg-label"><tspan style="font-weight:700;fill:var(--accent)">六冲（变动冲突）</tspan></text>
        <text x="398" y="134" class="svg-small">子午 · 丑未 · 寅申 · 卯酉 · 辰戌 · 巳亥</text>
        <text x="398" y="164" class="svg-label"><tspan style="font-weight:700;fill:var(--jade)">六合（一对一羁绊）</tspan></text>
        <text x="398" y="184" class="svg-small">子丑 · 寅亥 · 卯戌 · 辰酉 · 巳申 · 午未</text>
        <text x="398" y="214" class="svg-label"><tspan style="font-weight:700;fill:var(--gold)">三合局（能量联盟）</tspan></text>
        <text x="398" y="234" class="svg-small">申子辰(水) · 亥卯未(木) · 寅午戌(火) · 巳酉丑(金)</text>
        <text x="398" y="264" class="svg-label"><tspan style="font-weight:700;fill:var(--ink)">三刑 &amp; 六害（隐性摩擦）</tspan></text>
        <text x="398" y="284" class="svg-small">刑：寅巳申 / 丑戌未 / 子卯 / 辰午酉亥自刑</text>
        <text x="398" y="304" class="svg-small">害：子未 / 丑午 / 寅巳 / 卯辰 / 申亥 / 酉戌</text>
        <text x="518" y="340" text-anchor="middle" class="svg-small">权重：三会 &gt; 三合 &gt; 六冲 &gt; 六合 &gt; 刑 &gt; 害 &gt; 破</text>
      </svg>`,

    "svg-f0-zodiac-dignity": `
      <svg viewBox="0 0 680 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="黄道十二宫与行星尊贵度阶梯图">
        <rect x="8" y="8" width="664" height="364" rx="14" fill="var(--surface)" stroke="var(--svg-border)"/>
        <text x="340" y="34" text-anchor="middle" class="svg-title">黄道十二宫（360°）与行星尊贵度（庙 / 旺 / 落 / 陷）对照</text>
        <!-- Left: 6-tier dignity ladder -->
        <rect x="24" y="54" width="300" height="300" rx="12" fill="var(--bg)" stroke="var(--svg-border)"/>
        <text x="174" y="78" text-anchor="middle" class="svg-label" style="font-weight:700">行星尊贵度 6 级能量阶梯</text>
        <rect x="38" y="96" width="272" height="34" rx="8" fill="var(--svg-tint-2)" stroke="var(--svg-border)"/><text x="50" y="111" class="svg-small" style="font-weight:700;fill:var(--ink)">1. 曜升 Exalted（紫微·庙）</text><text x="50" y="124" class="svg-small">能量爆棚·贵人抬轿</text><rect x="38" y="136" width="272" height="34" rx="8" fill="var(--svg-tint-2)" stroke="var(--svg-border)"/><text x="50" y="151" class="svg-small" style="font-weight:700;fill:var(--ink)">2. 根本三角 Moolatrikona（旺）</text><text x="50" y="164" class="svg-small">高效核心工作区</text><rect x="38" y="176" width="272" height="34" rx="8" fill="var(--svg-tint-3)" stroke="var(--svg-border)"/><text x="50" y="191" class="svg-small" style="font-weight:700;fill:var(--ink)">3. 入垣 Own Sign（得/利）</text><text x="50" y="204" class="svg-small">回到自己家·稳定可控</text><rect x="38" y="216" width="272" height="34" rx="8" fill="var(--surface)" stroke="var(--svg-border)"/><text x="50" y="231" class="svg-small" style="font-weight:700;fill:var(--ink)">4. 友宫 / 中立（平）</text><text x="50" y="244" class="svg-small">发挥正常·看相位配合</text><rect x="38" y="256" width="272" height="34" rx="8" fill="var(--svg-warm-1)" stroke="var(--svg-border)"/><text x="50" y="271" class="svg-small" style="font-weight:700;fill:var(--ink)">5. 游走 / 敌宫（不）</text><text x="50" y="284" class="svg-small">缺乏支点·事倍功半</text><rect x="38" y="296" width="272" height="34" rx="8" fill="var(--svg-warm-2)" stroke="var(--svg-border)"/><text x="50" y="311" class="svg-small" style="font-weight:700;fill:var(--ink)">6. 落陷 Debilitated（陷）</text><text x="50" y="324" class="svg-small">受阻走极端·需格局补救</text>

        <!-- Right: 7 planets exalted vs debilitated 180 deg -->
        <rect x="344" y="54" width="312" height="300" rx="12" fill="var(--bg)" stroke="var(--svg-border)"/>
        <text x="500" y="78" text-anchor="middle" class="svg-label" style="font-weight:700">七曜曜升 vs 落陷速查（必隔 180°）</text>
        <text x="364" y="106" class="svg-small" style="font-weight:700;fill:var(--ink)">行星</text>
        <text x="444" y="106" class="svg-small" style="font-weight:700;fill:var(--jade)">曜升（最强）</text>
        <text x="554" y="106" class="svg-small" style="font-weight:700;fill:var(--accent)">落陷（最弱）</text>
        <line x1="356" y1="114" x2="642" y2="114" stroke="var(--svg-border)"/>
        <text x="364" y="138" class="svg-label" style="font-weight:700">太阳 ☉</text><text x="444" y="138" class="svg-small">白羊座 (1)</text><text x="554" y="138" class="svg-small">天秤座 (7)</text><text x="364" y="168" class="svg-label" style="font-weight:700">月亮 ☽</text><text x="444" y="168" class="svg-small">金牛座 (2)</text><text x="554" y="168" class="svg-small">天蝎座 (8)</text><text x="364" y="198" class="svg-label" style="font-weight:700">火星 ♂</text><text x="444" y="198" class="svg-small">摩羯座 (10)</text><text x="554" y="198" class="svg-small">巨蟹座 (4)</text><text x="364" y="228" class="svg-label" style="font-weight:700">水星 ☿</text><text x="444" y="228" class="svg-small">处女座 (6)</text><text x="554" y="228" class="svg-small">双鱼座 (12)</text><text x="364" y="258" class="svg-label" style="font-weight:700">木星 ♃</text><text x="444" y="258" class="svg-small">巨蟹座 (4)</text><text x="554" y="258" class="svg-small">摩羯座 (10)</text><text x="364" y="288" class="svg-label" style="font-weight:700">金星 ♀</text><text x="444" y="288" class="svg-small">双鱼座 (12)</text><text x="554" y="288" class="svg-small">处女座 (6)</text><text x="364" y="318" class="svg-label" style="font-weight:700">土星 ♄</text><text x="444" y="318" class="svg-small">天秤座 (7)</text><text x="554" y="318" class="svg-small">白羊座 (1)</text>
        <text x="500" y="344" text-anchor="middle" class="svg-small">注：印度恒星黄道与西方回归黄道约差 24°（岁差）</text>
      </svg>`
,
    "svg-f0-bagua-compare": `
      <svg viewBox="0 0 680 370" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="先天八卦数与后天八卦方位对照图">
        <rect x="8" y="8" width="664" height="354" rx="14" fill="var(--surface)" stroke="var(--svg-border)"/>
        <text x="340" y="34" text-anchor="middle" class="svg-title">先天八卦（梅花取数） vs 后天八卦（手相 / 奇门方位）</text>

        <!-- Left: 先天八卦 -->
        <rect x="24" y="52" width="304" height="296" rx="12" fill="var(--bg)" stroke="var(--svg-border)"/>
        <text x="176" y="76" text-anchor="middle" class="svg-label" style="font-weight:700;fill:var(--accent)">先天八卦 · 定数字（数用先天）</text>
        <circle cx="176" cy="196" r="88" fill="var(--surface)" stroke="var(--svg-border)" stroke-dasharray="5 4"/>
        <circle cx="176" cy="104" r="22" fill="var(--svg-tint-1)" stroke="var(--accent)"/><text x="176" y="103" text-anchor="middle" style="font-size:11px;font-weight:700;fill:var(--ink)">乾 1</text><text x="176" y="117" text-anchor="middle" style="font-size:11px;fill:var(--accent)">☰</text><circle cx="112" cy="130" r="22" fill="var(--svg-tint-1)" stroke="var(--accent)"/><text x="112" y="129" text-anchor="middle" style="font-size:11px;font-weight:700;fill:var(--ink)">兑 2</text><text x="112" y="143" text-anchor="middle" style="font-size:11px;fill:var(--accent)">☱</text><circle cx="86" cy="196" r="22" fill="var(--svg-tint-1)" stroke="var(--accent)"/><text x="86" y="195" text-anchor="middle" style="font-size:11px;font-weight:700;fill:var(--ink)">离 3</text><text x="86" y="209" text-anchor="middle" style="font-size:11px;fill:var(--accent)">☲</text><circle cx="112" cy="262" r="22" fill="var(--svg-tint-1)" stroke="var(--accent)"/><text x="112" y="261" text-anchor="middle" style="font-size:11px;font-weight:700;fill:var(--ink)">震 4</text><text x="112" y="275" text-anchor="middle" style="font-size:11px;fill:var(--accent)">☳</text><circle cx="176" cy="288" r="22" fill="var(--svg-tint-1)" stroke="var(--accent)"/><text x="176" y="287" text-anchor="middle" style="font-size:11px;font-weight:700;fill:var(--ink)">坤 8</text><text x="176" y="301" text-anchor="middle" style="font-size:11px;fill:var(--accent)">☷</text><circle cx="240" cy="262" r="22" fill="var(--svg-tint-1)" stroke="var(--accent)"/><text x="240" y="261" text-anchor="middle" style="font-size:11px;font-weight:700;fill:var(--ink)">艮 7</text><text x="240" y="275" text-anchor="middle" style="font-size:11px;fill:var(--accent)">☶</text><circle cx="266" cy="196" r="22" fill="var(--svg-tint-1)" stroke="var(--accent)"/><text x="266" y="195" text-anchor="middle" style="font-size:11px;font-weight:700;fill:var(--ink)">坎 6</text><text x="266" y="209" text-anchor="middle" style="font-size:11px;fill:var(--accent)">☵</text><circle cx="240" cy="130" r="22" fill="var(--svg-tint-1)" stroke="var(--accent)"/><text x="240" y="129" text-anchor="middle" style="font-size:11px;font-weight:700;fill:var(--ink)">巽 5</text><text x="240" y="143" text-anchor="middle" style="font-size:11px;fill:var(--accent)">☴</text>
        <text x="176" y="192" text-anchor="middle" class="svg-small" style="font-weight:700">乾1 兑2 离3 震4</text>
        <text x="176" y="208" text-anchor="middle" class="svg-small" style="font-weight:700">巽5 坎6 艮7 坤8</text>
        <text x="176" y="336" text-anchor="middle" class="svg-small">用于：梅花易数起卦取数、对称阴阳模型</text>

        <!-- Right: 后天八卦 + 洛书九宫 -->
        <rect x="352" y="52" width="304" height="296" rx="12" fill="var(--bg)" stroke="var(--svg-border)"/>
        <text x="504" y="76" text-anchor="middle" class="svg-label" style="font-weight:700;fill:var(--jade)">后天八卦 · 定方位（位用后天）</text>
        <circle cx="504" cy="196" r="88" fill="var(--surface)" stroke="var(--svg-border)" stroke-dasharray="5 4"/>
        <circle cx="504" cy="104" r="22" fill="var(--svg-tint-2)" stroke="var(--jade)"/><text x="504" y="103" text-anchor="middle" style="font-size:10px;font-weight:700;fill:var(--ink)">离·南</text><text x="504" y="116" text-anchor="middle" style="font-size:9.5px;fill:var(--jade)">火 9</text><circle cx="440" cy="130" r="22" fill="var(--svg-tint-2)" stroke="var(--jade)"/><text x="440" y="129" text-anchor="middle" style="font-size:10px;font-weight:700;fill:var(--ink)">巽·东南</text><text x="440" y="142" text-anchor="middle" style="font-size:9.5px;fill:var(--jade)">木 4</text><circle cx="414" cy="196" r="22" fill="var(--svg-tint-2)" stroke="var(--jade)"/><text x="414" y="195" text-anchor="middle" style="font-size:10px;font-weight:700;fill:var(--ink)">震·东</text><text x="414" y="208" text-anchor="middle" style="font-size:9.5px;fill:var(--jade)">木 3</text><circle cx="440" cy="262" r="22" fill="var(--svg-tint-2)" stroke="var(--jade)"/><text x="440" y="261" text-anchor="middle" style="font-size:10px;font-weight:700;fill:var(--ink)">艮·东北</text><text x="440" y="274" text-anchor="middle" style="font-size:9.5px;fill:var(--jade)">土 8</text><circle cx="504" cy="288" r="22" fill="var(--svg-tint-2)" stroke="var(--jade)"/><text x="504" y="287" text-anchor="middle" style="font-size:10px;font-weight:700;fill:var(--ink)">坎·北</text><text x="504" y="300" text-anchor="middle" style="font-size:9.5px;fill:var(--jade)">水 1</text><circle cx="568" cy="262" r="22" fill="var(--svg-tint-2)" stroke="var(--jade)"/><text x="568" y="261" text-anchor="middle" style="font-size:10px;font-weight:700;fill:var(--ink)">乾·西北</text><text x="568" y="274" text-anchor="middle" style="font-size:9.5px;fill:var(--jade)">金 6</text><circle cx="594" cy="196" r="22" fill="var(--svg-tint-2)" stroke="var(--jade)"/><text x="594" y="195" text-anchor="middle" style="font-size:10px;font-weight:700;fill:var(--ink)">兑·西</text><text x="594" y="208" text-anchor="middle" style="font-size:9.5px;fill:var(--jade)">金 7</text><circle cx="568" cy="130" r="22" fill="var(--svg-tint-2)" stroke="var(--jade)"/><text x="568" y="129" text-anchor="middle" style="font-size:10px;font-weight:700;fill:var(--ink)">坤·西南</text><text x="568" y="142" text-anchor="middle" style="font-size:9.5px;fill:var(--jade)">土 2</text>
        <text x="504" y="192" text-anchor="middle" class="svg-small" style="font-weight:700">中五 · 明堂</text>
        <text x="504" y="208" text-anchor="middle" class="svg-small">洛书九宫</text>
        <text x="504" y="336" text-anchor="middle" class="svg-small">用于：手相八卦掌丘、奇门遁甲、风水方位</text>
      </svg>`
  };
  return map[id] || `<div class="diagram-fallback">图解加载中：${id}</div>`;
}
