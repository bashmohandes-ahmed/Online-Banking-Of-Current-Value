// converter.js — pure currency conversion logic, shared by the page and tests.
// Rates are static reference values (units of EGP per 1 unit of currency),
// NOT live market rates. Update RATES by hand when they drift.
(function (root) {
  'use strict';

  var RATES = { USD: 50, EUR: 55, AED: 13, EGP: 1 };
  var CURRENCIES = Object.keys(RATES);

  function isSupported(code) {
    return Object.prototype.hasOwnProperty.call(RATES, code);
  }

  // Returns { ok: true, value } or { ok: false, error: 'amount'|'currency' }.
  function convert(amount, from, to) {
    if (!isSupported(from) || !isSupported(to)) {
      return { ok: false, error: 'currency' };
    }
    var value = Number(amount);
    if (!Number.isFinite(value) || value <= 0) {
      return { ok: false, error: 'amount' };
    }
    return { ok: true, value: (value * RATES[from]) / RATES[to] };
  }

  // EGP-per-unit rate for a pair, e.g. rateFor('USD','EGP') === 50.
  function rateFor(from, to) {
    if (!isSupported(from) || !isSupported(to)) return null;
    return RATES[from] / RATES[to];
  }

  var api = { RATES: RATES, CURRENCIES: CURRENCIES, convert: convert, rateFor: rateFor };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Converter = api;
})(typeof window !== 'undefined' ? window : globalThis);
