# i18n — 简体中文语言包（zh-CN）

`zh.json` 是 Idle Legends 的中文语言包，**键是葡萄牙语原文**，与游戏内置语言系统一致：

```js
const Us = [{id:"pt",name:"Português"},{id:"en",name:"English"},{id:"es",name:"Español"}];
const So = "idle-legends:lang";                       // localStorage key
const Ws = { pt: null, en: zs, es: Hs };              // pt:null → 直接显示 key 本身
function a(key, ...args) { /* {0} 占位符插值 */ }
```

因此新增一门语言只需要三件事：

1. 在该文件里给出 `key → 译文` 全量映射（当前 967 / 967，无缺键）；
2. 在 `Us` 里加语言芯片，在 `Ws` 里挂上词典；
3. 语言校验（`localStorage` 与 `navigator.language` 回退）与 `intl` locale 映射里认这门语言。

本仓库发布的是构建产物，所以 `tools/patch-zh.cjs` 负责在第 2、3 步上打补丁。
**上游若愿意长期维护，最干净的做法是把 `zh.json` 直接作为源工程里的第 4 个语言包，
然后改 `Us`/`Ws`/`Ks()` 三处，本脚本即可退役。**

术语与排版约定见 `glossary.md`。
