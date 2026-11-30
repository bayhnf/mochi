const {test}=require('node:test');const assert=require('node:assert/strict');
const {keyActivity,validActivity}=require('../app/activity.cjs');
test('letters map to correct hands without retaining key identity',()=>{assert.deepEqual(keyActivity(30),{type:'key',hand:'left'});assert.deepEqual(keyActivity(36),{type:'key',hand:'right'});for(let i=0;i<65536;i++){const a=keyActivity(i);assert.deepEqual(Object.keys(a),['type','hand']);assert.ok(validActivity(a));}});
test('only recognized animation messages are accepted',()=>{for(const a of [null,{}, {type:'key',hand:'x'},{type:'text',text:'secret'}])assert.equal(validActivity(a),false);for(const type of ['click','scroll','move'])assert.equal(validActivity({type}),true);});
