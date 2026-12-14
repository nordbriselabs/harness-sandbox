const OPERATORS = new Set(['+', '-', '*', '/']);
const PARENS = new Set(['(', ')']);
const NUMBER = /\d+(?:\.\d+)?/y;
const WHITESPACE = /\s/;

/**
 * Splits an arithmetic expression into tokens.
 *
 * Each token is `{ type, value, position }` where `type` is `'number'`,
 * `'operator'` or `'paren'`, and `position` is the 0-based index in `input`.
 * Throws a `SyntaxError` with a `position` property on an unknown character.
 *
 * @param {string} input
 * @returns {{ type: 'number' | 'operator' | 'paren', value: number | string, position: number }[]}
 */
export function tokenize(input) {
  if (typeof input !== 'string') {
    throw new TypeError('tokenize expects a string');
  }

  const tokens = [];
  let i = 0;
  while (i < input.length) {
    const ch = input[i];

    if (WHITESPACE.test(ch)) {
      i += 1;
      continue;
    }

    if (OPERATORS.has(ch)) {
      tokens.push({ type: 'operator', value: ch, position: i });
      i += 1;
      continue;
    }

    if (PARENS.has(ch)) {
      tokens.push({ type: 'paren', value: ch, position: i });
      i += 1;
      continue;
    }

    NUMBER.lastIndex = i;
    const match = NUMBER.exec(input);
    if (match) {
      tokens.push({ type: 'number', value: Number(match[0]), position: i });
      i += match[0].length;
      continue;
    }

    const error = new SyntaxError(`Unexpected character "${ch}" at position ${i}`);
    error.position = i;
    throw error;
  }
  return tokens;
}
