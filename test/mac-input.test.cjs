const {test}=require('node:test');const assert=require('node:assert/strict');const {EventEmitter}=require('node:events');
const {createMacInput,permissionAction}=require('../app/mac-input.cjs');
test('permission grant resumes input; revocation stops; pause wins',()=>{assert.equal(permissionAction({trusted:false,active:false,paused:false}),'permission');assert.equal(permissionAction({trusted:true,active:false,paused:false}),'start');assert.equal(permissionAction({trusted:false,active:true,paused:false}),'stop');assert.equal(permissionAction({trusted:true,active:false,paused:true}),'none');});
test('restart never duplicates listeners and does not emit key contents',()=>{const hook=new EventEmitter();hook.start=()=>{};hook.stop=()=>{};const messages=[];const adapter=createMacInput(hook,a=>messages.push(a));adapter.start();adapter.start();hook.emit('keydown',{keycode:30,key:'private'});assert.deepEqual(messages,[{type:'key',hand:'left'}]);adapter.stop();hook.emit('keydown',{keycode:30});assert.equal(messages.length,1);adapter.start();hook.emit('keydown',{keycode:36});assert.equal(messages.length,2);adapter.stop();assert.equal(hook.listenerCount('keydown'),0);});
test('failed startup removes handlers so retry is safe',()=>{const hook=new EventEmitter();hook.start=()=>{throw Error('denied')};hook.stop=()=>{};const adapter=createMacInput(hook,()=>{});assert.throws(()=>adapter.start());assert.equal(hook.listenerCount('keydown'),0);});

test('modifier flags reconcile dropped keyups across subsequent events',()=>{
  const hook=new EventEmitter();hook.start=()=>{};hook.stop=()=>{};
  const messages=[];
  const adapter=createMacInput(hook,a=>messages.push(a),{preciseKeys:true});
  adapter.start();
  hook.emit('keydown',{keycode:42,shiftKey:true});
  hook.emit('mousedown',{button:1,shiftKey:false});
  assert.deepEqual(messages,[
    {type:'key',hand:'left',code:'ShiftLeft'},
    {type:'keyup',hand:'left',code:'ShiftLeft'},
    {type:'click',button:'left'},
  ]);
  messages.length=0;
  hook.emit('keydown',{keycode:42,shiftKey:true});
  hook.emit('keydown',{keycode:54,shiftKey:true});
  hook.emit('keyup',{keycode:54,shiftKey:false});
  assert.deepEqual(messages,[
    {type:'key',hand:'left',code:'ShiftLeft'},
    {type:'key',hand:'right',code:'ShiftRight'},
    {type:'keyup',hand:'right',code:'ShiftRight'},
    {type:'keyup',hand:'left',code:'ShiftLeft'},
  ]);
  adapter.stop();
});

test('keys pressed before enabling privacy mode still emit keyup when released',()=>{
  const hook=new EventEmitter();hook.start=()=>{};hook.stop=()=>{};
  let privacy=false;
  const messages=[];
  const adapter=createMacInput(hook,a=>messages.push(a),{preciseKeys:true,isPrivacy:()=>privacy});
  adapter.start();
  hook.emit('keydown',{keycode:42,shiftKey:true});
  privacy=true;
  hook.emit('keyup',{keycode:42,shiftKey:false});
  assert.deepEqual(messages,[
    {type:'key',hand:'left',code:'ShiftLeft'},
    {type:'keyup',hand:'left',code:'ShiftLeft'},
  ]);
  adapter.stop();
});
