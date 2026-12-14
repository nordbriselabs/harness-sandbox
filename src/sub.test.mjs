import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sub } from './sub.mjs';

test('sub subtracts the second number from the first', () => {
  assert.equal(sub(5, 3), 2);
});

test('sub can produce negative results', () => {
  assert.equal(sub(3, 5), -2);
});
