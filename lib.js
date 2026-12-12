// Amer Karim Logic Gates - truth tables, gate evaluation and the adders built from them (no DOM)
(function (root) {
  'use strict';

  var GATES = {
    AND:  { ar: 'و', symbol: '·', inputs: 2, expression: 'A · B',
            fn: function (a, b) { return a && b; } },
    OR:   { ar: 'أو', symbol: '+', inputs: 2, expression: 'A + B',
            fn: function (a, b) { return a || b; } },
    NOT:  { ar: 'نفي', symbol: '¬', inputs: 1, expression: '¬A',
            fn: function (a) { return !a; } },
    NAND: { ar: 'ليس و', symbol: '↑', inputs: 2, expression: '¬(A · B)',
            fn: function (a, b) { return !(a && b); } },
    NOR:  { ar: 'ليس أو', symbol: '↓', inputs: 2, expression: '¬(A + B)',
            fn: function (a, b) { return !(a || b); } },
    XOR:  { ar: 'أو الحصرية', symbol: '⊕', inputs: 2, expression: 'A ⊕ B',
            fn: function (a, b) { return Boolean(a) !== Boolean(b); } }
  };

  function gateOf(name) {
    var key = String(name === undefined || name === null ? '' : name).trim().toUpperCase();
    if (!GATES[key]) throw new Error('بوابة غير معروفة: ' + name + ' (المتاح: ' + Object.keys(GATES).join(', ') + ')');
    return { name: key, gate: GATES[key] };
  }

  function bits(values, expected) {
    if (!Array.isArray(values)) throw new Error('المدخلات لازم تكون قائمة');
    if (values.length !== expected) throw new Error('البوابة دي بتاخد ' + expected + ' مدخل');
    return values.map(function (v) {
      if (v === true || v === 1 || v === '1' || v === 'true') return true;
      if (v === false || v === 0 || v === '0' || v === 'false') return false;
      throw new Error('المدخل لازم يكون 0 أو 1، مش ' + v);
    });
  }

  // The output of one gate for the inputs given.
  function evaluate(name, values) {
    var g = gateOf(name);
    var v = bits(values, g.gate.inputs);
    return g.gate.fn.apply(null, v);
  }

  // Every row of the truth table, counting up in binary so the order is the book's order.
  function truthTable(name) {
    var g = gateOf(name);
    var n = g.gate.inputs;
    var rows = [];
    for (var i = 0; i < Math.pow(2, n); i++) {
      var ins = [];
      for (var b = n - 1; b >= 0; b--) ins.push(Boolean(i & (1 << b)));
      rows.push({ inputs: ins, out: g.gate.fn.apply(null, ins) });
    }
    return rows;
  }

  // The gate whose truth table is exactly this column, which is how "which gate is this?" is answered.
  function identify(column) {
    if (!Array.isArray(column)) throw new Error('اكتب عمود الناتج كقائمة');
    var wanted = column.map(function (v) { return bits([v], 1)[0]; });
    var hits = [];
    Object.keys(GATES).forEach(function (k) {
      var rows = truthTable(k);
      if (rows.length !== wanted.length) return;
      var same = rows.every(function (r, i) { return r.out === wanted[i]; });
      if (same) hits.push(k);
    });
    if (hits.length === 0) throw new Error('مفيش بوابة ناتجها بالشكل ده');
    return hits;
  }

  // Half adder: two bits in, sum and carry out. Sum is XOR, carry is AND.
  function halfAdder(a, b) {
    var v = bits([a, b], 2);
    return { sum: GATES.XOR.fn(v[0], v[1]), carry: GATES.AND.fn(v[0], v[1]) };
  }

  // Full adder: two bits plus a carry in. Two half adders and an OR, which is the circuit the book draws.
  function fullAdder(a, b, carryIn) {
    var v = bits([a, b, carryIn], 3);
    var first = halfAdder(v[0], v[1]);
    var second = halfAdder(first.sum, v[2]);
    return { sum: second.sum, carry: GATES.OR.fn(first.carry, second.carry) };
  }

  function describe(name) {
    var g = gateOf(name);
    return { name: g.name, ar: g.gate.ar, symbol: g.gate.symbol, inputs: g.gate.inputs, expression: g.gate.expression };
  }

  var api = {
    GATES: GATES,
    evaluate: evaluate,
    truthTable: truthTable,
    identify: identify,
    halfAdder: halfAdder,
    fullAdder: fullAdder,
    describe: describe
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.LogicGates = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);