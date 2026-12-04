import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {defaults,calculate,formatDimension} from './geometry.js';
const source=readFileSync(new URL('./app.js',import.meta.url),'utf8');
const functions=source.slice(source.indexOf('function orderIsometricFaces('),source.indexOf('function syncOrientation()'));
function render(p,detail,visibility={frame:true,strainer:true,canvas:true}){const context={p,isometricVisibility:visibility,f:n=>formatDimension(n,'mm'),svg:content=>content};vm.createContext(context);vm.runInContext(functions,context);return context.isometric(calculate(p),detail);}
function contains(points,x,y){let inside=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const [xi,yi]=points[i],[xj,yj]=points[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)inside=!inside;}return inside;}
test('canvas occludes the strainer in full and enlarged isometric views',()=>{
for(const p of [defaults,{...defaults,width:508,height:406.4},{...defaults,face:8,gap:10,inset:10},{...defaults,inset:0}])for(const detail of [false,true]){
 const c=calculate(p),offset=p.face+p.gap,extent=offset+Math.min(p.width,p.height,Math.max(3*offset,50)),w=detail?extent:c.outerW,h=detail?extent:c.outerH;
 const minX=-h*Math.sqrt(3)/2,maxX=w*Math.sqrt(3)/2,minY=-c.frameDepth,maxY=detail?Math.max(extent-p.strainerThickness,(extent+Math.min(extent,p.face-c.rabbetWidth+p.strainerWidth))/2):(w+h)/2,scale=Math.min(620/(maxX-minX),330/(maxY-minY)),tx=400-(minX+maxX)/2*scale,ty=210-(minY+maxY)/2*scale;
 const result=render(p,detail,{frame:false,strainer:true,canvas:true});assert.ok(!/NaN|Infinity|undefined/.test(result));
 const polygons=[...result.matchAll(/<polygon data-part="([^"]+)" points="([^"]+)"/g)].map(m=>({part:m[1],points:m[2].split(' ').map(pair=>pair.split(',').map(Number))}));
 for(const u of [.025,.1,.5,.9,.975])for(const v of [.025,.1,.5,.9,.975]){const x=offset+u*(detail?extent-offset:p.width),y=offset+v*(detail?extent-offset:p.height),px=(x-y)*Math.sqrt(3)/2*scale+tx,py=((x+y)/2-(c.frameDepth-p.inset))*scale+ty;const covering=polygons.filter(poly=>contains(poly.points,px,py));assert.equal(covering.at(-1)?.part,'canvas',`Canvas hidden at ${u},${v}; corner=${detail}`);}
}
});
test('independent visibility works in both views, including all parts hidden',()=>{const parts=['frame','strainer','canvas'];for(let mask=0;mask<8;mask++)for(const detail of [false,true]){const visibility=Object.fromEntries(parts.map((part,i)=>[part,Boolean(mask&(1<<i))]));const result=render(defaults,detail,visibility);assert.ok(!/NaN|Infinity|undefined/.test(result));for(const part of parts)assert.equal(result.includes(`data-part="${part}"`),visibility[part]);if(mask===0)assert.ok(result.includes('All parts hidden'));}});
test('outer rails have no horizontal seam at strainer height',()=>{const p=defaults,c=calculate(p),k=Math.sqrt(3)/2,minX=-c.outerH*k,maxX=c.outerW*k,minY=-c.frameDepth,maxY=(c.outerW+c.outerH)/2,scale=Math.min(620/(maxX-minX),330/(maxY-minY)),tx=400-(minX+maxX)/2*scale,ty=210-(minY+maxY)/2*scale;
const project=([x,y,z])=>[(x-y)*k*scale+tx,((x+y)/2-z)*scale+ty];
const result=render(p,false,{frame:true,strainer:false,canvas:false});
const lines=[...result.matchAll(/M([\d.e+-]+),([\d.e+-]+)L([\d.e+-]+),([\d.e+-]+)/g)].map(m=>m.slice(1).map(Number));
for(const [a,b] of [[[c.outerW,0,p.strainerThickness],[c.outerW,c.outerH,p.strainerThickness]],[[0,c.outerH,p.strainerThickness],[c.outerW,c.outerH,p.strainerThickness]]]){const [ax,ay]=project(a),[bx,by]=project(b),distance=(x,y)=>Math.abs((bx-ax)*(y-ay)-(by-ay)*(x-ax))/Math.hypot(bx-ax,by-ay);assert.ok(!lines.some(([x,y,u,v])=>Math.hypot(u-x,v-y)>1&&distance(x,y)<1e-5&&distance(u,v)<1e-5),'Artificial seam drawn across continuous outer rail');}
});
test('full isometric drawing has no long horizontal face-split strokes',()=>{for(const p of [defaults,{...defaults,width:609.6,height:914.4}]){const result=render(p,false);const lines=[...result.matchAll(/M([\d.e+-]+),([\d.e+-]+)L([\d.e+-]+),([\d.e+-]+)/g)];assert.ok(!lines.some(m=>Math.abs(Number(m[2])-Number(m[4]))<1e-6&&Math.abs(Number(m[1])-Number(m[3]))>50),'A face-split line crosses the drawing');}});
