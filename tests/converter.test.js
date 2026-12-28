// Run: node --test tests/converter.test.js
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const Converter = require('../js/converter.js');

test('converts through EGP as the pivot', () => {
  assert.equal(Converter.convert(100, 'USD', 'EGP').value, 5000);
  assert.equal(Converter.convert(5000, 'EGP', 'USD').value, 100);
  assert.equal(Converter.convert(55, 'EUR', 'USD').value, 60.5);
});

test('same-currency conversion is identity', () => {
  assert.equal(Converter.convert(42, 'AED', 'AED').value, 42);
});

test('rejects zero, negative, empty and non-finite amounts', () => {
  for (const bad of [0, -5, '', 'abc', Infinity, NaN, null]) {
    assert.equal(Converter.convert(bad, 'USD', 'EGP').ok, false, String(bad));
  }
});

test('rejects unsupported currencies', () => {
  assert.deepEqual(Converter.convert(10, 'GBP', 'EGP'),
    { ok: false, error: 'currency' });
  assert.equal(Converter.rateFor('USD', 'XXX'), null);
});

test('round trip returns the original amount', () => {
  const there = Converter.convert(123.45, 'EUR', 'AED').value;
  const back = Converter.convert(there, 'AED', 'EUR').value;
  assert.ok(Math.abs(back - 123.45) < 1e-9);
});

test('every listed currency has a positive rate', () => {
  for (const code of Converter.CURRENCIES) {
    assert.ok(Converter.RATES[code] > 0, code);
  }
});
