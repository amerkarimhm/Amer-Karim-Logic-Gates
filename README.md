# Amer Karim - Logic Gates

The logic gates of the physics and electronics course as a working page: the truth table of each gate, the
output for the inputs you choose, which gate a given output column belongs to, and the half adder and full
adder built from gates.

Every number and every 0 or 1 on the page comes from `lib.js`, the same file the test suite runs.

## What it does

- **One gate, one answer**: AND, OR, NOT, NAND, NOR and XOR with the Arabic name, the symbol and the
  expression (`A · B`, `A ⊕ B`), and the output for the inputs you pick.
- **Truth tables**: every gate's full table, counting up in binary so the rows come in the order the book
  writes them, with NOT shown as its two rows.
- **Which gate is this?**: give the output column and it names the gate whose table matches exactly, and
  says so plainly when no gate matches.
- **The adders**: a half adder (sum is XOR, carry is AND) and a full adder (two half adders and an OR),
  so the two-bit addition the syllabus asks for can be checked bit by bit.
- Inputs can be written as `1`/`0`, `true`/`false` or booleans; a wrong number of inputs or a value that
  is not a bit is refused with a clear message.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`. One test loads the file in a bare context with no module and asserts the global the page
calls exists.

## Files

- `lib.js` - the gates, the tables, the identification and the adders, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/logic-gates.test.mjs` - the suite.

## License

MIT, Amer Karim.