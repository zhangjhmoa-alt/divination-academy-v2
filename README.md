# 万象命理学院 · 跨文化传统命理与占卜零基础学习网站

专为 **iPhone / iPad（Safari & PWA 主屏幕模式）** 优化的静态学习网站，零外部运行时依赖，内置完整的 5 大跨文化命理与占卜知识体系、78 张伟特塔罗全牌库、18 张无字高清插画、23 张高精度矢量图解/星盘、42 个实战案例与 84 道互动自测题。

## 课程结构

- **模块一：中国传统相术与术数**（中国面相学上/下、中国手相学、四柱八字、紫微斗数、六爻纳甲、梅花易数与奇门/大六壬）
- **模块二：印度主流体系**（印度吠陀占星 Jyotish 上/下、印度手相术与数字命理）
- **模块三：泰国主流体系**（泰式占星 Horasat、七数命理 Lek 7 Tua、星期守护佛、泰式现代民俗占卜）
- **模块四：韩国主流体系**（韩国四柱与合婚、《土亭秘诀》144 卦、韩国动物观相术与神占科普）
- **模块五：伟特塔罗占卜（RWS）**（基础认知、22 张大阿卡纳全解析、56 张小阿卡纳全解析、实战牌阵与解牌术）

## 本地构建与预览

环境仅需 **Node.js 18+**（无需 `npm install`）：

```bash
npm run build      # 编译全部 21 章、78 张塔罗牌与 23 张 SVG 至 dist/
npm run qa         # 运行自动化全面质量审计（内容覆盖、公式、图片与 PWA 校验）
npm run preview    # 启动本地预览（默认 http://localhost:4173）
```

## 3 分钟部署至 GitHub Pages

本项目已内置 `.github/workflows/deploy.yml`，推送至 `main` 分支即可自动完成构建、QA 校验并发布：

1. 在 GitHub 新建一个公开仓库（例如 `divination-academy`）。
2. 解压本项目并在终端进入目录，关联远程仓库并推送：
   ```bash
   git remote add origin https://github.com/<你的用户名>/divination-academy.git
   git branch -M main
   git push -u origin main
   ```
3. 打开 GitHub 仓库的 **Settings → Pages → Build and deployment → Source**，将来源切换为 **GitHub Actions**。
4. 等待约 1 分钟，工作流显示绿色对勾后，访问 `https://<你的用户名>.github.io/divination-academy/` 即可在线学习。

## iPhone / iPad“添加到主屏幕”（类原生 App 离线体验）

1. 在 iPhone 或 iPad 上用 **Safari** 打开已部署的网站链接。
2. 点击底部（iPhone）或右上角（iPad）的 **分享按钮（方框带向上箭头）**。
3. 向下滑动并点击 **“添加到主屏幕”** → 点击右上角 **“添加”**。
4. 之后从桌面图标启动，即可以全屏无地址栏模式沉浸学习，并在加载后支持离线浏览。
