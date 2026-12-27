import {test} from 'node:test';
import assert from 'node:assert/strict';
import {timeline} from '../scripts/donate/frame-timeline.mjs';

function uint(value) {
  const bytes=[];
  while (value>=128) {
    bytes.push(value%128+128);
    value=Math.floor(value/128);
  }
  return Buffer.from([...bytes,value]);
}

const join=(...parts)=>Buffer.concat(parts);
function field(id,value) {
  if (typeof value==='number') return join(uint(id*8),uint(value));
  const data=Buffer.from(value);
  return join(uint(id*8+2),uint(data.length),data);
}
const clock=(id,ms)=>field(1,join(field(1,id),field(2,ms*1e6)));
const clocks=field(1,field(6,join(clock(1,1200),clock(6,200))));
const frame=(kind,t,...parts)=>field(1,join(field(8,t*1e6),field(76,field(kind,join(...parts)))));
const surface=(t,id,status,name='com.android.chrome/ChromeChildSurface#1')=>
  frame(4,t,field(3,id),field(5,name),field(6,status),field(11,1));
const display=(id,cookie)=>frame(2,8,field(1,cookie),field(2,id),field(4,1));
const end=(t,cookie)=>frame(5,t,field(1,cookie));

test('only matched display ends count, including late frames and no duplicate tokens',()=>{
  const bytes=join(clocks,surface(1,200,1),surface(2,200,2),surface(3,201,4),
    surface(4,202,1,'StatusBar'),surface(5,203,1),display(200,1024),display(201,1025),
    display(202,1026),end(27,1025),end(30,1026),end(20,1024));
  assert.deepEqual(timeline(bytes,990),{shown:[30],dropped:[13]});
  assert.throws(()=>timeline(bytes.subarray(0,-1),990),/Truncated/);
  assert.throws(()=>timeline(join(bytes,surface(7,200,1,'com.android.chrome/ChromeChildSurface#2')),990),/ambiguous/);
  assert.throws(()=>timeline(clocks,990),/ambiguous/);
});
