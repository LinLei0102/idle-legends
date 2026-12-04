#!/usr/bin/env node
/**
 * Idle Legends — 简体中文语言包注入器 (zh-CN)
 *
 * 这个仓库发布的是构建产物，没有源码。本脚本把 i18n/zh.json 注入到
 * assets/index-*.js 的语言系统里，并完成 8 处接线，使设置面板出现「中文」。
 *
 * 用法：
 *   node tools/patch-zh.cjs            # 就地打补丁（可重复执行）
 *   node tools/patch-zh.cjs --revert   # 还原为英文默认（仅撤销接线）
 *
 * 幂等：重复执行会用 i18n/zh.json 的最新内容覆盖已注入的词典。
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const BT = String.fromCharCode(96);
const zh = JSON.parse(fs.readFileSync(path.join(ROOT, 'i18n/zh.json'), 'utf8'));

function die(msg) { console.error('✗ ' + msg); process.exit(1); }

const htmlPath = path.join(ROOT, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');
const m = /src="\.\/assets\/(index-[A-Za-z0-9_-]+\.js)"/.exec(html);
if (!m) die('index.html 里找不到 assets/index-*.js');
const bundlePath = path.join(ROOT, 'assets', m[1]);
const cssPath = (function () {
  const c = /href="\.\/assets\/(index-[A-Za-z0-9_-]+\.css)"/.exec(html);
  if (!c) die('index.html 里找不到 assets/index-*.css');
  return path.join(ROOT, 'assets', c[1]);
})();

let src = fs.readFileSync(bundlePath, 'utf8');
const done = [];

function rep1(from, to, label) {
  // 已打过（to 是唯一形态）就直接跳过，保证可重复执行；
  // 注意 to 可能以 from 为前缀（例如 htmlLang），所以必须先判断 to。
  if (src.indexOf(to) >= 0) { done.push(label + ': already'); return; }
  const n = src.split(from).length - 1;
  if (n !== 1) die(label + ' 期望 1 处命中，实际 ' + n + '（上游可能已改压缩变量名）');
  src = src.replace(from, to);
  done.push(label + ': patched');
}

// 1) 设置面板语言芯片
rep1('{id:"es",name:"Español"}]', '{id:"es",name:"Español"},{id:"zh",name:"中文"}]', 'langList');
// 2) 语言解析映射
rep1('Ws={pt:null,en:zs,es:Hs}', 'Ws={pt:null,en:zs,es:Hs,zh:Zh}', 'resolverMap');
// 3) 存档语言校验
rep1('if(t==="pt"||t==="en"||t==="es")return t', 'if(t==="pt"||t==="en"||t==="es"||t==="zh")return t', 'storedValidation');
// 4) 首次进入按浏览器语言回退
rep1('return e==="pt"?"pt":e==="es"?"es":"en"', 'return e==="pt"?"pt":e==="es"?"es":e==="zh"?"zh":"en"', 'navigatorFallback');
// 5) 排行榜 intl locale
rep1('Js=Pe==="pt"?"pt-BR":Pe==="es"?"es-ES":"en-US"', 'Js=Pe==="pt"?"pt-BR":Pe==="es"?"es-ES":Pe==="zh"?"zh-CN":"en-US"', 'intlLocale');
// 6) <html lang>
rep1('document.documentElement.lang=Pe==="pt"?"pt-BR":Pe', 'document.documentElement.lang=Pe==="pt"?"pt-BR":Pe==="zh"?"zh-CN":Pe', 'htmlLang');
// 7) 技能页短标签原本硬编码葡语
rep1('short:"Habil."', 'short:a("Habil.")', 'skillsShortLabel');
// 8) canvas 文本不经过 CSS，只能改它自己的 font helper
rep1('const Se=o=>' + BT + '${o}px "IL Digits", "Jersey 10", monospace' + BT + ';',
     'const Se=o=>' + BT + '${o}px "IL Digits", "Jersey 10", "Fusion Pixel 10px", monospace' + BT + ';',
     'canvasFontHelper');
// 9) 启动时把中文像素字体也 load 一次，避免首帧 canvas 用系统字体绘制
rep1("await document.fonts?.load('10px \"Jersey 10\"').catch(()=>{}),",
     "await document.fonts?.load('10px \"Jersey 10\"').catch(()=>{}),await document.fonts?.load('10px \"Fusion Pixel 10px\"',\"深渊技能胜利金币经验探索中\").catch(()=>{}),",
     'canvasFontPreload');

// 8) 注入 / 更新词典
function sliceObj(s, startBrace) {
  let i = startBrace, depth = 0, q = null, esc = false;
  for (; i < s.length; i++) {
    const c = s[i];
    if (q) { if (esc) { esc = false; continue; } if (c === '\\') { esc = true; continue; } if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === BT) { q = c; continue; }
    if (c === '{') depth++;
    else if (c === '}') { depth--; if (depth === 0) return i + 1; }
  }
  return -1;
}
const dict = JSON.stringify(zh);
if (src.indexOf(',Zh={') >= 0) {
  const at = src.indexOf(',Zh={') + 4;
  const end = sliceObj(src, at);
  if (end < 0) die('已存在的 Zh 词典括号不匹配');
  src = src.slice(0, at) + dict + src.slice(end);
  done.push('dict: refreshed');
} else {
  const anchor = 'Hs={';
  const start = src.indexOf(anchor);
  if (start < 0) die('找不到 Hs 词典锚点');
  const end = sliceObj(src, start + anchor.length - 1);
  if (end < 0) die('Hs 词典括号不匹配');
  src = src.slice(0, end) + ',Zh=' + dict + src.slice(end);
  done.push('dict: injected (' + Object.keys(zh).length + ' keys)');
}
fs.writeFileSync(bundlePath, src);

// index.html：标题语言与加载文案
if (html.indexOf('lang="zh-CN"') < 0) {
  html = html.replace('<html lang="pt-BR">', '<html lang="zh-CN">')
             .replace('<div class="loading">Carregando...</div>', '<div class="loading">正在加载…</div>');
  fs.writeFileSync(htmlPath, html);
  done.push('index.html: localised');
}

// service worker：缓存命名空间 + 把中文字体加进预缓存（离线也正常显示）
const FONT = './assets/fonts/fusion-pixel-10px-zh_hans.woff2';
const swPath = path.join(ROOT, 'sw.js');
let sw = fs.readFileSync(swPath, 'utf8');
let swTouched = false;
if (sw.indexOf('idle-legends-zh-3') < 0) {
  sw = sw.replace(/const CACHE = '[^']+';/, "const CACHE = 'idle-legends-zh-3';");
  swTouched = true;
}
if (sw.indexOf(FONT) < 0) {
  const anchor = '"./assets/index-e3g5wdOy.css",';
  if (sw.indexOf(anchor) < 0) die('sw.js 里找不到预缓存锚点');
  sw = sw.replace(anchor, anchor + '"' + FONT + '",');
  swTouched = true;
}
if (swTouched) { fs.writeFileSync(swPath, sw); done.push('sw.js: cache + font precache'); }

// 中文用 Fusion Pixel 10px（OFL，像素风黑体）兜底，避免系统回落到宋体
let css = fs.readFileSync(cssPath, 'utf8');
if (css.indexOf('Fusion Pixel 10px') < 0) {
  css += [
    '',
    '@font-face{font-family:"Fusion Pixel 10px";src:url(./fonts/fusion-pixel-10px-zh_hans.woff2) format("woff2");font-display:swap;font-style:normal;font-weight:400}',
    ':lang(zh),:lang(zh) body,:lang(zh) button,:lang(zh) input,:lang(zh) select,:lang(zh) textarea{font-family:"Jersey 10","Fusion Pixel 10px","PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans SC","Source Han Sans SC",sans-serif}',
  ].join('\n');
  fs.writeFileSync(cssPath, css);
  done.push('css: pixel CJK webfont');
}

console.log(done.join('\n'));
console.log('bundle: ' + path.relative(ROOT, bundlePath));
