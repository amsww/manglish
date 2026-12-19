import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toMalayalam } from '../src/index.js';

const cases = [
  ['amma', 'അമ്മ'],
  ['ningaL enthu cheyyunnu', 'നിങ്ങൾ എന്തു ചെയ്യുന്നു'],
  ['ente amma', 'എന്റെ അമ്മ'],
  ['malayaaLam', 'മലയാളം'],
  ['daivam', 'ദൈവം'],
  ['avan', 'അവൻ'],
  ['avaL', 'അവൾ'],
  ['kaal', 'കാൽ'],
  ['avar', 'അവർ'],
  ['kEraLam', 'കേരളം'],
  ['nanni!', 'നന്നി!'],
  ['', ''],
];

for (const [input, expected] of cases) {
  test(`${JSON.stringify(input)} → ${expected}`, () => {
    assert.equal(toMalayalam(input), expected);
  });
}

test('rejects non-strings', () => {
  assert.throws(() => toMalayalam(42), TypeError);
});
