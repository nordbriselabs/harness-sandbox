import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mul } from './mul.mjs';

test('mul multiplies two numbers', () => {
  assert.equal(mul(3, 4), 12);
});

test('mul with zero is zero', () => {
  assert.equal(mul(7, 0), 0);
});

test('mul handles negative numbers', () => {
  assert.equal(mul(-2, 3), -6);
});
