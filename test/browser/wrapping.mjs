/* global document */

import ui from '../../index.mjs';

function assertOutput(label, actual, expected) {
  if (actual !== expected) {
    throw new Error(
      `${label}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`,
    );
  }
}

const result = document.querySelector('#result');

try {
  const table = ui({width: 20});
  table.div({text: 'tall trees grow', width: 11}, {text: 'east', width: 9});
  assertOutput('columns', table.toString(), 'tall trees east\ngrow');

  const colored = ui({width: 6});
  colored.div('\x1b[32m四二六八\x1b[39m');
  assertOutput(
    'wide characters with ANSI styling',
    colored.toString(),
    '\x1b[32m四二六\x1b[39m\n\x1b[32m八\x1b[39m',
  );

  result.textContent = 'PASS: browser wrapping tests';
} catch (error) {
  result.textContent = `FAIL: ${error.message}`;
  throw error;
}
