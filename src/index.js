// manglish — convert Manglish (Malayalam typed in English letters) to Malayalam script.

const VIRAMA = '\u0D4D'; // ്

// Independent vowel, vowel sign (used after a consonant)
const VOWELS = {
  a: ['അ', ''],
  aa: ['ആ', 'ാ'], A: ['ആ', 'ാ'],
  i: ['ഇ', 'ി'],
  ii: ['ഈ', 'ീ'], ee: ['ഈ', 'ീ'], I: ['ഈ', 'ീ'],
  u: ['ഉ', 'ു'],
  uu: ['ഊ', 'ൂ'], oo: ['ഊ', 'ൂ'], U: ['ഊ', 'ൂ'],
  e: ['എ', 'െ'],
  E: ['ഏ', 'േ'], ae: ['ഏ', 'േ'],
  ai: ['ഐ', 'ൈ'],
  o: ['ഒ', 'ൊ'],
  O: ['ഓ', 'ോ'],
  au: ['ഔ', 'ൗ'],
};

const CONSONANTS = {
  k: 'ക', kh: 'ഖ', g: 'ഗ', gh: 'ഘ',
  ng: 'ങ്ങ', nk: 'ങ്ക',
  ch: 'ച', chh: 'ഛ', j: 'ജ', jh: 'ഝ', nj: 'ഞ',
  t: 'ട', T: 'ട', Th: 'ഠ', D: 'ഡ', Dh: 'ഢ', N: 'ണ',
  th: 'ത', thh: 'ഥ', d: 'ദ', dh: 'ധ', n: 'ന',
  nt: 'ന്റ', nth: 'ന്ത',
  p: 'പ', ph: 'ഫ', f: 'ഫ', b: 'ബ', bh: 'ഭ', m: 'മ',
  y: 'യ', r: 'ര', R: 'റ', l: 'ല', L: 'ള',
  v: 'വ', w: 'വ', zh: 'ഴ',
  sh: 'ശ', S: 'ഷ', s: 'സ', h: 'ഹ',
  x: 'ക്സ', z: 'സ', q: 'ക', c: 'ക',
};

// Letters that take a special form at the end of a word
const WORD_END = {
  n: 'ൻ', N: 'ൺ', l: 'ൽ', L: 'ൾ', r: 'ർ', R: 'ർ', m: 'ം',
};

const byLength = (keys) => keys.sort((a, b) => b.length - a.length);
const VOWEL_KEYS = byLength(Object.keys(VOWELS));
const CONSONANT_KEYS = byLength(Object.keys(CONSONANTS));

function match(text, i, keys) {
  for (const key of keys) {
    if (text.startsWith(key, i)) return key;
  }
  // Fall back to lowercase so "Amma" still works at the start of a sentence
  const lower = text.toLowerCase();
  for (const key of keys) {
    if (key === key.toLowerCase() && lower.startsWith(key, i)) return key;
  }
  return null;
}

/**
 * Transliterate Manglish text to Malayalam script.
 * @param {string} text
 * @returns {string}
 */
export function toMalayalam(text) {
  if (typeof text !== 'string') throw new TypeError('toMalayalam expects a string');

  let out = '';
  let pending = null; // consonant key waiting for a vowel

  const finishConsonant = (atWordEnd) => {
    if (pending === null) return;
    if (atWordEnd && WORD_END[pending]) {
      out = out.slice(0, -CONSONANTS[pending].length) + WORD_END[pending];
    } else {
      out += VIRAMA;
    }
    pending = null;
  };

  let i = 0;
  while (i < text.length) {
    const c = match(text, i, CONSONANT_KEYS);
    if (c) {
      finishConsonant(false);
      out += CONSONANTS[c];
      pending = c;
      i += c.length;
      continue;
    }

    const v = match(text, i, VOWEL_KEYS);
    if (v) {
      const [independent, sign] = VOWELS[v];
      out += pending !== null ? sign : independent;
      pending = null;
      i += v.length;
      continue;
    }

    // Anything else (space, punctuation, digits, existing Malayalam) passes through
    finishConsonant(true);
    out += text[i];
    i += 1;
  }
  finishConsonant(true);
  return out;
}

export default toMalayalam;
