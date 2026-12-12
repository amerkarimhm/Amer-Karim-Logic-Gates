import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const G = require("../lib.js");

test("the truth table of every two-input gate", () => {
  const out = (name) => G.truthTable(name).map((r) => r.out ? 1 : 0).join("");
  assert.equal(out("AND"), "0001");
  assert.equal(out("OR"), "0111");
  assert.equal(out("NAND"), "1110");
  assert.equal(out("NOR"), "1000");
  assert.equal(out("XOR"), "0110");
  assert.equal(out("NOT"), "10"); // NOT: not 0 is 1, not 1 is 0
});

test("the rows count up in binary, so the first row is all zeros", () => {
  const rows = G.truthTable("AND");
  assert.equal(rows.length, 4);
  assert.deepEqual(rows[0].inputs, [false, false]);
  assert.deepEqual(rows[3].inputs, [true, true]);
  assert.equal(rows[3].out, true);
});

test("evaluating one gate, with 1 and 0 taken as booleans", () => {
  assert.equal(G.evaluate("AND", [1, 0]), false);
  assert.equal(G.evaluate("or", ["1", "0"]), true);
  assert.equal(G.evaluate("NOT", [0]), true);
  assert.equal(G.evaluate("XOR", [true, true]), false);
  assert.equal(G.evaluate("NAND", [1, 1]), false);
});

test("wrong inputs are refused", () => {
  assert.throws(() => G.evaluate("AND", [1]), /بتاخد 2/);
  assert.throws(() => G.evaluate("NOT", [1, 1]), /بتاخد 1/);
  assert.throws(() => G.evaluate("XOR", [1, 2]), /0 أو 1/);
  assert.throws(() => G.evaluate("IMPLIES", [1, 1]), /بوابة غير معروفة/);
  assert.throws(() => G.evaluate("AND", "10"), /قائمة/);
});

test("the half adder and the full adder", () => {
  assert.deepEqual(G.halfAdder(0, 0), { sum: false, carry: false });
  assert.deepEqual(G.halfAdder(1, 0), { sum: true, carry: false });
  assert.deepEqual(G.halfAdder(1, 1), { sum: false, carry: true });
  assert.deepEqual(G.fullAdder(1, 1, 0), { sum: false, carry: true });
  assert.deepEqual(G.fullAdder(1, 1, 1), { sum: true, carry: true });
  assert.deepEqual(G.fullAdder(0, 0, 1), { sum: true, carry: false });
});

test("naming the gate from its output column", () => {
  assert.deepEqual(G.identify([0, 0, 0, 1]), ["AND"]);
  assert.deepEqual(G.identify([0, 1, 1, 1]), ["OR"]);
  assert.deepEqual(G.identify([0, 1, 1, 0]), ["XOR"]);
  assert.deepEqual(G.identify([1, 0]), ["NOT"]);
  assert.throws(() => G.identify([1, 1, 1, 1]), /مفيش بوابة/);
});

test("every gate is described completely", () => {
  for (const name of Object.keys(G.GATES)) {
    const d = G.describe(name);
    assert.ok(d.ar && d.symbol && d.expression, `${name} has an Arabic name, a symbol and an expression`);
    assert.ok(d.inputs === 1 || d.inputs === 2, `${name} takes one or two inputs`);
    assert.equal(G.truthTable(name).length, Math.pow(2, d.inputs), `${name} has a full table`);
  }
});

test("the file defines the global the page calls, with no module in sight", () => {
  const source = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const context = vm.createContext({});
  vm.runInContext(source, context);
  assert.equal(typeof context.LogicGates, "object");
  assert.equal(context.LogicGates.evaluate("XOR", [1, 1]), false);
});