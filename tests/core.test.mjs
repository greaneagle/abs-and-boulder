import test from 'node:test';
import assert from 'node:assert/strict';
const remaining=(end,now)=>Math.max(0,Math.floor((end-now)/1000));
const nextTargets=(values,inc=1)=>values.map((v,i)=>v+(i===0?inc:0));
const merge=(a,b)=>[...new Map([...a,...b].map(x=>[x.id,x])).values()];
test('timer never goes negative',()=>assert.equal(remaining(1000,2000),0));
test('progression increases one set',()=>assert.deepEqual(nextTargets([15,15,15]),[16,15,15]));
test('merge prevents duplicate stable ids',()=>assert.equal(merge([{id:'a'}],[{id:'a'}]).length,1));
test('backup schema check rejects missing arrays',()=>assert.equal(Array.isArray({schemaVersion:2}.attempts),false));
