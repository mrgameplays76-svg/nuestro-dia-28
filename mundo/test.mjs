import assert from 'node:assert/strict'
import {layout,valid,combine} from './game.js'
const a=layout(),b=layout()
Object.assign(a,{rev:1,wall:1,clocks:Array(11).fill(0)})
Object.assign(b,{rev:1,author:1,floor:2,clocks:Array(11).fill(0)})
a.clocks[0]=2
b.clocks[1]=3
const room=combine(a,b)
assert.deepEqual(room,combine(b,a))
assert.equal(room.wall,1)
assert.equal(room.floor,2)
assert.equal(combine(room,a),room)
for(const [i,r] of [a,b].entries()){
 r.items[i]={x:3,y:3,dir:2}
 r.clocks[i+2]=2+i
}
assert(valid(a)&&valid(b))
const clash=combine(a,b)
assert(valid(clash))
assert.deepEqual(clash,combine(b,a))
assert.equal(clash.items[0].x,0)
assert.equal(clash.items[1].x,3)
assert.equal(combine(clash,b),clash)
assert.equal(combine(room,{...b,clocks:[-1]}),room)
assert.equal(combine(room,{...b,pet:{kind:4}}),room)
assert.equal(combine(room,layout()),room)
console.log('Sincronización de la cabaña OK')
