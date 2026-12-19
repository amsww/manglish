# manglish

Convert **Manglish** (Malayalam typed in English letters) to **Malayalam script**. Tiny, zero dependencies, works in Node and the browser.

```
ningaL enthu cheyyunnu  →  നിങ്ങൾ എന്തു ചെയ്യുന്നു
```

## Install

```bash
npm install manglish
```

## Usage

```js
import { toMalayalam } from 'manglish';

toMalayalam('ente amma');   // എന്റെ അമ്മ
toMalayalam('malayaaLam');  // മലയാളം
```

### Command line

```bash
npx manglish ningaL enthu cheyyunnu
echo "ente naadu kEraLam" | npx manglish
```

## Typing guide

Capital letters change the sound, so case matters.

| Type | Get | Type | Get | Type | Get |
|---|---|---|---|---|---|
| a | അ | aa / A | ആ | i | ഇ |
| ii / ee / I | ഈ | u | ഉ | uu / oo / U | ഊ |
| e | എ | E / ae | ഏ | ai | ഐ |
| o | ഒ | O | ഓ | au | ഔ |
| k | ക | g | ഗ | ng | ങ്ങ |
| ch | ച | j | ജ | nj | ഞ |
| t / T | ട | D | ഡ | N | ണ |
| th | ത | d | ദ | dh | ധ |
| n | ന | nt | ന്റ | p | പ |
| b | ബ | m | മ | y | യ |
| r | ര | R | റ | l | ല |
| L | ള | v / w | വ | zh | ഴ |
| sh | ശ | S | ഷ | s | സ |
| h | ഹ | f / ph | ഫ | x | ക്സ |

Words ending in `n`, `N`, `l`, `L`, `r`, `R` get the chillu form (ൻ ൺ ൽ ൾ ർ), and a final `m` becomes ം.

## Known limitations (help wanted!)

This is an early, rule-based version. Real Manglish is ambiguous:

- `d` is used for both ദ (*daivam*) and ട (*veedu*). Right now it always gives ദ.
- Lowercase `l` / `n` at word end can't tell ൽ from ൾ, or ൻ from ൺ.
- No dictionary yet, so common words aren't auto-corrected.

Ideas and pull requests are very welcome. See [Contributing](#contributing).

## Roadmap

- [ ] Dictionary of common words to fix ambiguous spellings
- [ ] Malayalam → Manglish (reverse)
- [ ] Live demo page on GitHub Pages
- [ ] Browser extension / input-box helper

## Contributing

```bash
git clone https://github.com/amsww/manglish.git
cd manglish
npm test
```

Add a test case in `test/index.test.js` for any word that converts wrongly, then fix the rule in `src/index.js`.

## License

MIT
