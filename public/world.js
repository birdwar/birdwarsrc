(function(root){
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const maps=[
{id:'paradise',name:'Paradise Island',seed:423,rx:72,rz:61,peak:[-44,-25,30],sand:[.76,.66,.42],grass:[.36,.42,.25],rock:[.43,.44,.38],islets:[[86,-38,17,15],[-85,42,14,18]]},
{id:'volcano',name:'Vulkán-sziget',seed:817,rx:68,rz:65,peak:[-18,-18,42],sand:[.30,.26,.23],grass:[.39,.30,.21],rock:[.27,.25,.25],islets:[[82,51,18,16],[-84,-40,15,20]]},
{id:'frost',name:'Jégsziget',seed:202,rx:76,rz:58,peak:[-35,12,24],sand:[.68,.78,.85],grass:[.82,.88,.92],rock:[.44,.58,.68],islets:[[85,-40,16,15],[-76,-54,17,14]]},
{id:'tropical',name:'Korall-sziget',seed:601,rx:80,rz:54,peak:[-33,-10,12],sand:[.93,.79,.53],grass:[.19,.47,.29],rock:[.53,.55,.44],islets:[[62,69,26,17],[-70,-66,21,15]]}
];
let current=maps[0],huts=[],rocks=[],nests=[],spawns=[];
function height(x,z){let m=current,r=Math.hypot(x/m.rx,z/m.rz),[px,pz,ph]=m.peak;let h=8.5*(1-r)+1.4*Math.sin(x*.06+m.seed)*Math.cos(z*.045)+.65*Math.sin(x*.14+z*.09);h+=ph*Math.exp(-((x-px)**2/670+(z-pz)**2/1000));if(m.id==='volcano')h-=15*Math.exp(-((x-px)**2+(z-pz)**2)/75);for(const [a,b,rx,rz] of m.islets)h=Math.max(h,4.8*(1-Math.hypot((x-a)/rx,(z-b)/rz)));return Math.max(-3,h);}
function blocked(x,z,y){return huts.some(o=>Math.abs(x-o.x)<o.w/2+.5&&Math.abs(z-o.z)<o.d/2+.5&&y<o.y+o.h+1&&y>o.y-2)||rocks.some(o=>Math.hypot(x-o.x,z-o.z)<o.r*.83+.4&&y<o.y+o.r*1.35&&y>o.y-2);}
function select(id){current=maps.find(m=>m.id===id)||maps[0];let s=current.seed;const rnd=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};const points=n=>Array.from({length:n},()=>{let x,z;do{x=(rnd()-.5)*95;z=(rnd()-.5)*78;}while(height(x,z)<2);return {x,z,y:height(x,z)};});huts=points(4).map((o,i)=>({...o,w:6+i%3,d:5,h:3.5+i%2*.5}));rocks=points(10).map((o,i)=>({...o,r:2+i%3}));nests=points(3).filter(o=>!blocked(o.x,o.z,o.y+1)).map(o=>({...o,y:o.y+1}));for(const [x,z] of current.islets)nests.push({x,z,y:height(x,z)+1});spawns=[];for(let x=-48;x<=48;x+=4)for(let z=-40;z<=40;z+=4)if(height(x,z)>2&&!blocked(x,z,height(x,z)+1.65)&&!nests.some(n=>Math.hypot(n.x-x,n.z-z)<6))spawns.push({x,z});return current;}
const api={height,blocked,clamp,maps,select,get current(){return current},get huts(){return huts},get rocks(){return rocks},get nests(){return nests},get spawns(){return spawns}};select('paradise');if(typeof module!=='undefined')module.exports=api;else root.World=api;
})(globalThis);
