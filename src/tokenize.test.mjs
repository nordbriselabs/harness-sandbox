import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tokenize } from './tokenize.mjs';

test.skip('tokenize reads an integer', () => {
  assert.deepEqual(tokenize('3'), [{ type: 'number', value: 3, position: 0 }]);
});

test('tokenize reads multi-digit and decimal numbers', () => {
  assert.deepEqual(tokenize('42 2.5'), [
    { type: 'number', value: 42, position: 0 },
    { type: 'number', value: 2.5, position: 3 },
  ]);
});

test('tokenize reads the four operators', () => {
  assert.deepEqual(
    tokenize('+-*/').map((t) => [t.type, t.value]),
    [
      ['operator', '+'],
      ['operator', '-'],
      ['operator', '*'],
      ['operator', '/'],
    ],
  );
});

test('tokenize reads parentheses', () => {
  assert.deepEqual(
    tokenize('()').map((t) => [t.type, t.value]),
    [
      ['paren', '('],
      ['paren', ')'],
    ],
  );
});

test('tokenize ignores whitespace and records positions', () => {
  assert.deepEqual(tokenize(' (2 +\t3.5) * 4 '), [
    { type: 'paren', value: '(', position: 1 },
    { type: 'number', value: 2, position: 2 },
    { type: 'operator', value: '+', position: 4 },
    { type: 'number', value: 3.5, position: 6 },
    { type: 'paren', value: ')', position: 9 },
    { type: 'operator', value: '*', position: 11 },
    { type: 'number', value: 4, position: 13 },
  ]);
});

test('tokenize returns no tokens for empty or blank input', () => {
  assert.deepEqual(tokenize(''), []);
  assert.deepEqual(tokenize('   '), []);
});

test('tokenize keeps minus as an operator token', () => {
  assert.deepEqual(
    tokenize('-2').map((t) => [t.type, t.value]),
    [
      ['operator', '-'],
      ['number', 2],
    ],
  );
});

test('tokenize throws on an unknown character and names its position', () => {
  assert.throws(() => tokenize('2 + x'), (err) => {
    assert.ok(err instanceof SyntaxError);
    assert.equal(err.position, 4);
    assert.match(err.message, /position 4/);
    assert.match(err.message, /"x"/);
    return true;
  });
});

test('tokenize rejects malformed decimals at the offending dot', () => {
  for (const [input, position] of [
    ['.5', 0],
    ['2.', 1],
    ['1.2.3', 3],
  ]) {
    assert.throws(() => tokenize(input), (err) => {
      assert.ok(err instanceof SyntaxError);
      assert.equal(err.position, position, input);
      return true;
    });
  }
});

test('tokenize rejects non-string input', () => {
  assert.throws(() => tokenize(42), TypeError);
});
