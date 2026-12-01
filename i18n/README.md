# i18n — built-in language system

`zh.json` is the Simplified Chinese language pack. Keys follow the game's existing convention:
**the Portuguese source string is the key**, the value is the translation.

```js
const Us = [{id:"pt",name:"Português"},{id:"en",name:"English"},{id:"es",name:"Español"}];
const So = "idle-legends:lang";                    // localStorage key
const Ws = { pt: null, en: zs, es: Hs };           // pt:null → the key itself is displayed
function a(key, ...args) { /* {0} placeholder interpolation */ }
```

Adding a language therefore takes three things:

1. A full `key → translation` map (currently 967 / 967 for Chinese, no missing keys);
2. A chip in `Us` and the dictionary registered in `Ws`;
3. Recognition in the stored / `navigator.language` validation and the `intl` locale mapping.

Because this repository only hosts the built bundle, `tools/patch-zh.cjs` performs steps 2 and 3 on
the build output. **If upstream wants to own this long-term, the cleanest change is to add `zh.json`
as a fourth dictionary in the source project and touch the language list, the resolver map and the
language checks — after that this script can be dropped.**

Terminology and typography rules live in `glossary.md`.
