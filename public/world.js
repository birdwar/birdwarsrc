(function(root){
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function height(x,z){const r=Math.hypot(x/1.05,z/.88);const island=12.0-r*.124+1.4*Math.sin(x*.06)*Math.cos(z*.045)+.65*Math.sin(x*.14+z*.09);const cliff=30*Math.exp(-((x+44)**2/670+(z+25)**2/1000))+13*Math.exp(-((x+12)**2/900+(z+55)**2/260));return Math.max(-3,island+cliff-4.3);}
const huts=[{x:16,z:-13,w:8,d:6,h:4},{x:36,z:14,w:7,d:5,h:3.7},{x:-5,z:31,w:6,d:5,h:3.5}].map(o=>({...o,y:height(o.x,o.z)}));
const rocks=[[-25,12,3],[-34,-3,4],[-14,-35,4],[32,-23,3],[51,2,3],[2,46,3],[-49,29,4],[17,-40,4]].map(([x,z,r])=>({x,z,r,y:height(x,z)}));
const nests=[{x:-45,z:-26},{x:-12,z:-49},{x:38,z:5}].map(p=>({...p,y:height(p.x,p.z)+1}));
function blocked(x,z,y){return huts.some(o=>Math.abs(x-o.x)<o.w/2+.5&&Math.abs(z-o.z)<o.d/2+.5&&y<o.y+o.h+1&&y>o.y-2)||rocks.some(o=>Math.hypot(x-o.x,z-o.z)<o.r*.83+.4&&y<o.y+o.r*1.35&&y>o.y-2);}
const api={height,huts,rocks,nests,blocked,clamp};if(typeof module!=='undefined')module.exports=api;else root.World=api;
})(globalThis);
