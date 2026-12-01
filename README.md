# Idle Legends

Pixel-art idle RPG — play at **https://idle-legends.github.io** (installable app, works offline) or on [itch.io](https://techfirex333.itch.io/idle-legends).

This repository only hosts the built game for GitHub Pages. Art and music credits are in the game (Options → Credits).

## 简体中文 / Simplified Chinese (zh-CN)

The build now ships a complete Simplified Chinese language pack: **967 of 967 keys** translated
(the game's own i18n keys are the Portuguese source strings). Switch it in game under
**Opções → 中文**, or set `localStorage["idle-legends:lang"] = "zh"`. Chinese browsers are
detected automatically on first launch.

- `i18n/zh.json` — the language pack (`pt source key → zh-CN value`)
- `i18n/glossary.md` — terminology, do-not-translate list, punctuation rules
- `i18n/README.md` — how the built-in language system resolves keys
- `tools/patch-zh.cjs` — idempotent injector: re-applies the pack to a freshly built bundle

The bundle is a build artifact, so the pack is injected post-build. If upstream prefers to own it,
the cleanest change is to add `zh` as a fourth dictionary in the source project (register it in the
language list, the resolver map, and the stored/navigator language checks) — then `tools/patch-zh.cjs`
can be dropped.
