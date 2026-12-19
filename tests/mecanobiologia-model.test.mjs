import {test} from 'node:test';
import assert from 'node:assert/strict';
import model from '../assets/js/mecanobiologia-model.js';
test('RK4 respeita domínio sem clipping e inclui o horizonte',()=>{
 for(const S of [0,1])for(const G of [0,1])for(const R of [0,1]){
  const tr=model.simulate({S,G,R});assert.equal(tr.at(-1).t,60);
  assert.ok(tr.every(r=>r.N>=0&&r.N<=1&&r.F>=0&&r.F<=1&&Number.isFinite(r.N)&&Number.isFinite(r.F)));
 }
});
test('Convergência da solução com metade do passo',()=>{
 const p={S:.75,G:.9,R:.1},a=model.simulate(p,.25).at(-1),b=model.simulate(p,.125).at(-1);
 assert.ok(Math.abs(a.N-b.N)<1e-6&&Math.abs(a.F-b.F)<1e-6);
});
test('Resposta de superfície é uma escolha do modelo e inputs inválidos falham',()=>{
 const a=model.simulate({S:.75,G:.9,R:.1}).at(-1),b=model.simulate({S:.75,G:.1,R:.1}).at(-1);
 assert.ok(a.N>b.N&&a.F<b.F);assert.throws(()=>model.simulate({S:2,G:.9,R:.1}),RangeError);assert.throws(()=>model.simulate({S:0,G:0,R:0},0),RangeError);
});
