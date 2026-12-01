# Glossary — Idle Legends (Simplified Chinese)

> Translator-facing sheet, written in Chinese because it maps Portuguese source strings to Chinese
> terms. `i18n/zh.json` is the machine-readable source of truth: every key is the **Portuguese
> source string** (the built-in `pt` dictionary resolves to the key itself), values are the
> translations. Section 1 = do not translate, Section 2 = canonical translations, Section 3 =
> punctuation and layout.

## 1 / 2 / 3 — 术语约定

权威来源：`i18n/zh.json` 的 key 一律是**葡萄牙语原文**（游戏内置 pt 字典即回退键），译文只改 value。

## 绝对保留原文
- 品牌与标题：`Idle Legends`、`IDLE LEGENDS`（Logo 图片与标题文本）
- 作者、艺术家、字体、许可名：LuizMelo、Kenney、Foozle、tiopalada、ansimuz、dustdfg、karsiori、Admurin、Clembod、Kronovi、Idylwild、Aim Studios、Stealthix、RandomMind、cynicmusic、TinyWorlds、qubodup、Jersey 10、SIL OFL、CC0
- 货币与平台：`US$ 1,99`、itch.io、PayPal
- 大数单位与数值符号：K / M / B、`{0}` 占位符、`%`、`×`
- 单位缩写（保留英文习惯）：EXP、/s

## 必译统一表
| 葡萄牙语 | 中文 | 备注 |
|---|---|---|
| Guerreiro / Mago / Patrulheira / Assassino / Paladino | 战士 / 法师 / 游侠 / 刺客 / 圣骑士 | 五职业 |
| Força / Agilidade / Intelecto / Vitalidade | 力量 / 敏捷 / 智力 / 体力 | 属性全称 |
| FOR / AGI / INT / VIT / DEF / RES | 力 / 敏 / 智 / 体 / 防 / 抗 | 属性缩写，单字避免与全称重复 |
| Comum / Incomum / Raro / Épico / Lendário / Mítico / Divino | 普通 / 优秀 / 稀有 / 史诗 / 传说 / 神话 / 神格 | 品质七档 |
| Abismo / andar | 深渊 / 层 | |
| Renascer / Renascimento | 转生 | 核心循环 |
| Almas / Altar das Almas | 灵魂 / 灵魂祭坛 | |
| Fragmentos Abissais / Relíquias | 深渊碎片 / 遗物 | 深渊商店货币与永久加成 |
| Dano Crítico / Crítico | 暴击伤害 / 暴击 | |
| Vel. Ataque / Recarga | 攻击速度 / 冷却 | |
| Atordoamento / Resistência a Controle | 眩晕 / 控制抗性 | |
| Guarda-roupa / Visuais | 衣橱 / 外观 | |
| Moldura / Mascote / Aura / Efeito / Título | 边框 / 宠物 / 光环 / 特效 / 称号 | 外观五类 |
| Pontuação de Lenda | 传说评分 | 排行榜分数 |
| Vila de Pedraverde | 绿石村 | 城镇名 |
| Arauto da Morte / Azgaroth | 死亡先锋 / 阿兹加罗斯 | 首领名 |

## 标点与排版
- 中文全角标点；原文中的 `·`、`×`、`—` 保留原样。
- 原文 `{0}` 等占位符与 HTML 标签（`<b>`、`<span class="pill">`）原样保留，仅调整语序。
- 工具名/面板名用两字或三字：物品、地图、技能、转生、排行榜、设置、衣橱。
