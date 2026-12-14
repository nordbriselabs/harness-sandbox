import { test } from 'node:test';
import assert from 'node:assert/strict';
import { div } from './div.mjs';

test('div divides the first number by the second', () => {
  assert.equal(div(12, 4), 3);
});

test('div returns fractional results', () => {
  assert.equal(div(1, 4), 0.25);
});

test('div by zero throws a RangeError instead of returning Infinity', () => {
  assert.throws(() => div(1, 0), { name: 'RangeError', message: 'Division by zero' });
});

test('div of zero by zero also throws', () => {
  assert.throws(() => div(0, 0), { name: 'RangeError', message: 'Division by zero' });
});

test('div by negative zero throws', () => {
  assert.throws(() => div(1, -0), { name: 'RangeError', message: 'Division by zero' });
});
