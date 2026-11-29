import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const file = new URL('../simuladores/egcx-icfep.html', import.meta.url);
const html = readFileSync(file, 'utf8');
const model = html.match(/<script id="ode-model">([\s\S]*?)<\/script>/)[1];
const { scenarios, derivative, simulate, passiveTension } = runInNewContext(
  model + '\n;({ scenarios, derivative, simulate, passiveTension })'
);

test('cenários respeitam o domínio e convergem ao refinar o passo', () => {
  for (const s of scenarios) {
    const curve = simulate(s.values);
    const fine = simulate(s.values, 1200);
    curve.forEach((state, i) => {
      state.forEach((v, j) => {
        assert.ok(Number.isFinite(v) && v >= 0);
        assert.ok(Math.abs(v - fine[2*i][j]) < 1e-5);
      });
      assert.ok(state[4] <= 1);
    });
  }
});

test('ODQ preserva NO e superóxido e reduz a entrada via sGC', () => {
  const [control, , odq] = scenarios.map(s => simulate(s.values).at(-1));
  assert.equal(control[0], odq[0]);
  assert.equal(control[1], odq[1]);
  assert.ok(odq[2] < control[2]);
  const blocked = [1, 1, .1, 1, .2, 0];
  assert.equal(derivative([1, 0, 0, 0, 0], blocked)[2], .1);
});

test('o resgate aumenta PKG e reduz parcialmente a tensão a t = 15', () => {
  const [control, degraded, , rescue] = scenarios.map(s => simulate(s.values).at(-1));
  assert.deepEqual(rescue.slice(0, 3), degraded.slice(0, 3));
  assert.ok(rescue[3] > degraded[3] && rescue[4] > degraded[4]);
  assert.ok(passiveTension(control) < passiveTension(rescue));
  assert.ok(passiveTension(rescue) < passiveTension(degraded));
});
