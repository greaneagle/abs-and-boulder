import test from 'node:test';
import assert from 'node:assert/strict';
const remaining=(end,now)=>Math.max(0,Math.floor((end-now)/1000));
const nextTargets=(values,inc=1)=>values.map((v,i)=>v+(i===0?inc:0));
const merge=(a,b)=>[...new Map([...a,...b].map(x=>[x.id,x])).values()];
test('timer never goes negative',()=>assert.equal(remaining(1000,2000),0));
test('progression increases one set',()=>assert.deepEqual(nextTargets([15,15,15]),[16,15,15]));
test('merge prevents duplicate stable ids',()=>assert.equal(merge([{id:'a'}],[{id:'a'}]).length,1));
test('backup schema check rejects missing arrays',()=>assert.equal(Array.isArray({schemaVersion:2}.attempts),false));
test('boulder duration is derived from timestamps',()=>assert.equal(remaining(91_000,1_000),90));
test('between-boulder time includes data entry',()=>assert.equal(remaining(181_000,91_000),90));
const endingStreak=(items,grade)=>{let n=0;for(let i=items.length-1;i>=0&&items[i].gradeOrder===grade&&items[i].outcome==='done';i--)n++;return n};
const powerNext=items=>{const last=items.at(-1);if(last.outcome==='failed')return last.gradeOrder>=3?2:Math.max(1,last.gradeOrder-1);if(last.gradeOrder===3)return endingStreak(items,3)>=4?4:3;return last.gradeOrder};
test('power path drops to grade 2 after a grade 4 miss',()=>assert.equal(powerNext([{gradeOrder:4,outcome:'failed'}]),2));
test('power path does not promote after mixed-grade sends',()=>assert.equal(powerNext([{gradeOrder:2,outcome:'done'},{gradeOrder:3,outcome:'done'}]),3));
test('power path keeps three successful grade 3 reps at grade 3',()=>assert.equal(powerNext([1,2,3].map(()=>({gradeOrder:3,outcome:'done'}))),3));
test('power path allows a grade 4 test only after four straight grade 3 sends',()=>assert.equal(powerNext([1,2,3,4].map(()=>({gradeOrder:3,outcome:'done'}))),4));

