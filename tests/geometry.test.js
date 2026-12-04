import test from 'node:test';
import assert from 'node:assert/strict';
import {defaults,calculate,rabbetFor,parseDimension,formatDimension} from '../public/js/geometry.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`);
test('default cut list closes both mitered rectangles and seats the strainer',()=>{const c=calculate(defaults);assert.deepEqual(c.errors,[]);near(c.outerW,444.5);near(c.outerH,546.1);near(c.frameDepth,34.75);near(c.strainerW,425.45);for(const part of c.parts){near(part.long-part.short,2*(part.name.startsWith('Outer')?part.thickness:part.width));}near(c.strainerW,c.openingW+2*c.rabbetWidth);assert.equal(c.parts.reduce((sum,p)=>sum+p.qty,0),8);});
test('rabbet follows third-thickness cap with quarter-inch exception',()=>{near(rabbetFor(6.35),3.175);near(rabbetFor(9.525),3.175);near(rabbetFor(12.7),3.175);near(rabbetFor(8),8/3);near(rabbetFor(3),1);});
test('fractional inch parsing and rounding',()=>{near(parseDimension('1 3/8','in'),34.925);near(parseDimension('1/16','in'),1.5875);near(parseDimension('12.7','mm'),12.7);assert.equal(formatDimension(34.925,'in'),'1 3/8″');assert.equal(formatDimension(25.4*1.999,'in'),'2″');assert.ok(!Number.isFinite(parseDimension('1/0','in')));});
test('flush canvas supported and invalid support rejected',()=>{assert.deepEqual(calculate({...defaults,inset:0}).errors,[]);assert.ok(calculate({...defaults,strainerWidth:5}).errors.length);assert.ok(calculate({...defaults,width:NaN}).errors.length);assert.ok(calculate({...defaults,width:-1}).errors.length);});
